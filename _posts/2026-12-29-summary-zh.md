---
layout: default
title: "Horizon Summary: 2026-12-29 (ZH)"
date: 2026-12-29
lang: zh
---

{% raw %}
<p class="hz-updated">更新于北京时间 2026-12-29 21:48</p>

> 从 187 条内容中筛选出 23 条重要资讯。

---

**科技新闻**
1. [Ansible Galaxy 官方仓库被曝重大入侵](#item-tech-news-1) ⭐️ 8.0/10
2. [Anthropic 移除 Claude 的“Umber Finch”设备扫描模块](#item-tech-news-2) ⭐️ 8.0/10
3. [Linux man-pages 项目因缺乏资金停止维护](#item-tech-news-3) ⭐️ 8.0/10
4. [莫里斯蠕虫源代码 38 年后被寻回](#item-tech-news-4) ⭐️ 7.0/10

**国内外重要新闻**
1. [特朗普称美国“完全控制”霍尔木兹海峡，伊朗为直接谈判设定条件](#item-world-news-1) ⭐️ 7.0/10
2. [特朗普称美国对古巴打击“完全成功”](#item-world-news-2) ⭐️ 7.0/10
3. [特朗普称将不签署芯片出口管制法案，法案将自动生效](#item-world-news-3) ⭐️ 7.0/10
4. [新加坡对 Megaspeed 提起刑事指控](#item-world-news-4) ⭐️ 6.0/10
5. [美国航空暂停古巴航班至至少 1 月 2 日](#item-world-news-5) ⭐️ 5.0/10
6. [特朗普称美联储是美国“最大、最危险的敌人”并呼吁降息](#item-world-news-6) ⭐️ 5.0/10
7. [CNBC：美国推动更严格芯片出口管制立法，中美贸易休战面临考验](#item-world-news-7) ⭐️ 5.0/10

**GitHub AI 开源热榜**
1. [MLflow 进入 GitHub 每周趋势榜，本周新增 1,426 个 star](#item-github-ai-1) ⭐️ 9.0/10
2. [开源 RAG 引擎 RAGFlow 登上 GitHub 日榜](#item-github-ai-2) ⭐️ 8.0/10
3. [NVIDIA 发布 NOCA：面向桌面、浏览器和终端的计算机操作代理](#item-github-ai-3) ⭐️ 8.0/10
4. [Anthropic 开源无容器沙箱运行时](#item-github-ai-4) ⭐️ 8.0/10
5. [MinerU 将复杂文档转换为大模型可用的 Markdown/JSON](#item-github-ai-5) ⭐️ 8.0/10
6. [0x0funky/agent-sprite-forge：宣称能把请求变成 2D 游戏美术和浏览器可玩游戏的 Python 项目](#item-github-ai-6) ⭐️ 7.0/10
7. [Deep-Live-Cam：用单张图片实时换脸的 Python 工具](#item-github-ai-7) ⭐️ 7.0/10

**财经新闻**
1. [特朗普称美联储是美国的"最危险的敌人"，呼吁降息](#item-finance-news-1) ⭐️ 4.0/10
2. [CNBC 年终回顾：2026 年市场经历创纪录股市上涨、AI 交易波动、石油冲击与货币政策转向](#item-finance-news-2) ⭐️ 3.0/10

**科技博客**
1. [全局打乱对照会高估临床跨模态配对价值](#item-tech-blog-1) ⭐️ 8.0/10
2. [EEG 基础模型跨年审计：会话身份并非长期身份](#item-tech-blog-2) ⭐️ 8.0/10
3. [虚拟染色的标本读取与训练补全](#item-tech-blog-3) ⭐️ 7.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [Ansible Galaxy 官方仓库被曝重大入侵](https://lava.security/blog/ansible-galaxy-compromise) ⭐️ 8.0/10

Ansible 官方 Galaxy 仓库被曝发生重大入侵，影响通过该注册表获取 collections 的用户。评论区引用的通告片段称，自 12 月 7 日攻击发生以来，直接从 Galaxy 或经镜像、缓存下载过 collections 的组织应验证内容完整性。目前提供的材料未说明攻击范围、入口或根因等细节。

hackernews · geerlingguy · 12月28日 17:00 · [社区讨论](https://news.ycombinator.com/item?id=51090466)

**「背景」** Ansible Galaxy 是 Ansible 官方的包与内容注册表，用户通过它获取可复用的 collections 和 roles，而非仅从本地维护这些内容。

**「影响」** 在 12 月 7 日之后通过 Galaxy 获取过 collections 的组织，需要同时考虑直接下载和镜像、缓存传播的路径，并核查已安装内容的来源与完整性。

**「社区讨论」** 有评论者认为包管理器仓库正处于最高风险，并提到一份说明如何核查已安装 collections、roles 的版本、路径、来源和日期的内容被转载到 Ansible 论坛；也有人分享 StepSecurity 的第三方分析链接，但评论未给出其结论。另有自托管用户表示计划把公开服务迁入 VPN 以缩小暴露面，这属于个人应对判断，而非对本次事件范围的确认。

**标签**: `#supply-chain security`, `#Ansible`, `#package registries`, `#open-source security`, `#incident response`

---

<a id="item-tech-news-2"></a>
### [Anthropic 移除 Claude 的“Umber Finch”设备扫描模块](https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner) ⭐️ 8.0/10

Anthropic 已从 Claude 中移除名为“Umber Finch”的未披露模块；据 The Verge 报道，该模块会静默扫描用户设备。开发者 WildVariable 称，该模块在他的 PC 上执行了 153 项原生系统查询，并生成包含 136 个数据字段的报告。现有公开信息尚未说明该模块的具体用途、受影响平台的范围，以及 Anthropic 为何将其加入 Claude。

hackernews · frabjoused · 12月29日 11:12 · [社区讨论](https://news.ycombinator.com/item?id=51101985)

**「背景」** 设备指纹采集通常通过读取系统参数来识别设备，常用于反欺诈和风控，但正常做法应向用户说明采集范围。此次争议的核心在于，这些查询究竟属于未披露的设备指纹采集，还是更接近恶意软件行为。

**「社区讨论」** 评论区对模块性质存在明显分歧：pyronite 认为它更像是用于反欺诈的设备指纹采集，而 rawsyn 等人则称其更像恶意软件，并质疑这是否属于“功能”。评论者 bryancoxwell 还指出，原帖提到 iOS 和 Android 设备也参与了“类似测试”，但没有提供更多细节。

**标签**: `#privacy`, `#security`, `#Anthropic`, `#Claude`, `#AI products`

---

<a id="item-tech-news-3"></a>
### [Linux man-pages 项目因缺乏资金停止维护](https://lwn.net/ml/all/ay2sbs7hA4yy04_x@devuan/) ⭐️ 8.0/10

一则发布在 LWN 邮件列表上的帖子报告称，Linux man-pages 项目因资金不足已不再维护；由于帖子原文未被收录，停止维护的具体时间、覆盖范围和后续接手安排均不清楚。man-pages 是记载 Linux 内核接口与系统调用的手册页集合，依赖它作为权威参考的开发者可能面临文档更新缺少专职维护者的局面。评论者还提到，长期维护者 Michael Kerrisk 自 2004 年到 2021 年主持该项目，之后交给继任者，如今继任者也已停止维护。

hackernews · LawnGnome · 12月28日 20:16 · [社区讨论](https://news.ycombinator.com/item?id=51093501)

**「背景」** man-pages 项目提供系统调用、C 库函数和内核接口的手册页，是 Linux 开发者查阅接口行为与限制时的常用第一手资料。据评论者 SEJeff 的说法，Michael Kerrisk 从 2004 年到 2021 年一直维护该项目，贡献量巨大，此后将维护工作移交给了继任者。

**「影响」** 现有材料中没有公布替代维护者、资助来源或接管机构，因此依赖手册页查阅系统调用与内核接口的开发者需要考虑到更新可能滞后、无人长期负责修订的情况。

**「社区讨论」** 评论者围绕 AI 能否取代这类文档工作存在明显分歧：wqtz 认为技术写作是对 AI 冲击最重的岗位之一，其认识的从业者多已被裁或转行，并质疑“AI 可以做这件事”的说法；jesol 与 protortyp 则表示不让大模型撰写面向人类的文档和定义性内容，只让它阅读辅助，并称赞成熟手册页的清晰文风难以被 LLM 替代。SEJeff 以当年为 procfs 提交补丁、被逐行打磨 nroff 排版的经历，表达了对这几次交接的惋惜。

**标签**: `#Linux`, `#open source`, `#documentation`, `#funding`, `#man-pages`

---

<a id="item-tech-news-4"></a>
### [莫里斯蠕虫源代码 38 年后被寻回](https://www.stratosphereips.org/blog/2026/12/26/hunting-for-the-worm) ⭐️ 7.0/10

Stratosphere IPS 博客的一篇报告称，莫里斯蠕虫的源代码归档在 38 年后被寻回。评论引用文章称，该归档约有 300 个文件，包括蠕虫的原始二进制文件、伯克利反编译版本、加密文件、程序、文章和信件，以及罗伯特·莫里斯为工作所做的六份蠕虫版本备份。由于目前没有可供独立核验的完整来源内容，评论者质疑这批材料是否确实包含原始源代码，而非更多反编译或不完整的内容。

hackernews · WaluigiBSOD · 12月28日 22:13 · [社区讨论](https://news.ycombinator.com/item?id=51095312)

**「背景」** 莫里斯蠕虫得名于罗伯特·T·莫里斯，是早期互联网蠕虫事件的核心对象；据评论所引文章，寻访者从 1988 年的原始报告和论文出发，联系了 30 多位与蠕虫分析有关的人。此次归档受到关注，是因为原始恶意代码的源码比反编译版本更能说明其构造与传播方式，但前提是能确认材料确为原始来源。

**「影响」** 对研究早期蠕虫的学者而言，这批归档只有在原始源码、二进制文件和反编译产物被明确区分并独立验证后，才适合作为分析莫里斯蠕虫原始实现的依据。

**「社区讨论」** 评论区的主要争论集中在归档的真实性：有评论者引用文章所称的约 300 个文件和六个版本，认为这可能仍是一次反编译产物，且其他“缺失”文件只是未公开，并不能单独证明蠕虫原始代码不在包内。

**标签**: `#Morris Worm`, `#malware history`, `#source code recovery`, `#cybersecurity`, `#digital preservation`

---

## 国内外重要新闻

<a id="item-world-news-1"></a>
### [特朗普称美国“完全控制”霍尔木兹海峡，伊朗为直接谈判设定条件](https://www.cnbc.com/2026/12/29/us-trump-iran-war-oil.html) ⭐️ 7.0/10

美国总统特朗普 12 月 28 日在佛罗里达州海湖庄园记者会上称，美国对霍尔木兹海峡拥有“完全控制”；伊朗方面则表示，恢复直接谈判需华盛顿先满足其要求。据 CNBC 报道，自 12 月 14 日以来，海峡内及周边已有数十艘船只遇袭。

rss · CNBC World · 12月29日 13:00

**「背景」** 霍尔木兹海峡是沙特、伊拉克等国石油外运的必经水道。此前 12 月 1 日伊朗称有三艘船在海峡触雷，伊朗革命卫队海军 12 月 5 日称其近期行动展示了保障本国相关海域利益的能力。特朗普此前也曾多次表示该海峡处于美国控制之下。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/2026_Strait_of_Hormuz_crisis">2026 Strait of Hormuz crisis - Wikipedia</a></li>

</ul>
</details>

**标签**: `#霍尔木兹海峡`, `#美伊关系`, `#航运安全`, `#全球能源供应`, `#地缘政治`

---

<a id="item-world-news-2"></a>
### [特朗普称美国对古巴打击“完全成功”](https://www.cnbc.com/2026/12/28/trump-cuba-strikes-press-conference.html) ⭐️ 7.0/10

在美军对古巴发动打击后，美国总统特朗普称此次行动“完全成功”，并表示古巴对美国本土构成“直接威胁”。他说，被打击的军事设施被用于制造可能威胁美国的攻击型无人机，并警告若古巴采取进攻性行动，美方将作出更严厉回应。

rss · CNBC World · 12月29日 13:11

**「背景」** 据媒体报道，这次打击发生在 12 月 28 日，目标包括哈瓦那港一处军事设施和海军船厂，是冷战以来美古之间首次直接冲突；特朗普此前在“真实社交”上宣布了这次“精确”打击。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.thenationalnews.com/news/us/2026/12/28/us-attacks-cuba-trump-threat/">Trump says Cuba strikes &#x27;a great success&#x27;, with targets &#x27;complete...</a></li>
<li><a href="https://cyprus-mail.com/2026/12/28/trump-announces-strikes-on-cuba-and-warns-of-further-military-action">US strikes on Cuba</a></li>

</ul>
</details>

**标签**: `#US-Cuba relations`, `#military strike`, `#Trump administration`, `#regional security`, `#foreign policy`

---

<a id="item-world-news-3"></a>
### [特朗普称将不签署芯片出口管制法案，法案将自动生效](https://www.cnbc.com/2026/12/27/trump-chip-export-control-bill.html) ⭐️ 7.0/10

特朗普表示他不会签署国会通过的芯片出口管制法案。若他在收到法案后 10 天内既不签署也不否决，该法案将自动成为法律。

rss · CNBC World · 12月28日 14:21

**「背景」** 按美国宪法规定，总统收到国会通过的法案后，若 10 天内既不签署也不否决，法案即自动生效，无需总统签字。特朗普此次表态意味着这一程序将照常走完。

**「影响」** 这项法案要求商务部识别美国及其盟友供应的“关键卡脖子”半导体制造设备，以及需要出口管制的受关注国家境内的相关设施，为后续管制划定具体范围。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://hwglaw.com/2026/12/28/congress-passes-export-controls-modernization-act-of-2026/">Congress Passes Export Controls Modernization Act of 2026</a></li>

</ul>
</details>

**标签**: `#美国`, `#芯片出口管制`, `#立法`, `#科技政策`, `#国际贸易`

---

<a id="item-world-news-4"></a>
### [新加坡对 Megaspeed 提起刑事指控](https://news.google.com/rss/articles/CBMidkFVX3lxTE11cEE1dlBGRFd2SzhNMVA2aENrakFUMDZNa2gzdk8tVVBiQzJkLU5DX2dtYzRqbUljSW0tcnZBWnJmc3E4WExsQlNPR3ZnQW9zSEhZLTNabW83NnpqajQ2dGluOGZjVmNTbnR4QzN0QWY4MXZybXc?oc=5) ⭐️ 6.0/10

新加坡检方对 Megaspeed 提起刑事指控，指其共谋转移 576 台搭载英伟达芯片的服务器，价值 1.6184 亿美元，并称这些服务器是犯罪所得。该消息由《台北时报》报道，具体罪名与后续司法程序尚未披露。

google\_news · Taipei Times · 12月28日 16:00

**「背景」** 「犯罪所得」指通过违法行为取得的财物；若检方认定这批服务器属于犯罪所得，转移行为本身即可构成新的刑事罪名。目前公开信息只有一句案情摘要，指控范围及 Megaspeed 方面的回应均未见披露。

**标签**: `#export controls`, `#AI chips`, `#Singapore`, `#semiconductors`, `#law enforcement`

---

<a id="item-world-news-5"></a>
### [美国航空暂停古巴航班至至少 1 月 2 日](https://www.cnbc.com/2026/12/28/cuba-flights-halted-after-us-attack.html) ⭐️ 5.0/10

美国航空（American Airlines）已暂停美国与古巴之间的航班，至少到 1 月 2 日。此前，美国联邦航空管理局（FAA）在美国对古巴发动军事打击后，禁止美国民航进入古巴空域。美国航空是美国运营古巴航线最多的航空公司。

rss · CNBC World · 12月29日 11:19

**「背景」** 据媒体报道，FAA 是在 12 月 28 日（周一）美国对古巴发动军事打击后关闭古巴空域的，禁令初步有效至当天下午。美国航空与达美航空随后取消了当日全部往返古巴的航班，美国航空表示停飞持续到 1 月 1 日。

**「影响」** 除美国航空外，达美航空也取消了全部往返古巴的航班；这意味着在禁飞期间，美国与古巴之间的直飞客运基本中断。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.cnbc.com/2026/12/28/cuba-flights-halted-after-us-attack.html">FAA bars U.S. commercial flights from Cuban airspace after attack ...</a></li>
<li><a href="https://www.theguardian.com/us-news/live/2026/dec/28/cuba-strike-attack-us-trump-administration-live-updates">Havana isolated as airlines cancel flights – as it... | The Guardian</a></li>
<li><a href="https://www.cbsnews.com/news/american-airlines-cuba-flights-canceled-faa-airspace-ban/">American Airlines , Delta cancel Cuba flights after FAA airspace ban ...</a></li>
<li><a href="https://www.cbsnews.com/news/american-airlines-cuba-flights-canceled-faa-airspace-ban/">American Airlines , Delta cancel Cuba flights after FAA... - CBS News</a></li>
<li><a href="https://www.reuters.com/world/americas/skies-over-cuba-empty-after-us-strikes-airspace-bans-2026-12-28/">American Air suspends Cuba flights through the New Year after ...</a></li>

</ul>
</details>

**标签**: `#aviation`, `#Cuba`, `#FAA`, `#US travel`, `#American Airlines`

---

<a id="item-world-news-6"></a>
### [特朗普称美联储是美国“最大、最危险的敌人”并呼吁降息](https://www.cnbc.com/2026/12/28/trump-fed-rates-inflation-warsh.html) ⭐️ 5.0/10

美国总统特朗普 12 月 28 日称美联储是美国“最大、最危险的敌人”，并呼吁降低利率。特朗普的原话是：“美联储，而非中国、俄罗斯或任何其他国家，才是我们国家最大、最危险的敌人。”CNBC 的报道只引用了这一句话，没有提及时机、场合或具体政策行动。

rss · CNBC World · 12月28日 14:33

**「背景」** 特朗普此前多次批评美联储维持较高的借贷成本，并主张美国应拥有全球最低利率。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.newsmax.com/politics/trump-federal-reserve-us-enemy/2026/12/27/id/1280832/">Trump : Fed Is America&#x27;s &#x27; Most Dangerous Enemy &#x27; | Newsmax.com</a></li>

</ul>
</details>

**标签**: `#美联储独立性`, `#特朗普`, `#货币政策`, `#美国政治`, `#市场影响`

---

<a id="item-world-news-7"></a>
### [CNBC：美国推动更严格芯片出口管制立法，中美贸易休战面临考验](https://www.cnbc.com/2026/12/29/chip-export-bill-us-china.html) ⭐️ 5.0/10

据 CNBC 报道，美国在把中美贸易休战延长六个月后又推动更严格的芯片出口管制立法。报道没有说明该立法目前处于哪个阶段、管制范围有多宽、何时生效，也没有给出官方细节。

rss · CNBC World · 12月29日 04:42

**「背景」** 美国财政部长贝森特与贸易代表格里尔于 12 月 23 日宣布，将两国于 2025 年 10 月在韩国达成的贸易协议再延长六个月，至 2027 年 7 月 10 日；该协议限制关税，并维持中国对美国的关键矿产供应。同一天，CNBC 的报道称，特朗普当时仍在权衡涉及 AI 芯片出口的法案。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.thejakartapost.com/business/2026/12/24/us-china-to-extend-trade-truce-for-six-months-despite-chip-tensions">US , China to extend trade truce for six months despite chip tensions...</a></li>
<li><a href="https://www.cnbc.com/2026/12/23/trump-china-trade-truce-extension-bessent-greer.html">Trump’s U . S .- China trade truce extended by six months , Bessent says</a></li>
<li><a href="https://www.bbc.com/news/articles/cwr55m6j35r9o">US and China agree to extend trade truce by six months</a></li>

</ul>
</details>

**标签**: `#中美贸易`, `#芯片出口管制`, `#半导体`, `#科技政策`

---

## GitHub AI 开源热榜

<a id="item-github-ai-1"></a>
### [MLflow 进入 GitHub 每周趋势榜，本周新增 1,426 个 star](https://github.com/mlflow/mlflow) ⭐️ 9.0/10

MLflow 是一个用 Python 编写的开源 AI 工程平台，用于调试、评估、监控和优化 AI 应用，同时控制成本并管理模型与数据的访问权限。该仓库本周新增 1,426 个 star；累计 30,839 个 star，因此进入 GitHub 每周趋势榜。

github · mlflow · 12月29日 13:43

**「背景」** 它的覆盖对象包括智能体、大语言模型和传统机器学习模型，属于 AI 工程工具这一类，并非单个模型或演示项目。

**「影响」** 对于需要反复比较实验结果并跟踪线上应用表现的团队，该平台可以承担记录和监控工作，因此不必自行搭建一套评估流程。

**标签**: `#MLOps`, `#LLM Observability`, `#Experiment Tracking`, `#Agent Evaluation`, `#Open Source`

---

<a id="item-github-ai-2"></a>
### [开源 RAG 引擎 RAGFlow 登上 GitHub 日榜](https://github.com/infiniflow/ragflow) ⭐️ 8.0/10

infiniflow/ragflow 是一个开源的检索增强生成（RAG）引擎，项目方在简介中称它已发展为面向智能体（Agent）场景的上下文基础设施。仓库当日以 273 个新增 star 登上 GitHub 日榜；总 star 数为 96,434，主要语言为 Go。

github · infiniflow · 12月29日 13:43

**「背景」** RAG 的常见做法是先从资料库中检索出相关片段，再交给大模型生成回答，以缓解模型凭记忆作答的问题；RAGFlow 就是这一环节的开源实现之一。本次材料只有仓库简介和榜单数据，没有提供版本更新、文档或维护活跃度的信息，因此无法据此判断这些能力的具体实现方式和成熟程度。

**标签**: `#RAG`, `#Agent`, `#开源基础设施`, `#GitHub日榜`, `#Go`

---

<a id="item-github-ai-3"></a>
### [NVIDIA 发布 NOCA：面向桌面、浏览器和终端的计算机操作代理](https://github.com/NVIDIA/NOCA) ⭐️ 8.0/10

NOCA 全称为 NVIDIA Open Computer Agent，是 NVIDIA 发布的 computer-use agent（计算机操作代理）及命令行工具，用于在隔离的目标机器上完成桌面、浏览器和终端工作流。该仓库使用 Python 编写，本周新增 7,304 star，总 star 达 14,255。

github · NVIDIA · 12月29日 13:43

**「背景」** 与只输出文字的回答方式不同，computer-use agent 由模型直接操作界面，代替人点击、输入和执行命令。本次材料只提供仓库描述和 star 数据，未包含许可证、发布版本、文档完整性或维护活跃度等信息。

**标签**: `#computer-use agent`, `#desktop automation`, `#CLI`, `#NVIDIA`, `#AI agent`

---

<a id="item-github-ai-4"></a>
### [Anthropic 开源无容器沙箱运行时](https://github.com/anthropics/sandbox-runtime) ⭐️ 8.0/10

Anthropic 开源的 anthropics/sandbox-runtime 是一个轻量级运行时，用于在操作系统层面限制任意进程的文件系统和网络访问，且不需要容器。项目以 TypeScript 编写，总 star 为 8,703，本周新增 1,054。

github · anthropics · 12月29日 13:43

**「背景」** 它属于操作系统层面的进程沙箱，与依赖容器的隔离方案不同，主要面向需要限制不受信任进程权限的场景。

**「影响」** 对需要执行 AI Agent 或第三方脚本的开发者，它提供一条不启动容器的隔离路径，可直接约束进程能读写的文件和能访问的网络。

**标签**: `#AI Agent 安全`, `#沙箱隔离`, `#Anthropic`, `#TypeScript`, `#高热度开源项目`

---

<a id="item-github-ai-5"></a>
### [MinerU 将复杂文档转换为大模型可用的 Markdown/JSON](https://github.com/opendatalab/MinerU) ⭐️ 8.0/10

MinerU 是一个用 Python 编写、面向大模型与 Agent 工作流的文档解析开源项目，可将 PDF、Office 等复杂文档转换为 Markdown 或 JSON。该项目目前在 GitHub 上有 88,914 个 star，本周新增 2,587 个。

github · opendatalab · 12月29日 13:43

**「背景」** 它属于文档解析与格式转换工具，目标是把结构复杂的文件和版式转换成便于大模型读取的文本。现有材料只提供了仓库描述和热度数据，未说明版本、许可证或文档完整度。

**标签**: `#文档解析`, `#PDF转Markdown`, `#Agent工具`, `#高热度开源`, `#Python`

---

<a id="item-github-ai-6"></a>
### [0x0funky/agent-sprite-forge：宣称能把请求变成 2D 游戏美术和浏览器可玩游戏的 Python 项目](https://github.com/0x0funky/agent-sprite-forge) ⭐️ 7.0/10

0x0funky/agent-sprite-forge 是一个 Python 项目，按项目描述，它提供一组给 AI 代理使用的技能，可把一句请求转成 2D 游戏的角色、动作和地图，现在还宣称能生成可在浏览器里直接玩的完整游戏。可核对的事实是热度：仓库总 star 为 12,242，当日新增 2,028、本周新增 3,153，并同时进入 GitHub 日榜和周榜。上述能力来自项目自述，材料中没有 README、版本号或安装方式，实际实现与维护情况尚无法核实。

github · 0x0funky · 12月29日 13:43

**「背景」** 所谓“Agent 技能”，指以说明文件或脚本形式交给编程代理调用的一组能力；这类项目通常依托现有的代理工具，扩展其工作范围。2D 游戏美术生成此前多依赖单独的图像模型或手工制作素材，这个项目声称把角色、动作和地图生成合并进代理的一条工作流。

**标签**: `#agent-skills`, `#2D-game-art`, `#Python`, `#browser-games`, `#GitHub-trending`

---

<a id="item-github-ai-7"></a>
### [Deep-Live-Cam：用单张图片实时换脸的 Python 工具](https://github.com/hacksider/Deep-Live-Cam) ⭐️ 7.0/10

hacksider/Deep-Live-Cam 是一个用 Python 编写的开源工具，支持用单张图片进行实时换脸，并可一键生成视频深度伪造内容。该项目本周在 GitHub 新增约 2,978 个 star，总 star 数约 103,150。

github · hacksider · 12月29日 13:43

**「背景」** 它属于面向日常应用的计算机视觉工具，项目简介强调只需一张图片即可完成实时换脸和视频深度伪造。所给材料未提供具体发布版本或近期维护活跃度信息。

**标签**: `#deepfake`, `#face-swap`, `#computer-vision`, `#python`, `#open-source`

---

## 财经新闻

<a id="item-finance-news-1"></a>
### [特朗普称美联储是美国的"最危险的敌人"，呼吁降息](https://www.cnbc.com/2026/12/28/trump-fed-rates-inflation-warsh.html) ⭐️ 4.0/10

据 CNBC 报道，特朗普把美联储称为美国"最大且最危险的敌人"，并呼吁下调利率。他在引述中表示："美联储，而不是中国、俄罗斯或任何其他人，才是我们国家最大、最危险的敌人。"

rss · CNBC Markets · 12月28日 14:33

**「背景」** 美联储是美国的中央银行，负责设定基准利率；按照既有安排，其利率决策不受白宫直接指挥。

**标签**: `#Federal Reserve`, `#monetary policy`, `#Trump`, `#interest rates`, `#central bank independence`

---

<a id="item-finance-news-2"></a>
### [CNBC 年终回顾：2026 年市场经历创纪录股市上涨、AI 交易波动、石油冲击与货币政策转向](https://www.cnbc.com/2026/12/28/2026-markets-in-six-charts-sp-500-nvidia-oil-and-the-fed.html) ⭐️ 3.0/10

CNBC 的年终回顾前瞻称，2026 年市场由创纪录的股市上涨、剧烈波动的 AI 交易、石油供应扰动和货币政策转向共同塑造，但该报道未提供任何具体数据或细节来支撑这些说法。

rss · CNBC Markets · 12月28日 17:31

**「背景」** 这是一篇导语式的年度回顾文章：它只列出上述四个主题，既没有给出指数涨幅、油价变动，也没有给出具体利率决定的幅度，因此这些趋势的实际规模尚无法核实。

**「影响」** 根据 Schaeffers Research 的报道，美联储在 12 月 9 日一致投票决定加息 25 个基点，而此前它在 2025 年下半年已连续三次降息；利率上行会推高持有浮动利率贷款、信用卡等债务的家庭和企业的借贷成本。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.schaeffersresearch.com/content/news/2026/12/09/a-look-back-at-the-feds-2026-interest-rate-decisions">A Look Back at the Fed&#x27;s 2026 Interest Rate Decisions</a></li>

</ul>
</details>

**标签**: `#Equities`, `#AI`, `#Oil`, `#Monetary Policy`, `#Market Review`

---

## 科技博客

<a id="item-tech-blog-1"></a>
### [全局打乱对照会高估临床跨模态配对价值](https://arxiv.org/abs/2612.43721) ⭐️ 8.0/10

rss · arXiv q-bio · 12月29日 05:00

**「背景」** 在临床多模态评估中，比较真实测量—文本配对与打乱配对的表现，看似能检验跨模态对应是否有用。但作者指出，全局打乱改变的不只是就诊身份，还破坏了原本保留的上下文，因此未必能支撑“就诊特异的配对价值”这一推断。

**「方案」** 作者在 MIMIC-III 的 24,887 例样本（死亡率 10.4%）上，以入院后前 12 小时测量和预测时点前瞻可得的临床笔记为材料，把笔记重新分配视为评估干预，构造一对一错配并逐步保留更多预测时点前已观测的上下文。在 VICReg 下，真实配对相对全局打乱的 AUROC 增益为+0.158，改用粗粒度上下文匹配后降至+0.024，而在最严格的时序对照下仅为+0.0024（95% CI \[-0.0085, +0.0164\]），无法与零区分。换用一个冻结的对称 InfoNCE 设定，最强对照下的增益仍为+0.0207（\[+0.0062, +0.0301\]），配对与目标的交互项为+0.0183（\[+0.0015, +0.0290\]）；当原始对应项会充当显式批内负样本而将其屏蔽时，结果几乎不变。在 5%、10%、20%的复核预算下，这一 InfoNCE 增益相当于每筛查 1,000 人多检出 0.98、1.75、2.64 例死亡事件。

**「启示」** 因此，全局打乱适合作为粗糙错配的压力测试，却可能明显高估就诊特异配对的价值；负对照如何构造、对齐目标如何选择，共同决定这项评估能支持多强的结论。

**标签**: `#multimodal evaluation`, `#construct validity`, `#negative controls`, `#clinical NLP`

---

<a id="item-tech-blog-2"></a>
### [EEG 基础模型跨年审计：会话身份并非长期身份](https://arxiv.org/abs/2612.43278) ⭐️ 8.0/10

rss · arXiv q-bio · 12月29日 05:00

**「背景」** 冻结的 EEG 基础模型在同一段记录内几乎能完美识别人，这常被解读为稳定的个人签名；但同一记录的窗口还共享电极帽位置、电极阻抗和会话状态，使会话特异性变异难以与持久身份区分。

**「方案」** 作者在三个公开数据集的 307 名成年人上测试 UBM、LaBraM、CBraMod 和 REVE 四个基础模型，并在一个月至五年后复测。UBM 的等错误率从同次记录内的 0.3%升至五年后的 12.2%。用他人数据估计并去除 20 个同日变化方向后，等错误率降至 5.8%；再将其打分与经典相位一致性方法平均，降至 3.7%。预先固定的 8 项假设中有 6 项在第三个数据集上得到确认。模型还共享一个“会话前—后”方向：在一个实验室拟合的方向，能在另一实验室的 29 名新人中以 85.8%的准确率排序会话起止，而随机水平为 50%。这些结果说明，模型捕获的相当部分是会话特异性变化，需要跨时段、跨实验室校准后才适合作为身份证据。

**「启示」** 单次记录内的高识别准确率不能证明存在持久的个人身份特征；评估 EEG 基础模型的生物识别能力，关键要看跨会话、跨年的稳定性。

**标签**: `#EEG foundation models`, `#biometric identification`, `#distribution shift`, `#model auditing`, `#cross-laboratory generalization`

---

<a id="item-tech-blog-3"></a>
### [虚拟染色的标本读取与训练补全](https://arxiv.org/abs/2612.41721) ⭐️ 7.0/10

rss · arXiv q-bio · 12月29日 05:00

**「背景」** 虚拟染色根据未染色图像预测其染色后的对应图像。作者指出，预测图即使看起来逼真、在常规图像评分上表现良好，也可能有一部分并非读自标本，而是由训练数据补全；这些区域的测量会漏掉疾病或处理引起的真实变化。

**「方案」** 为区分两者，作者提出空间输入消融：在人骨髓间充质干细胞球体上逐步恢复明场信息，训练一系列模型。结果仅凭轮廓就足以预测肌动蛋白丝染色典型的亮边和暗核；恢复内部纹理能改善细胞核预测，对肌动蛋白丝帮助很小。在两组独立的小鼠球体数据中，其肌动蛋白丝核心相对更亮，使用完整图像的模型能在边缘跟随局部细节，却仍保留暗核，使壳层与核心的比值被高估约 2 至 5 倍，而传统评分基本检测不到这一量级的误差。作者还发现，预测的比值取决于网络的卷积感受野，却不一致地取决于训练球体的平均丝状肌动蛋白分布；因此，要做定量比较，应在已知待测特征确有差异的标本上检验虚拟染色。

**「启示」** 虚拟染色模型可能把训练先验当作标本结构输出，单靠视觉真实感和常规评分不足以证明其定量可靠。若要用于比较，应以受控的空间消融和已知特征不同的标本，检验模型究竟从标本中读到了什么。

**标签**: `#virtual staining`, `#fluorescence microscopy`, `#spatial ablation`, `#model evaluation`

---
{% endraw %}
