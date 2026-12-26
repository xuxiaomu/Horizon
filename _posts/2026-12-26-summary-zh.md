---
layout: default
title: "Horizon Summary: 2026-12-26 (ZH)"
date: 2026-12-26
lang: zh
---

{% raw %}
> 从 67 条内容中筛选出 21 条重要资讯。

---

**科技新闻**
1. [Project Cale 从 Qwen 35B 模型剪出约 3B 推理核心](#item-tech-news-1) ⭐️ 8.0/10
2. [荷兰法院下令 Meta 立即停售 AI 智能眼镜](#item-tech-news-2) ⭐️ 8.0/10
3. [Freenet 1.0 发布，带来 Rust 重写后继版本](#item-tech-news-3) ⭐️ 7.0/10
4. [随笔《End of an Era》引发 AI 时代手工编程之争](#item-tech-news-4) ⭐️ 6.0/10
5. [构建 Ruby 编译器的经历与 AI 编程反思](#item-tech-news-5) ⭐️ 6.0/10
6. [程序员应尝试的挑战性项目（2019）重新引发讨论](#item-tech-news-6) ⭐️ 6.0/10
7. [《Post-Millennium Problem 1》：AI 之后的新数学问题](#item-tech-news-7) ⭐️ 6.0/10

**国内外重要新闻**
1. [中国警告美国芯片法案或引发全球经济混乱](#item-world-news-1) ⭐️ 5.0/10
2. [日本寻求开发南鸟岛附近稀土资源](#item-world-news-2) ⭐️ 5.0/10
3. [Meta 拟就荷兰智能眼镜销售禁令提出上诉](#item-world-news-3) ⭐️ 4.0/10
4. [奥尔特曼警告人工智能处于转折点](#item-world-news-4) ⭐️ 3.0/10
5. [保留标签、尽快出手：专家给出转卖不合心意圣诞礼物的建议](#item-world-news-5) ⭐️ 2.0/10
6. [BBC 采访三位汽车后备箱集市专家，讨论网红与年轻二手买家](#item-world-news-6) ⭐️ 2.0/10
7. [GameGPU 称美国对 NVIDIA 的出口限制为 Intel 打开 220 亿美元市场，未给出依据](#item-world-news-7) ⭐️ 2.0/10

**GitHub AI 开源热榜**
1. [Anthropic 官方 Claude Code GitHub Action 仓库当日新增 251 star](#item-github-ai-1) ⭐️ 8.0/10
2. [MinerU：把 PDF 与 Office 文档转换成大模型可读文本的开源工具](#item-github-ai-2) ⭐️ 8.0/10
3. [DeepSeek 开源分布式文件系统 3FS，面向 AI 训练与推理](#item-github-ai-3) ⭐️ 8.0/10
4. [NVIDIA 的开源大模型漏洞扫描器 garak 本周新增 2,675 个 star](#item-github-ai-4) ⭐️ 8.0/10
5. [实时换脸项目 Deep-Live-Cam 本周新增 2,749 个 star](#item-github-ai-5) ⭐️ 8.0/10
6. [MLflow 进入 GitHub 周榜：总 star 30,471，本周新增 934](#item-github-ai-6) ⭐️ 8.0/10
7. [阿里巴巴开源代码审查工具 open-code-review](#item-github-ai-7) ⭐️ 7.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [Project Cale 从 Qwen 35B 模型剪出约 3B 推理核心](https://the-decoder.com/researchers-strip-97-of-neurons-from-alibabas-qwen-model-and-find-its-reasoning-core-still-intact/) ⭐️ 8.0/10

Project Cale 表示，他们已在不重新训练的情况下，从阿里巴巴 35B 参数 Qwen 模型（一个 MoE 模型）中剪枝得到约 3B 参数的“推理核心”：在移除 97% 的 MoE 神经元后，模型仍能解逻辑题和调用工具，但事实性知识丢失。开发者希望借此使这类模型能在笔记本和手机等本地设备上运行。该报道对剪枝方法、评测方式和对照基线的细节披露有限，结果也尚无独立验证。

rss · The Decoder · 12月26日 08:00

**「背景」** 稀疏混合专家（MoE）模型对每个输入只激活部分专家，因此大量参数对特定任务未必关键，这为直接删除神经元的结构化剪枝留出了空间。Project Cale 的做法就是利用这种冗余，在不重训的前提下把一个 35B 模型压缩到约 3B。

**「影响」** 对想本地部署的开发者而言，这个约 3B 的推理核心可以作为逻辑推理和工具调用的组件运行在端侧，但事实性知识已丢失，因此它不适合充当通用知识问答模型；如果需要事实知识，仍需依赖原模型或外部检索。

**标签**: `#model compression`, `#sparse MoE pruning`, `#reasoning`, `#local AI`, `#Qwen`

---

<a id="item-tech-news-2"></a>
### [荷兰法院下令 Meta 立即停售 AI 智能眼镜](https://the-decoder.com/dutch-court-orders-meta-to-stop-selling-its-ai-smart-glasses-immediately/) ⭐️ 8.0/10

荷兰一家法院已命令 Meta 立即停止销售其 AI 智能眼镜，并禁止其处理录音用于 AI 训练。法院认定，这些眼镜的隐蔽设计使人更容易在不知情的情况下被拍摄，且 Meta 违反了《通用数据保护条例》（GDPR）。若不遵守命令，Meta 面临最高 1000 万欧元的罚款；该报道仅为简讯，未提供完整裁决。

rss · The Decoder · 12月25日 14:43

**「背景」** Meta 的 AI 智能眼镜是带摄像头和 AI 功能的可穿戴设备，而 GDPR 要求处理个人数据具备合法依据并保障数据主体的权利。

**「影响」** 对已购买这些眼镜的用户而言，现有设备的功能是否受影响尚不明确：报道只提到销售禁令和禁止将录音用于 AI 训练，没有说明命令是否要求召回或停用已售产品。

**标签**: `#AI wearables`, `#GDPR`, `#privacy regulation`, `#Meta`, `#smart glasses`

---

<a id="item-tech-news-3"></a>
### [Freenet 1.0 发布，带来 Rust 重写后继版本](https://freenet.org/about/news/freenet-1-0/) ⭐️ 7.0/10

Freenet 1.0 已发布，是长期运行的 Freenet/Hyphanet 项目谱系中的 Rust 重写后继版本。对关注去中心化网络和隐私工具的用户与开发者而言，这提供了一个以 Rust 重写的新实现，而旧版为 Java 实现。当前材料未提供 1.0 的具体功能、性能或可用性数据。

hackernews · theanonymousone · 12月25日 18:01 · [社区讨论](https://news.ycombinator.com/item?id=51052051)

**「背景」** 据社区评论，Freenet 并非全新项目：其早期版本在 2000 年代初已存在，旧 Java 实现数年前更名为 Hyphanet，另一项目 Locutus 随后采用了 Freenet 名称。评论还称，旧新实现最终做同类事情，但新版改用 Rust 重写。

**「影响」** 潜在试用者需要把安装后的清理行为纳入评估：一名评论者报告，在 macOS 上卸载服务并关闭应用后相关进程仍在运行，且留下需手动删除的 root 所有符号链接。

**「社区讨论」** 关于匿名性，一名评论者认为若 Freenet 不能提供强匿名性，它相对所依赖的互联网就缺少独特价值；另一名评论者则指出，相关讨论常把内容消费者匿名、内容创作者匿名、隐私和持久化假名身份混为一谈。这些是社区中的个人观点，而非已获证实的结论。

**标签**: `#freenet`, `#decentralized networking`, `#privacy`, `#rust`, `#open source`

---

<a id="item-tech-news-4"></a>
### [随笔《End of an Era》引发 AI 时代手工编程之争](https://www.highcaffeinecontent.com/blog/20261224-End-Of-An-Era) ⭐️ 6.0/10

题为《End of an Era》的随笔在 Hacker News 引发讨论，作者感叹 AI 工具正在终结手工编写软件与游戏开发的时代；由于条目未提供正文，其具体论点和证据无法核实。讨论集中在 AI 辅助编码对技艺、生产率和内容质量的影响，该帖获得 536 分和 476 条评论。目前可确认的是一篇观点文章及其引发的社区争论，而非具体技术发布、性能数据或独立测量结果。

hackernews · czottmann · 12月25日 21:29 · [社区讨论](https://news.ycombinator.com/item?id=51054158)

**「背景」** AI 编程助手已经可以根据自然语言提示生成代码和游戏原型。评论中提到的 WebGL2、浏览器页面重载与 Playwright 自动化，代表了一种把生成、运行和测试压缩进快速迭代循环的做法。

**「影响」** 如果团队按评论所说以每天多个原型的速度使用 AI 生成游戏，人工代码审查和试玩验证会成为实际瓶颈，否则可能产出只适合截图展示、玩法单薄的作品。

**「社区讨论」** 评论区出现明显分歧：有评论者称 WebGL2 浏览器与 Playwright 的快速迭代循环会让传统游戏引擎过时，并称使用 astra 可通过单条提示获得 HDRP 级光照，这属于个人经验且带有推广口吻；另有评论者强调手工编码的乐趣，并质疑每天产出多个游戏的质量与可审查性，担心只做出适合截图的空壳。

**标签**: `#AI-assisted coding`, `#software engineering culture`, `#game development`, `#industry commentary`, `#Hacker News discussion`

---

<a id="item-tech-news-5"></a>
### [构建 Ruby 编译器的经历与 AI 编程反思](https://mpov.timmorgan.org/i-built-a-ruby-compiler-part-2/) ⭐️ 6.0/10

一位开发者发布了《我写了一个 Ruby 编译器》系列的第二部分，回顾自己借助 AI 辅助构建 Ruby 编译器的过程，并反思这对编程身份认同的影响。现有材料没有给出编译器实现细节或可核验的性能数据，文章在 Hacker News 上的讨论主要围绕 AI 辅助编程的体验，以及是否应与 TruffleRuby 进行基准比较展开。

hackernews · azhenley · 12月25日 20:05 · [社区讨论](https://news.ycombinator.com/item?id=51053272)

**「背景」** 这是该系列的第二部分，属于个人项目写作，而非编译器新版本发布。Ruby 是动态类型语言，为其实现编译器需要处理运行时类型和动态行为，因此这类项目通常更强调实现取舍与经验分享。

**「社区讨论」** 多位评论者表示文章引起共鸣，有人称自己已不再手写代码、项目反而变得更好，也有人认为放下对亲自写代码的执念很难；另有读者希望作者补充与 TruffleRuby 的基准测试对比。

**标签**: `#ruby`, `#compilers`, `#ai-assisted-coding`, `#programming-languages`, `#developer-experience`

---

<a id="item-tech-news-6"></a>
### [程序员应尝试的挑战性项目（2019）重新引发讨论](https://austinhenley.com/blog/challengingprojects.html) ⭐️ 6.0/10

Austin Henley 于 2019 年发表的《Challenging projects every programmer should try》近日在 Hacker News 上重新引发讨论；这是一篇推荐挑战性编程练习的旧文，并非新发布的技术成果。现有材料未包含原文正文，讨论主要集中在解释器、编译器和 CPU 模拟器，面向寻找练手项目的开发者。

hackernews · azhenley · 12月25日 18:26 · [社区讨论](https://news.ycombinator.com/item?id=51052301)

**「背景」** 从零实现解释器、编译器或 CPU 模拟器，通常要求把语言语义、指令集、寄存器、内存管理和调试等概念变成可运行代码。这类练习强调的是理解系统内部如何工作，而不只是调用现成库完成应用功能。

**「社区讨论」** 有评论者建议从 6502 CPU 模拟器入手，认为它能迫使开发者理解操作码、寄存器、标志位和寻址模式；也有人表示，解释器项目中最吸引自己的并非词法分析、语法分析等环节，而是闭包、垃圾回收和类型检查器。另一名评论者称，自己用与所参考书籍不同的语言写了约 3000 行解释器，并能解释设计取舍，这段作品帮助其在 2020 年疫情衰退期获得软件工程职业机会。

**标签**: `#programming education`, `#side projects`, `#compilers`, `#emulators`, `#developer skills`

---

<a id="item-tech-news-7"></a>
### [《Post-Millennium Problem 1》：AI 之后的新数学问题](https://johncarlosbaez.wordpress.com/2026/12/25/post-millennium-problem-1/) ⭐️ 6.0/10

John Baez 的博客文章《Post-Millennium Problem 1》提出“后千禧年问题”的设想，试图在 AI 进展开始改变千禧年问题研究格局后，为数学界寻找新一代核心问题。就所给材料看，这篇内容主要是议程框架和讨论，并未呈现具体技术结果或解答；讨论集中在后继问题应有多难，以及黎曼猜想等对象是否应被重新理解为新起点。

hackernews · lokicik · 12月25日 14:11 · [社区讨论](https://news.ycombinator.com/item?id=51049767)

**「背景」** 千禧年大奖难题是 2000 年克雷数学研究所公布的七道数学难题，长期被视作数学中最难攻克的开放问题。随着 AI 工具开始介入高难度数学研究，关于这份问题清单是否仍足以定义“真正未解”的争论随之出现。

**「影响」** 对数学研究者而言，这篇博文的价值在于提出议程而非交付结果：评论中有人强调，后继问题应针对即便有 AI 辅助、学界仍认为难以攻克的障碍，而不是简单延伸近期取得进展的题目。

**「社区讨论」** 评论者 bawolff 质疑框架，认为千禧年问题的意义正在于人类长期被卡住，而 AI 出现后它们正接连松动，所以后继问题应针对即便有 AI 仍难以攻克的障碍；jesuslop 赞同 Baez 在大量结果涌现后提出新问题，immmmmm 则称黎曼猜想更像新起点而非终点。另有评论者 317070 认为这个具体问题可能还不够难，按 AI 的指数式增强或可在 2027 年触及，并猜测其背后或许存在关于动机（motifs）的更高层命题。

**标签**: `#mathematics`, `#AI for math`, `#Millennium Prize Problems`, `#research agenda`, `#Hacker News`

---

## 国内外重要新闻

<a id="item-world-news-1"></a>
### [中国警告美国芯片法案或引发全球经济混乱](https://www.bbc.co.uk/news/articles/c9x22ny8pjpno?at_medium=RSS&amp;at_campaign=rss) ⭐️ 5.0/10

12 月 25 日，中国警告称，美国一项芯片法案可能引发全球经济混乱；特朗普承认该法“很可能引发大规模贸易战，甚至更糟”。

rss · BBC Business · 12月25日 14:01

**「背景」** 美中曾在 2025 年因关税争端接近全面贸易战，随后达成协议；这项新法案限制向中国出售人工智能芯片，美国国会本周早些时候通过，特朗普周四晚间表示会签署。中国驻美使馆称，若法案成法，国际供应链将出现“大规模中断和混乱”，并警告将采取“坚决反制措施”。

**「影响」** 中国约占全球稀土精炼产能的 90%；路透社报道，中国可能以全面出口禁令反制，使美国无法获得稀土或含稀土的芯片制造设备，分析预计芯片供应紧张将在 2027 年加剧。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.bbc.co.uk/news/articles/c9x22ny8pjpno">China warns of global economic chaos over US chip law - BBC News</a></li>
<li><a href="https://www.aljazeera.com/economy/2026/12/25/supply-chain-chaos-china-warns-us-against-signing-export-bill">Supply chain ‘ chaos ’: China warns US against signing... | Al Jazeera</a></li>
<li><a href="https://www.telegraph.co.uk/us/politics/2026/12/25/china-warns-us-chip-law-will-cause-global-economic-chaos/">China warns US chip law will cause ‘global economic chaos’</a></li>
<li><a href="https://www.bbc.com/news/articles/c9x22ny8pjpno">China warns of global economic chaos over US chip law</a></li>
<li><a href="https://arstechnica.com/tech-policy/2026/12/chip-crunch-expected-to-worsen-in-2027-as-trump-warns-of-large-scale-trade-war/">Chip crunch expected to worsen in 2027 as Trump... - Ars Technica</a></li>

</ul>
</details>

**标签**: `#US-China relations`, `#semiconductor policy`, `#trade tensions`, `#global economy`

---

<a id="item-world-news-2"></a>
### [日本寻求开发南鸟岛附近稀土资源](https://news.google.com/rss/articles/CBMidkFVX3lxTE9yR3VRak9ZZFdKZ0FxZEcteGxfMlJzSDB5cjl5YUdDMXAxZnY0blhQLWVxamNRdFBWRHFGbk5PdnAtOUNRMXc3TmVwMlQ4cWJfT21zbUsteDhhd3pZeHJZSEs5OV9tNm5kYTUyOUY5Szd3SGVPaUE?oc=5) ⭐️ 5.0/10

据《台北时报》报道，日本正寻求开发南鸟岛（Minamitori Island）附近的稀土矿床。该报道未披露具体的投资规模或时间表。

google\_news · Taipei Times · 12月25日 16:00

**「背景」** 南鸟岛位于太平洋，是日本最东端的岛屿，附近海域已探明稀土矿床。据共同社报道，日本政府正考虑自 2027 财年起在五年内投入约 3000 亿日元（约 19 亿美元），以加快该海域的稀土开发。

**「影响」** 《台北时报》的报道称，日本计划五年内投入 3700 亿日元（约 22.9 亿美元），目标是从 2031 财年起实现商业化生产，以减轻对中国关键矿产供应的依赖；一项对当地海底泥的分析发现，中重稀土约占稀土总含量的 54%。国际战略研究所指出，日本虽在努力降低对华依赖，中国在成本上仍具明显优势。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Minamitorishima">Minamitorishima - Wikipedia</a></li>
<li><a href="https://mainichi.jp/english/articles/20261203/p2g/00m/0na/034000c">Japan mulls 300 bil. yen for rare earth development off ...</a></li>
<li><a href="https://sj.jst.go.jp/news/202612/n1210-01n.html">Japan mulls 300 bil. yen for rare earth development off ...</a></li>
<li><a href="https://www.iiss.org/online-analysis/online-analysis/2026/02/japans-economic-statecraft-of-rare-earths/">Japan’s economic statecraft of rare earths - iiss.org</a></li>
<li><a href="https://www.taipeitimes.com/News/biz/archives/2026/12/26/2003870098">Japan seeks to tap rare earths near Minamitori Island</a></li>
<li><a href="https://www.japantimes.co.jp/business/2026/07/25/economy/japan-rare-earths-mud-minamitorishima/">Japan identifies large share of rare earths in deep-sea mud ...</a></li>

</ul>
</details>

**标签**: `#Japan`, `#rare earths`, `#critical minerals`, `#resource security`, `#supply chains`

---

<a id="item-world-news-3"></a>
### [Meta 拟就荷兰智能眼镜销售禁令提出上诉](https://news.google.com/rss/articles/CBMidkFVX3lxTE5hNjNFbXRjQjg2Q0x5OG9mWWZZRTJ0WDBOa2k1YUxCWFZEb2d0RWcxd2JOUFAyTW1ZMk5YbFU1RUsxTDk2XzFEb0NVVEZSOGdUWi1lcHNHTUdUMFpKVDBZeURiak1NLW94TDhQUzZVci1LcU40SFE?oc=5) ⭐️ 4.0/10

据《台北时报》一则标题报道，Meta 计划就荷兰针对智能眼镜的销售禁令提出上诉。报道未说明禁令由哪一机构作出、依据何种理由、何时生效，以及适用于哪些产品。

google\_news · Taipei Times · 12月25日 16:00

**「背景」** 目前只有这则标题，未提及荷兰主管机构、Meta 的回应，也未说明该禁令是否涉及其他厂商。

**标签**: `#Meta`, `#smart glasses`, `#Netherlands`, `#tech regulation`, `#appeal`

---

<a id="item-world-news-4"></a>
### [奥尔特曼警告人工智能处于转折点](https://news.google.com/rss/articles/CBMidkFVX3lxTE9kb0paWjNiSWhnQWhyTUZmTGpaUTJkX2VNWndxUW05bHRUdkR1ZFRfTVdpNlU1Y2xnSFF3NUxkSmJudTNjSl9waVQwSWFrazNGT1dmSWtqUU1UMWVIWGVUaUpzTGRXeUxtS3ZMdmJoZHo4NTJYSkE?oc=5) ⭐️ 3.0/10

《台北时报》刊文称，OpenAI 首席执行官萨姆·奥尔特曼警告说，人工智能正处于转折点。该报道未披露他警告的具体内容，也未说明发言场合和背景。

google\_news · Taipei Times · 12月25日 16:00

**「背景」** 据《台北时报》报道，奥尔特曼再次呼吁美国联邦政府对人工智能行业实行更全面的监管；他在社交媒体发文称，这项技术如今已在部分关键领域超越人类表现。报道没有给出他所参照的具体基准或领域。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.taipeitimes.com/News/biz/archives/2026/12/26/2003870099">AI at a turning point, Altman warns - Taipei Times</a></li>

</ul>
</details>

**标签**: `#人工智能`, `#Sam Altman`, `#科技行业`, `#AI治理`, `#低信息量`

---

<a id="item-world-news-5"></a>
### [保留标签、尽快出手：专家给出转卖不合心意圣诞礼物的建议](https://www.bbc.co.uk/news/articles/c35y19vlx8vpo?at_medium=RSS&amp;at_campaign=rss) ⭐️ 2.0/10

BBC Business 于 12 月 26 日发布消费建议文章，介绍如何处理不想要的圣诞礼物：在二手或转售平台上出售是转赠、捐赠之外的另一种选择。专家建议保留完整标签并尽快上架，同时注意防范网络诈骗。

rss · BBC Business · 12月26日 09:50

**「背景」** 英国巴克莱银行的一项调查显示，约六分之一受访者计划转卖不想要的圣诞礼物；在 18 至 34 岁人群中，这一比例接近三成（29%），最常上架的物品是衣物鞋帽、儿童玩具和游戏以及美容产品。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.upday.com/uk/one-in-six-planning-to-resell-unwanted-christmas-gifts">One in six planning to ‘ resell unwanted Christmas gifts ’ - upday News</a></li>

</ul>
</details>

**标签**: `#consumer advice`, `#retail`, `#second-hand market`, `#personal finance`, `#low significance`

---

<a id="item-world-news-6"></a>
### [BBC 采访三位汽车后备箱集市专家，讨论网红与年轻二手买家](https://www.bbc.co.uk/news/articles/c6n9rnnzx3eeo?at_medium=RSS&amp;at_campaign=rss) ⭐️ 2.0/10

BBC 商业频道于本周六发布一篇报道，请三位汽车后备箱集市（car boot sale，即卖家在停车场或田野打开汽车后备箱售卖旧物的集市）专家解释年轻消费者为何可能转向二手淘货，并讨论网红在其中的作用。报道内容以专家解释和趋势推测为主，没有给出具体的销量、参与人数或政策变化。

rss · BBC Business · 12月26日 07:11

**「背景」** 汽车后备箱集市在英国长期被视为周末淘便宜货的消遣，如今被视为可能吸引更年轻一代购物者。据媒体报道转述 BBC 采访内容，拥有近 50 万 TikTok 粉丝的网红 Becky Chorlton 表示，社交媒体让“逛后备箱集市”变得时髦，年轻人则出于省钱和可持续的考虑寻找二手货。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.newsminimalist.com/articles/influencers-make-car-boot-sales-trendy-for-younger-shoppers-8dfa779f">Influencers make car boot sales trendy for younger shoppers</a></li>
<li><a href="https://egazette.ai/article/are-influencers-changing-the-way-we-see-car-boot-sales-8b0111">Are influencers changing the way we see car boot sales ...</a></li>

</ul>
</details>

**标签**: `#二手消费`, `#网红经济`, `#英国零售`, `#消费趋势`

---

<a id="item-world-news-7"></a>
### [GameGPU 称美国对 NVIDIA 的出口限制为 Intel 打开 220 亿美元市场，未给出依据](https://news.google.com/rss/articles/CBMizAFBVV95cUxOeEVBckhQLVA4cEVXUGJWLXNoRDhYbnpGZFRYdGkzRjRpLWNxUnJ5UlhWVXZwVWlJNVdrbE5tbXVyN2F2bDJPTThYSEViUHh2NnNHdlJIZkpWQ3Nrd0N3WVZqSGVGTFhqblFWZlJNamlyeE9KcjdvRFBfaWYzYlVIVXhMd1pvamtEcVFRZC1KbzJ4WFRTME5PaVU0eXdwc21GNEt5RkI5NXBBQkc5NHgzWFpiTTVzaE1ISFlfYmdoaUhhWHZ5R1Y2YzVGNTU?oc=5) ⭐️ 2.0/10

GameGPU 于 12 月 26 日发布标题，称美国对 NVIDIA 的出口限制为 Intel 打开了规模 220 亿美元的市场。该标题未说明这一数字的来源、计算基准，也没有点名分析师或引用任何文件。

google\_news · GameGPU · 12月26日 07:19

**「背景」** 标题中的美国对 NVIDIA 出口限制，指美国对先进人工智能芯片对华销售实施的管制。这一背景是标题所称“市场”的前提，但相比数字是否成立，它只是前提。

**「相关报道」** 有媒体报道称，Intel 获得了中国大型科技公司的人工智能芯片订单，这些买家所在的市场缺少算力供给和本土替代产品。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://finance.yahoo.com/technology/ai/articles/exclusive-intel-wins-major-china-063206159.html">Exclusive- Intel wins major China AI chip commitments as Nvidia falters</a></li>

</ul>
</details>

**标签**: `#export controls`, `#NVIDIA`, `#Intel`, `#semiconductors`, `#US-China technology`

---

## GitHub AI 开源热榜

<a id="item-github-ai-1"></a>
### [Anthropic 官方 Claude Code GitHub Action 仓库当日新增 251 star](https://github.com/anthropics/claude-code-action) ⭐️ 8.0/10

anthropics/claude-code-action 是 Anthropic 官方组织维护的 TypeScript 项目，把 Claude Code 接入 GitHub 工作流。该项目当日新增 251 star，总 star 数 10,856，登上 GitHub 日榜。所提供材料中没有版本发布或新增功能的信息。

github · anthropics · 12月26日 12:37

**「背景」** GitHub Action 是 GitHub 提供的自动化扩展机制，可在仓库事件触发时执行脚本；Claude Code 是 Anthropic 的编程工具。这个仓库属于把 Claude Code 接入代码托管自动化流程的集成工具。材料未说明它的具体功能范围、此前版本或近期变更。

**标签**: `#AI Agent`, `#GitHub Action`, `#Claude Code`, `#官方开源`, `#高热度`

---

<a id="item-github-ai-2"></a>
### [MinerU：把 PDF 与 Office 文档转换成大模型可读文本的开源工具](https://github.com/opendatalab/MinerU) ⭐️ 8.0/10

MinerU 是 OpenDataLab 维护的开源文档解析项目，用 Python 编写，将 PDF、Office 等格式复杂的文档转换成大模型可直接读取的 Markdown 或 JSON，供 RAG 与 Agent 流程使用。仓库总 star 数 85,829，当日新增 51，属于常态增长；当日没有新版本或新能力发布。

github · opendatalab · 12月26日 12:37

**「背景」** 这类工具处在数据准备环节：先把排版复杂的文档整理成模型能直接读取的文本，再交给后续检索或 Agent 流程。MinerU 以开源形式提供这一步，而非依赖语言模型直接转换。

**标签**: `#document-parsing`, `#PDF-to-Markdown`, `#RAG数据管线`, `#Agent工具`, `#Python`

---

<a id="item-github-ai-3"></a>
### [DeepSeek 开源分布式文件系统 3FS，面向 AI 训练与推理](https://github.com/deepseek-ai/3FS) ⭐️ 8.0/10

DeepSeek 在 GitHub 开源的 3FS 是一个用 C++ 编写的分布式文件系统，目标是应对 AI 训练和推理负载。该项目本周新增 2,137 star，总 star 达 12,845。

github · deepseek-ai · 12月26日 12:37

**「背景」** 分布式文件系统把多台机器上的存储组织成统一视图，让计算任务共享读写数据；3FS 在项目描述中定位为面向 AI 训练和推理场景的高性能方案。

**标签**: `#AI基础设施`, `#分布式文件系统`, `#C++`, `#高热度开源项目`

---

<a id="item-github-ai-4"></a>
### [NVIDIA 的开源大模型漏洞扫描器 garak 本周新增 2,675 个 star](https://github.com/NVIDIA/garak) ⭐️ 8.0/10

NVIDIA/garak 是一个用 Python 编写的大模型漏洞扫描器，用于检查大语言模型在安全方面的薄弱点，由 NVIDIA 维护并开源。该仓库目前累计约 1.33 万个 star，本周新增 2,675 个，增量约相当于累计总数的五分之一。

github · NVIDIA · 12月26日 12:37

**「背景」** 大模型安全测试通常需要在上线前系统地探测模型可能被绕过或滥用的地方，garak 就定位在这一类测试工具上，面向实际的安全扫描场景而非通用评测。材料中未给出具体版本、支持的模型范围或检测项目细节。

**标签**: `#LLM安全`, `#漏洞扫描`, `#开源工具`, `#Python`, `#NVIDIA`

---

<a id="item-github-ai-5"></a>
### [实时换脸项目 Deep-Live-Cam 本周新增 2,749 个 star](https://github.com/hacksider/Deep-Live-Cam) ⭐️ 8.0/10

hacksider/Deep-Live-Cam 是一个 Python 编写的开源换脸工具，仓库描述称仅用一张图片即可进行实时换脸，并一键生成视频形式的深伪内容。该项目总 star 数为 102,354，本周新增 2,749。

github · hacksider · 12月26日 12:37

**「背景」** 深伪（deepfake）指用算法替换影像中人脸等元素的技术；该项目面向视频画面，运行语言为 Python，仓库描述中强调单图片输入即可完成替换。所给材料未包含安装说明、近期发布版本或维护状态信息。

**标签**: `#AI视频`, `#人脸替换`, `#Deepfake`, `#Python`, `#开源工具`

---

<a id="item-github-ai-6"></a>
### [MLflow 进入 GitHub 周榜：总 star 30,471，本周新增 934](https://github.com/mlflow/mlflow) ⭐️ 8.0/10

MLflow 是 Python 编写的开源 AI 工程平台，用于对 Agent、LLM 和传统机器学习应用进行调试、评估与监控，并管理模型和数据访问。本次登上 GitHub 周榜时，仓库总 star 为 30,471，本周新增 934。

github · mlflow · 12月26日 12:37

**「背景」** 它属于实验追踪与模型生命周期管理类工具；按仓库描述，覆盖范围已从模型扩展到 Agent 和 LLM 应用。本次榜单内容没有提到新版本发布或新功能上线，只是周榜上的项目曝光。

**标签**: `#AI工程平台`, `#ML生命周期管理`, `#模型评估与监控`, `#开源Python`, `#周榜热门`

---

<a id="item-github-ai-7"></a>
### [阿里巴巴开源代码审查工具 open-code-review](https://github.com/alibaba/open-code-review) ⭐️ 7.0/10

阿里巴巴开源的 open-code-review 是一个代码审查工具，仓库介绍称它把固定的规则检查流程与大模型 Agent 结合，可给出精确到行的评论，并内置针对空指针、线程安全、跨站脚本和 SQL 注入等问题的多语言规则。该项目以 Go 编写，总 star 为 61,523，当日新增 437。

github · alibaba · 12月26日 12:37

**「背景」** 这类工具把自动规则扫描与大模型生成的审查意见放在同一工作流中；仓库介绍称该项目已在阿里巴巴的规模下使用，并兼容 OpenAI 与 Anthropic 接口，但现有材料没有提供独立核验。

**标签**: `#AI代码审查`, `#LLM Agent`, `#静态分析`, `#Go`, `#开发者工具`

---
{% endraw %}
