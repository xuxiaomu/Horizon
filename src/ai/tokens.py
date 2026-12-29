"""Lightweight token usage tracker shared across AI clients.

This module keeps a simple in-memory counter of tokens used during a single
Horizon run, so the orchestrator can print a summary at the end.
"""

from __future__ import annotations

from dataclasses import dataclass, field, replace
from typing import Dict


@dataclass
class ProviderUsage:
    input_tokens: int = 0
    output_tokens: int = 0

    @property
    def total(self) -> int:
        return self.input_tokens + self.output_tokens


@dataclass
class TokenUsageSnapshot:
    total_input_tokens: int
    total_output_tokens: int
    per_provider: Dict[str, ProviderUsage] = field(default_factory=dict)

    @property
    def total_tokens(self) -> int:
        return self.total_input_tokens + self.total_output_tokens


_provider_usage: Dict[str, ProviderUsage] = {}
_cache_hits: int = 0
_cache_misses: int = 0


def record_usage(provider: str, input_tokens: int = 0, output_tokens: int = 0) -> None:
    """Accumulate token usage for a given provider.

    Args:
        provider: Provider identifier, e.g. "openai", "anthropic".
        input_tokens: Prompt / input tokens used.
        output_tokens: Completion / output tokens used.
    """
    if input_tokens <= 0 and output_tokens <= 0:
        return

    usage = _provider_usage.setdefault(provider, ProviderUsage())
    usage.input_tokens += max(0, input_tokens)
    usage.output_tokens += max(0, output_tokens)


def get_usage_snapshot() -> TokenUsageSnapshot:
    """Return a snapshot of accumulated token usage."""
    total_in = sum(u.input_tokens for u in _provider_usage.values())
    total_out = sum(u.output_tokens for u in _provider_usage.values())
    return TokenUsageSnapshot(
        total_input_tokens=total_in,
        total_output_tokens=total_out,
        per_provider={provider: replace(usage) for provider, usage in _provider_usage.items()},
    )


def record_cache_hit() -> None:
    """Record one model call avoided by reusing a cached response."""
    global _cache_hits
    _cache_hits += 1


def record_cache_miss() -> None:
    """Record one request that had to call the configured model."""
    global _cache_misses
    _cache_misses += 1


def get_cache_stats() -> tuple[int, int]:
    """Return ``(reused_responses, model_calls)`` for the current run."""
    return _cache_hits, _cache_misses


def reset_usage() -> None:
    """Reset all accumulated usage (useful for tests)."""
    global _cache_hits, _cache_misses
    _provider_usage.clear()
    _cache_hits = 0
    _cache_misses = 0
