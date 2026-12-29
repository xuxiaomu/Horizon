"""Reuse identical model responses across Horizon runs.

The cache is deliberately keyed by the complete request that reaches the
provider (namespace, system prompt, user prompt, temperature, max_tokens).
Any change to the source content, analysis, tool results, profile, prompt or
model therefore produces a cache miss and a fresh model call.  Only successful
non-empty responses are stored, and entries expire after a short TTL so stale
model output cannot accumulate indefinitely.

The cache contains only public source text and generated digests; it never
contains API keys or other credentials.
"""

from __future__ import annotations

import hashlib
import json
import logging
import os
import time
from pathlib import Path
from typing import Any, Callable, Mapping, Optional

from .tokens import record_cache_hit, record_cache_miss

logger = logging.getLogger(__name__)

CACHE_FORMAT_VERSION = 1
DEFAULT_TTL_HOURS = 72
DEFAULT_MAX_ENTRIES = 5000
ENV_CACHE_PATH = "HORIZON_LLM_CACHE"
ENV_CACHE_TTL_HOURS = "HORIZON_LLM_CACHE_TTL_HOURS"
_DISABLED_VALUES = {"0", "false", "off", "none", "disabled"}


def build_cache_namespace(ai_config: Any) -> Optional[str]:
    """Return a stable model namespace for caching a single configured model.

    Provider chains and multi-model fallback lists are intentionally excluded:
    the provider that answered can vary between runs, so reusing an output from
    one provider for another could change answer quality.
    """
    if hasattr(ai_config, "client_configs"):
        configs = list(ai_config.client_configs())
    else:
        if getattr(ai_config, "provider_chain", None):
            return None
        configs = [ai_config]
    if len(configs) != 1:
        return None
    config = configs[0]
    provider = getattr(config.provider, "value", str(config.provider))
    payload = {
        "provider": provider,
        "model": getattr(config, "model", ""),
        "base_url": getattr(config, "base_url", None),
        "extra_body": getattr(config, "extra_body", None),
        "api_version": getattr(config, "api_version", None),
        "chatgpt_account": getattr(config, "chatgpt_account", None),
    }
    return json.dumps(
        payload, ensure_ascii=True, sort_keys=True, separators=(",", ":"), default=str
    )


def make_cache_key(
    namespace: str,
    *,
    system: str,
    user: str,
    temperature: Any,
    max_tokens: Any,
) -> str:
    """Hash an exact model request into a compact content-addressed key."""
    payload = {
        "version": CACHE_FORMAT_VERSION,
        "namespace": namespace,
        "system": system,
        "user": user,
        "temperature": temperature,
        "max_tokens": max_tokens,
    }
    encoded = json.dumps(
        payload, ensure_ascii=True, sort_keys=True, separators=(",", ":")
    ).encode("utf-8")
    return hashlib.sha256(encoded).hexdigest()


class ResponseCache:
    """Small disk-backed cache of completed model responses."""

    def __init__(
        self,
        path: Path | None,
        *,
        ttl_seconds: float = DEFAULT_TTL_HOURS * 3600,
        max_entries: int = DEFAULT_MAX_ENTRIES,
        clock: Callable[[], float] = time.time,
    ):
        self.path = Path(path).expanduser() if path is not None else None
        self.ttl_seconds = max(0.0, float(ttl_seconds))
        self.max_entries = max(1, int(max_entries))
        self._clock = clock
        self._entries: dict[str, dict[str, Any]] = {}

    @property
    def enabled(self) -> bool:
        return self.path is not None

    @property
    def size(self) -> int:
        return len(self._entries)

    @classmethod
    def from_environment(
        cls,
        env: Optional[Mapping[str, str]] = None,
        *,
        clock: Callable[[], float] = time.time,
    ) -> "ResponseCache":
        """Load the cache configured by ``HORIZON_LLM_CACHE``.

        By default it lives under ``~/.cache/horizon`` and is reused by the
        GitHub Actions cache in the daily workflow.  Set the variable to
        ``off`` to disable reuse for a run.
        """
        values = os.environ if env is None else env
        raw_path = values.get(ENV_CACHE_PATH, "").strip()
        if raw_path.lower() in _DISABLED_VALUES:
            return cls(None, clock=clock)
        path = Path(raw_path).expanduser() if raw_path else (
            Path.home() / ".cache" / "horizon" / "llm_responses.json"
        )
        try:
            ttl_hours = float(values.get(ENV_CACHE_TTL_HOURS, DEFAULT_TTL_HOURS))
            if ttl_hours <= 0:
                ttl_hours = DEFAULT_TTL_HOURS
        except (TypeError, ValueError):
            ttl_hours = DEFAULT_TTL_HOURS
        cache = cls(path, ttl_seconds=ttl_hours * 3600, clock=clock)
        cache.load()
        return cache

    def load(self) -> None:
        """Load and validate cache entries; a corrupt cache is ignored."""
        if self.path is None:
            return
        try:
            raw = self.path.read_text(encoding="utf-8")
        except FileNotFoundError:
            return
        except (OSError, UnicodeError) as exc:
            logger.warning("Could not read LLM response cache %s: %s", self.path, exc)
            return
        try:
            data = json.loads(raw)
        except json.JSONDecodeError as exc:
            logger.warning("Ignoring malformed LLM response cache %s: %s", self.path, exc)
            return
        if not isinstance(data, dict) or data.get("version") != CACHE_FORMAT_VERSION:
            logger.warning("Ignoring LLM response cache %s with an unsupported format", self.path)
            return
        entries = data.get("entries")
        if not isinstance(entries, dict):
            return
        valid: dict[str, dict[str, Any]] = {}
        for key, entry in entries.items():
            if not isinstance(key, str) or not isinstance(entry, dict):
                continue
            response = entry.get("response")
            stored_at = entry.get("stored_at")
            last_used = entry.get("last_used", stored_at)
            if (
                not isinstance(response, str)
                or not response.strip()
                or not isinstance(stored_at, (int, float))
                or not isinstance(last_used, (int, float))
            ):
                continue
            valid[key] = {
                "response": response,
                "stored_at": float(stored_at),
                "last_used": float(last_used),
            }
        self._entries = valid
        self._prune()

    def get(self, key: str) -> Optional[str]:
        if self.path is None:
            return None
        entry = self._entries.get(key)
        now = self._clock()
        if entry is None:
            record_cache_miss()
            return None
        if now - entry["stored_at"] > self.ttl_seconds:
            del self._entries[key]
            record_cache_miss()
            return None
        entry["last_used"] = now
        record_cache_hit()
        return entry["response"]

    def put(self, key: str, response: str) -> None:
        if self.path is None or not isinstance(response, str) or not response.strip():
            return
        now = self._clock()
        self._entries[key] = {
            "response": response,
            "stored_at": now,
            "last_used": now,
        }

    def _prune(self) -> None:
        if not self._entries:
            return
        now = self._clock()
        self._entries = {
            key: entry
            for key, entry in self._entries.items()
            if now - entry["stored_at"] <= self.ttl_seconds
        }
        if len(self._entries) > self.max_entries:
            newest = sorted(
                self._entries.items(), key=lambda item: item[1]["last_used"], reverse=True
            )[: self.max_entries]
            self._entries = dict(newest)

    def save(self) -> None:
        if self.path is None:
            return
        self._prune()
        payload = {"version": CACHE_FORMAT_VERSION, "entries": self._entries}
        self.path.parent.mkdir(parents=True, exist_ok=True)
        temporary = self.path.with_name(self.path.name + ".tmp")
        temporary.write_text(
            json.dumps(payload, ensure_ascii=False, separators=(",", ":")),
            encoding="utf-8",
        )
        os.replace(temporary, self.path)


class CachedAIClient:
    """Transparent AIClient decorator that reuses exact prior responses."""

    def __init__(
        self,
        client: Any,
        cache: ResponseCache,
        namespace: str,
        *,
        default_temperature: Any = None,
        default_max_tokens: Any = None,
    ):
        self.client = client
        self.cache = cache
        self.namespace = namespace
        self.default_temperature = default_temperature
        self.default_max_tokens = default_max_tokens

    def __getattr__(self, name: str) -> Any:
        return getattr(self.client, name)

    async def complete(
        self,
        system: str,
        user: str,
        temperature: Optional[float] = None,
        max_tokens: Optional[int] = None,
    ) -> str:
        effective_temperature = (
            self.default_temperature if temperature is None else temperature
        )
        effective_max_tokens = (
            self.default_max_tokens if max_tokens is None else max_tokens
        )
        key = make_cache_key(
            self.namespace,
            system=system,
            user=user,
            temperature=effective_temperature,
            max_tokens=effective_max_tokens,
        )
        cached = self.cache.get(key)
        if cached is not None:
            return cached
        response = await self.client.complete(
            system=system,
            user=user,
            temperature=temperature,
            max_tokens=max_tokens,
        )
        self.cache.put(key, response)
        return response
