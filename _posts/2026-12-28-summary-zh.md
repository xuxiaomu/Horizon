---
layout: default
title: "Horizon Summary: 2026-12-28 (ZH)"
date: 2026-12-28
lang: zh
---

{% raw %}
<p class="hz-updated">更新于北京时间 2026-12-28 22:26</p>

> 从 101 条内容中筛选出 23 条重要资讯。

---

**科技新闻**
1. [Anthropic 被指随 Claude Desktop 分发加密二进制](#item-tech-news-1) ⭐️ 7.0/10
2. [JSON Huang：GPU 并行解析 JSON 的算法与库](#item-tech-news-2) ⭐️ 7.0/10
3. [报告称 M4 Max 上 Linux 空闲功耗比 macOS 低 46%](#item-tech-news-3) ⭐️ 7.0/10
4. [Ansible Galaxy 宕机超过 24 小时，未给出恢复时间](#item-tech-news-4) ⭐️ 6.0/10
5. [Game Boy 卡带实现 FM 收音机](#item-tech-news-5) ⭐️ 6.0/10
6. [评论文章：先进 AI 使用权限正集中于公司与机构](#item-tech-news-6) ⭐️ 6.0/10
7. [开发者称 LLM 令其放弃游戏制作](#item-tech-news-7) ⭐️ 6.0/10

**国内外重要新闻**
1. [特朗普称美国对古巴实施“精确打击”](#item-world-news-1) ⭐️ 7.0/10
2. [特朗普称不会签署收紧 AI 芯片出口的法案，但不会否决；法案将在 10 天后自动成为法律](#item-world-news-2) ⭐️ 7.0/10
3. [新加坡就英伟达芯片服务器转移案起诉 Megaspeed](#item-world-news-3) ⭐️ 6.0/10
4. [FAA 禁止美国商业航班进入古巴领空](#item-world-news-4) ⭐️ 5.0/10
5. [特朗普威胁将加拿大汽车及零部件关税提高至 50%](#item-world-news-5) ⭐️ 5.0/10
6. [美媒梳理新一轮美国芯片出口管制对中国和世界的影响](#item-world-news-6) ⭐️ 5.0/10
7. [特朗普称美联储是美国的“最大且最危险的敌人”，并呼吁降息](#item-world-news-7) ⭐️ 4.0/10

**GitHub AI 开源热榜**
1. [MinerU：把复杂 PDF 和 Office 文档转成 Markdown/JSON 的 Python 工具](#item-github-ai-1) ⭐️ 8.0/10
2. [DeepSeek 开源分布式文件系统 3FS，本周新增 2,004 个 star](#item-github-ai-2) ⭐️ 8.0/10
3. [Deep-Live-Cam：单张图片即可实时换脸的开源工具](#item-github-ai-3) ⭐️ 8.0/10
4. [MLflow 登上 GitHub 周趋势榜，本周新增 1,320 颗星](#item-github-ai-4) ⭐️ 8.0/10
5. [NVIDIA 的 LLM 漏洞扫描器 garak 本周新增 2,921 个 star](#item-github-ai-5) ⭐️ 8.0/10
6. [NVIDIA 的 GPU 加速仿真 Python 框架 Warp 登上 GitHub 日榜](#item-github-ai-6) ⭐️ 7.0/10
7. [Google 开源参数化人体模型与感知栈项目 GNM](#item-github-ai-7) ⭐️ 7.0/10

**财经新闻**
1. [特朗普称美联储是美国的“最大、最危险的敌人”，并呼吁降息](#item-finance-news-1) ⭐️ 4.0/10
2. [CNBC 年终盘点：AI 押注与石油冲击搅动 2026 年市场](#item-finance-news-2) ⭐️ 3.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [Anthropic 被指随 Claude Desktop 分发加密二进制](https://twitter.com/addyosmani/status/2137276318526148657) ⭐️ 7.0/10

Hacker News 上的一项讨论指控，Anthropic 随 Claude Desktop 分发了名为 resources/umber-finch.bin 的 255 KB 加密二进制，其中只有密文，本地不含解密密钥。评论者 tekacs 称，若服务端开启对应开关，/device\_check\_token 会返回解密密钥，客户端随后再向 Anthropic 回传一份加密报告，导致即使抓包也难以查看其内容。尽管条目标题称有 Anthropic 工程师确认，所给材料只有标题和二手评论，没有原始发言、样本或抓包，因此“木马”性质及数据是否恶意仍未获证实。

hackernews · stefan\_ · 12月28日 02:32 · [社区讨论](https://news.ycombinator.com/item?id=51080837)

**「背景」** 桌面应用通常把可执行代码与资源文件一起打包，并可从服务器接收配置或指令。此次争议涉及的正是这种模式：功能是否启用、密钥是否下发可由服务端决定。

**「影响」** 若如评论所述，回传内容在客户端加密且密钥由服务端下发，那么依赖网络监控确认 Claude Desktop 外传数据的企业和开发者将很难从流量里判断它究竟上报了什么；在获得二进制用途和回传内容的说明前，他们需要把该客户端置于更高信任等级或隔离环境运行。

**「社区讨论」** 评论者 tekacs 认为，无论回传数据是否恶意，用无本地密钥的加密二进制、再由服务端下发密钥都属于糟糕的发布方式；AlexErrant 则将问题归结为对 Anthropic 可能因自认“好人”而把自身行为视为正当的担忧。faangguyindia 还提出，用 Bun 编译为 AOT 二进制会让用户和编程智能体更难检查 Claude 代码，但这是对可审计性的推测，并非该二进制用途的证据。

**标签**: `#security`, `#privacy`, `#Anthropic`, `#Claude Desktop`, `#encrypted binaries`

---

<a id="item-tech-news-2"></a>
### [JSON Huang：GPU 并行解析 JSON 的算法与库](http://chunkofcoal.com/posts/gpu-json/) ⭐️ 7.0/10

《JSON Huang》一文介绍了一种在 GPU 上解析 JSON 的算法，作者同时展示了其库 pleasant，并称系列文章旨在公开底层算法。作者表示收到不少与 simdjson 对比的请求，目前正在本地优化解析器，目标是同时在原始吞吐量和能效上超过 simdjson，并用 graph.profile\(\) 分析计算图各阶段的 GPU 耗时。不过当前材料没有给出已发布的基准结果，因此这些目标仍是作者陈述的优化方向。

hackernews · matthewmatthew · 12月27日 16:51 · [社区讨论](https://news.ycombinator.com/item?id=51075712)

**「背景」** GPU JSON 解析要把逐字符识别结构的工作拆成可并行的步骤，前缀扫描可用于计算每个位置在文档中的累计结果；这类方案还必须面对主机到 GPU 的数据传输、GPU 内存带宽和内核调度开销。评论中还提到，类似的前缀扫描思路十多年前已有人尝试，StringZilla v6 候选版也已提供面向 NVIDIA、AMD 和 Apple GPU 的后端。

**「影响」** 在获得包含 PCIe 传输、内核调度以及结果是否留在 GPU 上的端到端测量之前，读者无法依据本文判断何时应把 JSON 解析迁到 GPU；评论者指出，小文档很可能被固定开销抵消收益，较大文件或批处理场景才值得测量。

**「社区讨论」** 评论者 torginus 回忆其同学十多年前做过类似的前缀扫描方案，并称当时受限于 GPU 内存带宽和调度延迟；resarytrew 也强调需要把数据传输计入测量，尤其在判断大文件与批处理的收益阈值时。ashvardanian 则报告 StringZilla v6 候选版已有 CPU SIMD 及 NVIDIA、AMD、Apple GPU 后端，并已用于其 UStore 数据库引擎的 OLTP/OLAP 桥接场景。

**标签**: `#GPU computing`, `#JSON parsing`, `#parallel algorithms`, `#performance optimization`, `#open-source tools`

---

<a id="item-tech-news-3"></a>
### [报告称 M4 Max 上 Linux 空闲功耗比 macOS 低 46%](https://axxzywastaken.github.io/aurora-feed/) ⭐️ 7.0/10

一份报告称，在 M4 Max 的 MacBook 上运行 Linux 可以获得更低的空闲功耗和更长的续航，标题宣称的续航增幅最高为 2.8 倍。作者在讨论中给出的具体数字是：Linux 空闲功耗 2.56W，macOS 为 4.78W，低了约 46%，对应空闲续航 39 小时与 21 小时，并称静态桌面下 GPU 零唤醒、后台任务运行在能效核上。作者同时标注了测试条件的局限：屏幕亮度较低、每次采样仅 12 秒，因此这些是短时、低亮度的空闲测量，不是混合负载或高负载下的实测续航，且标题中的 2.8 倍与作者给出的 39 小时对 21 小时并非同一组对比。

hackernews · cwaffles · 12月28日 00:56 · [社区讨论](https://news.ycombinator.com/item?id=51080048)

**「背景」** Apple Silicon Mac 上的 Linux 能否日常使用，很大程度上取决于电源管理、GPU 唤醒控制和后台任务调度这些环节，而空闲功耗直接决定拔电后能撑多久。这份报告的切入点正是对比 Linux 与 macOS 在空闲状态下的功耗与预期续航，而不是性能基准。

**「影响」** 如果这些空闲功耗数据在更长时间和更多场景下成立，受益最大的会是需要机器长时间在线、以低强度任务为主的用户，例如社区中提到的 24/7 运行代理式开发流程的开发者，因为节省主要出现在空闲状态而非满载性能上。就目前证据而言，12 秒采样和低亮度条件意味着读者不应把 2.8 倍当作常规工作负载下的预期续航差距。

**「社区讨论」** 评论者 kbuck 认为，如果数字站得住，Linux 版 MacBook 会成为更强的开发者首选机型；gargs 则强调硬件已足够好、瓶颈在软件，尤其是 Spotlight 等系统组件在长时间运行的代理式工作流下的表现。评论者 cedws 提出 Apple 把硬件 TSO（全存储排序）限制在 Rosetta 上，并推测在 Linux 下可能绕过该限制，这属于其个人推断，尚无验证。

**标签**: `#Linux`, `#Apple Silicon`, `#power management`, `#M4 Max`, `#battery life`

---

<a id="item-tech-news-4"></a>
### [Ansible Galaxy 宕机超过 24 小时，未给出恢复时间](https://status.ansible.community/) ⭐️ 6.0/10

Ansible Galaxy 已不可用超过 24 小时，状态页仍未给出恢复时间。该平台用于分发 Ansible role 和 collection，此次中断发生在年末假期期间。讨论中有人指出，Red Hat 通常在 12 月 23 日至新年期间全公司停工，这加剧了对节日期间支持覆盖的担忧。

hackernews · geerlingguy · 12月28日 00:46 · [社区讨论](https://news.ycombinator.com/item?id=51079983)

**「背景」** Ansible Galaxy 是 Ansible 的 role 和 collection 分发平台，用户通常在 playbook、安装脚本和自动化流程中从它解析并下载依赖。

**「影响」** 恢复前，依赖 Galaxy 拉取 role 或 collection 的 playbook、安装脚本和 CI 流程可能无法完成依赖解析。讨论中提出的临时替代方案是改用 alai 下载依赖，或使用自行维护的内部 Ansible 内容。

**「社区讨论」** 自称在 2023/2024 年前担任 Red Hat Ansible Galaxy 团队技术负责人的 newswangerd 认为此次宕机“很奇怪”，并称过去假期通常有人值班，但 Red Hat 会在 12 月 23 日至新年期间全公司停工，他不确定自己 2025 年 7 月离职后的政策。fencepost 则提出，平台可能因怀疑有问题而主动停止服务以防风险，真正的问题可能是假期中无人有权公开发声；shric 转述的论坛讨论也围绕“不给 ETA 不专业”与“不要抱怨”两种立场展开。

**标签**: `#Ansible`, `#outage`, `#package distribution`, `#infrastructure reliability`, `#Red Hat`

---

<a id="item-tech-news-5"></a>
### [Game Boy 卡带实现 FM 收音机](https://epbarger.github.io/electronics/2026/08/25/game-boy-fm-radio-cartridge.html) ⭐️ 6.0/10

一个爱好者项目为 Game Boy 制作了 FM 收音机卡带，利用主机上未被使用的音频输入引脚，并以 PCB 走线作为天线。设计还加入第二条音频链路，可让耳机直接收听，而不必经过主机原有音频输出。该成果是个人电子制作，并非商用产品，公开记录覆盖了多次 PCB 修订。

hackernews · mindracer · 12月28日 04:39 · [社区讨论](https://news.ycombinator.com/item?id=51081936)

**「背景」** Game Boy 卡带通常负责游戏数据和存储，而主机的音频输入引脚在量产游戏中未被使用，因而为外接模拟音频留出了入口。FM 广播接收需要天线和解调；评论者 verjuice 指出，100 MHz 附近的四分之一波长约为 75 厘米，因此耳机线也可充当 FM 天线。

**「影响」** 希望复刻的人仍需用一台状态良好的 Game Boy 进行操作，而第二条音频链路说明收听环节可以绕开主机扬声器。评论者 sedictious 对在自己年迈的主机上使用表示顾虑，Kits4beats 则关心耳机与内置扬声器的噪声差异。

**「社区讨论」** 讨论集中在天线是否够用以及主机自身的射频干扰：sedictious 怀疑边缘裸露走线天线在实际使用中是否足够，hey\_haunted 追问 Game Boy 产生的干扰以及哪次 PCB 修订对接收帮助最大。verjuice 提出耳机线可作 FM 天线，thin\_carapace 希望了解更多关于该音频输入引脚的电路细节。

**标签**: `#hardware-hacking`, `#retro-computing`, `#game-boy`, `#electronics`, `#RF`

---

<a id="item-tech-news-6"></a>
### [评论文章：先进 AI 使用权限正集中于公司与机构](https://joshstrange.com/2026/12/27/pulling-up-the-ladder-locking-down-the-future/) ⭐️ 6.0/10

这是一篇 2026 年 12 月 27 日由 Josh Strange 发布的个人评论文章，文章主张先进 AI 的使用权限正日益集中在少数企业和机构手中，独立研究者与普通个人能获得同等能力的空间正在收窄。作者在评论区说明，为控制篇幅删去了若干支线，其中包括一节论证「前沿模型为何应属于公共领域」的内容。文章未提供具体的政策条文、技术方案或可核查的量化数据，属于观点分析而非技术或政策报道，其论点目前仅建立在作者论述与读者讨论之上。

hackernews · joshstrange · 12月27日 15:02 · [社区讨论](https://news.ycombinator.com/item?id=51074546)

**「背景」** 这一讨论的前提是：当能力最强的 AI 系统主要通过企业或机构账户提供时，「谁能用 AI 做研究」就不再只是技术可得性问题，而变成身份与权限问题。作者在评论中提到，被删去的「前沿模型应属公共领域」一节正是支撑全文立场的关键论证，说明文章的主张不止于访问便利。

**「社区讨论」** 评论区最实质的分歧在于目标该设为「平等」还是「独立」：一位评论者对一张据称显示陶哲轩用开放模型提问数学的截图表示沮丧，担心不在少数美国企业特定部门任职的人将来无法做研究；另一位评论者则认为，与其和 AI 实验室正面竞争，不如像减少对 Google 的依赖那样，靠保留随时切换到其他模型的能力来获得独立。讨论中还穿插了一段关于「法律不等于正义」的旁支争论，有评论者赞同「没有犯罪的社会会僵化」的说法，认为社会变革往往需要打破当时的法律。

**标签**: `#AI access`, `#open models`, `#AI regulation`, `#research democratization`, `#tech industry`

---

<a id="item-tech-news-7"></a>
### [开发者称 LLM 令其放弃游戏制作](https://ivysly.com/blog/i-give-up-on-games) ⭐️ 6.0/10

一位游戏开发者在个人博客中表示，LLM 的兴起已经消磨掉他制作游戏的乐趣，甚至让不用 AI 的编程显得没有意义；文章没有给出新产品、版本或可验证的技术结果，属于个人观点叙述。该文在 Hacker News 上获得 276 分、227 条评论，讨论集中在 AI 辅助编程、手艺认同、职业幻灭，以及使用 LLM 所面临的社会污名。

hackernews · Fraterkes · 12月28日 10:49 · [社区讨论](https://news.ycombinator.com/item?id=51085372)

**「背景」** 围绕 LLM 辅助编程的争论已经涉及游戏开发等创意软件工作，焦点包括生产力、代码质量、创作者身份与劳动处境。本文以个人经历切入，把讨论放在 AI 如何改变创作者的职业动力与自我认同，而不是报告某项具体技术进展。

**「社区讨论」** 部分评论者表示有类似失落感：pandoro 称 AI 在过去一两年里彻底浇灭了他对软件和数据工程工作的兴趣，他正转向远离编程的职业；JKCalhoun 则说，他虽不同意作者的经历，但同样厌倦因使用 LLM 而被敌视，并会谨慎披露。也有反驳声音：Martin\_Silenus 认为“agentic AI 让编程变得无趣”是一种商业视角，并指出 demoscene 一向也被视为“无意义”。

**标签**: `#LLM-assisted coding`, `#game development`, `#AI and labor`, `#opinion`, `#community discussion`

---

## 国内外重要新闻

<a id="item-world-news-1"></a>
### [特朗普称美国对古巴实施“精确打击”](https://www.cnbc.com/2026/12/28/cuba-precision-strike-trump-missile.html) ⭐️ 7.0/10

12 月 28 日，特朗普称美军对古巴一处军事设施实施了“精确打击”，并表示该设施用于制造可能威胁美国的攻击无人机。他同时警告，若古巴采取进攻性行动，将遭到更严厉的回应。

rss · CNBC World · 12月28日 14:15

**「背景」** 特朗普通过社交媒体发文宣布此事；目前只有美方单方面说法，所提供材料中没有古巴方面的回应或独立核实的信息。据媒体报道，在宣布前，美国两党议员曾警告特朗普不要对古巴动武，同期美军飞机在佛罗里达集结。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.yahoo.com/news/politics/article/lawmakers-from-both-parties-warn-trump-against-attacking-cuba-as-us-military-aircraft-mass-in-florida-183824576.html">U.S. launches &#x27; precision strike &#x27; in attack on Cuba , Trump says</a></li>

</ul>
</details>

**标签**: `#US-Cuba relations`, `#military strike`, `#national security`, `#geopolitics`

---

<a id="item-world-news-2"></a>
### [特朗普称不会签署收紧 AI 芯片出口的法案，但不会否决；法案将在 10 天后自动成为法律](https://www.bbc.co.uk/news/articles/cr4ggw79p2qvo?at_medium=RSS&amp;at_campaign=rss) ⭐️ 7.0/10

美国总统特朗普 12 月 27 日表示，他不会签署一项收紧人工智能芯片出口管制的法案，理由是这会损害美中关系，但他也不会否决该法案。按美国程序，法案在送交总统后 10 天内既不获签署也不被否决，将自动成为法律。

rss · BBC Business · 12月28日 08:29

**「背景」** 据天空新闻报道，这项两党法案上周在众议院一致通过，若最终生效，将是特朗普两届任期内第三项未经其签署而成为法律的法案；其内容包括更严厉的罚款，并要求企业具备核查芯片流向手段，以防止芯片经后门渠道转运至“受关注国家”。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://ca.finance.yahoo.com/news/trump-says-won-t-sign-215737801.html">Trump says he won ’ t sign chips export control bill but it will become ...</a></li>
<li><a href="https://news.sky.com/story/trump-wont-sign-ai-chip-export-bill-over-china-concerns-but-it-will-become-law-anyway-13627980">Trump refuses to sign AI chip export bill - as he calls... | Sky News</a></li>
<li><a href="https://www.nytimes.com/2026/12/27/us/politics/trump-says-he-will-not-sign-ai-chip-bills.html">Trump Says He Will Not Sign A . I . Chip Bill - The New York Times</a></li>

</ul>
</details>

**标签**: `#AI芯片出口管制`, `#中美关系`, `#美国立法`, `#半导体产业`, `#出口管制政策`

---

<a id="item-world-news-3"></a>
### [新加坡就英伟达芯片服务器转移案起诉 Megaspeed](https://www.bbc.co.uk/news/articles/c6wyy9080x2mo?at_medium=RSS&amp;at_campaign=rss) ⭐️ 6.0/10

新加坡当局 12 月 28 日对 Megaspeed 公司提起刑事指控，指其合谋转移 576 台搭载英伟达芯片的服务器。检方称这批服务器价值约 1.6184 亿美元，属于犯罪所得。

rss · BBC Business · 12月28日 03:37

**「背景」** 据新加坡警方，Megaspeed 被指与 Aperia International 合谋，将上述服务器转移至 Superphi。Megaspeed 在美国也因涉嫌协助将先进英伟达 AI 芯片走私至中国而受调查；新加坡不执行美国出口管制，但近月已就英伟达服务器转移相关的虚假陈述和洗钱罪名起诉 5 人和 7 家公司。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.police.gov.sg/media-hub/news/2026/12/20261228_megaspeed_international_pte_ltd_charged_for_conspiring_to_illegally_transfer_servers_containing_nvidia_chips_which_were_benefits_of_criminal_conduct">Megaspeed International Pte Ltd Charged For Conspiring To ...</a></li>
<li><a href="https://www.theguardian.com/technology/2026/dec/28/singapore-charges-megaspeed-case-linked-nvidia-chips-china">Singapore charges Megaspeed in case linked to Nvidia AI chip ...</a></li>
<li><a href="https://www.nytimes.com/2026/12/28/business/singapore-megaspeed-charges.html">Singapore Charges Megaspeed in Nvidia Chip Diversion Case</a></li>

</ul>
</details>

**标签**: `#Nvidia`, `#semiconductor export controls`, `#chip smuggling`, `#Singapore`, `#criminal charges`

---

<a id="item-world-news-4"></a>
### [FAA 禁止美国商业航班进入古巴领空](https://www.cnbc.com/2026/12/28/cuba-flights-halted-after-us-attack.html) ⭐️ 5.0/10

美国联邦航空管理局（FAA）在发生袭击后禁止美国商业航班进入古巴领空；CNBC 报道未说明禁令期限和袭击细节。美国航空（American Airlines）运营着美国与古巴之间数量最多的航班。

rss · CNBC World · 12月28日 14:15

**「背景」** 多家媒体报道称，美方于 12 月 28 日对古巴发动军事打击，FAA 表示，禁令源于“与持续军事活动相关的飞行安全风险”，至少实施至当地时间下午 2 时。

**「影响」** 美国航空取消了往返古巴的航班；禁令生效时已在空中的客机改道绕开古巴领空，或转降附近机场加油；汉莎航空等外国航空公司也取消了赴古巴航班或表示避飞其领空。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://apnews.com/live/trump-says-us-has-launched-strikes-on-cuba-12-28-2026">Live updates: US launches military strikes on military shipyard in Cuba</a></li>
<li><a href="https://report.az/en/other-countries/faa-bans-us-airlines-from-cuban-airspace-after-us-strike-on-port-of-havana">FAA bans US airlines from Cuban airspace after US ... | Report.az</a></li>
<li><a href="https://www.twz.com/news-features/u-s-executes-unprecedented-strikes-on-cuba">U . S . Executes Unprecedented Strikes On Cuba (Updated)</a></li>
<li><a href="https://www.cnbc.com/2026/12/28/cuba-flights-halted-after-us-attack.html">FAA bars U.S. commercial flights from Cuba airspace after attack</a></li>
<li><a href="https://www.usnews.com/news/world/articles/2026-12-28/skies-over-cuba-empty-after-us-strikes-airspace-bans">Skies Over Cuba Empty After US Strikes, Airspace Bans</a></li>
<li><a href="https://finance.yahoo.com/markets/stocks/articles/american-airlines-cancels-cuba-flights-133727495.html?fr=sycsrp_catchall">American Airlines Cancels Cuba Flights After FAA Airspace ...</a></li>

</ul>
</details>

**标签**: `#FAA`, `#Cuba`, `#aviation`, `#airspace restrictions`, `#US travel`

---

<a id="item-world-news-5"></a>
### [特朗普威胁将加拿大汽车及零部件关税提高至 50%](https://www.cnbc.com/2026/12/28/trump-canada-auto-tariffs-jan-1.html) ⭐️ 5.0/10

特朗普在 8 月通过 Truth Social 发帖，把 1 月 1 日设为期限，并称可能将加拿大汽车及零部件关税提高至 50%。截至 12 月 28 日 CNBC 报道时，这一措施仍是未确认的威胁。

rss · CNBC World · 12月28日 13:00

**「背景」** 这项威胁提出时，美加贸易谈判缺乏进展；加拿大此前退出磋商，美方随后宣布新关税，加拿大则表示将回应。美国驻加拿大大使 12 月 17 日称，若谈判取得足够进展，1 月 1 日的期限可能推迟。

**「影响」** 分析人士认为，由于美墨加协定仍然有效，拟议关税的短期影响可能有限；但若 50%税率长期维持，加拿大汽车进口和供应链可能受到更大冲击。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://uk.news.yahoo.com/trump-spirals-unhinged-posting-spree-153452172.html">Trump Spirals With Unhinged Posting Spree... - Yahoo News UK</a></li>
<li><a href="https://apnews.com/article/canada-us-trade-carney-trump-tariffs-autos-ambassador-hoekstra-57c004fc44ca5a58f0564d2affa5fac6">Trump may delay 50% tariffs on Canadian vehicles, US ...</a></li>
<li><a href="https://www.fastmarkets.com/insights/impact-of-trumps-proposed-50-tariff-on-canadian-auto-imports-modest-in-short-term-harmful-over-time-if-sustained-analysts/">Impact of Trump’s proposed 50% tariff on Canadian auto ...</a></li>

</ul>
</details>

**标签**: `#美加贸易`, `#关税`, `#汽车产业`, `#特朗普政府`

---

<a id="item-world-news-6"></a>
### [美媒梳理新一轮美国芯片出口管制对中国和世界的影响](https://news.google.com/rss/articles/CBMiugFBVV95cUxOLTY2a1NlQk83TmJfSjBEVHlSdkxtbXRvMFdyUDRpcnFhY2ZkS3g2d3pPYjdmUmRpdWhnZm5oWGZ5aEVUYVJIM18zMDBYV2RpY2VKMVl0ZUMwOW9HR19FUHZ4ZW15QzdERE5WUzdtb2FPd3JSNUV3YzBMbExydUNhV2Zza2RLYUUwb1ZuSTFCekZVYVlmT0llaFN0c29uYVRVRWtnT0VROFhaRTEzT1ZQQ0gzb0ZMN3l6eWc?oc=5) ⭐️ 5.0/10

MyNorthwest.com 转载了一篇说明性报道，讨论美国新一轮芯片出口管制将如何影响中国和世界。该条目目前只有标题和链接，没有提供具体管制措施、覆盖范围、生效时间或官方信源。

google\_news · MyNorthwest.com · 12月28日 10:28

**「背景」** 路透社此前报道，美国一项收紧芯片出口的法案正等待特朗普签署；中方警告，如果特朗普签署该法案，将引发“混乱”，并考虑全面切断相关出口。就在同一天，美中签署了为期六个月的贸易休战延长协议。

**「影响」** 美联社报道称，即将生效的全面管制可能造成冲击；CNBC 指出，对芯片制造设备的限制可能促使中国在 2027 年把报复范围扩大到科技以外领域。美国国会研究服务处的报告则指出，美方管制已限制部分先进技术和活动，但半导体供应链的其他环节仍对中国开放。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.axios.com/2026/12/25/china-us-chips-rare-earths">China warns of &quot;chaos&quot; if Trump signs chip exports bill</a></li>
<li><a href="https://www.everycrsreport.com/files/2026-12-02_R48642_1a712e2dd21a92d8ecae9753b681c2861b1ec6a7.pdf">U.S. Export Controls and China: Advanced Semiconductors</a></li>
<li><a href="https://www.usnews.com/news/us/articles/2026-12-28/what-to-know-about-how-new-us-chip-export-curbs-would-impact-china-and-the-world">What to Know About How New US Chip Export Curbs Would Impact ...</a></li>
<li><a href="https://www.cnbc.com/2026/12/22/chip-export-controls-china.html">AI chip export bill: Why, when, and how China may choose to ...</a></li>

</ul>
</details>

**标签**: `#芯片出口管制`, `#中美关系`, `#半导体供应链`, `#出口管制政策`

---

<a id="item-world-news-7"></a>
### [特朗普称美联储是美国的“最大且最危险的敌人”，并呼吁降息](https://www.cnbc.com/2026/12/28/trump-fed-rates-inflation-warsh.html) ⭐️ 4.0/10

特朗普 12 月 27 日在社交平台发帖称，美联储而非中国、俄罗斯或任何人，是美国“最大且最危险的敌人”，并呼吁降低利率。这是他在公开场合再次施压美联储的表态，没有提出具体政策举措。

rss · CNBC World · 12月28日 13:54

**「背景」** 据 ZeroHedge 报道，特朗普这次将美联储与中俄进行排序的理由，是美联储持续加息。此前，据《纽约时报》报道，他在 12 月 8 日直接致信美联储理事会成员，就投资者和市场关注的降息问题表达对美联储不愿降息的不满；同一次报道还称，现任美联储主席为凯文·沃什。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.zerohedge.com/political/trump-names-americas-most-dangerous-enemy-and-he-picked-man-who-runs-it">Trump Names America&#x27;s &quot; Most Dangerous Enemy ...&quot; | ZeroHedge</a></li>
<li><a href="https://www.nytimes.com/2026/12/08/business/trump-wrote-directly-to-fed-officials-to-push-for-lower-rates.html">Trump Wrote Directly to Fed Officials to Push for Lower Rates</a></li>

</ul>
</details>

**标签**: `#美联储`, `#特朗普`, `#美国货币政策`, `#利率`, `#央行独立性`

---

## GitHub AI 开源热榜

<a id="item-github-ai-1"></a>
### [MinerU：把复杂 PDF 和 Office 文档转成 Markdown/JSON 的 Python 工具](https://github.com/opendatalab/MinerU) ⭐️ 8.0/10

MinerU 是 opendatalab 用 Python 编写的文档解析工具，目标是把 PDF、Office 等复杂文档转成大模型流程可直接使用的 Markdown 或 JSON 文本。该仓库当前总 star 为 87,911，在 GitHub 日榜上一天新增 1,076 个 star。

github · opendatalab · 12月28日 14:23

**「背景」** 大模型和 Agent 工作流通常以纯文本为输入，而 PDF、Office 文档里混有版式、表格等结构信息，直接转成文本会丢失它们。MinerU 处理的正是“文档解析并结构化”这一步，输出格式为 Markdown 或 JSON；材料中没有提供它的版本发布信息或与其他解析工具的对比。

**「影响」** 对于需要把文档放进大模型流程的开发者，这类工具把版式还原留在转换环节，下游拿到的是规整的 Markdown/JSON，而不是原始 PDF 版面。

**标签**: `#文档解析`, `#LLM 工具`, `#Agent 工作流`, `#Python`, `#GitHub 趋势`

---

<a id="item-github-ai-2"></a>
### [DeepSeek 开源分布式文件系统 3FS，本周新增 2,004 个 star](https://github.com/deepseek-ai/3FS) ⭐️ 8.0/10

3FS 是 DeepSeek 开源的、用 C++ 编写的分布式文件系统，面向 AI 训练与推理负载设计，用于多台机器在训练或推理时共享数据。该项目已发布，可用代码和设计文档均已提供；在 GitHub 周榜上本周新增 2,004 个 star，总 star 为 13,025。

github · deepseek-ai · 12月28日 14:23

**「背景」** 分布式文件系统让多台机器像访问本地磁盘一样读写同一批数据，在训练大模型这类需要多机协作的场景中通常不可缺少。3FS 由 DeepSeek 自行实现并对外开源，并非概念演示；但该条目自带的分析指出，实际部署依赖集群和 RDMA 等专用硬件，个人用户难以直接上手，因此它更适合作为 AI 基础设施的参考实现。

**标签**: `#分布式文件系统`, `#AI基础设施`, `#DeepSeek`, `#C++`, `#开源发布`

---

<a id="item-github-ai-3"></a>
### [Deep-Live-Cam：单张图片即可实时换脸的开源工具](https://github.com/hacksider/Deep-Live-Cam) ⭐️ 8.0/10

Deep-Live-Cam 是一个 Python 开源工具，只需一张图片就能进行实时换脸，并支持对视频做一键深度伪造处理。GitHub 周趋势榜显示，该项目本周新增 2,940 个 star，总 star 数为 102,840。

github · hacksider · 12月28日 14:23

**「背景」** 该项目属于换脸与视频深度伪造（deepfake）工具，操作入口是单张人脸图片，因此无需事先准备多张照片或完整训练流程。

**标签**: `#AI工具`, `#实时换脸`, `#深度伪造`, `#高热度`, `#Python`

---

<a id="item-github-ai-4"></a>
### [MLflow 登上 GitHub 周趋势榜，本周新增 1,320 颗星](https://github.com/mlflow/mlflow) ⭐️ 8.0/10

MLflow 是一个用 Python 编写的开源 AI 工程平台，面向智能体、大语言模型和机器学习模型，帮助团队调试、评估、监控和优化 AI 应用。该仓库本周在 GitHub 趋势榜新增 1,320 颗星，累计 30,713 颗星。

github · mlflow · 12月28日 14:23

**「背景」** 它属于 MLOps（机器学习运维）工具，目标是把模型开发、上线后的效果观察，以及成本和访问管理放进同一套流程；仓库简介称其面向各种规模的团队。

**标签**: `#MLOps`, `#LLM评测与监控`, `#实验管理`, `#Python`, `#开源平台`

---

<a id="item-github-ai-5"></a>
### [NVIDIA 的 LLM 漏洞扫描器 garak 本周新增 2,921 个 star](https://github.com/NVIDIA/garak) ⭐️ 8.0/10

NVIDIA/garak 是一个用 Python 编写的 LLM 漏洞扫描工具，用于检查语言模型的安全漏洞。该项目本周新增 2,921 个 star，总 star 数达到 13,585。

github · NVIDIA · 12月28日 14:23

**「背景」** 它属于大模型安全评估类工具；仓库描述只给出「LLM 漏洞扫描器」这一定位，未说明具体检测项目或使用方式。

**标签**: `#LLM安全`, `#漏洞扫描`, `#红队测试`, `#高热度`, `#Python`

---

<a id="item-github-ai-6"></a>
### [NVIDIA 的 GPU 加速仿真 Python 框架 Warp 登上 GitHub 日榜](https://github.com/NVIDIA/warp) ⭐️ 7.0/10

NVIDIA/warp 是 NVIDIA 维护的 Python 框架，用于 GPU 加速的仿真、机器人和机器学习计算。该项目在 12 月 28 日进入 GitHub 每日趋势仓库列表，当日新增 680 star，总 star 数为 8,480，单日新增约为总 star 数的 8%；主要语言为 Python。

github · NVIDIA · 12月28日 14:23

**「背景」** Warp 属于 GPU 加速仿真工具这一类，面向需要在 Python 中完成物理仿真或机器人计算、又不想直接编写 GPU 底层代码的开发者。现有材料只提供仓库简介和榜单数据，未提供版本、许可证或维护活跃度等信息。

**标签**: `#GPU加速`, `#物理仿真`, `#机器人`, `#Python框架`, `#NVIDIA`

---

<a id="item-github-ai-7"></a>
### [Google 开源参数化人体模型与感知栈项目 GNM](https://github.com/google/GNM) ⭐️ 7.0/10

Google 在 GitHub 开源的 GNM 项目，目标是为参数化人体模型与感知栈提供开放生态，目前从 GNM Head 起步。仓库主要使用 Python，累计获得 10,929 个 star，本周新增 6,797 个。

github · google · 12月28日 14:23

**「背景」** 参数化人体模型用可调参数描述人体形状与姿态，常用于三维人体相关应用；GNM 的定位是将这类模型和相关感知工具放在同一个开放生态中。现有公开说明只提到项目从 GNM Head 开始，未给出完整可用性或发布状态。

**标签**: `#参数化人体模型`, `#3D 人体建模`, `#感知栈`, `#Google 开源`, `#Python`

---

## 财经新闻

<a id="item-finance-news-1"></a>
### [特朗普称美联储是美国的“最大、最危险的敌人”，并呼吁降息](https://www.cnbc.com/2026/12/28/trump-fed-rates-inflation-warsh.html) ⭐️ 4.0/10

特朗普称美联储——而非中国、俄罗斯或其他任何方面——才是美国“最大、最危险的敌人”，并呼吁降低利率。

rss · CNBC Markets · 12月28日 13:54

**「背景」** 这番表态是在美联储 12 月 9 日会议决定加息并暗示将继续加息以对抗通胀之后发出的；据外媒报道，特朗普此前已批评美联储加息，主张降息。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.dw.com/en/trump-lashes-out-at-fed-after-us-interest-rate-hike/a-80185881">Trump lashes out at Fed after US interest rate hike</a></li>
<li><a href="https://www.cnbc.com/2026/12/09/fed-rate-decision-december-2026-live-updates.html">Fed interest rate decision December 2026: Live updates - CNBC</a></li>

</ul>
</details>

**标签**: `#Federal Reserve`, `#monetary policy`, `#Donald Trump`, `#interest rates`, `#U.S. economy`

---

<a id="item-finance-news-2"></a>
### [CNBC 年终盘点：AI 押注与石油冲击搅动 2026 年市场](https://www.cnbc.com/2026/12/28/2026-markets-in-six-charts-sp-500-nvidia-oil-and-the-fed.html) ⭐️ 3.0/10

CNBC 在 12 月 28 日发布的年度回顾预告中称，创纪录的股市上涨、剧烈波动的 AI（人工智能）交易、石油供应中断以及货币政策转向，共同塑造了考验投资者风险偏好的 2026 年。该文目前只给出这一句话的概述，所承诺的六张图表及其数据尚未公布。

rss · CNBC Markets · 12月28日 13:29

**「背景」** 据摩根大通旗下 Chase 的年终回顾，标普 500 指数截至 2026 年 11 月底上涨 7.3%，但这一温和涨幅只反映了部分情况：全年市场主要由 AI 推动的上涨主导，并在秋季出现急转直下。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.chase.com/personal/investments/learning-and-insights/article/2026-market-recap-stocks-bonds-gold-oil">2026 market recap: How stocks, bonds, gold and oil performed</a></li>

</ul>
</details>

**标签**: `#AI trade`, `#oil markets`, `#monetary policy`, `#stock market`, `#year in review`

---
{% endraw %}
