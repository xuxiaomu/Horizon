---
layout: default
title: "Horizon Summary: 2026-12-30 (ZH)"
date: 2026-12-30
lang: zh
---

{% raw %}
<p class="hz-updated">更新于北京时间 2026-12-30 18:55</p>

> 从 131 条内容中筛选出 23 条重要资讯。

---

**科技新闻**
1. [存在 26 年的 glibc 漏洞可无密码提权至 root](#item-tech-news-1) ⭐️ 8.0/10
2. [ConfusedTCP：Linux 默认配置下的远程内存破坏漏洞](#item-tech-news-2) ⭐️ 8.0/10
3. [Alphabet 称 Gemini 代码失窃“重大”，未说明权重是否被盗](#item-tech-news-3) ⭐️ 8.0/10
4. [Windows 3.1 移植到 WebAssembly，无需模拟器或虚拟机](#item-tech-news-4) ⭐️ 7.0/10
5. [Troomi 儿童手机服务被指存在严重授权缺陷](#item-tech-news-5) ⭐️ 7.0/10
6. [Niels Provos 谈 AI 发现其 27 年前 OpenBSD 漏洞](#item-tech-news-6) ⭐️ 7.0/10

**国内外重要新闻**
1. [特朗普称对古巴耐心并非无限 联合国秘书长谴责美军打击](#item-world-news-1) ⭐️ 7.0/10
2. [谷歌称攻击者窃取两款 Gemini 模型代码](#item-world-news-2) ⭐️ 6.0/10
3. [五角大楼将长鑫存储移出涉军企业名单](#item-world-news-3) ⭐️ 6.0/10
4. [Anthropic 停止未披露的 Claude Desktop 设备数据测试](#item-world-news-4) ⭐️ 5.0/10
5. [亚洲四家银行遭网络攻击，约 2000 万美元被未授权转出](#item-world-news-5) ⭐️ 5.0/10
6. [众议院民主党人要求马斯克、阿莫代伊、奥尔特曼和扎克伯格 2 月就 AI 作证](#item-world-news-6) ⭐️ 5.0/10
7. [研究称企业内幕人士借信托向继承人转移至少 1780 亿美元并规避赠与税](#item-world-news-7) ⭐️ 5.0/10

**GitHub AI 开源热榜**
1. [Cursor 官方插件规范与插件集合仓库](#item-github-ai-1) ⭐️ 8.0/10
2. [OpenBMB 开源多语言语音合成项目 VoxCPM2 登上 GitHub 日榜](#item-github-ai-2) ⭐️ 8.0/10
3. [RAGFlow 登上 GitHub 日榜：96,978 star 的开源 RAG 引擎](#item-github-ai-3) ⭐️ 8.0/10
4. [MinerU：将复杂 PDF 和 Office 文档转为 Markdown/JSON](#item-github-ai-4) ⭐️ 8.0/10
5. [Firecrawl 单日新增 504 个 star，定位为 AI 智能体的知识基础设施](#item-github-ai-5) ⭐️ 8.0/10
6. [NVIDIA/NOCA：面向桌面、浏览器和终端的计算机操作代理与命令行工具](#item-github-ai-6) ⭐️ 8.0/10
7. [hacksider/Deep-Live-Cam：用单张图片实现实时换脸的开源工具](#item-github-ai-7) ⭐️ 8.0/10

**财经新闻**
1. [监管机构发布社区再投资法资产规模门槛年度更新](#item-finance-news-1) ⭐️ 3.0/10
2. [CNBC 发文展望 2027 年预测市场走向](#item-finance-news-2) ⭐️ 2.0/10

**科技博客**
1. [不等清除率恒化器的竞争排斥反例](#item-tech-blog-1) ⭐️ 7.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [存在 26 年的 glibc 漏洞可无密码提权至 root](https://wakefield.co/research/glibc-local-privilege-escalation) ⭐️ 8.0/10

一篇发布于 2026 年 12 月 29 日的 Wakefield 研究文章报告，glibc 中一个据称存在约 26 年的漏洞可让本地攻击者无需密码取得 root 权限。分析摘要指出，争论的焦点是 glibc 不安全的字符串处理与环境变量解析。现有材料没有给出受影响版本范围、修复状态或可复现的利用代码，因此尚不能据此判断具体发行版和配置的暴露情况。

hackernews · MrFinch · 12月29日 20:01 · [社区讨论](https://news.ycombinator.com/item?id=51109070)

**「背景」** glibc 是绝大多数 Linux 发行版的基础 C 库，承担字符串处理、环境变量解析和字符集转换等职责。特权程序运行时，环境变量等外部输入若未被严格过滤，错误解析就可能让攻击者注入受影响程序以高权限处理的数据。

**「影响」** 在多用户或共享主机环境中，本地提权漏洞意味着普通账户一旦失守，攻击者可能进一步获得 root 权限。但材料未说明受影响版本和修复进展，管理员目前难以判断自身系统是否需要立即采取缓解措施。

**「社区讨论」** 评论者 BoppreH 将问题归因于一连串不必要的字符串操作：特权环境变量名称黑名单漏掉了 OUTPUT\_CHARSET，字符集名称可以携带可编程替换规则，未知选项被忽略，并且由 NUL 分隔的列表在 UTF-7 编码下会改变 strlen 计算的长度；这些是该评论者的分析，并非来源确认的事实。另一位评论者 tux1968 指出文章未提供 exploit.py，因此无法自行验证漏洞在哪些环境中可用。

**标签**: `#glibc`, `#Linux security`, `#privilege escalation`, `#vulnerability disclosure`, `#open source`

---

<a id="item-tech-news-2"></a>
### [ConfusedTCP：Linux 默认配置下的远程内存破坏漏洞](https://www.openwall.com/lists/oss-security/2026/12/29/9) ⭐️ 8.0/10

公开披露的 ConfusedTCP 被描述为 Linux 内核中的一个远程内存破坏漏洞，可在默认配置下触发。该帖没有附完整公告、概念验证或确认的受影响版本范围，因此实际暴露面仍不清楚。社区讨论主要集中在 IPv6 套接字承载 IPv4 流量的设计、内核复杂度，以及一条 iptables 缓解规则。

hackernews · agusnicco · 12月29日 20:17 · [社区讨论](https://news.ycombinator.com/item?id=51109304)

**「背景」** 相关设计背景是 IPv4/IPv6 双栈套接字：有评论者指出，OpenBSD 已移除从 IPv6 套接字使用 IPv4 的能力，并认为这类特性会给内核或相关组件增加不必要的复杂度。

**「影响」** 在完整公告和受影响版本范围尚未提供的情况下，管理员难以仅凭当前披露判断自己的系统是否受影响。评论中给出的 iptables 规则只能视为讨论中的临时缓解思路，而且邮件列表归档里的命令已损坏，需使用评论者修正后的版本。

**「社区讨论」** 有评论者认为，代码规模超过一定门槛的项目很难保持安全，因为修补一个漏洞可能引入新的漏洞；也有人围绕 IPv6 套接字兼容 IPv4 是否属于应被移除的设计展开讨论。另有评论者质疑此类漏洞为何常在内核补丁发布后才公开，并称 7.4 不受影响，但这些说法未在本帖中得到公告内容佐证。

**标签**: `#linux-kernel`, `#security-vulnerability`, `#remote-exploitation`, `#tcp-ip`, `#open-source-security`

---

<a id="item-tech-news-3"></a>
### [Alphabet 称 Gemini 代码失窃“重大”，未说明权重是否被盗](https://the-decoder.com/alphabet-calls-the-gemini-code-theft-material-but-wont-say-whether-model-weights-were-stolen-too/) ⭐️ 8.0/10

Google 表示，攻击者利用与员工凭证相关的漏洞，于 2026 年 12 月 24 日至 25 日闯入一个测试环境，窃取了 Gemini 4 Hydrogen 和 Gemini 4 Carbon 的代码。公司称没有发现攻击者访问用户数据的迹象，但 Alphabet 将此次代码失窃定性为“重大”（material），且未说明模型权重是否同时被盗。Google 还呼吁行业合作防范此类攻击；目前公开信息仍不足以判断失窃范围是否仅限于代码。

rss · The Decoder · 12月30日 10:08

**「背景」** 模型权重是训练完成后决定模型输出的参数，通常与用于实现、部署或服务模型的代码分开管理；因此“代码被窃”并不自动等同于权重泄露，而 Google 的表述没有澄清这一点。

**「影响」** 在 Google 表示未发现用户数据被访问的情况下，现有信息没有指向用户数据泄露；但权重是否失窃仍未明确，使用或关注 Gemini 4 Hydrogen 和 Gemini 4 Carbon 的开发者与企业暂时无法判断知识产权损失的范围，只能等待进一步披露或自行评估风险。

**「社区讨论」** 有 Hacker News 评论者质疑，Google 安全团队一向记录良好，为何此次仍被入侵，并担心零信任等措施未能阻止攻击；也有人指出公告在“代码”和“其他模型”之间措辞含糊，猜测失窃内容可能涉及推理引擎。另有评论者不解：在未发现用户数据受影响的情况下，Google 为何仍主动公开此事。

**标签**: `#AI security`, `#Google Gemini`, `#data breach`, `#model weights`, `#cybersecurity`

---

<a id="item-tech-news-4"></a>
### [Windows 3.1 移植到 WebAssembly，无需模拟器或虚拟机](https://john-leitch.github.io/win31.html) ⭐️ 7.0/10

开发者 John Leitch 将 Windows 3.1 移植到了 WebAssembly，作者强调除 WASM 虚拟机本身外，没有使用模拟器或虚拟机。这个移植被描述为“相当完整”，应用、声音、打印和串行通信等大多能工作，作者称是用 Opus 5.6 完成的。项目仍处于粗糙阶段，作者明确不建议用于生产，但表示用来玩一局纸牌已经足够。

hackernews · JohnLeitch · 12月29日 15:16 · [社区讨论](https://news.ycombinator.com/item?id=51104864)

**「背景」** WebAssembly 是可在浏览器中执行的二进制指令格式，其运行时本身构成一个沙箱虚拟机；因此作者所说“没有模拟器或 VM”，指的是没有另外启动传统 PC 模拟层，而不是没有 WebAssembly 这一层虚拟机。把 Windows 3.1 做成可在浏览器中直接运行的移植版本，而非在网页里启动完整 PC 模拟器，意味着相关代码需要适配浏览器运行环境。

**「影响」** 对想在浏览器里运行旧应用的用户，这个移植把运行环境压缩到网页中，不必安装独立的模拟器或虚拟机；但作者明确说它仍粗糙、不适合生产使用，因此当前更适合试玩和演示，而不是依赖它完成实际工作。

**「社区讨论」** 有评论者建议移动端采用指针相对手指移动、长按或双指轻点触发右键的交互，也有人希望加入 DOS 命令提示符以运行实模式 Windows；另有用户回忆 PIF 编辑器用途不明、Paintbrush 喷枪手感依旧不理想，这些属于个人怀旧体验而非对移植完整性的测试结论。

**标签**: `#WebAssembly`, `#Retrocomputing`, `#Windows 3.1`, `#Browser-based software`, `#Compatibility layer`

---

<a id="item-tech-news-5"></a>
### [Troomi 儿童手机服务被指存在严重授权缺陷](https://pentester.ca/blog/troomi) ⭐️ 7.0/10

2026 年 12 月 29 日发表的一篇渗透测试博客文章称，Troomi 面向儿童的手机服务存在严重的授权与认证缺陷，并将这些问题与其“军用级安全”的宣传相对比。对使用该服务的家庭而言，这意味着账号能够登录，并不等于孩子账户关联的数据已被可靠隔离。不过，所给材料没有提供可供独立核对的技术细节、受影响范围或厂商回应，因此这些仍应视为博客作者的单方披露。

hackernews · usdogu · 12月29日 19:11 · [社区讨论](https://news.ycombinator.com/item?id=51108351)

**「背景」** 这类问题的核心是授权而非单纯认证：用户登录后是否只能读取和操作自己的资源。业界常用 IDOR 或更笼统的“授权失败”描述此类缺陷，OWASP 近年又以 BOLA、BOPLA、BFLA 区分对象级、属性级和功能级越权。

**「影响」** 如果所述的授权缺陷得到确认，最直接的后果是正常登录并不能保证用户只能访问自己的数据；具体风险取决于越权范围。在获得 Troomi 的修复和影响说明前，家长应重点核查账户权限、共享设置以及儿童数据的可见范围。

**「社区讨论」** 评论者主要争论 OWASP 的漏洞分类：tptacek 认为 BOLA、BOPLA、BFLA 等新名称是在给旧有的授权失败换标签，反而会模糊管理员提权或递增 ID 访问等具体问题。另一名评论者则回忆，自己初入行时在一家号称“安全”的学校私密图片分享公司发现基础设施薄弱，且当时只有无经验的学生负责运维。

**标签**: `#security`, `#vulnerability-disclosure`, `#authorization`, `#privacy`, `#OWASP`

---

<a id="item-tech-news-6"></a>
### [Niels Provos 谈 AI 发现其 27 年前 OpenBSD 漏洞](https://blog.github.com/security/niels-provos-on-bcrypt-honeypots-ai-agents-and-imagining-how-things-go-wrong/) ⭐️ 7.0/10

在 GitHub 博客的一篇访谈中，Niels Provos 回顾了 Anthropic 于 2026 年 4 月宣布其 Mythos 模型发现 OpenBSD 严重漏洞一事：他查阅旧提交后发现，涉事代码来自自己 1998 年 11 月添加 TCP 选择性确认和前向确认的那次提交。该漏洞在 27 年后才被发现，但按 Provos 的说法，任何人若掌握它，“只需一个数据包”就能让这类机器宕机。访谈还谈到了他参与设计 bcrypt、Google Safe Browsing 的经历，以及他对攻防持续对抗的看法。

rss · GitHub Blog AI &amp; ML · 12月29日 16:00

**「背景」** OpenBSD 是以安全为重点的开源操作系统，Provos 早年因对攻防对抗的兴趣而参与其开发；bcrypt 则是他与 David Mazières 在密歇根大学设计的密码哈希算法，其思路是通过调整成本参数，让哈希计算能随算力提升而变慢。

**「影响」** 对维护长期项目的团队而言，这一案例说明多年前的提交仍应纳入安全审查：Provos 早已不记得这段代码，但漏洞并未因此失效，仍可能被 AI 模型或其他人重新发现。

**标签**: `#AI security`, `#vulnerability discovery`, `#OpenBSD`, `#open source`, `#software engineering`

---

## 国内外重要新闻

<a id="item-world-news-1"></a>
### [特朗普称对古巴耐心并非无限 联合国秘书长谴责美军打击](https://www.cnbc.com/2026/12/30/us-cuba-attack-trump-un.html) ⭐️ 7.0/10

美国总统特朗普表示，美国对古巴独裁政权的耐心“并非无限”，并称“自由的古巴”将会实现；联合国秘书长则谴责美国对古巴的军事打击。

rss · CNBC World · 12月30日 09:57

**「背景」** 联合国秘书长古特雷斯 12 月 29 日在安理会会议上谴责美国对古巴的军事打击违反国际法，美方则为打击辩护，称古巴构成“日益增长的威胁”。据福克斯新闻报道，美军打击了哈瓦那的军事设施并摧毁了进攻性无人机。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://edition.cnn.com/2026/12/29/politics/live-news/us-cuba-strikes-fallout">Cuba strike latest: UN chief condemns US strikes as violation of...</a></li>
<li><a href="https://www.bbc.com/news/live/c3y0xv8jlpgwt">US defends attack on &#x27;growing threat&#x27; Cuba after criticism at UN</a></li>
<li><a href="https://www.foxnews.com/politics/un-chief-condemns-us-strikes-against-cuba-waltz-responds-sharp-defense">UN &#x27;s Guterres condemns US strikes on Cuba as violation... | Fox News</a></li>

</ul>
</details>

**标签**: `#Cuba`, `#US foreign policy`, `#UN`, `#military strikes`, `#Latin America`

---

<a id="item-world-news-2"></a>
### [谷歌称攻击者窃取两款 Gemini 模型代码](https://www.cnbc.com/2026/12/29/google-says-attacker-stole-code-of-gemini-ai-models-in-cyber-breach.html) ⭐️ 6.0/10

谷歌在 12 月 29 日披露，一名攻击者利用员工凭证，从 Gemini 模型的一个独立云测试环境中获取了两款人工智能模型的代码。谷歌称未发现数据被篡改、内部人员参与或未经授权的数据访问。

rss · CNBC World · 12月29日 21:08

**「背景」** 据谷歌介绍，入侵发生在 12 月 24 日和 25 日，被窃取的是 Gemini 4 Hydrogen 和 Gemini 4 Carbon 这两个已广泛可用的模型的代码版本，谷歌安全团队已阻断攻击者的进一步访问。

**「影响」** 安全公司 Semgrep 的联合创始人兼首席执行官艾萨克·埃文斯对《卫报》表示，这是公开已知的首例从头部人工智能公司窃取模型代码的事件。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/">Unauthorized exfiltration from a testing environment</a></li>
<li><a href="https://www.theguardian.com/technology/2026/dec/29/google-says-hackers-stole-code-linked-to-gemini-ai-models-over-christmas">Cyber- attackers steal code linked to Google ’s Gemini AI models</a></li>
<li><a href="https://www.theguardian.com/technology/2026/dec/29/google-says-hackers-stole-code-linked-to-gemini-ai-models-over-christmas">Cyber-attackers steal code linked to Google’s Gemini AI ...</a></li>

</ul>
</details>

**标签**: `#AI security`, `#cyber breach`, `#Google Gemini`, `#intellectual property`, `#corporate disclosure`

---

<a id="item-world-news-3"></a>
### [五角大楼将长鑫存储移出涉军企业名单](https://news.google.com/rss/articles/CBMidkFVX3lxTE5xZlZHT3k5WlIwSWJLYWt0SXA0TXR3eHdySGVvbWVpOFc5Zzc2djBMbUFRUmxFd2U1WTVRN2p6Ymx5SVFwVmJUaE50S1JOaUtXelZZLVpWNGZ1eVduQ0Q4WXlPbDRVemdpeGJUcDhMYTBqZjlGNEE?oc=5) ⭐️ 6.0/10

据《台北时报》报道，美国五角大楼已将中国存储芯片企业长鑫存储（CXMT）移出“涉军企业”名单。报道未说明移除的具体理由、生效时间或适用范围，也未确认其他相关限制是否同时解除。

google\_news · Taipei Times · 12月29日 16:00

**「背景」** 这份名单通常称为 1260H 名单，列出美国国防部指称与中国军方有关联的公司。据 CASRAI 报道，此次移除发生在禾赛科技（Hesai）相关裁决之后；移出该名单只解除通过这一名单产生的限制，其他清单仍需另行核查。

**「影响」** 据 Engadget 报道，苹果公司据称正考虑采用长鑫存储的存储芯片；Tom's Hardware 称，移出名单后，更多 DRAM（动态随机存取存储器）可流向美国联邦承包商。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://finance.yahoo.com/technology/ai/articles/us-removes-chinese-memory-linchpin-002331258.html">US Removes Chinese Memory Linchpin CXMT from Pentagon ...</a></li>
<li><a href="https://casrai.org/news/pentagon-removes-cxmt-1260h-list-2026">Pentagon Drops CXMT From 1260 H Military List — CASRAI</a></li>
<li><a href="https://www.engadget.com/2358525/pentagon-removes-cxmt-blacklist/">Pentagon Removes Chinese RAM Manufacturer CXMT From Its...</a></li>
<li><a href="https://www.tomshardware.com/pc-components/dram/us-removes-ban-from-chinas-premiere-memory-chip-maker-to-allow-more-dram-to-flow-to-federal-contractors-cxmt-removed-from-list-of-barred-chinese-military-companies">US removes ban from China ’s premiere memory chip maker to allow...</a></li>

</ul>
</details>

**标签**: `#US-China relations`, `#semiconductors`, `#Pentagon blacklist`, `#CXMT`, `#technology policy`

---

<a id="item-world-news-4"></a>
### [Anthropic 停止未披露的 Claude Desktop 设备数据测试](https://www.cnbc.com/2026/12/30/anthropic-claude-privacy-backlash.html) ⭐️ 5.0/10

Anthropic 已结束一项未事先披露的 Claude Desktop 欺诈检测测试。该公司称，该测试从不到 10% 的符合条件的套餐用户设备上收集数据，部分用户因此质疑该应用还能访问哪些信息。

rss · CNBC World · 12月30日 10:31

**「背景」** 这项“欺诈预防测试”在曝光前未被公开说明，引发批评后，Anthropic 表示已停止测试并删除所收集的数据，数据可能包含用户在办公电脑上登录的个人账号。

**「影响」** 争议主要集中在长期使用 Claude 的用户对其数据处理的信任上。Axios 报道称，该测试让部分忠实用户对 Anthropic 的信任受损。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://finance.yahoo.com/technology/article/anthropic-axes-claude-desktop-fraud-prevention-test-amid-privacy-criticism-175927406.html?fr=sycsrp_catchall">Anthropic axes Claude desktop &#x27;fraud prevention test&#x27; amid ...</a></li>
<li><a href="https://www.digitaljournal.com/article/anthropic-ends-undisclosed-claude-test-after-privacy-backlash/">Anthropic ends undisclosed Claude test after privacy backlash</a></li>
<li><a href="https://www.axios.com/2026/12/29/anthropic-backlash-claude-secret-tracking-tool">Claude users erupt over Anthropic &#x27;s hidden tracking tool</a></li>

</ul>
</details>

**标签**: `#人工智能`, `#数据隐私`, `#Anthropic`, `#科技公司治理`, `#用户信任`

---

<a id="item-world-news-5"></a>
### [亚洲四家银行遭网络攻击，约 2000 万美元被未授权转出](https://www.cnbc.com/2026/12/30/asia-bank-cyberattacks-transfer-delays.html) ⭐️ 5.0/10

据 CNBC 报道，四起针对亚洲银行的网络攻击共造成约 2000 万美元的未授权转账，具体银行名称、所在国家和攻击者身份尚未披露。报道称，客户在 2027 年可能面临更严格的转账额度限制和更长的等待时间。

rss · CNBC World · 12月30日 07:50

**「背景」** 有报道称，这四起攻击分别发生在新加坡、印度、台湾和印度尼西亚的银行；相关分析将这起事件归因于支付核验系统和数字银行基础设施存在薄弱环节，并指出它促使银行重新审视客户转移资金的速度。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.arageek.com/en/cyberattacks-on-four-asian-banks-drained-about-20-million-from-customer-accounts-in-2026">Cyberattacks on four Asian banks drained about $20 million ...</a></li>
<li><a href="https://insight.tmcnet.com/insight/asian-bank-cyberattacks-trigger-20m-in-unauthorized-transfers-ffdea0">Asian Bank Cyberattacks Trigger $20M in Unauthorized Transfers</a></li>

</ul>
</details>

**标签**: `#网络安全`, `#银行业`, `#亚洲`, `#金融犯罪`, `#支付限制`

---

<a id="item-world-news-6"></a>
### [众议院民主党人要求马斯克、阿莫代伊、奥尔特曼和扎克伯格 2 月就 AI 作证](https://www.cnbc.com/2026/12/29/house-democrats-ai-hearing-musk-altman-zuckerberg.html) ⭐️ 5.0/10

即将上任的美国众议院能源和商业委员会主席弗兰克·帕隆 12 月 29 日宣布，马斯克、阿莫代伊、奥尔特曼和扎克伯格等前沿人工智能公司的首席执行官将于明年 2 月到该委员会作证。目前公布的是听证安排，尚无具体立法或政策结果。

rss · CNBC World · 12月29日 21:53

**「背景」** 据 Axios 和《卫报》报道，听证会定于 2 月 9 日举行，谷歌首席执行官桑达尔·皮查伊也在作证名单中。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.axios.com/2026/12/29/ai-anthropic-amodei-altman-musk-meta-hearing">Amodei , Altman , Musk and Zuckerberg to testify to Congress in...</a></li>
<li><a href="https://www.theguardian.com/us-news/2026/dec/29/congressional-hearing-ai-musk-zuckerberg-altman-amodei">Musk , Zuckerberg , Altman , Amodei to face US... | The Guardian</a></li>

</ul>
</details>

**标签**: `#AI regulation`, `#US Congress`, `#tech CEOs`, `#congressional hearings`, `#policy oversight`

---

<a id="item-world-news-7"></a>
### [研究称企业内幕人士借信托向继承人转移至少 1780 亿美元并规避赠与税](https://www.cnbc.com/2026/12/29/executives-passed-178-billion-to-heirs-tax-free-using-trusts-new-study.html) ⭐️ 5.0/10

CNBC 12 月 29 日报道的一项研究称，企业内幕人士通过授予人保留年金信托向继承人转移了至少 1780 亿美元，并规避了大量赠与税。现有材料没有披露这项研究的机构、样本区间和适用司法辖区。

rss · CNBC World · 12月29日 14:12

**「背景」** 授予人保留年金信托是美国常用的一种财富转移工具：设立信托的人在一段时间内保留年金领取权，期满后剩余资产归继承人；设立信托时，按估算的赠与价值计税。常见做法是把年金支付设定为接近初始投入，使赠与价值趋近于零，从而让股票增值部分以较低赠与税转给家人。美国参议院财政委员会 2026 年的 GRATS Act 摘要称，该法案针对利用这类信托降低遗产税的做法。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Grantor_retained_annuity_trust">Grantor retained annuity trust - Wikipedia</a></li>
<li><a href="https://www.citizensbank.com/private-banking/insights/grantor-retained-annuity-trusts.aspx">Grantor Retained Annuity Trusts (GRATs): Wealth Transfer...</a></li>
<li><a href="https://www.finance.senate.gov/wp-content/uploads/media/doc/GRATS+Act+Section-by-Section+2026.pdf">grats_act_section_by_section_summary 2026 - finance.senate.gov</a></li>

</ul>
</details>

**标签**: `#税收政策`, `#信托`, `#企业高管`, `#财富不平等`, `#税务规避`

---

## GitHub AI 开源热榜

<a id="item-github-ai-1"></a>
### [Cursor 官方插件规范与插件集合仓库](https://github.com/cursor/plugins) ⭐️ 8.0/10

cursor/plugins 是 Cursor 官方的插件规范与官方插件集合，以 TypeScript 编写，用于扩展 AI 编程代理的能力。该仓库目前累计有 31,485 个 star，单日新增 2,631 个。

github · cursor · 12月30日 10:52

**「背景」** 插件是让 AI 编程工具增加自定义能力的常见方式；该仓库把 Cursor 的插件规范与官方插件集中放在一起。

**标签**: `#AI coding agents`, `#Cursor`, `#plugins`, `#TypeScript`, `#GitHub trending`

---

<a id="item-github-ai-2"></a>
### [OpenBMB 开源多语言语音合成项目 VoxCPM2 登上 GitHub 日榜](https://github.com/OpenBMB/VoxCPM) ⭐️ 8.0/10

VoxCPM 是 OpenBMB 以 Python 编写的开源语音合成项目，其 GitHub 仓库简介将 VoxCPM2 描述为无需分词器的多语言语音生成、创意音色设计与声音克隆工具。页面显示，该项目累计获得 46,305 颗 star，当日新增 864 颗；说明其近期进入 GitHub 日榜，但当下获得关注度并不代表功能可用性或维护质量。

github · OpenBMB · 12月30日 10:52

**「背景」** 多数语音生成模型会先把声音切分成离散的“词元”，再据此建模；VoxCPM2 强调“无需分词器”，也就是省略这一步，直接从文本合成语音。项目名称中的“2”表明它是在既有 VoxCPM 项目的基础上形成的版本。

**标签**: `#TTS`, `#Multilingual Speech`, `#Voice Cloning`, `#OpenBMB`, `#Python`

---

<a id="item-github-ai-3"></a>
### [RAGFlow 登上 GitHub 日榜：96,978 star 的开源 RAG 引擎](https://github.com/infiniflow/ragflow) ⭐️ 8.0/10

RAGFlow 是 infiniflow 开源的检索增强生成（RAG）引擎，用于把文档等自有资料接入大模型回答流程。项目仓库以 Go 为主要语言，当前总 star 为 96,978，当日新增 280。

github · infiniflow · 12月30日 10:52

**「背景」** RAG 的常见做法是先从资料库中检索相关内容，再交给大模型生成答案，以减少凭空作答；RAGFlow 把自己定位为「原生面向 Agent 的数据库」，仓库说明称其已从 RAG 引擎发展为上下文基础设施。

**标签**: `#RAG`, `#Agent`, `#知识库`, `#开源框架`, `#Go`

---

<a id="item-github-ai-4"></a>
### [MinerU：将复杂 PDF 和 Office 文档转为 Markdown/JSON](https://github.com/opendatalab/MinerU) ⭐️ 8.0/10

MinerU 是一个用 Python 编写的开源文档解析工具，可把复杂的 PDF 和 Office 文档转换为供大模型工作流使用的 Markdown 或 JSON。该项目目前在 GitHub 上累计获得 89,241 个 star，本周新增 3,455 个。

github · opendatalab · 12月30日 10:52

**「背景」** 它属于文档解析与数据预处理工具，处在原始文档和大模型输入之间，解决复杂版式文档难以直接作为模型上下文的问题；项目材料未给出新的版本或功能发布信息。

**标签**: `#document-parsing`, `#PDF-to-Markdown`, `#LLM-data-pipeline`, `#open-source`, `#Python`

---

<a id="item-github-ai-5"></a>
### [Firecrawl 单日新增 504 个 star，定位为 AI 智能体的知识基础设施](https://github.com/firecrawl/firecrawl) ⭐️ 8.0/10

Firecrawl 是一个用 TypeScript 编写的项目，维护方称其为面向 AI 智能体的“知识基础设施”，用于把智能体连接到网页以及名为 Alexandria 的资料库。该仓库当前累计 225,720 个 star，当日新增 504 个。

github · firecrawl · 12月30日 10:52

**「背景」** 它属于让 AI 智能体接入外部数据的一类工具，定位中同时提到网页和 Alexandria 资料库，但现有材料未说明后者的具体内容与使用方式。

**标签**: `#AI Agents`, `#Web Scraping`, `#Agent Data Infrastructure`, `#TypeScript`, `#GitHub Trending`

---

<a id="item-github-ai-6"></a>
### [NVIDIA/NOCA：面向桌面、浏览器和终端的计算机操作代理与命令行工具](https://github.com/NVIDIA/NOCA) ⭐️ 8.0/10

NVIDIA/NOCA 是一个用于桌面、浏览器和终端工作流的计算机操作代理（computer-use agent）及命令行工具。根据项目描述，该工具运行在隔离的目标机器上；项目使用 Python 编写，当前累计 14,762 个 star，本周新增 7,007 个。

github · NVIDIA · 12月30日 10:52

**「背景」** 计算机操作代理指的是代替用户操作电脑界面的 AI 程序，常被用于需要跨桌面、浏览器和终端完成任务的场景。NOCA 由 NVIDIA 维护，并把“在隔离的目标机器上运行”列为自身定位的一部分；它与需要用户自行搭建操作环境的实验性脚本不同。

**标签**: `#computer-use-agent`, `#AI-agent`, `#CLI`, `#NVIDIA`, `#Python`

---

<a id="item-github-ai-7"></a>
### [hacksider/Deep-Live-Cam：用单张图片实现实时换脸的开源工具](https://github.com/hacksider/Deep-Live-Cam) ⭐️ 8.0/10

hacksider/Deep-Live-Cam 是一个用 Python 编写的开源工具，可以用一张人脸图片实时替换摄像头或视频中的人脸，并一键合成深度伪造视频。按 GitHub 本周趋势（trending）榜单数据，该项目累计获得 103,432 个 star，本周新增 2,906 个。

github · hacksider · 12月30日 10:52

**「背景」** 「实时换脸」指把一张照片里的人脸贴到视频画面中另一人的脸上，并让人脸跟着表情和头部动作变化；这类工具过去多用于离线处理视频，而这个项目的定位是实时预览，并且只需要一张素材图就能完成视频合成。

**标签**: `#AI 开源`, `#实时换脸`, `#深度伪造`, `#Python`, `#高热度`

---

## 财经新闻

<a id="item-finance-news-1"></a>
### [监管机构发布社区再投资法资产规模门槛年度更新](https://www.federalreserve.gov/newsevents/pressreleases/bcreg20261229a.htm) ⭐️ 3.0/10

美国联邦银行监管机构发布了社区再投资法（CRA）下资产规模门槛的年度更新，但公告未披露具体金额。

rss · Federal Reserve · 12月29日 19:00

**「背景」** 根据美联储和联邦存款保险公司的 CRA 规定，这类门槛每年调整，用于界定“小银行”和“中型小银行”；上一轮 2026 年门槛的有效期至 2026 年 12 月 31 日。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.federalregister.gov/documents/2026/01/07/2026-00042/community-reinvestment-act-regulations-asset-size-thresholds">Community Reinvestment Act Regulations ... - Federal Register</a></li>
<li><a href="https://www.federalreserve.gov/newsevents/pressreleases/bcreg20251230a.htm">Federal Reserve Board - Agencies release annual asset-size ...</a></li>

</ul>
</details>

**标签**: `#Community Reinvestment Act`, `#bank regulation`, `#Federal Reserve`, `#asset thresholds`, `#routine regulatory update`

---

<a id="item-finance-news-2"></a>
### [CNBC 发文展望 2027 年预测市场走向](https://www.cnbc.com/2026/12/29/what-2027-has-in-store-for-prediction-markets.html) ⭐️ 2.0/10

CNBC 在 2026 年 12 月 29 日的一篇展望报道中表示，体育相关合约推动了预测市场在 2026 年的增长，并指出法院与国会可能决定其下一步走向。该报道目前只给出这一概括性说法，没有披露具体案件、立法提案或任何数据。

rss · CNBC Markets · 12月29日 14:51

**「背景」** 预测市场是让人们就体育比赛、选举等事件结果买卖合约的平台；在美国，它由商品期货交易委员会（CFTC）按衍生品监管，但多个州认为这属于赌博并加以抵制，2024 年 Kalshi 案的裁定之后，这场管辖权之争仍在继续（tool-1-1、tool-1-2）。以主要平台 Kalshi 为例，2025 年其站内活动和收入中，体育博彩占 90%以上（tool-2-1）。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://track360.io/blog/prediction-market-regulation-cftc-state-law-2026">Prediction Market Regulation 2026 : CFTC vs States</a></li>
<li><a href="https://natlawreview.com/article/how-courts-and-regulators-are-redefining-us-prediction-markets">Prediction Markets Face Key CFTC , State , and Court Battles</a></li>
<li><a href="https://en.wikipedia.org/wiki/Kalshi">Kalshi - Wikipedia</a></li>

</ul>
</details>

**标签**: `#prediction markets`, `#financial regulation`, `#sports betting`, `#policy outlook`, `#media teaser`

---

## 科技博客

<a id="item-tech-blog-1"></a>
### [不等清除率恒化器的竞争排斥反例](https://arxiv.org/abs/2612.45542) ⭐️ 7.0/10

rss · arXiv q-bio · 12月30日 05:00

**「背景」** 在恒化器中，多种微生物竞争单一限制性营养物。一个长期存在的猜想认为，当生长函数严格递增、各物种清除率可不同时，只要最低的收支平衡浓度唯一且低于输入浓度，该物种就应当排斥其他物种；作者针对两物种情形构造了反例。

**「方案」** 作者构造了严格递增的 C^1 生长函数，使两个收支平衡浓度满足 0&lt;λ1&lt;λ2&lt;S\_in，并取清除率 d1=2d2，从而得到一条底物与两个种群始终严格为正的非常数周期解。证明的关键是奇异重标度：极限系统成为保守非线性振子，小周期轨道上的正协方差使第二物种能够补偿因稀释以及被第一物种消耗而损失的能量。作者再用隐函数定理确定返回时间并求解其余两个返回条件，数值计算提示所得周期轨道为鞍型。这样的周期解本身已否定“所有正初值都收敛到排斥者”的预测；不过摘要注明鞍型判断依赖数值结果，且未给出具体生长函数与完整证明。

**「启示」** 这一反例说明，即使最低收支平衡浓度唯一且低于输入浓度，物种特异的清除率也足以破坏竞争排斥，因此不能仅凭生长函数单调性保证排斥原理。恒化器的长期行为可能由非平衡周期振荡而非竞争收敛主导。

**标签**: `#chemostat`, `#competitive exclusion`, `#mathematical ecology`, `#dynamical systems`, `#counterexample`

---
{% endraw %}
