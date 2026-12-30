---
layout: default
title: "Horizon Summary: 2026-12-30 (ZH)"
date: 2026-12-30
lang: zh
---

{% raw %}
<p class="hz-updated">更新于北京时间 2026-12-30 09:26</p>

> 从 193 条内容中筛选出 23 条重要资讯。

---

**科技新闻**
1. [glibc 26 年旧漏洞被指可无密码提权至 root](#item-tech-news-1) ⭐️ 8.0/10
2. [ConfusedTCP：Linux 默认配置下的远程内核内存破坏](#item-tech-news-2) ⭐️ 8.0/10

**国内外重要新闻**
1. [特朗普称对古巴军事打击“完全成功”并称古巴构成直接威胁](#item-world-news-1) ⭐️ 8.0/10
2. [特朗普称美国“完全控制”霍尔木兹海峡，伊朗质疑美方谈判诚意](#item-world-news-2) ⭐️ 7.0/10
3. [谷歌称攻击者从测试环境窃取两款 Gemini 模型代码](#item-world-news-3) ⭐️ 6.0/10
4. [美国国会通过芯片出口管制立法，此前美中贸易休战延长六个月](#item-world-news-4) ⭐️ 6.0/10
5. [美国将中国存储芯片企业长鑫存储移出五角大楼名单](#item-world-news-5) ⭐️ 6.0/10
6. [美国众议院能源和商业委员会将于 2 月就 AI 举行听证，邀请马斯克、奥尔特曼等 CEO 作证](#item-world-news-6) ⭐️ 5.0/10
7. [研究称企业内幕人士借信托向继承人转移至少 1780 亿美元](#item-world-news-7) ⭐️ 5.0/10

**GitHub AI 开源热榜**
1. [MLflow 本周新增 1505 个 GitHub Star](#item-github-ai-1) ⭐️ 8.0/10
2. [anarlog：Rust 编写的本地优先会议笔记工具](#item-github-ai-2) ⭐️ 8.0/10
3. [Anthropic 开源 sandbox-runtime：无需容器的操作系统级沙箱](#item-github-ai-3) ⭐️ 8.0/10
4. [MinerU：将复杂 PDF 和 Office 文档转为大模型可用的 Markdown/JSON](#item-github-ai-4) ⭐️ 8.0/10
5. [0x0funky/agent-sprite-forge：用 Agent 技能生成 2D 游戏美术](#item-github-ai-5) ⭐️ 7.0/10
6. [infiniflow/ragflow：RAG 引擎日增 280 star，总 star 约 9.7 万](#item-github-ai-6) ⭐️ 7.0/10
7. [NVIDIA/NOCA：覆盖桌面、浏览器和终端的计算机操作智能体](#item-github-ai-7) ⭐️ 7.0/10

**财经新闻**
1. [联邦银行监管机构公布社区再投资法年度资产规模门槛](#item-finance-news-1) ⭐️ 3.0/10
2. [CNBC 展望 2027 年预测市场：体育推动增长后，焦点转向法院与国会](#item-finance-news-2) ⭐️ 2.0/10

**科技博客**
1. [临床测量-文本配对的负对照审计](#item-tech-blog-1) ⭐️ 8.0/10
2. [预算约束菌株设计的已知最优基准](#item-tech-blog-2) ⭐️ 8.0/10
3. [自测与数字上报队列监测的可观测性](#item-tech-blog-3) ⭐️ 8.0/10
4. [EEG 基础模型的长期身份审计与校准](#item-tech-blog-4) ⭐️ 8.0/10
5. [随机循环神经网络的平衡点复杂度](#item-tech-blog-5) ⭐️ 8.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [glibc 26 年旧漏洞被指可无密码提权至 root](https://wakefield.co/research/glibc-local-privilege-escalation) ⭐️ 8.0/10

一篇研究文章报告称，glibc 中存在一个已存在约 26 年的本地权限提升漏洞，可让攻击者无需密码获得 root 权限。该披露涉及使用 glibc 的 Linux 系统及安全运维人员，但当前材料没有提供受影响版本、利用条件或修复状态，也没有独立验证，因此应视为待确认的安全报告。

hackernews · MrFinch · 12月29日 20:01 · [社区讨论](https://news.ycombinator.com/item?id=51109070)

**「背景」** glibc 是大多数 Linux 发行版使用的基础 C 库，负责提供程序运行所需的核心系统接口和运行时功能。本地权限提升是指已经能在目标主机上执行代码的非特权用户，利用漏洞绕过权限边界并获得 root 等更高权限。

**「影响」** 若该漏洞得到确认，受影响 Linux 主机上的本地非特权用户可能无需密码即可获得 root 权限；但当前材料未说明受影响版本、补丁或缓解措施，尚无法据此确定具体处置方案，需等待发行版和安全公告提供可操作信息。

**「社区讨论」** 评论者 BoppreH 认为根源在于过多且危险的字符串处理，并称 glibc 的黑名单漏掉了 OUTPUT\_CHARSET、字符集名称可接受替换规则且未知选项被忽略，攻击者因此能把字节夹带进去；这些是评论者的技术判断，尚非已确认细节。另有讨论延伸到 AI 漏洞发现：有人预期关键代码库会被重写，也有人表示因安全报告频繁而每天自动更新服务器，这些均属个人观点或经验。

**标签**: `#glibc`, `#Linux security`, `#privilege escalation`, `#vulnerability research`, `#string parsing`

---

<a id="item-tech-news-2"></a>
### [ConfusedTCP：Linux 默认配置下的远程内核内存破坏](https://www.openwall.com/lists/oss-security/2026/12/29/9) ⭐️ 8.0/10

安全社区公开了名为 ConfusedTCP 的 Linux 内核内存破坏漏洞，称其可在默认配置下被远程触发，涉及在生产环境运行 Linux 的用户。所给材料未包含公告正文、受影响版本、补丁或复现条件，因此目前能确认的是披露本身，尚不能确认具体触发路径和修复状态。

hackernews · agusnicco · 12月29日 20:17 · [社区讨论](https://news.ycombinator.com/item?id=51109304)

**「背景」** 讨论涉及的背景是 IPv6 套接字的双栈使用：同一套接字可处理 IPv6 与 IPv4 流量，因此 IPv6 相关路径可能波及原本的 IPv4 入口。评论者提到，OpenBSD 已移除通过 IPv6 套接字使用 IPv4 的能力；他未说明当时是否有具体漏洞驱动这一变更，只认为这是 OpenBSD 预防性移除被视作不必要功能的做法。

**「影响」** 在所给材料没有官方修复细节的情况下，有评论者给出了用 iptables 丢弃特定 ICMP destination-unreachable 报文的规则，供受影响系统作为应对措施；该评论同时提醒，邮件列表归档会把命令行中的部分内容误识别为邮箱地址而截坏，因此使用前应核对原文并测试规则。

**「社区讨论」** 评论区的分歧集中在披露时点与影响范围：有人质疑漏洞为何常在补丁发布后才公开，并有评论者称“所有版本受影响”的说法不准确、7.4 不受影响；也有人认为代码量达到一定规模后，补丁本身可能留下新缺口。另有评论者以 OpenBSD 移除 IPv6 套接字的 IPv4 支持为例，主张这类功能属于可通过预防性移除来减少的复杂性。

**标签**: `#linux-kernel`, `#security-vulnerability`, `#networking`, `#ipv6`, `#open-source`

---

## 国内外重要新闻

<a id="item-world-news-1"></a>
### [特朗普称对古巴军事打击“完全成功”并称古巴构成直接威胁](https://www.cnbc.com/2026/12/28/trump-cuba-strikes-press-conference.html) ⭐️ 8.0/10

据 CNBC 报道，特朗普在美军袭击古巴后称此次打击“完全成功”，并把古巴称为对美国本土的“直接威胁”。他还暗示，进一步军事行动仍有可能。

rss · CNBC World · 12月29日 13:11

**「背景」** 此前，特朗普于 2026 年 1 月签署针对古巴的行政令，宣布国家紧急状态，并允许对向古巴供应石油的国家征收关税。

**「影响」** 古巴常驻联合国代表称，此次打击危及地区和国际安全；联合国安理会将召开紧急会议讨论此事。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Cuba%E2%80%93United_States_relations">Cuba – United States relations - Wikipedia</a></li>
<li><a href="https://www.france24.com/en/americas/20261229-live-un-security-council-to-hold-emergency-meeting-on-us-strikes-on-cuba">Live: Cuba ’ s UN envoy says island has no offensive... - France 24</a></li>

</ul>
</details>

**标签**: `#Cuba`, `#US-Cuba relations`, `#military strike`, `#geopolitics`, `#Trump`

---

<a id="item-world-news-2"></a>
### [特朗普称美国“完全控制”霍尔木兹海峡，伊朗质疑美方谈判诚意](https://www.cnbc.com/2026/12/29/us-trump-iran-war-oil.html) ⭐️ 7.0/10

特朗普 12 月 29 日称，美国已“完全控制”霍尔木兹海峡；伊朗方面表示，直接谈判取决于华盛顿是否满足其要求。据 CNBC 报道，自 12 月 14 日以来，海峡及周边已有数十艘船只遇袭。

rss · CNBC World · 12月29日 13:00

**「背景」** 霍尔木兹海峡是全球能源海运的关键通道；据维基百科相关条目，自 2026 年 2 月 28 日美国和以色列对伊朗发动空袭以来，伊朗已大体阻断该海峡的航运。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/2026_Strait_of_Hormuz_crisis">2026 Strait of Hormuz crisis - Wikipedia</a></li>

</ul>
</details>

**标签**: `#霍尔木兹海峡`, `#美伊关系`, `#航运安全`, `#能源安全`, `#外交谈判`

---

<a id="item-world-news-3"></a>
### [谷歌称攻击者从测试环境窃取两款 Gemini 模型代码](https://www.cnbc.com/2026/12/29/google-says-attacker-stole-code-of-gemini-ai-models-in-cyber-breach.html) ⭐️ 6.0/10

谷歌在一份文件中表示，一名攻击者上周利用一名员工的登录凭证，从测试环境窃取了两款 Gemini 人工智能模型的代码。谷歌未披露攻击者身份、代码泄露规模，也未说明是否影响模型的实际部署。

rss · CNBC World · 12月29日 21:08

**「背景」** 据媒体报道，失窃的代码分别涉及 Gemini 4 的 Hydrogen 和 Carbon 两个模型，入侵发生在圣诞节假期；谷歌没有说明攻击者是否一并取得了让模型运行的权重参数。谷歌还称正配合执法部门调查，并提到已发现多起试图访问、蒸馏或外带 AI 模型代码的行为。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://thehackernews.com/2026/12/google-confirms-hackers-stole-gemini-4.html">Google Confirms Hackers Stole Gemini 4 AI Model Code in...</a></li>
<li><a href="https://www.theguardian.com/technology/2026/dec/29/google-cyberattack-ai-gemini-models">Google reports cyber-attack on two of its AI Gemini models | Google</a></li>
<li><a href="https://thenextweb.com/news/google-gemini-4-code-stolen-hydrogen-carbon-breach">Google says an attacker stole code from two Gemini AI models</a></li>

</ul>
</details>

**标签**: `#AI security`, `#cyber breach`, `#Google Gemini`, `#intellectual property`, `#corporate disclosure`

---

<a id="item-world-news-4"></a>
### [美国国会通过芯片出口管制立法，此前美中贸易休战延长六个月](https://www.cnbc.com/2026/12/29/chip-export-bill-us-china.html) ⭐️ 6.0/10

美国国会通过了一项收紧芯片出口管制的立法，这件事发生在华盛顿与北京将双边贸易休战延长六个月之后。所提供的报道没有说明该立法的具体管制范围、生效时间或签署情况，也未说明是否已由总统签署。

rss · CNBC World · 12月29日 04:42

**「背景」** 在芯片管制方面，据媒体报道，美国参议院于 12 月 20 日以一致同意方式通过一揽子措施；这些措施包含多项先前相关法案中的出口管制条款，并修订 2018 年《出口管制改革法》。涉及贸易的另一份报道称，这次被延长六个月的是被称为《釜山协议》的美中贸易休战安排，有效期到 2027 年 7 月，期间维持现行关税水平。一名白宫官员表示，国会的芯片出口管制立法是“不必要的干预”，很大程度上只是将总统已经实施的政策写入法律。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.globaltimes.cn/page/202612/1376703.shtml">US chip export control bill draws strong backlash from China , Europe</a></li>
<li><a href="https://www.unite.ai/senate-passes-ai-chip-export-control-package-sending-it-to-house/">Senate Passes AI Chip Export - Control Package, Sending It to House</a></li>
<li><a href="https://www.axios.com/2026/12/27/trump-china-taiwan-invasion">Exclusive: Trump warns chip bill could lead to World War III</a></li>
<li><a href="https://www.foxbusiness.com/politics/trump-extends-china-trade-truce-chip-export-curbs">US extends China trade truce six months as Trump weighs chip bill</a></li>

</ul>
</details>

**标签**: `#US-China relations`, `#semiconductor export controls`, `#trade truce`, `#technology policy`

---

<a id="item-world-news-5"></a>
### [美国将中国存储芯片企业长鑫存储移出五角大楼名单](https://news.google.com/rss/articles/CBMidkFVX3lxTE5xZlZHT3k5WlIwSWJLYWt0SXA0TXR3eHdySGVvbWVpOFc5Zzc2djBMbUFRUmxFd2U1WTVRN2p6Ymx5SVFwVmJUaE50S1JOaUtXelZZLVpWNGZ1eVduQ0Q4WXlPbDRVemdpeGJUcDhMYTBqZjlGNEE?oc=5) ⭐️ 6.0/10

据《台北时报》报道，美国已将中国存储芯片企业长鑫存储（CXMT）从五角大楼的黑名单中移除。报道未提供美方官方确认或具体生效时间。

google\_news · Taipei Times · 12月29日 16:00

**「背景」** 五角大楼的这份名单通常指依据美国《国防授权法》第 1260H 条列出的“涉嫌协助中国军方”企业名单；企业一旦被列入其中，就会面临美国国防部采购方面的限制。据雅虎财经报道，此次移除发生在中美就人工智能芯片限制问题发生争执之后。

**「影响」** 据 Engadget 报道，苹果据称正考虑采用长鑫存储的存储芯片；如果推进采购，移除名单可能减少美国企业与其合作时的合规顾虑。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://finance.yahoo.com/technology/ai/articles/us-removes-chinese-memory-linchpin-002331258.html">US Removes Chinese Memory Linchpin CXMT from Pentagon ...</a></li>
<li><a href="https://www.globaltimes.cn/page/202612/1377101.shtml">CXMT removed from Pentagon list , showing... - Global Times</a></li>
<li><a href="https://www.engadget.com/2358525/pentagon-removes-cxmt-blacklist/">Pentagon Removes Chinese RAM Manufacturer CXMT From Its...</a></li>

</ul>
</details>

**标签**: `#US-China relations`, `#semiconductors`, `#Pentagon blacklist`, `#CXMT`, `#technology policy`

---

<a id="item-world-news-6"></a>
### [美国众议院能源和商业委员会将于 2 月就 AI 举行听证，邀请马斯克、奥尔特曼等 CEO 作证](https://www.cnbc.com/2026/12/29/house-democrats-ai-hearing-musk-altman-zuckerberg.html) ⭐️ 5.0/10

即将出任美国众议院能源和商业委员会主席的民主党众议员弗兰克·帕隆（Frank Pallone）周二宣布，马斯克、阿莫代伊、奥尔特曼和扎克伯格等前沿人工智能公司首席执行官将于 2027 年 2 月到该委员会作证。目前仅公布了听证安排，尚无立法或政策结果。

rss · CNBC World · 12月29日 21:53

**「背景」** 帕隆是即将上任的委员会主席。据 Axios 和彭博报道，受邀作证的还包括 Alphabet 首席执行官皮查伊（Sundar Pichai），邀请以帕隆周二发出的信函形式公布。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.axios.com/2026/12/29/ai-anthropic-amodei-altman-musk-meta-hearing">Amodei , Altman , Musk and Zuckerberg to testify to Congress in...</a></li>
<li><a href="https://www.bloomberg.com/news/articles/2026-12-29/musk-altman-pichai-and-amodei-to-sit-for-house-ai-hearing">Tech CEOs Including Musk , Altman , Pichai to Testify at US House AI ...</a></li>

</ul>
</details>

**标签**: `#AI regulation`, `#US Congress`, `#tech CEOs`, `#congressional hearings`, `#policy oversight`

---

<a id="item-world-news-7"></a>
### [研究称企业内幕人士借信托向继承人转移至少 1780 亿美元](https://www.cnbc.com/2026/12/29/executives-passed-178-billion-to-heirs-tax-free-using-trusts-new-study.html) ⭐️ 5.0/10

一项研究称，企业内幕人士利用授予人保留年金信托（GRAT）向继承人转移了至少 1780 亿美元资产，并规避了大量赠与税。报道未说明研究机构、估算方法、适用时间范围或税务机关的确认情况。

rss · CNBC World · 12月29日 14:12

**「背景」** 授予人保留年金信托是美国常见的遗产规划工具：设立人将股票等资产放入信托，在特定期限内每年收回约定年金，期满后资产增值部分可传给继承人，赠与税很少或为零。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Grantor_retained_annuity_trust">Grantor retained annuity trust - Wikipedia</a></li>
<li><a href="https://www.citizensbank.com/private-banking/insights/grantor-retained-annuity-trusts.aspx">Grantor Retained Annuity Trusts (GRATs): Wealth Transfer...</a></li>

</ul>
</details>

**标签**: `#税收政策`, `#信托`, `#企业高管`, `#财富不平等`, `#税务规避`

---

## GitHub AI 开源热榜

<a id="item-github-ai-1"></a>
### [MLflow 本周新增 1505 个 GitHub Star](https://github.com/mlflow/mlflow) ⭐️ 8.0/10

mlflow/mlflow 是一个用 Python 编写的开源 AI 工程平台，可帮助团队调试、评估、监控和优化智能体、大语言模型及机器学习应用；它还支持控制成本，并管理对模型和数据的访问。该项目本周在 GitHub 获得 1505 个 star，累计 star 数为 30861。

github · mlflow · 12月30日 01:24

**「背景」** 它属于 MLOps/LLMOps 工具这一类，面向需要把模型和大语言模型应用投入生产、并在开发与运行阶段持续检查效果的团队。

**标签**: `#MLOps`, `#LLMOps`, `#Model Evaluation`, `#Open Source`, `#Python`

---

<a id="item-github-ai-2"></a>
### [anarlog：Rust 编写的本地优先会议笔记工具](https://github.com/fastrepl/anarlog) ⭐️ 8.0/10

fastrepl/anarlog 是一个用 Rust 编写的开源 AI 会议笔记工具，面向私密会议场景，强调本地优先、无需会议机器人加入，并允许用户自带模型服务密钥。GitHub 页面显示，该项目累计获得 15,352 个 star，本周新增 2,379 个。

github · fastrepl · 12月30日 01:24

**「背景」** 项目将自身定位为 Granola 的替代品，把“不让机器人加入会议”和用本地 SQLite 保存数据作为主要差异点；项目采用原生 Rust/GPUI 实现，模型调用所需的密钥由用户自行提供。

**标签**: `#AI meeting notes`, `#local-first`, `#privacy`, `#Rust`, `#GitHub trending`

---

<a id="item-github-ai-3"></a>
### [Anthropic 开源 sandbox-runtime：无需容器的操作系统级沙箱](https://github.com/anthropics/sandbox-runtime) ⭐️ 8.0/10

Anthropic 在 GitHub 开源的 sandbox-runtime 是一个用 TypeScript 编写的轻量级沙箱工具，能在不依赖容器的情况下，在操作系统层面限制任意进程访问文件系统和网络。该仓库累计获得 8,747 星，本周新增 1,075 星。

github · anthropics · 12月30日 01:24

**「背景」** 若要对进程做文件系统和网络隔离，常见做法是使用容器；sandbox-runtime 则定位为直接作用于操作系统层面的限制工具，不需要先启动容器。

**「影响」** 对于不想或者无法引入容器、但又需要限制本机进程访问范围和网络连接的开发者，这类工具提供了一种更轻量的隔离方式。

**标签**: `#AI 基础设施`, `#沙箱安全`, `#Agent 工具链`, `#TypeScript`, `#开源`

---

<a id="item-github-ai-4"></a>
### [MinerU：将复杂 PDF 和 Office 文档转为大模型可用的 Markdown/JSON](https://github.com/opendatalab/MinerU) ⭐️ 8.0/10

MinerU 是 opendatalab 开源的 Python 文档解析工具，用于把复杂的 PDF 和 Office 文档转换成供大模型与 Agent 工作流使用的 Markdown 或 JSON。GitHub 周趋势榜显示，该项目本周新增 3,455 star，总 star 达 89,048。

github · opendatalab · 12月30日 01:24

**「背景」** 这类工具处在原始文档与大模型输入之间，常用于检索增强生成（RAG）或 Agent 流程之前的资料预处理，把版式复杂的文件整理成模型更容易读取的结构化文本。

**「影响」** 对需要批量处理文档的 RAG 和 Agent 开发者，它把格式转换放在数据准备阶段完成，后续可直接使用 Markdown/JSON，而不必为每份文档单独设计解析流程。

**标签**: `#文档解析`, `#PDF转Markdown`, `#LLM数据准备`, `#Agent工具`, `#Python`

---

<a id="item-github-ai-5"></a>
### [0x0funky/agent-sprite-forge：用 Agent 技能生成 2D 游戏美术](https://github.com/0x0funky/agent-sprite-forge) ⭐️ 7.0/10

0x0funky/agent-sprite-forge 是一个 Python 项目；仓库描述称，该项目通过供 AI 代理调用的技能模块（Agent skills），把请求转换为 2D 游戏角色、动作和地图，并称现在可以生成能在浏览器中游玩的完整游戏。项目总 star 为 13,078，本周新增 5,225、今日新增 2,086；但现有材料没有 README、安装说明、发布版本或维护记录，因此尚无法核实这些能力是否可以直接使用。

github · 0x0funky · 12月30日 01:24

**「背景」** 该项目属于 AI 编程助手的技能扩展；这类扩展通常由提示、脚本或配置组成，让代理执行特定的生成任务，而该扩展要执行的任务是生成 2D 游戏美术素材。

**标签**: `#Agent Skills`, `#2D Game Art`, `#AI Game Generation`, `#GitHub Trending`, `#Python`

---

<a id="item-github-ai-6"></a>
### [infiniflow/ragflow：RAG 引擎日增 280 star，总 star 约 9.7 万](https://github.com/infiniflow/ragflow) ⭐️ 7.0/10

infiniflow/ragflow 是一个检索增强生成（RAG）引擎，仓库描述称其已从 RAG 引擎扩展为「面向 agent 的原生数据库」和上下文基础设施，用来为大模型提供可检索的外部资料。它是 GitHub 当日趋势榜项目，截至收录时总 star 为 96,688，当日新增 280，主要编程语言为 Go；本次材料没有给出具体版本号、发布记录或许可证信息。

github · infiniflow · 12月30日 01:23

**「背景」** 检索增强生成通常指大模型在作答前先检索自己的文档或知识库，再把检索到的片段交给模型，用来减少凭空生成。ragflow 属于这类流程的基础设施，账号描述给出的定位是「面向 agent 的原生数据库」，即同时面向检索增强生成和 AI Agent 场景；但材料没有说明它与其他同类方案的差异，也没有说明本次上榜对应的功能变化。

**标签**: `#RAG`, `#AI Agent`, `#检索增强生成`, `#开源基础设施`

---

<a id="item-github-ai-7"></a>
### [NVIDIA/NOCA：覆盖桌面、浏览器和终端的计算机操作智能体](https://github.com/NVIDIA/NOCA) ⭐️ 7.0/10

NVIDIA/NOCA 是 NVIDIA 在 GitHub 上的计算机操作智能体与命令行工具项目。仓库说明称，它可在隔离的目标机器上执行桌面、浏览器和终端操作。项目主要用 Python 编写，本周新增 7,007 个 star，总数为 14,514 个 star。现有材料没有展示安装方式、文档完整度或已实现能力的边界，因此无法确认它的成熟度。

github · NVIDIA · 12月30日 01:24

**「背景」** 计算机操作智能体是让模型代替人操作图形界面或命令行的工具。NOCA 的仓库说明称，它强调在隔离目标机上运行，并同时覆盖桌面、浏览器和终端三类工作流。

**标签**: `#computer-use agent`, `#CLI`, `#desktop automation`, `#NVIDIA`, `#GitHub trending`

---

## 财经新闻

<a id="item-finance-news-1"></a>
### [联邦银行监管机构公布社区再投资法年度资产规模门槛](https://www.federalreserve.gov/newsevents/pressreleases/bcreg20261229a.htm) ⭐️ 3.0/10

美联储等联邦银行监管机构发布了社区再投资法（CRA）下按年度更新的资产规模门槛，来源公告中没有列出具体的门槛金额。这类门槛用于判定银行在 CRA 审查中属于哪一类别。

rss · Federal Reserve · 12月29日 19:00

**「背景」** CRA 要求银行在其吸收存款的社区提供信贷等服务，监管机构按资产规模把银行划分为“小型银行”等类别并适用不同的审查标准，其中资产规模门槛每年重新计算；本次发布的是美联储与联邦存款保险公司（FDIC）的 2026 年更新版本。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.federalregister.gov/documents/2026/01/07/2026-00042/community-reinvestment-act-regulations-asset-size-thresholds">Federal Register :: Community Reinvestment Act Regulations...</a></li>
<li><a href="https://compliancealliance.com/news-events/entry/agencies-release-annual-asset-size-thresholds-under-community-reinvestment-act-regulations-5/">Agencies release annual asset - size thresholds under Community ...</a></li>

</ul>
</details>

**标签**: `#Community Reinvestment Act`, `#bank regulation`, `#Federal Reserve`, `#asset thresholds`, `#routine regulatory update`

---

<a id="item-finance-news-2"></a>
### [CNBC 展望 2027 年预测市场：体育推动增长后，焦点转向法院与国会](https://www.cnbc.com/2026/12/29/what-2027-has-in-store-for-prediction-markets.html) ⭐️ 2.0/10

美国消费者新闻与商业频道（CNBC）于 12 月 29 日发布预测市场前瞻文章，称体育赛事推动了该行业在 2026 年的增长，并称接下来要看法院和国会可能采取哪些行动。目前该文只有一句导语，没有给出具体数据、判决结果或立法进展。

rss · CNBC Markets · 12月29日 14:51

**「背景」** 预测市场通过“事件合约”让人对现实事件的结果下注或交易；在美国联邦层面，商品期货交易委员会（CFTC）将其作为衍生品监管，但多个州认为这属于博彩并加以抵制，因此形成联邦层面认可、州层面反对的“双重监管”局面。

**「影响」** 对 Kalshi、Polymarket 等平台而言，CFTC 已表示计划就预测市场制定规则并公开征求意见，加上不同联邦上诉法院之间的分歧，这些平台仍要应对联邦与州两套规则并存的合规不确定性。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://track360.io/blog/prediction-market-regulation-cftc-state-law-2026">Prediction Market Regulation 2026 : CFTC vs States</a></li>
<li><a href="https://www.sidley.com/en/insights/newsupdates/2026/02/us-cftc-signals-imminent-rulemaking-on-prediction-markets">U.S. CFTC Signals Imminent Rulemaking on Prediction Markets</a></li>
<li><a href="https://www.cnbc.com/2026/04/30/congress-kalshi-polymarket-prediction-markets-cftc.html">Dems urge CFTC to rein in prediction markets sports betting , insider...</a></li>
<li><a href="https://watcher.news/news/prediction-markets-cftc-state-regulation/">Prediction Markets Supreme Court Regulation : Circuit Split</a></li>

</ul>
</details>

**标签**: `#prediction markets`, `#financial regulation`, `#sports betting`, `#policy outlook`, `#media teaser`

---

## 科技博客

<a id="item-tech-blog-1"></a>
### [临床测量-文本配对的负对照审计](https://arxiv.org/abs/2612.43721) ⭐️ 8.0/10

rss · arXiv q-bio · 12月29日 05:00

**「背景」** 比较真实配对与随机打乱配对，常被用来检验临床测量与文本之间是否存在跨模态对应关系；但作者指出，全局打乱不仅改变就诊身份，也会破坏双方共享的上下文，因此难以判断这种对照究竟支持什么推论。研究基于 MIMIC-III 中入院前 12 小时的测量数据和前瞻性可得的临床记录（n=24,887，死亡率 10.4%）。

**「方案」** 作者把病历重新分配视为一种评估干预，采用一对一错排，并逐步保留更多已观测的基线前上下文。在 VICReg 下，真实配对的 AUROC 优势从全局打乱时的 +0.158 降至粗粒度上下文匹配时的 +0.024，而在最严格控制（严格时间匹配）下仅为 +0.0024（95% CI \[-0.0085, +0.0164\]），结果无法判定。换用一个冻结的对称 InfoNCE 目标时，最严格对照下仍有 +0.0207（\[+0.0062, +0.0301\]），配对目标交互效应为 +0.0183（\[+0.0015, +0.0290\]）；屏蔽原本会作为批内负例的患者对应文本则几乎没有影响。在 5%、10% 和 20% 的固定复核预算下，InfoNCE 对照相当于每筛查 1,000 人分别多检出 0.98、1.75 和 2.64 例死亡事件。

**「启示」** 作者认为，全局打乱可作为粗略错配的压力测试，却可能明显高估就诊特异性配对的价值；负对照的构造方式与对齐目标共同决定了这类评估能支持何种结论。

**标签**: `#construct validity`, `#clinical NLP`, `#negative controls`, `#multimodal alignment`, `#evaluation methodology`

---

<a id="item-tech-blog-2"></a>
### [预算约束菌株设计的已知最优基准](https://arxiv.org/abs/2612.44952) ⭐️ 8.0/10

rss · arXiv q-bio · 12月29日 05:00

**「背景」** 菌株设计与发酵控制通常被分开研究，但两者都要消耗同一种稀缺资源——一次有信息量的测量。作者因此把二者视为面向昂贵“预言机”（oracle）的优化问题，并构建了一个答案已知的基准，以便在统一预算下检验方法。

**「方案」** 基准以基因组尺度大肠杆菌模型 iML1515 优化生长耦合生产，缺失通过基因-蛋白-反应逻辑生效，候选设计由模拟补料分批发酵的最终滴度打分；该 oracle 的代价是替代模型所用线性规划特征的 69 倍。枚举全部 1485 个二重缺失设计后，最优可达滴度确定为 16.00 mM，目标分布呈中位数 0.93 mM 的平台，仅 3.2% 的设计超过最优值的一半。与此参照相比，经保形校准的采集门控达到 9.06±5.62 mM，贪心前向选择达到 9.26±0.00 mM，3 个随机种子不足以区分二者，作者据实将比较列为未决并给出可闭合该差距的种子数。更确定的结论有三：氨基酸目标不存在生长耦合缺失设计，因为化学计量模型不含调控；未过滤的反应集会让搜索借离子转运而非代谢取巧；公开的青霉素软测量基准已饱和，R² 达 0.997±0.001。

**「启示」** 该工作表明，带已知最优解和校准不确定性度量的基准，比单纯的性能排名更能暴露模型假设、搜索捷径与基准饱和等根本问题，也要求如实报告统计上尚不能判定的比较。

**标签**: `#strain design`, `#metabolic modeling`, `#benchmarking`, `#uncertainty calibration`, `#bioprocess optimization`

---

<a id="item-tech-blog-3"></a>
### [自测与数字上报队列监测的可观测性](https://arxiv.org/abs/2612.44960) ⭐️ 8.0/10

rss · arXiv q-bio · 12月29日 05:00

**「背景」** 基于队列的呼吸道感染监测结合自测和数字症状上报，被视为对有选择偏差的哨点监测的有益补充，但其估计感染发生率的准确性与精确性，以及设计如何影响性能，仍不清楚。

**「方案」** 作者提出将流行动态与观测过程分离的双层随机框架，在检测依从性不完美、检测灵敏度随时间变化及存在免疫逃逸病原体共循环的条件下，比较每周、症状触发及二者混合的自测方案。他们发现，平均而言估计感染发生率只捕获真实值的比例 θ；θ 取决于检测方案、依从性、灵敏度和无症状比例，而与队列规模无关。将估计值除以 θ 校准后，其精度相当于一个全观测队列，但有效规模 n\_eff 至多为实际规模的 θ 倍。若 θ 已知并校正感染至检测延迟，估计无偏且置信区间接近名义覆盖率；校准后，较大的混合检测队列可用更少计划检测达到与较小每周检测队列相当的精度。未校准时，混合检测在超过闭式推导的队列规模阈值后均方误差更低。90 个基于个体的流行模拟及一个受控随机模型、每种设计 100 次重复的结果支持这些结论，且未使用拟合常数。

**「启示」** 该研究把监测误差区分为可校准的观测偏差与抽样的随机噪声：校准能纠正前者，而扩大队列只能降低后者。

**标签**: `#epidemic surveillance`, `#cohort studies`, `#self-testing`, `#stochastic modeling`, `#bias calibration`

---

<a id="item-tech-blog-4"></a>
### [EEG 基础模型的长期身份审计与校准](https://arxiv.org/abs/2612.43278) ⭐️ 8.0/10

rss · arXiv q-bio · 12月29日 05:00

**「背景」** 冻结的 EEG 基础模型在同一个记录内匹配时，几乎能完美识别个人，这常被视为存在稳定个人签名的证据。但同一记录中的窗口也共享帽位、电极阻抗和会话状态，因此这种高准确率可能反映的是会话特异性变化，而非持久身份。

**「方案」** 作者报告了一项纵向审计：在三个公开数据集中，对 307 名在一个月至五年后再次记录的成年人测试 UBM、LaBraM、CBraMod 和 REVE 四款基础模型。对 UBM，等错误率从同次记录内的 0.3%升至五年后的 12.2%。利用其他人估计出的 20 个同日变化方向予以去除后，等错误率降至 5.8%；再将其分数与经典相位相干性分数平均，进一步降至 3.7%。事先固定的八项假设中有六项在第三个数据集上得到确认；模型还共享一个“之前—之后”方向，在一个实验室拟合后，能以 85.8%的准确率（随机水平 50%）判断另一实验室 29 名新受试者处于会话开始还是结束。

**「启示」** 作者认为，单次记录内的高识别准确率不能作为持久个人身份的证据；跨年份评估和针对会话变化的校准，才能区分真正的身份信息与会话伪影。

**标签**: `#EEG foundation models`, `#longitudinal biometrics`, `#session variability`, `#representation auditing`, `#cross-dataset generalization`

---

<a id="item-tech-blog-5"></a>
### [随机循环神经网络的平衡点复杂度](https://arxiv.org/abs/2612.43803) ⭐️ 8.0/10

rss · arXiv q-bio · 12月29日 05:00

**「背景」** 随机循环神经网络 $\\dot x=-x+JS\(x\)$ 中，$J$ 为方差 $\\sigma^2/n$ 的高斯矩阵，$S$ 光滑有界且满足 $S\(0\)=0$、$S'\(0\)=1$。当 $S$ 为 sigmoid 时，原点在 $\\sigma=1$ 处失稳并出现混沌，文献预期此时会涌现指数多个平衡点，但对其增长速率存在分歧。

**「方案」** 作者将原点之外平衡点的期望数量写为 $e^\{n\\Sigma\(\\sigma\)\}$，通过关于概率密度的变分问题定义复杂度 $\\Sigma$，并结合 Kac–Rice 公式以及高斯矩阵行列式二阶矩和自平均性质的新结果，按 $S$ 在原点的局部行为对 $\\sigma=1$ 附近的复杂度分类。若 $S''\(0\)=0$ 且 $S'''\(0\)&lt;0$，则 $\\sigma&gt;1$ 时原点附近的复杂度为 $\(2/3\)^4\(\\sigma-1\)^3+O\(\(\\sigma-1\)^4\)$；若 $S''\(0\)\\neq0$ 且 $D=-8S'''\(0\)-7S''\(0\)^2&gt;0$，则为 $S''\(0\)^2\(\\sigma-1\)^2/D+O\(\(\\sigma-1\)^3\)$；若 $D&lt;0$，平衡点会在 $\\sigma=1$ 之前增殖。作者进一步指出，在第一种情形且 $S$ 为全局满足 $\|S'\|\\le1$ 的 sigmoid 时，三次律适用于全部平衡点的计数，而不只限于原点附近。

**「启示」** 该分析为文献中的速率分歧提供了统一解释，表明过渡点附近平衡点的指数级增长由激活函数在原点的低阶导数决定，并证明 Stubenrauch 等人对 $S=\\tanh$ 的结果具有普适性。

**标签**: `#random neural networks`, `#equilibrium complexity`, `#Kac-Rice formula`, `#dynamical systems`, `#mathematical analysis`

---
{% endraw %}
