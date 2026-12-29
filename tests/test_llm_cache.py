import asyncio
import shutil
import unittest
import uuid
from pathlib import Path
from types import SimpleNamespace

from src.ai.cache import (
    CachedAIClient,
    ResponseCache,
    build_cache_namespace,
)
from src.ai.tokens import get_cache_stats, reset_usage


class FakeClient:
    def __init__(self, responses=None):
        self.calls = []
        self.responses = list(responses or ['{"ok": true}'])

    async def complete(self, system, user, temperature=None, max_tokens=None):
        self.calls.append(
            {
                "system": system,
                "user": user,
                "temperature": temperature,
                "max_tokens": max_tokens,
            }
        )
        response = self.responses[min(len(self.calls) - 1, len(self.responses) - 1)]
        if isinstance(response, Exception):
            raise response
        return response


class LLMResponseCacheTests(unittest.TestCase):
    def setUp(self):
        reset_usage()
        parent = Path(__file__).resolve().parent / "_cache_test_tmp"
        self.tempdir = parent / uuid.uuid4().hex
        self.tempdir.mkdir(parents=True, exist_ok=False)

        def cleanup():
            shutil.rmtree(self.tempdir, ignore_errors=True)
            try:
                parent.rmdir()
            except OSError:
                pass

        self.addCleanup(cleanup)
        self.addCleanup(reset_usage)
        self.path = self.tempdir / "llm_responses.json"

    def _wrapped(self, inner, cache, namespace="deepseek:test", **kwargs):
        return CachedAIClient(
            inner,
            cache,
            namespace,
            default_temperature=0.3,
            default_max_tokens=8192,
            **kwargs,
        )

    def test_reuses_exact_request_without_calling_model_again(self):
        inner = FakeClient()
        cache = ResponseCache(self.path)
        client = self._wrapped(inner, cache)

        async def run():
            return (
                await client.complete(system="system prompt", user="item prompt"),
                await client.complete(system="system prompt", user="item prompt"),
            )

        first, second = asyncio.run(run())
        self.assertEqual(first, second)
        self.assertEqual(len(inner.calls), 1)
        self.assertEqual(get_cache_stats(), (1, 1))

    def test_any_request_change_is_a_cache_miss(self):
        inner = FakeClient()
        client = self._wrapped(inner, ResponseCache(self.path))

        async def run():
            await client.complete(system="s1", user="u1")
            await client.complete(system="s1", user="u2")  # changed source content
            await client.complete(system="s2", user="u1")  # changed profile/prompt
            await client.complete(system="s1", user="u1", temperature=0)  # changed sampling
            await client.complete(system="s1", user="u1", max_tokens=100)  # changed cap
            await client.complete(system="s1", user="u1")  # original request is now cached

        asyncio.run(run())
        self.assertEqual(len(inner.calls), 5)
        self.assertEqual(get_cache_stats(), (1, 5))

    def test_model_namespace_is_part_of_cache_identity(self):
        inner = FakeClient()
        cache = ResponseCache(self.path)
        first = self._wrapped(inner, cache, namespace="deepseek:flash")
        second = self._wrapped(inner, cache, namespace="openai:other")

        async def run():
            await first.complete(system="s", user="u")
            await second.complete(system="s", user="u")

        asyncio.run(run())
        self.assertEqual(len(inner.calls), 2)
        self.assertEqual(get_cache_stats(), (0, 2))

    def test_saved_cache_is_reused_after_reload(self):
        cache = ResponseCache(self.path)
        first_inner = FakeClient()
        first = self._wrapped(first_inner, cache)
        expected = asyncio.run(first.complete(system="s", user="u"))
        cache.save()
        self.assertTrue(self.path.exists())

        reloaded = ResponseCache(self.path)
        reloaded.load()
        second_inner = FakeClient()
        second = self._wrapped(second_inner, reloaded)
        actual = asyncio.run(second.complete(system="s", user="u"))

        self.assertEqual(actual, expected)
        self.assertEqual(len(first_inner.calls), 1)
        self.assertEqual(len(second_inner.calls), 0)
        self.assertEqual(get_cache_stats(), (1, 1))

    def test_entries_expire_after_ttl(self):
        now = [1_000.0]
        cache = ResponseCache(self.path, ttl_seconds=60, clock=lambda: now[0])
        inner = FakeClient()
        client = self._wrapped(inner, cache)

        async def run():
            await client.complete(system="s", user="u")
            now[0] += 61
            await client.complete(system="s", user="u")

        asyncio.run(run())
        self.assertEqual(len(inner.calls), 2)
        self.assertEqual(get_cache_stats(), (0, 2))

    def test_empty_and_failed_responses_are_not_cached(self):
        empty_inner = FakeClient(responses=["", "recovered"])
        cache = ResponseCache(self.path)
        client = self._wrapped(empty_inner, cache)

        async def empty_run():
            await client.complete(system="s", user="u-empty")
            return await client.complete(system="s", user="u-empty")

        self.assertEqual(asyncio.run(empty_run()), "recovered")
        self.assertEqual(len(empty_inner.calls), 2)

        failed_inner = FakeClient(responses=[RuntimeError("provider failed"), "recovered"])
        failing = self._wrapped(failed_inner, cache)

        async def failed_run():
            with self.assertRaises(RuntimeError):
                await failing.complete(system="s", user="u-fail")
            return await failing.complete(system="s", user="u-fail")

        self.assertEqual(asyncio.run(failed_run()), "recovered")
        self.assertEqual(len(failed_inner.calls), 2)
        self.assertEqual(get_cache_stats(), (0, 4))

    def test_corrupt_cache_file_is_ignored(self):
        self.path.write_text("{not valid json", encoding="utf-8")
        cache = ResponseCache(self.path)
        cache.load()
        self.assertEqual(cache.size, 0)

        inner = FakeClient()
        client = self._wrapped(inner, cache)
        result = asyncio.run(client.complete(system="s", user="u"))
        self.assertEqual(result, '{"ok": true}')
        self.assertEqual(len(inner.calls), 1)

    def test_cache_can_be_disabled(self):
        for environment in ({}, {"HORIZON_LLM_CACHE": "off"}):
            with self.subTest(environment=environment):
                cache = ResponseCache.from_environment(environment)
                self.assertFalse(cache.enabled)
                inner = FakeClient()
                client = self._wrapped(inner, cache)

                async def run():
                    await client.complete(system="s", user="u")
                    await client.complete(system="s", user="u")

                asyncio.run(run())
                self.assertEqual(len(inner.calls), 2)
                self.assertEqual(get_cache_stats(), (0, 0))

    def test_namespace_requires_one_fixed_model(self):
        base = {
            "provider": SimpleNamespace(value="deepseek"),
            "model": "deepseek-flash",
            "base_url": "https://api.deepseek.com",
            "extra_body": None,
            "api_version": None,
            "chatgpt_account": None,
        }
        single = SimpleNamespace(**base, provider_chain=None)
        chain = SimpleNamespace(**base, provider_chain="deepseek,openai")
        self.assertIsNotNone(build_cache_namespace(single))
        self.assertIsNone(build_cache_namespace(chain))
        self.assertNotEqual(
            build_cache_namespace(single),
            build_cache_namespace(SimpleNamespace(**{**base, "model": "another"}, provider_chain=None)),
        )


if __name__ == "__main__":
    unittest.main()
