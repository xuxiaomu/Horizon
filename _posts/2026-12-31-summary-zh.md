---
layout: default
title: "Horizon Summary: 2026-12-31 (ZH)"
date: 2026-12-31
lang: zh
---

{% raw %}
<p class="hz-updated">更新于北京时间 2026-12-31 19:12</p>

> 从 137 条内容中筛选出 24 条重要资讯。

---

**科技新闻**
1. [NIST 公布加密算法分级弃用与后量子迁移时间表](#item-tech-news-1) ⭐️ 8.0/10
2. [Ladybird 浏览器引擎现已提供 Windows 版本](#item-tech-news-2) ⭐️ 8.0/10
3. [GitHub 仓库指控 Claude 遥测向 Sift Science 发送会话标题](#item-tech-news-3) ⭐️ 7.0/10
4. [字节跳动推出 SeedWorld 可编程 4D 世界模型](#item-tech-news-4) ⭐️ 7.0/10
5. [Anthropic 对 Claude Opus 5.6 的零数据保留设限](#item-tech-news-5) ⭐️ 7.0/10

**国内外重要新闻**
1. [特朗普签署法案，禁止中国汽车进入美国市场](#item-world-news-1) ⭐️ 8.0/10
2. [美联储会议纪要：官员预计继续加息，部分对更大幅度行动持开放态度](#item-world-news-2) ⭐️ 7.0/10
3. [特朗普称对古巴政府耐心有限，联合国秘书长谴责美国打击](#item-world-news-3) ⭐️ 7.0/10
4. [白宫发布公告，进一步强化美国铜进口调整措施](#item-world-news-4) ⭐️ 7.0/10
5. [五角大楼：中国演练在台海冲突中阻止美军介入](#item-world-news-5) ⭐️ 6.0/10
6. [美国法官暂缓 Kalshi 等三家平台的个股永续期货批准](#item-world-news-6) ⭐️ 6.0/10
7. [Snap 与 38 州总检察长达成最高 5 亿美元和解](#item-world-news-7) ⭐️ 6.0/10

**GitHub AI 开源热榜**
1. [Shannon：面向 Web 应用与 API 的 AI 渗透测试工具](#item-github-ai-1) ⭐️ 8.0/10
2. [MinerU 把复杂文档转为大模型可用的 Markdown/JSON](#item-github-ai-2) ⭐️ 8.0/10
3. [Firecrawl 项目当日新增 515 颗星，总星数 226,870](#item-github-ai-3) ⭐️ 8.0/10
4. [字节跳动开源长时任务智能体框架 deer-flow](#item-github-ai-4) ⭐️ 8.0/10
5. [MiniCPM-o 登上 GitHub 每日热门榜](#item-github-ai-5) ⭐️ 8.0/10
6. [kalil0321/reverse-api-engineer：将网站逆向为带类型定义的 API 客户端](#item-github-ai-6) ⭐️ 7.0/10
7. [GitHub 周榜项目 ui-ux-pro-max-skill：为 AI 智能体补充 UI/UX 设计规则](#item-github-ai-7) ⭐️ 7.0/10

**财经新闻**
1. [美联储纪要：官员预计还将加息，部分人愿考虑更大幅度](#item-finance-news-1) ⭐️ 6.0/10
2. [斯里兰卡向亿航颁发空中出租车运营合格证，系中国以外首张](#item-finance-news-2) ⭐️ 5.0/10
3. [预测市场交易员对明年加息幅度看法分歧](#item-finance-news-3) ⭐️ 3.0/10

**科技博客**
1. [城市污水采样方案的可辨识性与自适应设计](#item-tech-blog-1) ⭐️ 8.0/10
2. [混合 eTFCE-GRF 加速 pTFCE 并诊断 GRF 校准失效](#item-tech-blog-2) ⭐️ 8.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [NIST 公布加密算法分级弃用与后量子迁移时间表](https://csrc.nist.gov/projects/crypto-transitions) ⭐️ 8.0/10

据 The Decoder 报道，包括 NSA、CISA 和 NIST 在内的五家美国机构列出了企业向后量子密码迁移时应优先替换的算法，除 DSA 等脆弱算法外，还要求尽快淘汰 P-256 和 Ed25519。评论者引述的 NSA 公告将其分为两级：第一级是 DSA、已弃用的 Diffie-Hellman 组（IKE 22–24）和椭圆曲线配对密码学，第二级是低于 384 位的素域曲线（P-256、Ed25519 等）；过渡期认可 NIST 仍批准的 RSA-2048+、安全素数 Diffie-Hellman-2048+ 等算法。NIST 的 Cryptographic Algorithm Transitions 页面给出分级弃用和后量子迁移时间表，评论提到 2028 年 12 月 31 日后 RSA 与 P-384 及以上曲线的椭圆曲线密码将被弃用；报道还称 Anthropic 和 OpenAI 的数学研究促成了警告，但具体漏洞未披露。

hackernews · jacobedawson · 12月30日 22:47 · [社区讨论](https://news.ycombinator.com/item?id=51125724)

**「背景」** RSA、ECC、DSA 和 Diffie-Hellman 等公钥算法长期用于 TLS、SSH、代码签名和数字证书等场景，而后量子迁移的目标是逐步用能抵御量子计算攻击的算法替换它们。NIST 的过渡页面按风险和迁移紧迫性对算法分级，并同时给出旧算法弃用节点和后量子算法迁移节点，因此不同算法的替换先后并不相同。

**「影响」** 使用 P-256、Ed25519 签发 SSH 密钥、TLS 证书或 JWT 签名的组织，需要把这些算法纳入迁移盘点；升级到 P-384 等更大曲线只能作为过渡，因为页面同样为这些曲线设定了弃用节点，最终仍需迁移到 NIST 批准的后量子算法。尚在使用 DSA 或已弃用 Diffie-Hellman 组的系统应优先处理，因为这些算法被列在最紧急的替换层级。

**「社区讨论」** 评论者认为，这份材料与上月相比新增信息有限，真正显著的变化是给出了最终完全转向后量子算法的较激进时间表，而非只要求换用更大的曲线；也有人质疑把 P-384 等曲线的弃用期限定在 2028 年底过于宽松。另有用户指出页面底部的 JSON 链接可作为定期检查变更的便捷入口，并向社区询问当前 SSH 密钥和 JWT 应如何选型。

**标签**: `#cryptography`, `#post-quantum cryptography`, `#NIST standards`, `#security engineering`, `#migration timelines`

---

<a id="item-tech-news-2"></a>
### [Ladybird 浏览器引擎现已提供 Windows 版本](https://ladybird.org/posts/windows-alpha/) ⭐️ 8.0/10

Ladybird 浏览器引擎现已提供 Windows 版本，Windows 用户可以直接运行这一从零实现的独立引擎。由于它不基于 Chromium 或 Gecko，此次发布让 Windows 上多了一个可试用的非 Chromium 引擎。现有性能与内存数据主要来自社区成员的零散试用，而非严格的独立基准测试。

hackernews · frabjoused · 12月30日 16:50 · [社区讨论](https://news.ycombinator.com/item?id=51120999)

**「背景」** Ladybird 不基于 Chromium 或 Gecko，而是自行实现渲染、脚本执行和图形输出等浏览器核心。对于这类从零开发的引擎，支持新操作系统通常需要补齐平台后端并验证 Web 兼容性，因此 Windows 版本通常涉及移植工作，而不只是重新打包。

**「影响」** 对希望嵌入非 Chromium 引擎的开发者，Windows 版本使 Ladybird 成为新的候选；但现有嵌入讨论没有提供 Windows 上的 API 支持或性能数据，实际采用前仍需自行验证兼容性和资源占用。

**「社区讨论」** 评论区对 Ladybird 的独立实现和嵌入潜力多持积极态度：Rezo 认为其性能、运行时体积、API 与许可证适合嵌入，可能催生 Electron/Tauri 类方案；gregsadetsky 报告在 macOS 上部分 Canvas 密集站点略慢于 Chrome，某 WASM 乐器延迟多约 50–100 毫秒，并称已有可用的 uBlock Origin。spapas82 分享了内存占用（首次启动 112MB、打开 Google 204MB、播放 YouTube 视频 570MB、打开五六个重站点约 1.5GB，关闭重站点仅保留 HN 后降至 180MB），botanical 则认为新增浏览器会进一步分散非 Chromium 市场，明确表示不愿离开 Firefox。

**标签**: `#browser engines`, `#Ladybird`, `#open source`, `#cross-platform`, `#web standards`

---

<a id="item-tech-news-3"></a>
### [GitHub 仓库指控 Claude 遥测向 Sift Science 发送会话标题](https://github.com/DavidBellamy/claude-sift-beacon-evidence) ⭐️ 7.0/10

一个 GitHub 证据仓库及随后的 Hacker News 讨论指控，Claude 在 macOS 上安装的客户端会通过以 anthropic.com 结尾的域名（s-cdn.anthropic.com）将遥测数据发送给第三方欺诈检测服务 Sift Science，内容包括账户 ID、Mac 的详细硬件指纹、具体聊天 URL，以及描述个人健康查询等内容的私密会话标题。该说法来自研究者对其 Mac 本地缓存中数百次后台请求记录的自行取证，并由 HN 用户转述其社交媒体贴文；所给材料中没有 Anthropic 的回应或独立核实。讨论中还提出了卸载 Claude 是否足以移除相关组件、是否需要重装系统等疑问。

hackernews · jacquesm · 12月31日 08:50 · [社区讨论](https://news.ycombinator.com/item?id=51130170)

**「背景」** Sift Science 是一家第三方欺诈与风控评分服务商；按指控者的描述，相关遥测并非发往显而易见的第三方地址，而是被放在一个 anthropic.com 子域名之下。这类上报由客户端在后台自动发起，该研究者称他是在已经停止使用 Claude 之后，通过检查本机缓存才注意到这些请求。

**「影响」** 如果该指控成立，用户只在会话标题中写下的敏感信息（例如健康查询）会连同账户 ID 和硬件指纹一起流向第三方风控厂商；按指控者的说法，由于请求域名属于 anthropic.com，基于域名的拦截规则难以把这类上报单独区分出来。在意该风险的用户需要自行检查本机缓存或网络记录来确认，而不能只依赖域名黑名单。

**「社区讨论」** 评论中，r\_lee 质疑为何会有人为明文上传私密会话标题辩护，并好奇 Claude Code 二进制文件里还包含什么；invaliduser 与 personjerry 分别追问卸载是否足够、这类做法如何在 Anthropic 内部获得批准。febusravenga 则以其他公司的经验称，产品团队常被反复提醒不要把标题、名称、标签等数据放进指标，但仍倾向于全部记录——这些均为个人观点与经验，而非既成事实。

**标签**: `#AI privacy`, `#telemetry`, `#Claude`, `#security research`, `#data privacy`

---

<a id="item-tech-news-4"></a>
### [字节跳动推出 SeedWorld 可编程 4D 世界模型](https://the-decoder.com/bytedance-launches-seedworld-a-programmable-world-model-for-creating-interactive-4d-worlds/) ⭐️ 7.0/10

字节跳动发布 SeedWorld 1.0 Preview，一个可编程世界模型，可生成带物理、长期记忆和声音的交互式 4D 世界。用户可通过鼠标、键盘或语音命令控制镜头、物体和事件。开发团队称，早期实验显示在 SeedWorld 中训练能让真实机器人更常完成任务。该预览版目前仅向受邀的部分企业合作伙伴开放，详细技术指标和公开基准有限。

rss · The Decoder · 12月30日 14:46

**「背景」** 世界模型通过学习环境动态来生成可交互或可预测的虚拟场景，常被用于智能体与机器人训练。SeedWorld 的定位是把这类模型做成“可编程”环境，让用户直接操控镜头、物体和事件，而不只是被动观看生成视频。

**「影响」** 有意试用的团队目前只能等待邀请，无法直接获取；即便获准，机器人训练收益仍属开发团队自述的早期实验结论，需独立复现才能判断能否用于实际训练流程。

**标签**: `#world models`, `#ByteDance`, `#4D generation`, `#robotics`, `#AI research`

---

<a id="item-tech-news-5"></a>
### [Anthropic 对 Claude Opus 5.6 的零数据保留设限](https://the-decoder.com/anthropic-limits-zero-data-retention-for-businesses-using-claude-opus-5-6/) ⭐️ 7.0/10

Anthropic 现在默认将 Claude Opus 5.6 的提示和响应保留 30 天，即使企业客户签有零数据保留（ZDR）协议也不例外。该公司称需要这些数据来防范有针对性的越狱、国家支持的间谍活动以及数据勒索。报道未说明该政策的适用范围、是否存在例外或具体生效时间。

rss · The Decoder · 12月30日 11:21

**「背景」** 零数据保留通常指服务商在请求处理完成后不保存客户的提示与响应，是企业客户满足隐私和合规要求的常见安排。此次报道显示，该安排对 Claude Opus 5.6 不再意味着输入输出完全不被保存。

**「影响」** 受隐私或合规要求约束的企业不能再把现有 ZDR 协议视为 Claude Opus 5.6 输入输出完全不落盘的保证，使用前需要评估相关数据的敏感性及其合规影响。由于报道未给出例外、适用范围和生效时间，企业尚无法据此判断具体义务。

**标签**: `#Anthropic`, `#AI privacy`, `#zero data retention`, `#enterprise AI`, `#data governance`

---

## 国内外重要新闻

<a id="item-world-news-1"></a>
### [特朗普签署法案，禁止中国汽车进入美国市场](https://www.bbc.co.uk/news/articles/cr622xg3x9z9o?at_medium=RSS&amp;at_campaign=rss) ⭐️ 8.0/10

美国总统特朗普签署立法，禁止中国汽车进入美国市场；BBC 称这是华盛顿数十年来在汽车行业采取的最大规模行动之一，背景是围绕国家安全和就业的担忧。

rss · BBC Business · 12月31日 07:20

**「背景」** 据 BBC 等媒体报道，该法案将禁止中国汽车在美国销售至少到 2042 年，并把对中国重型卡车和客车的禁令延长至 2032 年。美国此前已对中国汽车征收高额关税，实际上已基本阻断中国汽车进口。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.theguardian.com/world/2026/dec/31/us-bans-chinese-car-sales-until-at-least-2042-trump-signs-bill">Trump signs bill banning Chinese car sales in US ... | The Guardian</a></li>
<li><a href="https://www.bbc.com/news/articles/cr622xg3x9z9o">Trump signs legislation to ban Chinese cars from US market</a></li>
<li><a href="https://www.abc.net.au/news/2026-12-31/trump-signs-law-banning-chinese-cars-until-2042/107548260">Trump signs law banning Chinese cars from US until at least 2042...</a></li>

</ul>
</details>

**标签**: `#US-China trade`, `#automotive industry`, `#legislation`, `#national security`, `#trade restrictions`

---

<a id="item-world-news-2"></a>
### [美联储会议纪要：官员预计继续加息，部分对更大幅度行动持开放态度](https://www.cnbc.com/2026/12/30/fed-officials-see-more-rate-hikes-ahead-with-some-open-to-bigger-moves-minutes-show.html) ⭐️ 7.0/10

美联储周三公布 12 月 8 日至 9 日会议纪要，显示官员预计未来将进一步加息，部分官员对更大幅度加息持开放态度。

rss · CNBC World · 12月30日 19:43

**「背景」** 市场关注这份纪要，以寻找未来利率路径的线索；纪要列出的市场预期显示，此前预计本次会议加息 25 个基点，并在 2027 年第一、二季度继续加息。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.federalreserve.gov/monetarypolicy/fomcminutes20261209.htm">The Federal Reserve Board of Governors in Washington DC.</a></li>
<li><a href="https://www.fxstreet.com/news/fomc-minutes-set-to-reinforce-hawkish-fed-expectations-202612301500">FOMC minutes set to reinforce hawkish Fed expectations</a></li>

</ul>
</details>

**标签**: `#Federal Reserve`, `#monetary policy`, `#interest rates`, `#global markets`

---

<a id="item-world-news-3"></a>
### [特朗普称对古巴政府耐心有限，联合国秘书长谴责美国打击](https://www.cnbc.com/2026/12/30/us-cuba-attack-trump-un.html) ⭐️ 7.0/10

美国总统特朗普表示，美国对古巴政府的耐心“并非无限”，并称“自由的古巴”将会实现；联合国秘书长则谴责美国对古巴的军事打击。

rss · CNBC World · 12月30日 16:39

**「背景」** 特朗普在佛罗里达州对“美洲盾牌”领导人发表讲话时作出上述表态，并称国务卿鲁比奥正与古巴官员保持接触。此前美国对古巴发动军事打击，联合国秘书长古特雷斯予以谴责，安理会举行紧急会议；美方在会上为打击辩护，称哈瓦那在囤积武器，古巴方面称其不构成威胁。

**「影响」** 美国对古巴的军事打击在拉美引发分歧，一些右翼盟友与左翼批评者都表达担忧，显示西半球国家对特朗普政府强硬政策的态度进一步分化。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.theguardian.com/world/2026/dec/29/us-isolated-un-security-council-condemn-attack-cuba-trump">US isolated as UN security council members condemn attack on Cuba</a></li>
<li><a href="https://press.un.org/en/2026/sgsm23424.doc.htm">Condemning United States Military Strikes on Cuba, Secretary ...</a></li>
<li><a href="https://www.nytimes.com/2026/12/29/world/americas/us-trump-cuba-strikes-un-security-council.html">World Leaders Condemn U.S. Strike on Cuba but Show Little Will to...</a></li>
<li><a href="https://www.usatoday.com/videos/news/politics/2026/12/30/trump-says-americas-patience-with-the-cuban-dictatorship-is-not-unlimited/93422988007/">Trump says US patience with Cuba is not unlimited Trump says Rubio is holding extremely good talks with Cuban ... Trump Says &#x27;Free Cuba&#x27; Is Coming After US Strikes ... - News18 Trump calls for ‘free Cuba’: ‘America’s patience with the ... Trump reiterates his warning to the Cuban dictatorship: &quot;The ... Trump warns US ‘may go all the way,’ vows Cuba ‘will be free’</a></li>
<li><a href="https://thehill.com/homenews/administration/6307201-trump-rubio-cuba-talks/">Trump says Rubio is holding extremely good talks with Cuban ...</a></li>
<li><a href="https://www.nytimes.com/2026/12/28/world/americas/cuba-us-attack-trump-latin-america.html">Strikes on Cuba Highlight Latin America ’s Split Over U . S . Policy...</a></li>
<li><a href="https://www.politico.com/news/2026/12/28/us-cuba-strikes-polarize-western-hemisphere-01228704">US Cuba strikes further polarize Western Hemisphere - POLITICO</a></li>

</ul>
</details>

**标签**: `#Cuba`, `#US foreign policy`, `#UN`, `#military strikes`, `#Latin America`

---

<a id="item-world-news-4"></a>
### [白宫发布公告，进一步强化美国铜进口调整措施](https://www.whitehouse.gov/presidential-actions/2026/12/further-strengthening-actions-taken-to-adjust-imports-of-copper-into-the-united-states/) ⭐️ 7.0/10

白宫网站发布总统公告，题为「进一步强化调整美国铜进口所采取的行动」，并未公布措施的具体内容。公告正文在公开页面上不完整，因此税率、适用范围和生效时间都无法从页面核实。

rss · 白宫总统行动 · 12月31日 02:39

**「背景」** 该公告延续 2025 年 7 月 30 日的第 10962 号公告。美国政府依据 1962 年《贸易扩展法》第 232 条，认定铜进口的数量或情形威胁国家安全，并据此采取行动。当时文件称，美国在半成品铜、含铜产品上依赖国外供应，全球市场失衡使本土投资难以维持。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.whitehouse.gov/presidential-actions/2026/12/further-strengthening-actions-taken-to-adjust-imports-of-copper-into-the-united-states/">Further Strengthening Actions Taken to Adjust Imports of Copper ...</a></li>
<li><a href="https://www.presidency.ucsb.edu/documents/proclamation-10962-adjusting-imports-copper-into-the-united-states">Proclamation 10962 — Adjusting Imports of Copper Into the United ...</a></li>

</ul>
</details>

**标签**: `#铜进口`, `#美国贸易政策`, `#总统行动`, `#关键矿产`, `#供应链`

---

<a id="item-world-news-5"></a>
### [五角大楼：中国演练在台海冲突中阻止美军介入](https://www.cnbc.com/2026/12/31/china-taiwan-military-us-pentagon-report.html) ⭐️ 6.0/10

美国国防部表示，中国已演练如何在台海冲突中把美军排除在战场之外，同时扩大了打击、封锁或夺取台湾的选项。

rss · CNBC World · 12月31日 05:39

**「背景」** 这一判断出自五角大楼的年度中国军力评估报告。该报告称，中国去年加快了在台湾周边的军事行动节奏，并提升了以武力统一台湾的能力。美国法律规定，美国须向台湾提供自卫手段，美国也是台湾的主要武器供应方。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.the-independent.com/asia/china/china-military-taiwan-pentagon-report-b3110062.html">Stark Pentagon warning reveals China is actively training to ...</a></li>
<li><a href="https://www.military.com/pentagon-says-china-has-advanced-its-military-capabilities-as-concerns-grow-over-taiwan">Pentagon Says China Has Advanced Its Military Capabilities as ...</a></li>

</ul>
</details>

**标签**: `#Taiwan`, `#U.S.-China relations`, `#Pentagon`, `#military`, `#Indo-Pacific`

---

<a id="item-world-news-6"></a>
### [美国法官暂缓 Kalshi 等三家平台的个股永续期货批准](https://www.cnbc.com/2026/12/30/bombshell-court-ruling-takes-down-one-of-cryptos-hottest-trades.html) ⭐️ 6.0/10

纽约一名联邦法官暂缓了 Kalshi、Coinbase Derivatives 和 Bitnomial 的个股永续期货批准，直至相关法律挑战有结果。

rss · CNBC World · 12月30日 13:25

**「背景」** 个股永续期货挂钩单只股票，没有固定到期日。此前美国商品期货交易委员会（CFTC）已放行这三家平台的申请，随后一个由 Cboe 和 Citadel Securities 支持的团体提起诉讼，质疑 CFTC 批准这类产品的权限；有报道称，法官认为 CFTC 很可能越权。

**「影响」** 在诉讼期间，这三家平台的相关产品推进被冻结；此前 Kalshi 在获批当日即开始交易，之后成交量超过 3 亿美元。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://finance.yahoo.com/markets/stocks/article/judge-temporarily-halts-stock-perpetuals-finding-trumps-cftc-likely-overstepped-201301713.html">Judge temporarily halts stock perpetuals, finding Trump&#x27;s CFTC likely...</a></li>
<li><a href="https://crypto.ftmq.com/story/judge-allows-stock-perpetual-futures-trading-while-challenging-cftc-authority-811041">Judge allows stock perpetual futures trading while challenging ...</a></li>
<li><a href="https://crypto-economy.com/judge-freezes-stock-perpetuals-on-kalshi-coinbase-and-bitnomial/">Judge Freezes Stock Perpetuals on Kalshi , Coinbase and Bitnomial</a></li>
<li><a href="https://www.linkedin.com/pulse/cftc-clears-single-stock-perpetual-futures-us-traders-fiodar-yuzhyk-6ulpf">CFTC Clears Single - Stock Perpetual Futures for U.S. Traders</a></li>

</ul>
</details>

**标签**: `#加密衍生品`, `#美国监管`, `#法院裁决`, `#Kalshi`, `#Coinbase`

---

<a id="item-world-news-7"></a>
### [Snap 与 38 州总检察长达成最高 5 亿美元和解](https://www.cnbc.com/2026/12/30/snap-to-pay-up-to-500-million-in-settlement-child-social-media-use.html) ⭐️ 6.0/10

Snap 同意向由 38 个州总检察长组成的联盟支付最高 5 亿美元，以和解有关儿童使用其社交媒体平台的案件。

rss · CNBC World · 12月30日 22:21

**「背景」** 州总检察长此前指控 Snap 的成瘾性设计违反联邦儿童隐私法和州消费者保护法；今年 8 月，Meta 已就未成年人使用 Facebook 和 Instagram 的类似指控与 47 个州、哥伦比亚特区及美国领地达成最高约 171 亿美元的和解。Snap 的协议将于 2 月生效，若有更多州或领地加入，总额可能升至 5 亿美元。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.cnbc.com/2026/12/30/snap-to-pay-up-to-500-million-in-settlement-child-social-media-use.html">Snap to pay up to $ 500 million in settlement child social media use</a></li>
<li><a href="https://variety.com/2026/digital/news/snapchat-settlement-500-million-states-claims-child-safety-1236986003/">Snap to Pay up to $ 500 Million to Settle State Attorneys General ...</a></li>
<li><a href="https://www.nytimes.com/2026/08/26/technology/meta-settlement-social-media-addiction-lawsuit.html">Meta to Pay Up to $17.1 Billion in Landmark Settlement Over ...</a></li>

</ul>
</details>

**标签**: `#social media regulation`, `#child safety`, `#legal settlement`, `#tech industry`, `#US state attorneys general`

---

## GitHub AI 开源热榜

<a id="item-github-ai-1"></a>
### [Shannon：面向 Web 应用与 API 的 AI 渗透测试工具](https://github.com/KeygraphHQ/shannon) ⭐️ 8.0/10

Shannon 是 KeygraphHQ 用 TypeScript 编写的 AI 渗透测试工具，项目自述用于测试 Web 应用和 API：先分析源码定位攻击面，再尝试执行真实利用来验证漏洞。该项目以 55,740 的总 star 出现在 GitHub 每日趋势榜，当日新增 178 star。

github · KeygraphHQ · 12月31日 11:09

**「背景」** 它属于「AI Agent + 自动化安全测试」这一类工具；这类工具通常面向开发者或安全人员，用来在代码上线前检查漏洞。项目自述的侧重是把源码分析与实际利用验证结合起来，但除仓库描述外，所提供的材料没有文档完整度、维护活跃度或验证效果的独立证据。

**标签**: `#AI Agent`, `#渗透测试`, `#Web安全`, `#TypeScript`, `#GitHub Trending`

---

<a id="item-github-ai-2"></a>
### [MinerU 把复杂文档转为大模型可用的 Markdown/JSON](https://github.com/opendatalab/MinerU) ⭐️ 8.0/10

MinerU 是 opendatalab 用 Python 开发的开源工具，可将 PDF、Office 等复杂文档转成供大模型使用的 Markdown/JSON。其 GitHub 总 star 约 9 万，本周新增 3,770，并同时出现在 GitHub 周榜和日榜，日榜记录显示当日新增 403。

github · opendatalab · 12月31日 11:09

**「背景」** 这类工具位于文档处理与大模型工作流之间，重点是把复杂版式转成模型易读的文本或结构化数据，供后续的 Agentic 流程使用。

**标签**: `#开源项目`, `#文档解析`, `#LLM-ready`, `#Agentic Workflow`, `#GitHub Trending`

---

<a id="item-github-ai-3"></a>
### [Firecrawl 项目当日新增 515 颗星，总星数 226,870](https://github.com/firecrawl/firecrawl) ⭐️ 8.0/10

Firecrawl 是一个 TypeScript 项目，其自述定位是面向 AI Agent 的知识基础设施，用来把 Agent 连接到网页以及名为 Alexandria 的库。截至 2026 年 12 月 31 日，该项目在 GitHub 上有 226,870 颗星，当日新增 515 颗。

github · firecrawl · 12月31日 11:09

**「背景」** 它属于 AI Agent 工具链中的网页数据接入类项目，这类项目面向能够调用工具完成任务的程序，通常用于向它们提供外部网页内容。本次材料只给出了项目简介和星数，没有列出具体功能、安装方式或近期发布信息。

**标签**: `#Agent 工具`, `#网页数据接入`, `#知识基础设施`, `#TypeScript`, `#日榜高热度`

---

<a id="item-github-ai-4"></a>
### [字节跳动开源长时任务智能体框架 deer-flow](https://github.com/bytedance/deer-flow) ⭐️ 8.0/10

bytedance/deer-flow 是一个用 Python 编写的开源智能体运行框架，定位为可处理数分钟到数小时任务的长时程智能体框架；它结合沙箱、记忆、工具、技能、子代理和消息网关，用于研究、编码与创作等任务。该仓库当前记录的总 star 数为 87,996，当日新增 329 star。

github · bytedance · 12月31日 11:09

**「背景」** 这类框架负责把模型、工具和运行环境组织起来，让智能体按步骤完成需要较长时间跨度的任务。deer-flow 将沙箱、记忆、工具、技能、子代理和消息网关列为组成部分，强调对多步骤任务的支持。

**标签**: `#AI Agent`, `#长时任务`, `#开源框架`, `#Python`

---

<a id="item-github-ai-5"></a>
### [MiniCPM-o 登上 GitHub 每日热门榜](https://github.com/OpenBMB/MiniCPM-o) ⭐️ 8.0/10

OpenBMB 的开源项目 MiniCPM-o 用 Python 编写，仓库简介称其能看、能听、能说，并在过程中思考和行动，指向把多模态感知与推理、行动结合的能力。该项目在 GitHub 上有 27,835 个 star，当日新增 208 个。

github · OpenBMB · 12月31日 11:09

**「背景」** 它属于多模态模型项目，也就是把图像、语音等不同形式的信息放在同一套能力里处理。所给材料没有提供版本、文档或维护细节。

**标签**: `#多模态模型`, `#开源AI`, `#Agent`, `#GitHub趋势`, `#Python`

---

<a id="item-github-ai-6"></a>
### [kalil0321/reverse-api-engineer：将网站逆向为带类型定义的 API 客户端](https://github.com/kalil0321/reverse-api-engineer) ⭐️ 7.0/10

kalil0321/reverse-api-engineer 是 Python 项目，宣称可将任意网站逆向为带类型定义的 API 客户端，并接入 Claude Code、Codex、Cursor 和 OpenCode 等编程代理使用。据 GitHub 周榜元数据，本周新增约 7,506 星，总星数约 16,596；目前只有仓库描述和 star 数据，未见版本发布、安装方式或维护活跃度等可用于判断实际可用性的证据。

github · kalil0321 · 12月31日 11:09

**「背景」** 把网站还原为接口再生成客户端，原本常要手工抓包、读请求结构，再写带类型定义的封装，例如让代码在调用接口时获得字段提示和校验。

**标签**: `#AI编程代理`, `#API客户端生成`, `#网页逆向工程`, `#GitHub周榜`

---

<a id="item-github-ai-7"></a>
### [GitHub 周榜项目 ui-ux-pro-max-skill：为 AI 智能体补充 UI/UX 设计规则](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) ⭐️ 7.0/10

nextlevelbuilder/ui-ux-pro-max-skill 是一个面向 AI 智能体的「技能」项目，宣称能提供跨多个平台的专业 UI/UX 设计能力。该项目以 Python 为主要语言，出现在 GitHub 周趋势榜上：榜单显示，它本周新增 8,594 个 star，总 star 数为 177,018。所给材料没有提供 README、安装方式、发布版本或许可证信息，因此目前仍无法核实该项目的具体实现与可用状态。

github · nextlevelbuilder · 12月31日 11:09

**「背景」** 所谓 AI 技能，指的是可被编程智能体加载的一段说明与规则集合，用来约束智能体在生成代码时如何做设计决策，这类项目通常配合 Claude Code、Cursor 等智能体工具使用。这个方向回应的是「AI 能写出前端代码，但排版、配色、间距等设计决策缺少章法」这一常见问题；不过，该项目具体包含哪些规则，以及它支持哪些平台，当前材料尚未说明。

**标签**: `#AI Agent Skill`, `#UI/UX Design`, `#Design Tooling`, `#Python`, `#GitHub Trending`

---

## 财经新闻

<a id="item-finance-news-1"></a>
### [美联储纪要：官员预计还将加息，部分人愿考虑更大幅度](https://www.cnbc.com/2026/12/30/fed-officials-see-more-rate-hikes-ahead-with-some-open-to-bigger-moves-minutes-show.html) ⭐️ 6.0/10

美联储周三公布的 12 月 8 日至 9 日会议纪要显示，官员们预计未来还会进一步加息，其中一些人对更大幅度的加息持开放态度。

rss · CNBC Markets · 12月30日 19:43

**「背景」** 在那次会议上，美联储以 12 票赞成、0 票反对的结果，将联邦基金利率目标区间上调 0.25 个百分点至 4%至 4.25%。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm">Federal Reserve issues FOMC statement</a></li>

</ul>
</details>

**标签**: `#Federal Reserve`, `#monetary policy`, `#interest rates`, `#FOMC minutes`

---

<a id="item-finance-news-2"></a>
### [斯里兰卡向亿航颁发空中出租车运营合格证，系中国以外首张](https://www.cnbc.com/2026/12/31/sri-lanka-tourism-air-taxis-ehang-china.html) ⭐️ 5.0/10

中国空中出租车公司亿航（EHang）周三获得斯里兰卡颁发的运营合格证，这是该公司在中国以外取得的第一张此类证书。

rss · CNBC Markets · 12月30日 23:13

**「背景」** 运营合格证是开展商业载客运营所需的许可；此前亿航在中国已有两家持证公司在广州、合肥开展内部日常试运行。

**「影响」** 据 CNBC 报道，斯里兰卡计划于 2027 年上半年在部分地区推出面向游客的空中出租车服务，若按计划落地，当地旅游业将新增一种商业运营的短途出行方式。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://finance.yahoo.com/technology/articles/ehang-reports-third-quarter-2026-080000629.html">EHang Reports Third Quarter 2026 Unaudited Financial Results</a></li>
<li><a href="https://www.cnbc.com/2026/12/31/sri-lanka-tourism-air-taxis-ehang-china.html">Sri Lanka wants to be the first to fly tourists in air taxis</a></li>

</ul>
</details>

**标签**: `#Aviation`, `#Air taxis`, `#EHang`, `#Sri Lanka`, `#Regulation`

---

<a id="item-finance-news-3"></a>
### [预测市场交易员对明年加息幅度看法分歧](https://www.cnbc.com/2026/12/30/prediction-market-traders-are-split-on-rate-outlook-for-2027.html) ⭐️ 3.0/10

预测市场交易员对明年加息幅度看法分歧：加息 25、50 或 75 个基点的概率大致相当。

rss · CNBC Markets · 12月30日 19:47

**「背景」** 据 CNBC 报道，这些押注针对美联储，相关合约在 Kalshi 平台交易；交易员预计顽固通胀可能使美联储在 2027 年继续加息。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.cnbc.com/2026/12/30/prediction-market-traders-are-split-on-rate-outlook-for-2027.html">Prediction market traders are split on rate outlook for 2027</a></li>
<li><a href="https://finance.yahoo.com/economy/policy/articles/prediction-traders-split-number-fed-212226221.html?fr=sycsrp_catchall">Prediction Traders Split on Number of Fed Rate Hikes</a></li>

</ul>
</details>

**标签**: `#monetary policy`, `#interest rates`, `#prediction markets`, `#financial forecasts`

---

## 科技博客

<a id="item-tech-blog-1"></a>
### [城市污水采样方案的可辨识性与自适应设计](https://arxiv.org/abs/2612.47330) ⭐️ 8.0/10

rss · arXiv q-bio · 12月31日 05:00

**「背景」** 污水处理厂样本只能显示整体排毒量上升，无法判断增排放来自哪个社区。作者以上游采样点、采样日期和混合采样类型的选择为实验设计，并基于安大略省伦敦市 Greenway 集水区 12,756 个节点、234,261 人的水力模型展开分析。

**「方案」** 在旱天，24 小时混合样的对数浓度通过代表性比例取决于各社区排毒量；方案的 Fisher 信息决定其能识别哪些对比。作者发现，污水厂样本无法识别 14 个社区间的任何 13 个对比，即使加上入厂管网，任意采样天数下也至多识别 3 个。面对重尾误差和持续的社区差异，固定方案用 38 个站点日，只有 6%的活动能以 95%置信度指出 14 个社区中的 5 倍热点；采用 2 天周转的自适应选址后，这一比例升至 71%，中位耗时 63 个站点日，且指认正确率为 97%。2 倍或 3 倍热点最多在 33%的活动被发现。结果还依赖尚无数据测定的持久差异对数标准差：文中假设为 0.3，若为 0.8，指认正确率降至 63%。针对最难估计的社区设计，可在 177 个站点日而非 517 个站点日内，使每个社区都被定位到 3 倍以内；实测对数标准差在污水厂为 0.61、上游为 0.83。

**「启示」** 厂级监测在原理上无法提供社区级定位，而基于可辨识性的自适应上游采样能大幅提高热点识别效率与准确率；但其成效仍受尚未测量的持久社区差异制约，因此采样设计必须明确假设并评估最坏情形。

**标签**: `#wastewater surveillance`, `#experimental design`, `#identifiability`, `#adaptive sampling`, `#hydraulic modeling`

---

<a id="item-tech-blog-2"></a>
### [混合 eTFCE-GRF 加速 pTFCE 并诊断 GRF 校准失效](https://arxiv.org/abs/2603.11344) ⭐️ 8.0/10

rss · arXiv q-bio · 12月31日 05:00

**「背景」** 概率阈值无关聚类增强（pTFCE）通过解析高斯随机场（GRF）推断，避免 TFCE 昂贵的置换检验；但其计算效率以及解析推断在真实脑影像上的校准可靠性仍是关键问题。

**「方案」** 作者提出精确 TFCE-GRF 混合算法（eTFCE-GRF）：在 z\_est=1.3 以上采用延迟偏移的活动根并查集扫描，以下使用累积和查表，在保留 pTFCE 精确 GRF 模型与名义校准的同时消除粗网格伪影，并以 O\(1/n\)收敛到无网格极限√2I。在 1 毫米 T1 加权 IXI 图上，其纯 Python 实现比 C++连通分量 pTFCE 快 43–134 倍，配合 Numba 快 160–235 倍，且与 C++输出吻合至机器精度。跨 13 张 IXI 图，原始 R pTFCE 在 5 张上返回 NaN，并静默漏掉 58,951 个真实年龄检出；把贝叶斯归一化积分限制在\[1.3,∞\)后故障全部消失并与 Python 结果一致。两种解析方法在平稳高斯仿体上均偏保守（FWER 为 1.40%），但同站点 IXI 零假设划分把 5% FWER 推高至 20.5–28.0%（3.5 毫米）和 7.0–9.5%（8 毫米）。作者用诊断和八种情形模拟将膨胀归因于重尾长程自相关（10 毫米处为高斯场的 14–23 倍；模拟 FWER 最高 13.5%，FSL randomise TFCE 为 2.0–7.5%）及平滑度非平稳性。真实年龄数据上其与 FSL 的 Dice 为 0.9856，且 98.7%的混合方法独有检出位于连续聚类边界；作者同时发布 pytfce，并给出区分可靠解析 GRF 区间与需置换或经验校准数据的准则。

**「启示」** 作者据此强调，解析 GRF 推断的实现精度和速度并不保证其在真实影像上的校准，实际应用需依据自相关尾部与平滑非平稳性等诊断，在解析推断、置换检验或经验校准之间作出选择。

**标签**: `#neuroimaging statistics`, `#threshold-free cluster enhancement`, `#Gaussian random fields`, `#algorithm optimization`, `#multiple comparisons`

---
{% endraw %}
