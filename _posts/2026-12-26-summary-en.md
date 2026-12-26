---
layout: default
title: "Horizon Summary: 2026-12-26 (EN)"
date: 2026-12-26
lang: en
---

{% raw %}
> From 59 items, 8 important content pieces were selected

---

**Technology News**
1. [vLLM v0.36.0 adds Qwen4 MoE and FP8-KV attention](#item-tech-news-1) ⭐️ 8.0/10
2. [Freenet 1.0 released as Rust-based revival of anonymous network](#item-tech-news-2) ⭐️ 7.0/10
3. [The Grug Brained Developer Essay Resurfaces on Hacker News](#item-tech-news-3) ⭐️ 7.0/10
4. [John Baez Proposes Post-Millennium Problem 1 After AI Advances](#item-tech-news-4) ⭐️ 7.0/10
5. [Dutch court orders Meta to halt AI smart glasses sales](#item-tech-news-5) ⭐️ 7.0/10
6. [Alibaba's Omni-CoWork benchmark finds AI agents fail at meeting-video file edits](#item-tech-news-6) ⭐️ 7.0/10
7. [DeepMind MultiVerse benchmark: top agent scores about 70% on everyday tasks](#item-tech-news-7) ⭐️ 7.0/10

**Financial News**
1. [U.S., China extend trade truce; Trump to let chip export controls become law](#item-finance-news-1) ⭐️ 7.0/10

---

## Technology News

<a id="item-tech-news-1"></a>
### [vLLM v0.36.0 adds Qwen4 MoE and FP8-KV attention](https://github.com/vllm-project/vllm/releases/tag/v0.36.0) ⭐️ 8.0/10

vLLM v0.36.0 has shipped with 1,055 commits from 427 contributors, adding Qwen4 MoE support across NVIDIA CUDA, AMD ROCm, and Intel XPU, plus Molmo3 multimodal and SigLIP2 NaFlex embedding models. The release adds native FP8-KV attention on Hopper SM90 through FlashAttention 4, an NVFP4 KV cache for full-attention layers paired with FP8 for sliding-window layers, and a \`--attention-backend CAKE\` option. It also extends the Rust frontend with Anthropic \`/v1/messages\` and \`/v1/messages/render\`, and provides PyPI wheels plus CUDA 13.2, ROCm 10.1, CPU, and XPU Docker images.

github · khluu · Dec 25, 10:21

**「Background」** vLLM is an open-source inference and serving engine that exposes models through API servers and relies on hardware-specific kernels for attention, KV-cache management, and quantization. Its versioned releases bundle new model implementations with engine-core optimizations and prebuilt Python and Docker artifacts for each supported accelerator.

**「Impact」** Deployments must match install artifacts to the accelerator: the PyPI wheels are labeled CUDA 13.2, while ROCm 10.1, XPU, and CPU builds use separate extra-index or Docker distributions, so upgrades on non-CUDA hardware are not provided by the default \`pip install vllm\` path.

**Tags**: `#vllm`, `#llm-inference`, `#kv-cache`, `#gpu-kernels`, `#release-notes`

---

<a id="item-tech-news-2"></a>
### [Freenet 1.0 released as Rust-based revival of anonymous network](https://freenet.org/about/news/freenet-1-0/) ⭐️ 7.0/10

Freenet 1.0 has been released as a Rust-based revival of the decentralized, anonymous networking project. Hacker News discussion focused on whether its anonymity is strong enough to distinguish it from the conventional internet, alongside a report that uninstalling the service and macOS app left components running.

hackernews · theanonymousone · Dec 25, 18:01 · [Discussion](https://news.ycombinator.com/item?id=51052051)

**「Background」** The original Freenet was renamed Hyphanet after a separate project previously called Locutus adopted the Freenet name in 2023. A technical write-up describes Freenet 1.0 as Ian Clarke's ground-up Rust and WebAssembly redesign aimed at running real-time, interactive web applications without central servers.

**「Impact」** A macOS user reported that the freenet service uninstall command and closing the macOS app did not stop Freenet, and that root-owned symlinks remained and required manual removal. Users testing the release should verify service shutdown and leftover files before treating it as removable.

**「Community discussion」** One commenter argued that Freenet has essentially no unique selling point without strong anonymity because the conventional internet is already more or less decentralized, while another framed anonymity as inseparable from both harmful content and free speech. Others focused on the Rust rewrite and on custom WebAssembly ABIs across platforms.

<details><summary>References</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Hyphanet">Hyphanet - Wikipedia</a></li>
<li><a href="https://codesource.io/blog/freenet-1-0-architecture-rust-wasm-contracts-p2p-state">Freenet 1.0 Architecture: Rust, Wasm Contracts, and P2p State</a></li>

</ul>
</details>

**Tags**: `#freenet`, `#decentralization`, `#anonymity`, `#rust`, `#webassembly`

---

<a id="item-tech-news-3"></a>
### [The Grug Brained Developer Essay Resurfaces on Hacker News](https://grugbrain.dev/) ⭐️ 7.0/10

The Grug Brained Developer, a 2022 essay advocating simplicity and warning against software complexity, is resurfacing on Hacker News with active community discussion. There is no new version, technical change, or announcement; the item is a repost of an evergreen essay offering practical heuristics for software engineers.

hackernews · tosh · Dec 25, 13:35 · [Discussion](https://news.ycombinator.com/item?id=51049398)

**「Context」** The essay is a humorous collection of lessons attributed to a “grug-brained” developer who has programmed for many years and tries to share what he has learned in an easily digestible form. It has circulated as general programming advice rather than as a product release or technical announcement.

**「Community discussion」** Commenters largely endorsed the essay’s simplicity message: vanyle called it essential reading for junior programmers, while vnorilo argued that many spaghetti codebases come from stacking simple incremental changes with too little abstraction and architecture, not from too much complexity. sean\_the\_geek described asking juniors to consider who will maintain their code in five years as a way to favor simple, explicit designs.

<details><summary>References</summary>
<ul>
<li><a href="https://grugbrain.dev/">The Grug Brained Developer</a></li>

</ul>
</details>

**Tags**: `#software-engineering`, `#complexity`, `#programming-culture`, `#maintainability`, `#hacker-news`

---

<a id="item-tech-news-4"></a>
### [John Baez Proposes Post-Millennium Problem 1 After AI Advances](https://johncarlosbaez.wordpress.com/2026/12/25/post-millennium-problem-1/) ⭐️ 7.0/10

John Baez has published "Post-Millennium Problem 1," a conceptual proposal that sets out new mathematical problems in response to rapid advances in AI. The item is an expert-authored research-agenda framing rather than a reported proof or technical breakthrough, and no full source text was available for this summary.

hackernews · lokicik · Dec 25, 14:11 · [Discussion](https://news.ycombinator.com/item?id=51049767)

**「Background」** John Baez is a mathematical physicist and professor of mathematics at the University of California, Riverside. The Riemann hypothesis, the starting point for the first post-millennium problem, is one of the Clay Mathematics Institute's Millennium Prize Problems and part of Hilbert's eighth problem; according to the post, the first three such problems aim to clarify how the Riemann hypothesis, the Birch and Swinnerton-Dyer conjecture, and the Hodge conjecture are interconnected.

**「Community Discussion」** Commenters disagreed over what a successor to the Millennium Problems should target: bawolff argued that the originals were compelling because they resisted sustained effort, so a successor should be a problem still unsolved despite AI, while 317070 doubted whether the proposed problem is hard enough to remain out of reach by 2027. jesuslop, by contrast, praised Baez for responding to a flood of frontier-lab results by proposing new questions and conjectures.

<details><summary>References</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Riemann_hypothesis">Riemann hypothesis - Wikipedia</a></li>
<li><a href="https://en.wikipedia.org/wiki/John_C._Baez">John C. Baez - Wikipedia</a></li>
<li><a href="https://johncarlosbaez.wordpress.com/2026/12/25/post-millennium-problem-1/">Post-Millennium Problem 1 | Azimuth</a></li>

</ul>
</details>

**Tags**: `#mathematics`, `#AI research`, `#research agenda`, `#expert commentary`, `#Hacker News`

---

<a id="item-tech-news-5"></a>
### [Dutch court orders Meta to halt AI smart glasses sales](https://the-decoder.com/dutch-court-orders-meta-to-stop-selling-its-ai-smart-glasses-immediately/) ⭐️ 7.0/10

A Dutch court has ordered Meta to immediately stop selling its AI smart glasses and barred the company from processing recordings for AI training. The court found that the glasses' discreet design makes it easier to film people without their knowledge and that Meta is violating the GDPR. Meta faces penalties of up to €10 million if it fails to comply.

rss · The Decoder · Dec 25, 14:43

**「Background」** The ruling was issued by the Amsterdam District Court on Thursday in two cases filed against Meta, according to reports on the decision.

**「Impact」** For consumers in the Netherlands, the order means the glasses cannot be sold there while the ban remains in force, and Meta is barred from storing recordings of Dutch residents or using that footage to train its AI models.

<details><summary>References</summary>
<ul>
<li><a href="https://www.engadget.com/2356193/the-netherlands-bans-sales-of-metas-smart-glasses-over-privacy-concerns/">The Netherlands Bans Sales Of Meta &#x27;s Smart Glasses Over Privacy...</a></li>
<li><a href="https://nltimes.nl/2026/12/24/meta-barred-selling-smart-glasses-netherlands-privacy-risks">Meta barred from selling smart glasses in Netherlands... | NL Times</a></li>
<li><a href="https://www.cbc.ca/news/business/dutch-court-bans-meta-glasses-9.7474401">Dutch court bans sale of Meta glasses in the Netherlands over...</a></li>
<li><a href="https://nltimes.nl/2026/12/24/meta-barred-selling-smart-glasses-netherlands-privacy-risks">Meta barred from selling smart glasses in Netherlands ... | NL Times</a></li>

</ul>
</details>

**Tags**: `#AI smart glasses`, `#GDPR`, `#privacy`, `#Meta`, `#AI regulation`

---

<a id="item-tech-news-6"></a>
### [Alibaba's Omni-CoWork benchmark finds AI agents fail at meeting-video file edits](https://the-decoder.com/ai-agents-still-struggle-to-turn-meeting-videos-into-finished-file-edits-study-shows/) ⭐️ 7.0/10

Alibaba researchers ran a benchmark called Omni-CoWork to test whether AI agents could watch a meeting recording and then apply the file changes participants discussed on their own. Even the best-performing models failed almost every task, while human participants completed most of them, according to the report. The researchers conclude that AI agents remain far from reliable enough for everyday office work. The public write-up is brief and does not name the models tested, report success rates, or describe the benchmark's methodology.

rss · The Decoder · Dec 25, 10:15

**「Why this task is hard」** The scenario Omni-CoWork targets is an ordinary office workflow: a meeting in which people agree on changes, followed by someone opening the relevant documents and making those edits. Automating it requires an agent to extract the actionable intent from a video recording and then carry out multi-step operations on real files, rather than just answer a question about the content.

**「What it means for adoption」** For teams evaluating agentic office tools, the result suggests that file edits derived from recorded meetings still need a human to check the output rather than running unattended. Because the summary does not identify the models or give per-task success rates, it cannot be used to compare specific products; that would require the underlying paper.

**Tags**: `#AI agents`, `#benchmarks`, `#multimodal models`, `#office automation`, `#research`

---

<a id="item-tech-news-7"></a>
### [DeepMind MultiVerse benchmark: top agent scores about 70% on everyday tasks](https://the-decoder.com/even-top-ai-agents-still-miss-nearly-a-third-of-everyday-tasks-new-google-deepmind-benchmark-finds/) ⭐️ 7.0/10

Google DeepMind's MultiVerse benchmark tested 12 AI models on everyday tasks in replicas of Gmail, Slack, and 33 other services. GPT-6 Astra led with a success rate of about 70%, while nearly 30% of attempts failed because agents did not ask users for missing information. The supplied article provides limited methodological detail and does not independently substantiate the specific model claims.

rss · The Decoder · Dec 25, 08:00

**「Background」** MultiVerse is a Google DeepMind tool-use benchmark that simulates 35 real-world services, including Gmail, Slack, WhatsApp, Instagram, and Spotify, with more than 800 tools in a sandbox, and evaluates agents under five harnesses. Its tasks include multi-turn requests and behavioral instructions designed to test whether agents seek missing information from a reticent user simulator.

**「Impact」** For agent developers, the result identifies failure to request missing information as a measurable weakness in multi-turn tool use, so evaluations of workplace assistants need to test clarification behavior alongside task execution.

<details><summary>References</summary>
<ul>
<li><a href="https://www.benchmarkalmanac.com/benchmarks/multiverse/">MultiVerse leaderboard and scores (December... | Benchmark Almanac</a></li>
<li><a href="https://github.com/google-deepmind/MultiVerse">GitHub - google - deepmind / MultiVerse : MultiVerse : A Trustworthy...</a></li>
<li><a href="https://paperswithcode.co/paper/2611.37957">MultiVerse : A Trustworthy Tool-Use Benchmark ... | Papers with Code</a></li>

</ul>
</details>

**Tags**: `#AI agents`, `#benchmarking`, `#Google DeepMind`, `#tool use`, `#agent evaluation`

---

## Financial News

<a id="item-finance-news-1"></a>
### [U.S., China extend trade truce; Trump to let chip export controls become law](https://news.google.com/rss/articles/CBMimgFBVV95cUxNTnNGVFJHVUh6aldPOUpTN3ZxblNqcFA1ajAtQVpXRmlUWWFjTnJNZmpVWnBUNjBMR3M0RFdoX0dKY1RIN1BHcG5Pa1FwYUxHNXhqMlc0RGpjTmxJcXpGQVNQMU1kcnhFZ3g1WVlaVTNlRmxZU3pYZU4zdmEyQ1pVb3N4eG5GY1pHSVVuVUNETDNfT2h3M1U2Q05B?oc=5) ⭐️ 7.0/10

The U.S. and China extended their trade truce, while President Trump said he would allow export controls on computer chip exports to become law.

google\_news · El Dorado News-Times · Dec 26, 02:00

**「Background」** CNBC reported the truce was extended by six months as Trump weighed a bipartisan chip export-control bill, and Congress had sent him the Export Controls Modernization Act, which would codify and expand restrictions on transfers of advanced AI chips to entities in China.

**「Impact」** For exporters and manufacturers, the extension keeps the truce struck in South Korea in October 2025 in place until at least July 10, 2027, and China's Commerce Ministry said it would add certainty to bilateral trade cooperation.

<details><summary>References</summary>
<ul>
<li><a href="https://www.cnbc.com/2026/12/23/trump-china-trade-truce-extension-bessent-greer.html">Trump ’ s U . S .- China trade truce extended by six months, Bessent says</a></li>
<li><a href="https://www.reuters.com/world/trump-sign-chip-export-controls-into-law-soon-nbc-news-reports-2026-12-24/">Trump to sign bill restricting China&#x27;s access to AI chips ...</a></li>
<li><a href="https://www.sidley.com/en/insights/newsupdates/2026/12/congress-passes-new-ai-chip-export-controls-five-key-takeaways">Congress Passes New AI Chip Export Controls: Five Key ...</a></li>
<li><a href="https://asiatimes.com/2026/12/us-china-trade-truce-extension-dispels-fears-of-rare-earth-ban/">US - China trade truce extension dispels fears of rare... - Asia Times</a></li>
<li><a href="https://tickercanvas.com/news/us-china-trade-truce-july-2027-sp500-chip-risks">U . S .- China Trade Truce Extended to July 2027... | TickerCanvas</a></li>
<li><a href="https://www.bbc.com/news/articles/cwr55m6j35r9o">US and China agree to extend trade truce by six months</a></li>

</ul>
</details>

**Tags**: `#US-China trade`, `#export controls`, `#semiconductors`, `#trade policy`, `#technology policy`

---
{% endraw %}
