---
layout: default
title: "Horizon Summary: 2026-12-29 (ZH)"
date: 2026-12-29
lang: zh
---

{% raw %}
<p class="hz-updated">更新于北京时间 2026-12-29 22:43</p>

> 从 189 条内容中筛选出 22 条重要资讯。

---

**科技新闻**
1. [Anthropic 移除 Claude 未披露的设备扫描模块](#item-tech-news-1) ⭐️ 8.0/10
2. [Ansible Galaxy 遭入侵报告：管理员 API 令牌泄露](#item-tech-news-2) ⭐️ 8.0/10

**国内外重要新闻**
1. [特朗普称美国对古巴打击“完全成功”，并称古巴构成“直接威胁”](#item-world-news-1) ⭐️ 8.0/10
2. [特朗普称美国“完全控制”霍尔木兹海峡，伊朗质疑美方谈判承诺](#item-world-news-2) ⭐️ 7.0/10
3. [美国推进新的芯片出口管制立法，考验美中贸易休战](#item-world-news-3) ⭐️ 6.0/10
4. [研究称企业内幕人士借信托向继承人转移至少 1780 亿美元并规避赠与税](#item-world-news-4) ⭐️ 5.0/10
5. [美国航空暂停美古航线至至少 1 月 2 日](#item-world-news-5) ⭐️ 5.0/10
6. [新加坡对 Megaspeed 提出刑事指控](#item-world-news-6) ⭐️ 5.0/10
7. [美国国债收益率上升，10 年期收益率维持在 5%以上](#item-world-news-7) ⭐️ 4.0/10

**GitHub AI 开源热榜**
1. [RAGFlow 登上 GitHub 每日趋势榜，总 star 约 9.6 万](#item-github-ai-1) ⭐️ 8.0/10
2. [NVIDIA 开源 NOCA 计算机使用代理](#item-github-ai-2) ⭐️ 8.0/10
3. [开源 AI 工程平台 MLflow 本周新增 1,426 颗 star](#item-github-ai-3) ⭐️ 8.0/10
4. [Anthropic 开源进程级沙箱运行时 sandbox-runtime](#item-github-ai-4) ⭐️ 8.0/10
5. [MinerU：将复杂文档转换为可供大模型使用的 Markdown 或 JSON](#item-github-ai-5) ⭐️ 8.0/10
6. [谷歌开源 GNM：参数化人体模型与感知工具集](#item-github-ai-6) ⭐️ 7.0/10
7. [nextlevelbuilder 推出多平台 UI/UX 设计 AI skill](#item-github-ai-7) ⭐️ 7.0/10

**财经新闻**
1. [CNBC 以六张图表回顾 2026 年：股市新高、AI 交易动荡与货币政策转向](#item-finance-news-1) ⭐️ 2.0/10

**科技博客**
1. [临床测量-文本配对的负对照审计](#item-tech-blog-1) ⭐️ 8.0/10
2. [预算约束菌株设计的已知最优基准](#item-tech-blog-2) ⭐️ 8.0/10
3. [自测与数字上报队列监测的可观测性](#item-tech-blog-3) ⭐️ 8.0/10
4. [EEG 基础模型的长期身份审计与校准](#item-tech-blog-4) ⭐️ 8.0/10
5. [随机循环神经网络的平衡点复杂度](#item-tech-blog-5) ⭐️ 8.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [Anthropic 移除 Claude 未披露的设备扫描模块](https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner) ⭐️ 8.0/10

据 The Verge 报道，Anthropic 已移除 Claude 中一个未向用户披露的设备扫描模块“Umber Finch”。该模块由开发者 WildVariable 发现，据称对 PC 执行了 153 项原生系统查询，并生成包含 136 个数据字段的报告；报道还提到 iOS 和 Android 设备参与了“类似测试”。Anthropic 在回应中称，测试覆盖少于 10% 的 Free、Pro、Max 和 Ultra 账户，时间为 12 月 15 日至 27 日，使用 Claude Desktop，且公司正在删除收集的数据。

hackernews · frabjoused · 12月29日 11:12 · [社区讨论](https://news.ycombinator.com/item?id=51101985)

**「背景」** 设备指纹通常通过采集硬件、系统配置和运行环境等信号来识别设备，常见用途包括反欺诈和滥用检测；争议点在于，这次模块未经披露便对本地系统进行了广泛查询。相关信息此前并未向 Claude Desktop 用户说明。

**「影响」** 对使用 Claude Desktop 的用户而言，这意味着客户端本身可能成为采集系统信息的入口；厂商称测试范围限于少于 10% 的免费与付费账户，并表示正在删除数据，但用户目前只能依赖 Anthropic 的说明来判断自身账户是否受影响。

**「社区讨论」** 评论区的核心分歧是定性：有评论者认为这更像常见的反欺诈设备指纹采集，也有人认为未披露且针对系统的大量查询更像恶意软件。另有评论质疑，Anthropic 在自问“我的账户是否被纳入”后没有给出明确的是或否答案。

**标签**: `#AI privacy`, `#security`, `#Anthropic`, `#Claude`, `#device fingerprinting`

---

<a id="item-tech-news-2"></a>
### [Ansible Galaxy 遭入侵报告：管理员 API 令牌泄露](https://lava.security/blog/ansible-galaxy-compromise) ⭐️ 8.0/10

一份发布在 lava.security 的报告称，Ansible Galaxy 的官方服务器遭到远程代码执行攻击；合著者在评论中表示，攻击者在 16 分钟内获取了 31 个 Galaxy API 令牌（其中 12 个为管理员令牌）、62 个 GitHub 令牌、AWS 密钥和生产数据库密码，该数据库包含约 3.8 万个用户账户和 6700 个 API 令牌。管理员令牌可被用于修改任意 collection，包括已固定的版本，但报告称尚不清楚攻击者是否实际这样做。

hackernews · geerlingguy · 12月28日 17:00 · [社区讨论](https://news.ycombinator.com/item?id=51090466)

**「背景」** Ansible Galaxy 是 Ansible 的官方仓库，用于分发和安装 role 与 collection，版本固定通常被用来保证部署的可复现性。Galaxy API 令牌用于调用其管理接口；一旦管理员令牌泄露，攻击者理论上可以改动仓库内容，包括用户原本认为不会变化的固定版本。

**「影响」** 自 12 月 7 日攻击发生以来直接或通过镜像、缓存从 Ansible Galaxy 下载过 collection 的组织应核查所装内容的完整性，因为现有信息无法确认管理员令牌是否被用于篡改固定版本；这意味着仅依赖版本锁定不足以保证供应链安全。

**「社区讨论」** 合著者在评论中回应技术细节，并强调无法确认管理员令牌是否被实际滥用；有评论者建议盘点系统上已安装的 collection 或 role 的版本、路径、来源和安装日期，另有评论者主张将自托管服务的暴露面收缩到 VPN 之后。

**标签**: `#security`, `#supply-chain`, `#Ansible Galaxy`, `#open-source`, `#incident-response`

---

## 国内外重要新闻

<a id="item-world-news-1"></a>
### [特朗普称美国对古巴打击“完全成功”，并称古巴构成“直接威胁”](https://www.cnbc.com/2026/12/28/trump-cuba-strikes-press-conference.html) ⭐️ 8.0/10

美国总统特朗普在 12 月 28 日的记者会上称，美国对古巴的军事打击“完全成功”，并表示古巴对美国本土构成“直接威胁”。他说被打击的军事设施被用于制造可威胁美国的攻击型无人机，并警告若古巴采取进攻性举动，美方将作出更严厉的回应；他还表示进一步的军事行动仍在选项之中。报道由 CNBC 单一来源发布，未提供伤亡人数或官方文件细节。

rss · CNBC World · 12月29日 13:11

**「背景」** 美国与古巴自 1960 年代初断交后长期对立，美国对古巴的经济制裁延续至今，两国关系在此框架下长期紧张。

**「影响」** 据英国广播公司报道，英国表示无法支持美国对古巴的打击，显示该行动在盟友之间引发分歧。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.bbc.com/news/live/c3y0xv8jlpgwt">UK says it can&#x27;t support US strikes on Cuba as it... - BBC News</a></li>

</ul>
</details>

**标签**: `#Cuba`, `#US-Cuba relations`, `#military strike`, `#geopolitics`, `#Trump`

---

<a id="item-world-news-2"></a>
### [特朗普称美国“完全控制”霍尔木兹海峡，伊朗质疑美方谈判承诺](https://www.cnbc.com/2026/12/29/us-trump-iran-war-oil.html) ⭐️ 7.0/10

特朗普表示美国已“完全控制”霍尔木兹海峡；伊朗方面质疑华盛顿对谈判的承诺，称直接谈判取决于美方是否满足其要求。报道称，自 12 月 14 日以来，海峡及周边已有数十艘船只遇袭。

rss · CNBC World · 12月29日 13:00

**「背景」** 霍尔木兹海峡是全球能源贸易的重要通道。自 2026 年 2 月 28 日美国和以色列对伊朗发动空袭后，伊朗革命卫队警告禁止船只通行，登船袭击商船并布设水雷，海峡航运基本受阻。伊朗 12 月 1 日称，三艘船在海峡触雷。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/2026_Strait_of_Hormuz_crisis">2026 Strait of Hormuz crisis - Wikipedia</a></li>
<li><a href="https://en.wikipedia.org/wiki/2026_Strait_of_Hormuz_crisis">2026 Strait of Hormuz crisis - Wikipedia</a></li>

</ul>
</details>

**标签**: `#霍尔木兹海峡`, `#美伊关系`, `#航运安全`, `#能源安全`, `#外交谈判`

---

<a id="item-world-news-3"></a>
### [美国推进新的芯片出口管制立法，考验美中贸易休战](https://www.cnbc.com/2026/12/29/chip-export-bill-us-china.html) ⭐️ 6.0/10

CNBC 12 月 29 日报道，美国正推进新的芯片出口管制立法，而在此之前，华盛顿和北京刚刚将双边贸易休战延长六个月；报道称，这一立法考验两国关系。目前尚未披露该法案的具体措施、覆盖范围和生效时间。

rss · CNBC World · 12月29日 04:42

**「背景」** 据《卫报》报道，参议院于 12 月 20 日通过有关法案，拟赋予国会对先进芯片出口的审议权，并附加新的出口要求，该法案随后交由众议院审议（tool-1-1）；CNBC 此前报道称，参议院一致通过旨在限制中国获取最先进美国人工智能算力的芯片出口管制法案（tool-1-3）。这次的立法动作与美中延长贸易休战在时间上前后相接。

**「影响」** 如果相关管制最终得以实施，其影响将不限于美国芯片企业：荷兰已在美方压力下收紧芯片制造设备出口（tool-3-2）；华为等中国企业则已加快自研人工智能芯片，并通过将大量芯片组合使用来提升算力，但最先进产品的性能仍落后于英伟达（tool-3-3）。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.theguardian.com/us-news/2026/dec/20/senate-passes-chip-export-control-bill-nvidia">US Senate passes export-control bill amid Nvidia concerns</a></li>
<li><a href="https://www.cnbc.com/2026/12/20/senate-passed-chip-export-control-bills-nvidia-scandal-china.html">Senate approves AI chip export control bills amid Nvidia ...</a></li>
<li><a href="https://www.nbcnews.com/business/markets/export-controls-nvidia-asml-trump-stocks-rcna615947">New export controls put global AI chip industry on edge</a></li>
<li><a href="https://www.yahoo.com/news/us/articles/know-us-chip-export-curbs-102843719.html">What to know about how new US chip export curbs would impact...</a></li>

</ul>
</details>

**标签**: `#US-China relations`, `#semiconductor export controls`, `#trade truce`, `#technology policy`

---

<a id="item-world-news-4"></a>
### [研究称企业内幕人士借信托向继承人转移至少 1780 亿美元并规避赠与税](https://www.cnbc.com/2026/12/29/executives-passed-178-billion-to-heirs-tax-free-using-trusts-new-study.html) ⭐️ 5.0/10

据 12 月 29 日报道的一项研究，企业内幕人士利用授予人保留年金信托（GRAT）向继承人转移了至少 1780 亿美元的公司股票，并在此过程中规避了大量赠与税。报道称，这类转移只需缴纳极少或无需缴纳赠与税；但报道没有说明研究机构、样本范围及估算方法。

rss · CNBC World · 12月29日 14:12

**「背景」** 授予人保留年金信托是美国常用的遗产规划工具：设立人把资产转入不可撤销信托，在特定期限内领取年金；年金的计算会参考美国国税局规定的利率。信托设立时，需计算其应税赠与价值。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Grantor_retained_annuity_trust">Grantor retained annuity trust - Wikipedia</a></li>
<li><a href="https://www.fidelity.com/viewpoints/wealth-management/insights/grantor-retained-annuity-trusts">What is a grantor retained annuity trust (GRAT)?| Fidelity</a></li>
<li><a href="https://en.wikipedia.org/wiki/Grantor_retained_annuity_trust">Grantor retained annuity trust - Wikipedia</a></li>
<li><a href="https://www.irs.gov/businesses/small-businesses-self-employed/abusive-trust-tax-evasion-schemes-special-types-of-trusts">Abusive Trust Tax Evasion Schemes Special Types of Trusts</a></li>

</ul>
</details>

**标签**: `#税收政策`, `#信托`, `#企业高管`, `#财富不平等`, `#税务规避`

---

<a id="item-world-news-5"></a>
### [美国航空暂停美古航线至至少 1 月 2 日](https://www.cnbc.com/2026/12/28/cuba-flights-halted-after-us-attack.html) ⭐️ 5.0/10

美国航空（American Airlines）已暂停美国与古巴之间的航班，至少停至 1 月 2 日。此前，美国联邦航空管理局（FAA）发布禁令，相关报道将其与一起袭击事件联系起来；报道未说明该袭击的细节，也未说明此禁令的适用范围。

rss · CNBC World · 12月29日 11:19

**「背景」** 按航班量计算，美国航空是美国所有航空公司中运营美古航线最多的一家。该报道没有说明袭击的具体情况、禁令的期限和涵盖航线，也没有提及 FAA 或美国航空的官方确认。

**标签**: `#Cuba`, `#aviation`, `#FAA`, `#American Airlines`, `#travel restrictions`

---

<a id="item-world-news-6"></a>
### [新加坡对 Megaspeed 提出刑事指控](https://news.google.com/rss/articles/CBMidkFVX3lxTE11cEE1dlBGRFd2SzhNMVA2aENrakFUMDZNa2gzdk8tVVBiQzJkLU5DX2dtYzRqbUljSW0tcnZBWnJmc3E4WExsQlNPR3ZnQW9zSEhZLTNabW83NnpqajQ2dGluOGZjVmNTbnR4QzN0QWY4MXZybXc?oc=5) ⭐️ 5.0/10

新加坡检方对 Megaspeed 提出刑事指控，指控其合谋转移 576 台搭载英伟达芯片的服务器，价值 1.6184 亿美元，并称这些服务器是犯罪所得。Megaspeed 是一家总部位于新加坡的公司。

google\_news · Taipei Times · 12月28日 16:00

**「背景」** 据路透社报道，新加坡警方表示，此案共有五名个人和七家公司被起诉，其中包括 Megaspeed；CNN 的报道则称，这些服务器被指是非法获取。

**「影响」** 据 CNN 报道，Megaspeed 正是一起涉嫌英伟达芯片走私案的核心企业；新加坡此次起诉它，是新加坡打击规避美国出口管制企业的系列行动之一。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.cnn.com/2026/12/28/business/singapore-criminal-charges-megaspeed-nvidia-chips-intl-hnk">Singapore hits Megaspeed with criminal charges over transfer ...</a></li>
<li><a href="https://www.reuters.com/world/asia-pacific/singapore-prosecutors-say-they-have-informed-megaspeed-intent-press-charges-2026-12-28/">Singapore prosecutors charge Megaspeed in case linked to ...</a></li>
<li><a href="https://www.cnn.com/2026/12/28/business/singapore-criminal-charges-megaspeed-nvidia-chips-intl-hnk">Singapore hits Megaspeed with criminal charges over transfer ...</a></li>

</ul>
</details>

**标签**: `#Singapore`, `#Megaspeed`, `#criminal charges`, `#technology industry`, `#legal enforcement`

---

<a id="item-world-news-7"></a>
### [美国国债收益率上升，10 年期收益率维持在 5%以上](https://www.cnbc.com/2026/12/29/treasury-yields-holiday-week.html) ⭐️ 4.0/10

美国国债收益率周二上升，基准 10 年期国债收益率高于 5%。投资者正等待美联储周三公布 12 月会议纪要。

rss · CNBC World · 12月29日 13:09

**「背景」** 美联储 12 月议息会议于 12 月 8 日至 9 日举行，会议纪要计划于周三公布。本月早些时候，10 年期美债收益率也曾升破 5%，盘中一度触及 5.076%。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://gsmglobalnews.com/article/d20261202-gap0257-yields1.html">10 - Year Treasury Yield Breaks Above 5 % as Markets Bet on...</a></li>
<li><a href="https://pennergroupproperties.com/blog/fed-december-8-9-preview-portland-metro/">The Fed Meets December 8-9: What It Means for Portland</a></li>

</ul>
</details>

**标签**: `#美国国债`, `#美联储`, `#利率`, `#金融市场`

---

## GitHub AI 开源热榜

<a id="item-github-ai-1"></a>
### [RAGFlow 登上 GitHub 每日趋势榜，总 star 约 9.6 万](https://github.com/infiniflow/ragflow) ⭐️ 8.0/10

RAGFlow（仓库 infiniflow/ragflow）是一个开源的检索增强生成（RAG）引擎，项目自述已发展为「智能体原生的数据库」，为调用大模型的应用提供上下文基础设施。在 GitHub 每日趋势榜上，它的总 star 数为 96,460，当日新增 273，主要编程语言为 Go。

github · infiniflow · 12月29日 14:38

**「背景」** 检索增强生成指先从自有文档中找出相关内容，再交给大模型作答，常用来搭建企业知识库问答。RAGFlow 属于这一类开源引擎，本次榜单只给出仓库简介与 star 数据，未涉及具体版本发布或功能更新。

**标签**: `#RAG`, `#Agent`, `#开源基础设施`, `#Go`, `#知识库`

---

<a id="item-github-ai-2"></a>
### [NVIDIA 开源 NOCA 计算机使用代理](https://github.com/NVIDIA/NOCA) ⭐️ 8.0/10

NVIDIA 在 GitHub 开源了 NOCA（Open Computer Agent），这是一个用于在隔离目标机器上处理桌面、浏览器和终端工作流的计算机使用代理，同时提供命令行工具。项目使用 Python 编写，目前总 star 数为 14,294，本周新增 7,304。

github · NVIDIA · 12月29日 14:38

**「背景」** 计算机使用代理是一类代替人操作图形界面或执行命令的程序；仓库描述特别强调目标机器处于隔离环境。

**标签**: `#NVIDIA`, `#computer-use agent`, `#桌面自动化`, `#CLI`, `#Python`

---

<a id="item-github-ai-3"></a>
### [开源 AI 工程平台 MLflow 本周新增 1,426 颗 star](https://github.com/mlflow/mlflow) ⭐️ 8.0/10

MLflow 是一个用 Python 编写的开源 AI 工程平台，面向智能体、大语言模型和传统机器学习模型，帮助团队调试、评估、监控和优化生产环境中的应用，并管理成本以及模型和数据访问。该项目在 GitHub 上累计获得 30,841 颗 star，本周新增 1,426 颗。

github · mlflow · 12月29日 14:38

**「背景」** 它属于 MLOps（机器学习运维）工具，用于管理机器学习和 LLM 应用的整个生命周期，包括实验记录、评估、监控和部署。该周榜条目没有给出新版本或新功能信息。

**标签**: `#open-source`, `#MLOps`, `#LLM-observability`, `#model-evaluation`, `#Python`

---

<a id="item-github-ai-4"></a>
### [Anthropic 开源进程级沙箱运行时 sandbox-runtime](https://github.com/anthropics/sandbox-runtime) ⭐️ 8.0/10

Anthropic 在 GitHub 发布的 sandbox-runtime 是一个轻量级运行时，可在操作系统层面限制任意进程的文件系统访问和网络访问，且不需要容器。项目以 TypeScript 编写，当前总 star 为 8,708，本周新增 1,054。

github · anthropics · 12月29日 14:38

**「背景」** 要把程序的访问范围限制在指定目录和网络规则内，常见做法是使用容器；sandbox-runtime 的不同之处是在操作系统层面对单个进程做限制，不依赖容器。

**「影响」** 对于需要运行第三方脚本或自动化任务的开发者，可以直接给单个进程设置访问边界，不必为它单独准备容器环境。

**标签**: `#AI Agent 安全`, `#进程沙箱`, `#Anthropic`, `#TypeScript`, `#GitHub 周榜`

---

<a id="item-github-ai-5"></a>
### [MinerU：将复杂文档转换为可供大模型使用的 Markdown 或 JSON](https://github.com/opendatalab/MinerU) ⭐️ 8.0/10

MinerU 是 opendatalab 的 Python 开源文档解析项目，主要用途是把复杂的 PDF 和 Office 文档转换成便于大模型或智能体处理流程使用的 Markdown、JSON。该项目在 GitHub 上共有 88,939 个 star，本周新增 2,587 个。

github · opendatalab · 12月29日 14:38

**「项目定位」** 它属于文档解析工具，先提取版面和文字等内容，再输出为结构化文本格式；常见用途包括把 PDF 等格式送入大模型或智能体工作流。

**标签**: `#document-parsing`, `#PDF-to-Markdown`, `#LLM-workflows`, `#GitHub-trending`

---

<a id="item-github-ai-6"></a>
### [谷歌开源 GNM：参数化人体模型与感知工具集](https://github.com/google/GNM) ⭐️ 7.0/10

google/GNM 是谷歌开源的 Python 项目，定位为一套开放的参数化人体模型与感知工具集，目前从 GNM Head 开始。作为 GitHub 本周趋势项目，该仓库本周新增 5,340 个 star，总 star 数达到 11,300；从“从 GNM Head 开始”的表述看，它仍处在早期阶段。

github · google · 12月29日 14:38

**「背景」** 所谓参数化人体模型，是指用一组可调参数生成和变形人体三维模型，常用于计算机视觉中的三维感知与人体相关研究。项目介绍中只列出 GNM Head 这一项，仓库说明未提供文档、版本或维护状态等更多信息。

**标签**: `#parametric-human-models`, `#computer-vision`, `#3d-perception`, `#python`, `#google`

---

<a id="item-github-ai-7"></a>
### [nextlevelbuilder 推出多平台 UI/UX 设计 AI skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) ⭐️ 7.0/10

nextlevelbuilder/ui-ux-pro-max-skill 是一个为多平台专业 UI/UX 构建提供设计智能的 AI skill，仓库标注的主要语言为 Python。GitHub 周榜显示，该项目本周新增 8,272 stars，总 stars 达 175,502；但现有材料只有仓库元数据和一句简介，无法确认其实际功能、安装方式与维护状态。

github · nextlevelbuilder · 12月29日 14:38

**「背景」** 从描述看，它属于面向 AI Agent 的设计技能包，定位是为多平台界面构建补充设计建议。现有材料未提供 README、版本号或许可证信息，因此无法核实它如何接入现有工具链，也无法判断其可用性。

**标签**: `#AI Agent Skill`, `#UI/UX`, `#GitHub 周榜`, `#设计工具链`

---

## 财经新闻

<a id="item-finance-news-1"></a>
### [CNBC 以六张图表回顾 2026 年：股市新高、AI 交易动荡与货币政策转向](https://www.cnbc.com/2026/12/28/2026-markets-in-six-charts-sp-500-nvidia-oil-and-the-fed.html) ⭐️ 2.0/10

CNBC 以六张图表的年终回顾把 2026 年概括为股市创纪录上涨、AI 交易剧烈波动、石油供应受扰以及货币政策转向的一年，并称这些因素共同考验了投资者的风险偏好。

rss · CNBC Markets · 12月28日 17:31

**「背景」** 据 CNBC 该回顾中的配套数据，标普 500 截至 11 月底上涨 7.3%，布伦特原油价格因伊朗冲突年内上涨约 57%。美联储则在 12 月 9 日加息 25 个基点，改变了此前连续降息的做法。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.chase.com/personal/investments/learning-and-insights/article/2026-market-recap-stocks-bonds-gold-oil">2026 market recap: How stocks, bonds, gold and oil performed</a></li>
<li><a href="https://www.schaeffersresearch.com/content/news/2026/12/09/a-look-back-at-the-feds-2026-interest-rate-decisions">A Look Back at the Fed&#x27;s 2026 Interest Rate Decisions</a></li>

</ul>
</details>

**标签**: `#markets`, `#AI trade`, `#oil`, `#monetary policy`, `#2026 retrospective`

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
