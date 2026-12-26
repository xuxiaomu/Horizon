---
layout: default
title: "Horizon Summary: 2026-12-26 (ZH)"
date: 2026-12-26
lang: zh
---

{% raw %}
> 从 59 条内容中筛选出 8 条重要资讯。

---

**科技新闻**
1. [vLLM v0.36.0 新增多模型与多硬件后端](#item-tech-news-1) ⭐️ 8.0/10
2. [Freenet 1.0 发布：Rust 与 WebAssembly 重写版](#item-tech-news-2) ⭐️ 7.0/10
3. [《Grug Brained Developer》旧文重登 Hacker News](#item-tech-news-3) ⭐️ 7.0/10
4. [John Baez 提出“后千禧年问题”第一篇](#item-tech-news-4) ⭐️ 7.0/10
5. [荷兰法院下令 Meta 立即停售 AI 智能眼镜](#item-tech-news-5) ⭐️ 7.0/10
6. [阿里研究：AI 代理难以根据会议视频完成文件编辑](#item-tech-news-6) ⭐️ 7.0/10
7. [谷歌 DeepMind MultiVerse 基准：最强智能体成功率约 70%](#item-tech-news-7) ⭐️ 7.0/10

**财经新闻**
1. [美中延长贸易休战，特朗普将让芯片出口管制成为法律](#item-finance-news-1) ⭐️ 7.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [vLLM v0.36.0 新增多模型与多硬件后端](https://github.com/vllm-project/vllm/releases/tag/v0.36.0) ⭐️ 8.0/10

vLLM 发布 v0.36.0，包含 1,055 次提交和 427 名贡献者，新增 Qwen4 MoE、Molmo3、SigLIP2 NaFlex、Cohere Transcribe 2.0 等模型与多模态支持，并将 Qwen4 MoE 覆盖到 NVIDIA、AMD ROCm 和 Intel XPU。该版本在 Hopper SM90 上通过 FlashAttention 4 支持原生 FP8-KV 注意力，引入用于全注意力的 NVFP4 KV cache 与滑动窗口层的 FP8 组合、CAKE 注意力后端，并在 Rust 前端加入 Anthropic \`/v1/messages\` 等接口。官方提供 CUDA 13.2、ROCm 10.1、XPU 和 CPU 的 wheel 与 Docker 镜像，发布说明还列出 NVIDIA 与 ROCm 的多种性能优化。其中如 GLM-5.3-Flash 在 Hopper 上 E2E 吞吐提升 11.8–12.0% 等数字属于项目方给出的基准结果，而非独立验证。

github · khluu · 12月25日 10:21

**「背景」** vLLM 是开源大模型推理引擎，注意力后端与 KV cache 实现直接关系到显存占用、解码吞吐和可支持模型范围。此次发布延续了为 CUDA、ROCm、XPU 和 CPU 分别提供 wheel 与 Docker 镜像的交付方式。

**「影响」** 在 NVIDIA Hopper 上部署长上下文或大 KV cache 服务的团队可评估启用原生 FP8-KV 注意力路径，但需确认模型和注意力后端兼容；ROCm 10.1 环境则应匹配升级后的 PyTorch 2.14 与 AITER v0.1.31.post1 镜像并回归测试。

**标签**: `#vllm`, `#llm-inference`, `#kv-cache`, `#gpu-kernels`, `#release-notes`

---

<a id="item-tech-news-2"></a>
### [Freenet 1.0 发布：Rust 与 WebAssembly 重写版](https://freenet.org/about/news/freenet-1-0/) ⭐️ 7.0/10

Freenet 1.0 正式发布，这是去中心化匿名网络项目 Freenet 的 Rust 与 WebAssembly 重写版本。此次发布在 Hacker News 上引发大量讨论，焦点集中在它的架构、匿名性模型与安装行为。提供的材料中没有附带的官方发布说明、性能数据或支持平台清单，因此这些细节目前无法独立核实。

hackernews · theanonymousone · 12月25日 18:01 · [社区讨论](https://news.ycombinator.com/item?id=51052051)

**「背景」** 这个名字曾属于另一个项目：原名 Freenet 的 Java 实现于 2023 年改名为 Hyphanet，此前名为 Locutus 的独立项目则接管了 Freenet 这一名称，而 Freenet 1.0 是由创始人 Ian Clarke 推出的从零开始的 Rust 与 WebAssembly 重设计。

**「影响」** 一位评论者报告，在 macOS 上执行 \`freenet service uninstall\` 并关闭应用后，节点服务仍在运行，且留下了归属 root 的符号链接需要手动删除；想试用的人应在安装前确认能彻底停用并清理相关服务与文件。

**「社区讨论」** 有评论者认为，如果 Freenet 不能提供强匿名性，它相对于所运行的互联网就几乎没有独特价值，而匿名性同时支撑违法内容与真正的言论自由。另有评论者澄清，今天的 Freenet 与 2000 年代初的旧 Freenet 并非同一实现（旧版用 Java、新版是 Rust 重写），并有人指出各 WebAssembly 平台各自定制的 ABI 增加了工具链支持的难度。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Hyphanet">Hyphanet - Wikipedia</a></li>
<li><a href="https://codesource.io/blog/freenet-1-0-architecture-rust-wasm-contracts-p2p-state">Freenet 1.0 Architecture: Rust, Wasm Contracts, and P2p State</a></li>

</ul>
</details>

**标签**: `#freenet`, `#decentralization`, `#anonymity`, `#rust`, `#webassembly`

---

<a id="item-tech-news-3"></a>
### [《Grug Brained Developer》旧文重登 Hacker News](https://grugbrain.dev/) ⭐️ 7.0/10

2022 年发表的编程随笔《The Grug Brained Developer》在 Hacker News 上再次被分享并引发讨论；这不是新版本发布，也没有新增技术内容。文章以“grug 脑开发者”的原始人式口吻，主张把复杂性视为软件开发的主要敌人，并给出保持简单的经验法则。此次讨论集中在这些建议如何帮助开发者管理代码复杂性，以及“复杂性”本身应如何定义。

hackernews · tosh · 12月25日 13:35 · [社区讨论](https://news.ycombinator.com/item?id=51049398)

**「背景」** 该网站将这篇文章介绍为一位自称“并不聪明”的资深开发者，用短小、易读且幽默的页面汇总多年编程教训，主要面向年轻开发者。文章借助“grug 脑开发者”这个拟人角色来呈现经验，这也是它易于传播和反复被分享的呈现方式。

**「讨论」** 多位评论者赞同文章的核心主张：vanyle 认为这是初级程序员入职时首先该读的文章，sean\_the\_geek 则强调写代码时要考虑五年后接手维护的人。vnorilo 对“复杂性”的来源提出异议，认为许多意大利面式代码库恰恰来自过多彼此叠加的简单增量修改，以及抽象和架构不足，而非抽象过多。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://grugbrain.dev/">The Grug Brained Developer</a></li>

</ul>
</details>

**标签**: `#software-engineering`, `#complexity`, `#programming-culture`, `#maintainability`, `#hacker-news`

---

<a id="item-tech-news-4"></a>
### [John Baez 提出“后千禧年问题”第一篇](https://johncarlosbaez.wordpress.com/2026/12/25/post-millennium-problem-1/) ⭐️ 7.0/10

John Baez 于 12 月 25 日发布博文《Post-Millennium Problem 1》，提出“后千禧年问题”系列的首篇。文章面向数学研究者，在 AI 快速推进数学结果的背景下，倡议提出新的问题、猜想与研究议程，而不是把千禧年问题本身当作终点。这是一份议程设定性提案，并未宣布解决具体数学问题；所提问题的难度与意义仍在讨论中。

hackernews · lokicik · 12月25日 14:11 · [社区讨论](https://news.ycombinator.com/item?id=51049767)

**「背景」** 黎曼猜想属于希尔伯特第八问题，也是克莱数学研究所的千禧年大奖难题之一，长期吸引大量证明尝试。Baez 在文中说明，该系列的前三个“后千禧年问题”旨在厘清黎曼猜想、Birch and Swinnerton-Dyer 猜想和霍奇猜想之间的紧密联系，并首先从黎曼猜想开始讨论。

**「社区讨论」** 评论区的核心分歧在于“后千禧年问题”应如何适应 AI 时代：bawolff 认为千禧年问题的意义正在于长期让人卡住，继任问题应聚焦 AI 进展下仍未解决者，而非最近已解问题的延伸；jesuslop 则赞成 Baez 面对前沿实验室的大量成果，以新问题、新猜想重新组织研究议程。317070 还质疑首个问题不够难，直觉上认为到 2027 年并非不可企及，但这只是其个人判断。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Riemann_hypothesis">Riemann hypothesis - Wikipedia</a></li>
<li><a href="https://johncarlosbaez.wordpress.com/2026/12/25/post-millennium-problem-1/">Post-Millennium Problem 1 | Azimuth</a></li>

</ul>
</details>

**标签**: `#mathematics`, `#AI research`, `#research agenda`, `#expert commentary`, `#Hacker News`

---

<a id="item-tech-news-5"></a>
### [荷兰法院下令 Meta 立即停售 AI 智能眼镜](https://the-decoder.com/dutch-court-orders-meta-to-stop-selling-its-ai-smart-glasses-immediately/) ⭐️ 7.0/10

荷兰一家法院裁定，Meta 必须立即停止销售其 AI 智能眼镜，并被禁止为 AI 训练处理录音，因为法院认定其做法违反 GDPR。法院还指出，眼镜的隐蔽设计使人们更容易在不知情的情况下被拍摄；Meta 若不遵守裁决，最高将面临 1000 万欧元罚款。

rss · The Decoder · 12月25日 14:43

**「背景」** GDPR 是欧盟的数据保护法规，对个人数据的收集、保存和使用设定了合法性要求。据 NL Times 报道，阿姆斯特丹地区法院在周四就两起针对 Meta 的诉讼作出裁决，认定其智能眼镜相关做法违反该法规。

**「影响」** 据 Engadget 和 NL Times 报道，该禁令针对荷兰境内的销售以及荷兰居民的录音，并未显示复盖整个欧盟。因此，Meta 在荷兰的零售销售和来自荷兰居民的 AI 训练数据来源同时受到限制。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://nltimes.nl/2026/12/24/meta-barred-selling-smart-glasses-netherlands-privacy-risks">Meta barred from selling smart glasses in Netherlands... | NL Times</a></li>
<li><a href="https://www.cbc.ca/news/business/dutch-court-bans-meta-glasses-9.7474401">Dutch court bans sale of Meta glasses in the Netherlands over...</a></li>
<li><a href="https://www.engadget.com/2356193/the-netherlands-bans-sales-of-metas-smart-glasses-over-privacy-concerns/">The Netherlands Bans Sales Of Meta &#x27;s Smart Glasses Over Privacy...</a></li>
<li><a href="https://nltimes.nl/2026/12/24/meta-barred-selling-smart-glasses-netherlands-privacy-risks">Meta barred from selling smart glasses in Netherlands ... | NL Times</a></li>

</ul>
</details>

**标签**: `#AI smart glasses`, `#GDPR`, `#privacy`, `#Meta`, `#AI regulation`

---

<a id="item-tech-news-6"></a>
### [阿里研究：AI 代理难以根据会议视频完成文件编辑](https://the-decoder.com/ai-agents-still-struggle-to-turn-meeting-videos-into-finished-file-edits-study-shows/) ⭐️ 7.0/10

阿里巴巴的研究人员用 Omni-CoWork 基准测试 AI 代理能否观看会议视频，并自行把参与者在讨论中提出的修改落实到文件上。结果显示，表现最好的模型也几乎每次都失败，而人类完成了大部分任务，研究人员据此认为 AI 代理距离在日常办公中可靠使用仍相去甚远。该报道仅为简要摘要，未给出参与测试的模型名称、具体成功率数字或基准方法细节。

rss · The Decoder · 12月25日 10:15

**「背景」** 这类任务要求代理同时理解会议视频中的讨论、推断需要改动哪些文件，并通过工具完成实际的编辑操作，属于端到端的长链路办公自动化。已有多个基准从“组织内的数字员工”角度评估代理，如 ORGWorld、SWE-CoWork 和 BizAgentBench 等，分别涉及协作、写作与长周期业务任务；Omni-CoWork 把评测场景换成了从会议视频到文件修改。

**「实际影响」** 对希望把会议跟进工作自动化的团队而言，这一结果表明代理输出仍需人工核对：在无人检查的情况下，不应把会议结论直接交给代理落到共享文档上，因为代理很可能漏改或改错文件。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://huggingface.co/papers/2612.04464">Paper page - ORGWorld: Benchmarking AI Agents as Collaborative...</a></li>

</ul>
</details>

**标签**: `#AI agents`, `#benchmarks`, `#multimodal models`, `#office automation`, `#research`

---

<a id="item-tech-news-7"></a>
### [谷歌 DeepMind MultiVerse 基准：最强智能体成功率约 70%](https://the-decoder.com/even-top-ai-agents-still-miss-nearly-a-third-of-everyday-tasks-new-google-deepmind-benchmark-finds/) ⭐️ 7.0/10

Google DeepMind 发布 MultiVerse 基准，在 35 个模拟工作服务中测试 12 个 AI 模型，结果显示表现最好的 GPT-6 Astra 成功率约为 70%。这些任务涉及 Gmail、Slack 等日常工具，而近 30% 的失败尝试源于智能体没有向用户询问缺失信息。该结果是 DeepMind 自行公布的基准结论，所给材料未提供可独立复核的逐模型数据或完整测试方法。

rss · The Decoder · 12月25日 08:00

**「背景」** 根据 MultiVerse 项目资料，该基准在自包含沙箱中模拟 Gmail、Slack、WhatsApp、Instagram、Spotify 等 35 个服务，提供超过 800 个工具，并在多种运行配置下评估多轮请求和行为指令。这意味着它不只考察工具调用是否正确，也考察智能体在用户信息不充分时是否会继续追问。

**「影响」** 对部署这类智能体的团队而言，这一结果指出了具体的测试与设计要求：不能只衡量工具调用是否正确，还应测试智能体在信息缺失时能否主动向用户澄清，因为近三成失败与此直接相关。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://github.com/google-deepmind/MultiVerse">GitHub - google - deepmind / MultiVerse : MultiVerse : A Trustworthy...</a></li>
<li><a href="https://paperswithcode.co/paper/2611.37957">MultiVerse : A Trustworthy Tool-Use Benchmark ... | Papers with Code</a></li>

</ul>
</details>

**标签**: `#AI agents`, `#benchmarking`, `#Google DeepMind`, `#tool use`, `#agent evaluation`

---

## 财经新闻

<a id="item-finance-news-1"></a>
### [美中延长贸易休战，特朗普将让芯片出口管制成为法律](https://news.google.com/rss/articles/CBMimgFBVV95cUxNTnNGVFJHVUh6aldPOUpTN3ZxblNqcFA1ajAtQVpXRmlUWWFjTnJNZmpVWnBUNjBMR3M0RFdoX0dKY1RIN1BHcG5Pa1FwYUxHNXhqMlc0RGpjTmxJcXpGQVNQMU1kcnhFZ3g1WVlaVTNlRmxZU3pYZU4zdmEyQ1pVb3N4eG5GY1pHSVVuVUNETDNfT2h3M1U2Q05B?oc=5) ⭐️ 7.0/10

美国和中国延长了贸易休战，同时美国总统特朗普表示，他将让限制计算机芯片出口的管制措施成为法律。

google\_news · El Dorado News-Times · 12月26日 02:00

**「背景」** 美国财政部长贝森特称此次休战延长六个月；与此同时，国会于 12 月 21 日通过一项法案，把限制中国等受武器禁运国家获取先进人工智能芯片的出口管制写入法律并扩大范围，特朗普于 12 月 24 日表示将签署该法案，北京方面则警告会采取反制。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.cnbc.com/2026/12/23/trump-china-trade-truce-extension-bessent-greer.html">Trump ’ s U . S .- China trade truce extended by six months, Bessent says</a></li>
<li><a href="https://www.reuters.com/world/trump-sign-chip-export-controls-into-law-soon-nbc-news-reports-2026-12-24/">Trump to sign bill restricting China&#x27;s access to AI chips ...</a></li>
<li><a href="https://www.sidley.com/en/insights/newsupdates/2026/12/congress-passes-new-ai-chip-export-controls-five-key-takeaways">Congress Passes New AI Chip Export Controls: Five Key ...</a></li>

</ul>
</details>

**标签**: `#US-China trade`, `#export controls`, `#semiconductors`, `#trade policy`, `#technology policy`

---
{% endraw %}
