---
layout: default
title: "Horizon Summary: 2026-12-31 (ZH)"
date: 2026-12-31
lang: zh
---

{% raw %}
<p class="hz-updated">更新于北京时间 2026-12-31 11:49</p>

> 从 130 条内容中筛选出 24 条重要资讯。

---

**科技新闻**
1. [NIST 加密算法迁移项目列出后量子时间表](#item-tech-news-1) ⭐️ 8.0/10
2. [40C3：终端转义序列可识别模拟器指纹](#item-tech-news-2) ⭐️ 8.0/10
3. [Alphabet 称 Gemini 代码失窃“重大”，未说明权重是否被窃](#item-tech-news-3) ⭐️ 8.0/10
4. [《How LLMs work》的直观可视化解读](#item-tech-news-4) ⭐️ 7.0/10
5. [Ladybird 发布 Windows alpha 构建](#item-tech-news-5) ⭐️ 7.0/10
6. [Terminal Graphics Kit：终端内嵌图形渲染框架](#item-tech-news-6) ⭐️ 7.0/10
7. [USB-C 的隐性兼容问题与诊断工具](#item-tech-news-7) ⭐️ 7.0/10

**国内外重要新闻**
1. [特朗普称对古巴的耐心「不是无限的」，联合国秘书长谴责美方打击](#item-world-news-1) ⭐️ 7.0/10
2. [白宫发布进一步强化铜进口调整措施的公告](#item-world-news-2) ⭐️ 7.0/10
3. [纽约联邦法官暂停 Kalshi、Coinbase 与 Bitnomial 的个股永续期货审批，诉讼期间不得交易](#item-world-news-3) ⭐️ 6.0/10
4. [Snap 同意与 38 州总检察长和解，支付最高 5 亿美元](#item-world-news-4) ⭐️ 6.0/10
5. [Woolworths 称网络攻击造成 6.47 亿美元损失](#item-world-news-5) ⭐️ 6.0/10
6. [谷歌称圣诞假期黑客攻击窃取 AI 代码](#item-world-news-6) ⭐️ 6.0/10
7. [白宫发布公告，调整《非洲增长与机会法案》相关条款](#item-world-news-7) ⭐️ 6.0/10

**GitHub AI 开源热榜**
1. [Cursor 在 GitHub 发布插件规范与官方插件仓库](#item-github-ai-1) ⭐️ 8.0/10
2. [OpenBMB 的 VoxCPM 登上 GitHub 日榜：多语言语音合成与声音克隆项目](#item-github-ai-2) ⭐️ 8.0/10
3. [RAGFlow：面向 Agent 的 RAG 引擎，GitHub 星数达 97,285](#item-github-ai-3) ⭐️ 8.0/10
4. [MinerU：把复杂文档转换为 LLM 可用的 Markdown/JSON](#item-github-ai-4) ⭐️ 8.0/10
5. [NVIDIA 开源计算机使用代理项目 NOCA：Python 编写，本周新增 4,788 star](#item-github-ai-5) ⭐️ 8.0/10
6. [Firecrawl 登 GitHub 日榜：TypeScript 项目累计 22.6 万 star](#item-github-ai-6) ⭐️ 7.0/10
7. [kalil0321/reverse-api-engineer：将网站逆向为带类型 API 客户端的 Python 项目](#item-github-ai-7) ⭐️ 7.0/10

**财经新闻**
1. [美联储纪要：官员预计仍需进一步加息，部分人愿考虑更大幅度](#item-finance-news-1) ⭐️ 6.0/10
2. [斯里兰卡向亿航颁发航空运营人证书，系其中国境外首张](#item-finance-news-2) ⭐️ 5.0/10
3. [预测市场交易者对 2027 年加息幅度看法分歧](#item-finance-news-3) ⭐️ 3.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [NIST 加密算法迁移项目列出后量子时间表](https://csrc.nist.gov/projects/crypto-transitions) ⭐️ 8.0/10

NIST 的加密算法迁移项目页面梳理了从 RSA 和椭圆曲线密码向后量子算法迁移的时间表，主要面向需要规划密钥、证书和协议升级的软件与安全团队。这是标准项目的指导性页面，而不是新算法或产品的发布；现有材料没有给出完整实施条件，讨论中引用的具体弃用日期仍需对照 NIST 原文确认。

hackernews · jacobedawson · 12月30日 22:47 · [社区讨论](https://news.ycombinator.com/item?id=51125724)

**「背景」** 后量子密码的目标是抵御未来量子计算机对现有公钥体系的破解；RSA 与椭圆曲线密码目前广泛用于 TLS、SSH、证书和代码签名等场景。迁移项目把重点放在现有部署的退出时间表，而不仅是讨论替代算法本身。

**「影响」** 对仍依赖 RSA 和椭圆曲线的组织，这意味着需要提前盘点 TLS、SSH、证书与签名系统中的算法依赖，并评估后量子或混合方案以及旧客户端兼容性；迁移还会牵涉配置、协议支持和生态支持，而不只是替换某个库。

**「社区讨论」** 有评论者认为该页面提供的新信息有限，并质疑把关键弃用节点定在 2028 年底对于快速演变的威胁来说太慢；也有人推测 NIST 可能在 1 月中旬给出更具体安排，并建议定期检查页面底部链接的 JSON 以跟踪变化。另有非密码专业读者询问当前 SSH 密钥和 JWT 应使用什么算法，显示高层时间表尚未回答具体工程选择。

**标签**: `#post-quantum cryptography`, `#NIST`, `#cryptography standards`, `#security migration`

---

<a id="item-tech-news-2"></a>
### [40C3：终端转义序列可识别模拟器指纹](https://media.ccc.de/v/40c3-3767-fingerprinting-the-terminally-online-lies-damned-lies-and-term-xterm-256color) ⭐️ 8.0/10

在 40C3 大会上，一场演讲展示了终端模拟器如何因对精心构造的转义序列作出不同响应而泄露可识别信息，涉及软件类型乃至字体等配置。该工作属于隐私与安全研究演示，而非已发布的产品或补丁；它说明只要让终端处理几 KB 的查询类转义序列，就可能观察到足以区分实现的特征。评论中提到的演示包括 kitty 文件系统信息泄露和客户端泄露，但现有材料未给出通用防护方案或独立复现结果。

hackernews · ryan-c · 12月30日 13:37 · [社区讨论](https://news.ycombinator.com/item?id=51118740)

**「背景」** 终端模拟器需要响应光标位置报告等查询类控制序列，而不同软件在字符宽度、应答时延等行为上的差异会成为识别特征。评论区提到的 ttyscan 与 cpr-latency 项目正是沿这一思路，用 Unicode 宽度测量和自动应答延迟来识别不主动上报身份的终端。

**「影响」** 只要终端会响应查询类序列，处理不受信任的远程输出时就可能暴露指纹，而演讲材料未给出已部署的防护方案。评论者因此主张，应用不应依赖可能失准的自动终端能力探测，而应让用户确认 colours 或所需能力，以减少不必要的隐私泄露。

**「社区讨论」** jquast 指出，除转义序列外，基于 Unicode 字符宽度测量和光标位置报告（CPR）自动应答延迟的方法也能识别终端；icecheese 则报告了一个正向用例：Durdraw 若知道用户所用字体，就能更准确地导出 PNG/GIF。nuc1e0n 认为自动探测 256 色或 24 位 ANSI 支持既不可靠又侵犯隐私，主张改为询问用户；piekvorst 称其使用 9term/Acme、几乎不运行传统终端模拟器，因而自认不受影响。

**标签**: `#terminal emulators`, `#fingerprinting`, `#privacy`, `#security research`, `#escape sequences`

---

<a id="item-tech-news-3"></a>
### [Alphabet 称 Gemini 代码失窃“重大”，未说明权重是否被窃](https://the-decoder.com/alphabet-calls-the-gemini-code-theft-material-but-wont-say-whether-model-weights-were-stolen-too/) ⭐️ 8.0/10

谷歌表示，攻击者利用涉及一名员工凭证的漏洞，于 2026 年 12 月 24 日至 25 日闯入一个测试环境，窃取了 Gemini 4 Hydrogen 和 Gemini 4 Carbon 的代码。公司称未发现攻击者访问用户数据的迹象，Alphabet 则将此次代码失窃定性为“重大”事件。不过，谷歌没有说明模型权重是否一同被窃，并呼吁业界合作抵御此类攻击。

rss · The Decoder · 12月30日 10:08

**「背景」** 源代码是训练和运行模型所用的程序，模型权重则是训练后决定模型行为的参数，二者泄露的后果并不相同。此次披露未回答权重是否失窃，因而外界尚无法判断事件影响是否仅限代码层面。

**「影响」** 谷歌称未发现用户数据被访问，目前公开信息未显示终端用户数据受到影响；但对使用或评估 Gemini 4 相关技术的开发者和企业而言，权重是否失窃仍未确认，需关注后续披露。

**标签**: `#AI security`, `#Google Gemini`, `#data breach`, `#model weights`, `#cybersecurity`

---

<a id="item-tech-news-4"></a>
### [《How LLMs work》的直观可视化解读](https://www.jonathanlhuang.com/llms/) ⭐️ 7.0/10

一篇题为《How LLMs work, an intuitive and visual guide》的图解文章以直观、可视化的方式解释大语言模型的工作机制，面向希望建立基础理解的读者。社区反馈肯定其清晰度，同时指出文章在推理、工具调用和更完整的技术深度上仍有缺口。

hackernews · jonathanhuang · 12月30日 16:38 · [社区讨论](https://news.ycombinator.com/item?id=51120884)

**「背景」** 大语言模型的入门解释通常从逐 token 预测入手，但要说明模型如何完成多步计算、推理和工具调用，需要把文本生成机制与更高层行为连接起来。

**「社区讨论」** 评论者称赞该指南制作精美、表达清楚，也有人认为其解释范围有限、技术深度不足，并建议把推理模型和工具调用作为后续补充。一位评论者质疑“在提示末尾重复指令可提升准确性”在推理模型时代是否仍成立，认为推理 token 可起到类似作用；另一位则以计算生成 456 ml 二氧化碳所需小苏打和醋为例，指出多步定量问题仍未得到直观解释。

**标签**: `#large language models`, `#technical explainer`, `#visualization`, `#machine learning education`, `#prompting`

---

<a id="item-tech-news-5"></a>
### [Ladybird 发布 Windows alpha 构建](https://ladybird.org/posts/windows-alpha/) ⭐️ 7.0/10

Ladybird 已发布 Windows alpha 构建，将其独立开源浏览器引擎扩展到另一个主要桌面平台。该版本仍处于 alpha 阶段；现有材料没有给出具体版本号、系统要求或功能限制。

hackernews · frabjoused · 12月30日 16:50 · [社区讨论](https://news.ycombinator.com/item?id=51120999)

**「背景」** Ladybird 是一个独立于 Chromium 的开源浏览器引擎，已有社区用户此前在 macOS 上试用其构建。

**「影响」** 对希望嵌入非 Chromium 渲染引擎或测试替代浏览器的开发者，Windows alpha 提供了一个新的试用平台；但 alpha 状态意味着尚不适合作为稳定生产依赖，社区报告也只是试用体验，而非官方兼容性保证。

**「社区讨论」** 评论中的用户报告了混合体验：有人称在重度 canvas 和 WASM 场景下比 Chrome 略慢、延迟多出约 50–100 毫秒，也有人测得空载约 112MB、播放 YouTube 视频约 570MB、多个重型网站约 1.5GB 内存，并在关闭页面后迅速回落。另有用户认为它适合嵌入、称可使用 uBlock Origin 的 Firefox 签名 XPI，且启动时未立即发出外联请求；这些均为个人测试和观点，不构成统一结论。

**标签**: `#browsers`, `#open-source`, `#web-engines`, `#windows`

---

<a id="item-tech-news-6"></a>
### [Terminal Graphics Kit：终端内嵌图形渲染框架](https://www.tgk.dev/) ⭐️ 7.0/10

Terminal Graphics Kit（TGK）是一个面向终端和终端编码代理工作流的框架，可在文本界面中内联渲染全动态图形、网页内容和混合式终端/UI 控件。作者 Rezo 在讨论中表示，目前已有两条渲染管线：Ladybird 用于进程外渲染各类网页内容、WebGL/WebGPU、图像和视频；wgpu 用于构建高效的混合终端/UI 应用，可把图形控件与终端文本混合，甚至渲染到终端文字下方。作者称两条管线“今天已实现”，但现有材料没有说明支持哪些终端、平台或获取方式。

hackernews · Rezo · 12月30日 19:51 · [社区讨论](https://news.ycombinator.com/item?id=51123381)

**「背景」** 在终端中内联显示图形，意味着要让非文本内容与字符网格共存，并为交互式控件提供独立的渲染与合成路径。TGK 将这一需求拆成两条管线：一条负责完整网页和媒体内容的外置渲染，另一条负责把图形控件直接合成进终端布局。

**「影响」** 对需要在终端工作流中嵌入图形预览或混合 UI 的开发者，两条已实现管线减少了自行搭建渲染栈的工作；若要用于编码代理的具体预览，评论者建议由代理按需生成 TGK 适配器，这意味着集成仍取决于具体场景。

**「社区讨论」** 评论区的核心分歧是“终端里做图形是否值得”：matt3210 认为普通 GUI（可通过 SSH 端口转发）已经足够，mixdup 也质疑何时不如直接构建 GUI 应用。相反，timeforcomputer 认为编码代理集成是亮点，并提到 Pixel 库有类似目标；drewbeck 则称自己起初存疑，但觉得终端与 GUI 相互靠近的探索很有意思。

**标签**: `#terminal-graphics`, `#rendering`, `#wgpu`, `#coding-agents`, `#open-source`

---

<a id="item-tech-news-7"></a>
### [USB-C 的隐性兼容问题与诊断工具](https://chuck.is/usb-c/) ⭐️ 7.0/10

这篇题为《Down the USB-C rabbit hole》的博客文章探讨 USB-C 线缆与电源传输中的隐性兼容问题，并介绍用于识别线缆能力的诊断工具。文章属于技术解析，而非新标准或产品发布，重点在于说明接口外形统一后，线缆和充电能力仍可能不一致。对于希望减少线缆种类、统一使用 USB-C 的读者，这类信息有助于判断问题出在线缆、端口还是设备。

hackernews · speckx · 12月30日 17:21 · [社区讨论](https://news.ycombinator.com/item?id=51121362)

**「背景」** USB-C 接口可承载供电、数据和视频等多种功能，但线缆内部并不一定具备全部能力；供电协商还依赖设备、线缆与充电器之间的识别机制。评论中提到的 USB Power Delivery（PD）合规问题，就与廉价设备上的电阻配置有关。

**「影响」** 对于想用一套 USB-C 线缆和充电器覆盖多台设备的用户，遇到不兼容的廉价设备时，可能需要准备 USB-A 转 USB-C 线来绕开 PD 充电器，并用诊断工具确认线缆的实际能力。

**「社区讨论」** 有评论者认为，USB-C 只是把明显的物理不兼容转成了更难定位的静默失败，线缆复杂度并未真正消除；也有评论者认为，经过挑选后可以真正统一到 USB-C，体验很省心。另有评论报告，不少廉价 USB-C 设备无法从符合 PD 规范的充电器取电，问题与两个电阻有关，实际绕行方案是使用 USB-A 转 USB-C 线；还有评论分享了 macOS 的 whatcable 和 Linux 的 usbeehive 等线缆诊断工具。

**标签**: `#USB-C`, `#hardware`, `#power delivery`, `#cables`, `#diagnostic tools`

---

## 国内外重要新闻

<a id="item-world-news-1"></a>
### [特朗普称对古巴的耐心「不是无限的」，联合国秘书长谴责美方打击](https://www.cnbc.com/2026/12/30/us-cuba-attack-trump-un.html) ⭐️ 7.0/10

特朗普 12 月 30 日表示，美国希望看到一个「自由的古巴」，并称这「会实现」，耐心「不是无限的」。联合国秘书长古特雷斯则谴责美国对古巴的军事打击，称其违反国际法。

rss · CNBC World · 12月30日 16:39

**「背景」** 据联合国新闻，美军于周一凌晨对古巴发动军事打击，古特雷斯谴责这一行动并要求各方最大限度克制，避免误判；联合国安理会紧急会议上多国也对袭击表示谴责。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.theguardian.com/world/2026/dec/29/us-isolated-un-security-council-condemn-attack-cuba-trump">US isolated as UN security council members condemn attack on Cuba</a></li>
<li><a href="https://news.un.org/en/story/2026/12/1169081">US military attack on Cuba violates international law says UN ...</a></li>
<li><a href="https://press.un.org/en/2026/sc16560.doc.htm">United States Strike on Cuba Draws Sharp Condemnation in ...</a></li>

</ul>
</details>

**标签**: `#Cuba`, `#US foreign policy`, `#UN`, `#military strikes`, `#Latin America`

---

<a id="item-world-news-2"></a>
### [白宫发布进一步强化铜进口调整措施的公告](https://www.whitehouse.gov/presidential-actions/2026/12/further-strengthening-actions-taken-to-adjust-imports-of-copper-into-the-united-states/) ⭐️ 7.0/10

白宫总统行动页面于 12 月 31 日发布一份题为《进一步强化调整美国铜进口的措施》的公告。公告开篇援引 2025 年 7 月 30 日的第 10962 号公告，即依据 1962 年《贸易扩展法》第 232 条认定铜进口威胁美国国家安全后采取的措施，但页面所载正文不完整，新措施的具体内容、税率和生效时间尚未公开说明。

rss · 白宫总统行动 · 12月31日 02:39

**「背景」** 美国此前的第 10962 号公告认定，美国严重依赖外国的半成品铜及含铜产品进口，全球市场失衡使国内相关投资越来越难以维持（tool-1-1、tool-1-2）。据媒体报道，此前已有对精炼铜征收 15%关税的安排（tool-1-3）。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.whitehouse.gov/presidential-actions/2025/07/adjusting-imports-of-copper-into-the-united-states/">Adjusting Imports of Copper into the United States – The White...</a></li>
<li><a href="https://www.presidency.ucsb.edu/documents/proclamation-10962-adjusting-imports-copper-into-the-united-states">Proclamation 10962 — Adjusting Imports of Copper Into the United ...</a></li>
<li><a href="https://www.forexfactory.com/news/1448564-us-to-levy-15-tariff-on-refined-copper">US to levy 15% tariff on refined copper starting Jan.... | Forex Factory</a></li>

</ul>
</details>

**标签**: `#铜进口`, `#美国贸易政策`, `#总统行动`, `#关键矿产`, `#供应链`

---

<a id="item-world-news-3"></a>
### [纽约联邦法官暂停 Kalshi、Coinbase 与 Bitnomial 的个股永续期货审批，诉讼期间不得交易](https://www.cnbc.com/2026/12/30/bombshell-court-ruling-takes-down-one-of-cryptos-hottest-trades.html) ⭐️ 6.0/10

纽约一名联邦法官暂停了美国监管机构上月允许 Kalshi、Coinbase Derivatives 和 Bitnomial 提供个股永续期货的审批，诉讼审理期间这三家平台不能用该产品交易。报道称这一命令针对的是监管机构的批准，而非平台的其他业务。

rss · CNBC World · 12月30日 13:25

**「背景」** 永续期货是没有到期日、可无限期持有的期货合约，此前多用于加密资产；此次获批的产品以单只美股为标的，由美国商品期货交易委员会（CFTC）上月放行，随后被诉至法院。

**标签**: `#加密衍生品`, `#美国监管`, `#法院裁决`, `#Kalshi`, `#Coinbase`

---

<a id="item-world-news-4"></a>
### [Snap 同意与 38 州总检察长和解，支付最高 5 亿美元](https://www.cnbc.com/2026/12/30/snap-to-pay-up-to-500-million-in-settlement-child-social-media-use.html) ⭐️ 6.0/10

Snap 同意向由 38 位美国州总检察长组成的联盟支付最高 5 亿美元，了结有关未成年人使用其社交平台的案件。这一和解发生在 Meta 达成同类里程碑式协议四个月之后。

rss · CNBC World · 12月30日 22:21

**「背景」** 州总检察长是各州最高执法官员。据 Variety 报道，各州指控 Snap 以成瘾性功能违反联邦儿童隐私法和州消费者保护法；四个月前，Meta 已就同类指控与各州达成约 171 亿美元的和解。按和解安排，协议将于 2 月生效，Snap 预计先支付 3.5 亿美元，若有更多州或属地加入，总额可能升至 5 亿美元。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.cnbc.com/2026/12/30/snap-to-pay-up-to-500-million-in-settlement-child-social-media-use.html">Snap to pay up to $ 500 million in settlement child social media use</a></li>
<li><a href="https://variety.com/2026/digital/news/snapchat-settlement-500-million-states-claims-child-safety-1236986003/">Snap to Pay up to $ 500 Million to Settle State Attorneys General ...</a></li>
<li><a href="https://www.nytimes.com/2026/08/29/technology/meta-states-settlement.html">How Meta ’s $17.1 Billion Social Media Settlement Came Together</a></li>
<li><a href="https://www.bbc.com/news/articles/cwm22x8rrjvgo">Snapchat owner agrees to pay up to $500m in US child safety...</a></li>

</ul>
</details>

**标签**: `#social media regulation`, `#child safety`, `#legal settlement`, `#tech industry`, `#US state attorneys general`

---

<a id="item-world-news-5"></a>
### [Woolworths 称网络攻击造成 6.47 亿美元损失](https://www.bbc.co.uk/news/articles/cm933gg8dwl2o?at_medium=RSS&amp;at_campaign=rss) ⭐️ 6.0/10

澳大利亚超市巨头 Woolworths 表示，本月的一次网络攻击迫使其关闭网站，造成 6.47 亿美元损失。该公司称，黑客此前已侵入其系统。

rss · BBC Business · 12月31日 01:52

**「背景」** 据媒体报道，Woolworths 在几天内两次遭到黑客入侵，随后关闭了澳大利亚和新西兰的线上购物服务；公司给出的当月损失为 10 亿澳元，约合 6.47 亿美元、5.09 亿英镑。

**「影响」** 有报道称，黑客访问了一个数据库，其中包含约 1400 万名澳大利亚客户的姓名、出生日期和联系方式；其线上业务中断还波及供应链，造成生鲜货架缺货，有关部门呼吁民众不要恐慌性抢购。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/2026_Australian_cyberattacks">2026 Australian cyberattacks - Wikipedia</a></li>
<li><a href="https://www.bbc.com/news/articles/cm933gg8dwl2o">Woolworths : Australian supermarket giant announces A$1bn losses...</a></li>
<li><a href="https://www.theguardian.com/business/2026/dec/08/woolworths-online-shopping-shut-down-across-australia-and-new-zealand-after-second-cyberattack">Australia Post reveals 5m customers affected by cyber - attack while...</a></li>
<li><a href="https://www.yahoo.com/news/world/articles/australias-woolworths-warns-more-gaps-054734587.html">Australia warns against panic buying after supermarket hack</a></li>
<li><a href="https://mapmytimes.com/articles/australia-blames-offshore-criminal-syndicates-cyberattacks-woolworths-2026">Australia Blames Criminal Gangs for Woolworths Cyberattacks</a></li>

</ul>
</details>

**标签**: `#cybersecurity`, `#retail`, `#Australia`, `#corporate impact`, `#Woolworths`

---

<a id="item-world-news-6"></a>
### [谷歌称圣诞假期黑客攻击窃取 AI 代码](https://www.bbc.co.uk/news/articles/cw3dd82971jgo?at_medium=RSS&amp;at_campaign=rss) ⭐️ 6.0/10

谷歌表示，圣诞假期发生的一起与 Gemini 模型相关的黑客攻击导致其先进 AI 代码被盗，母公司 Alphabet 已向美国证券交易委员会提交披露文件。

rss · BBC Business · 12月30日 10:47

**「背景」** 据媒体报道，被盗代码涉及两个 Gemini 模型，美国联邦调查局（FBI）已介入调查；安全公司 Semgrep 联合创始人兼首席执行官称，这是公开已知的首例从领先 AI 公司窃取代码的事件。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://finance.yahoo.com/technology/article/google-says-hacker-stole-code-from-2-gemini-ai-models-144350942.html">Google says hacker stole code from 2 Gemini AI models</a></li>
<li><a href="https://www.theguardian.com/technology/2026/dec/29/google-says-hackers-stole-code-linked-to-gemini-ai-models-over-christmas">Cyber-attackers steal code linked to Google ’s Gemini AI models</a></li>

</ul>
</details>

**标签**: `#Cybersecurity`, `#Artificial Intelligence`, `#Google`, `#Intellectual Property`

---

<a id="item-world-news-7"></a>
### [白宫发布公告，调整《非洲增长与机会法案》相关条款](https://www.whitehouse.gov/presidential-actions/2026/12/to-take-certain-actions-under-the-african-growth-and-opportunity-act-and-for-other-purposes/) ⭐️ 6.0/10

白宫于 12 月 31 日发布总统公告，依据《2027 年持续拨款与延期法案》（第 119-103 号公法）对《1974 年贸易法》第 506B 条和《非洲增长与机会法案》第 112\(g\)条作出相应调整。已公开的公告正文只载有引述上述两项修法条款的第一段，未列出具体受惠国、措施细节或生效时间。

rss · 白宫总统行动 · 12月31日 03:16

**「背景」** 《非洲增长与机会法案》（AGOA）自 2000 年起对符合条件的撒哈拉以南非洲国家输美商品给予免税待遇。白宫同一页面的公告内容显示，该公告涉及把受惠国依《1974 年贸易法》第五编享有的免税待遇延续至 2028 年 12 月 31 日，依据是《2027 年持续拨款与延期法案》对相关条款的修订。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.whitehouse.gov/presidential-actions/2026/12/to-take-certain-actions-under-the-african-growth-and-opportunity-act-and-for-other-purposes/">To Take Certain Actions Under the African Growth and ...</a></li>
<li><a href="https://www.whitehouse.gov/presidential-actions/2026/12/to-take-certain-actions-under-the-african-growth-and-opportunity-act-and-for-other-purposes/">To Take Certain Actions Under the African Growth and Opportunity ...</a></li>

</ul>
</details>

**标签**: `#AGOA`, `#美国贸易政策`, `#非洲`, `#总统行动`, `#贸易优惠`

---

## GitHub AI 开源热榜

<a id="item-github-ai-1"></a>
### [Cursor 在 GitHub 发布插件规范与官方插件仓库](https://github.com/cursor/plugins) ⭐️ 8.0/10

cursor/plugins 是 Cursor 官方维护的仓库，按描述用于存放插件规范和官方插件，主要语言为 TypeScript。仓库总 star 为 32,998，当日新增 2,574，排在 GitHub 每日趋势榜前列。现有材料只包含描述与统计信息，没有列出具体插件、安装方式或文档完整度。

github · cursor · 12月31日 03:47

**「背景」** 插件规范通常指一套约定，用来规定第三方如何把自己的能力接入某个工具；官方插件集合则是维护方自己按这套约定提供的实现。Cursor 是 AI 编程工具，把规范与官方插件放在同一仓库，说明该项目的定位偏向扩展接口。

**标签**: `#AI 编程助手`, `#插件生态`, `#TypeScript`, `#官方项目`, `#GitHub 热榜`

---

<a id="item-github-ai-2"></a>
### [OpenBMB 的 VoxCPM 登上 GitHub 日榜：多语言语音合成与声音克隆项目](https://github.com/OpenBMB/VoxCPM) ⭐️ 8.0/10

OpenBMB/VoxCPM 是一个用 Python 编写的开源语音合成项目，官方简介称其支持多语言语音生成、语音设计和声音克隆，并主打「Tokenizer-Free」，即不需要分词步骤的语音合成方式。仓库当前总 star 为 46,841，当日新增 495 star。除语言和 star 数外，材料未提供许可证、版本号或最近的提交情况，无法据此判断其发布状态与维护节奏。

github · OpenBMB · 12月31日 03:47

**「背景」** 文本转语音（TTS）是把文字合成为人声的技术，常见做法是先把文本切分成更小的单元再送入模型；「Tokenizer-Free」表示省去这一环，直接处理原始文本。该仓库属于这类开源语音合成工具，名称中的 VoxCPM2 为项目自述的版本命名，材料中没有对应的发布说明。

**「影响」** 对需要做多语言配音、自定义音色或声音克隆的开发者而言，这类不需要单独分词步骤的方案可以减少文本预处理环节的依赖，但实际效果仍需查看文档与可复现的样例。

**标签**: `#开源TTS`, `#语音克隆`, `#多语言语音生成`, `#OpenBMB`, `#GitHub日榜`

---

<a id="item-github-ai-3"></a>
### [RAGFlow：面向 Agent 的 RAG 引擎，GitHub 星数达 97,285](https://github.com/infiniflow/ragflow) ⭐️ 8.0/10

RAGFlow 是 infiniflow 开源的 RAG（检索增强生成）引擎；项目将自身定位为面向 Agent 的数据库，用于在生成回答前检索外部资料，并将其作为模型的上下文。该仓库主要用 Go 编写，GitHub 总 star 为 97,285，当日新增 635，出现在 GitHub 日榜。

github · infiniflow · 12月31日 03:47

**「背景」** RAG 是让模型在回答前先检索相关材料、再基于这些材料生成回答的常见做法；RAGFlow 属于支撑这一流程的工程工具。

**标签**: `#RAG`, `#Agent`, `#开源AI`, `#知识库`, `#Go`

---

<a id="item-github-ai-4"></a>
### [MinerU：把复杂文档转换为 LLM 可用的 Markdown/JSON](https://github.com/opendatalab/MinerU) ⭐️ 8.0/10

MinerU 是 opendatalab 开源的 Python 文档解析工具，可把 PDF、Office 等复杂文档转成 Markdown 或 JSON，供大语言模型与 Agent 工作流使用。该项目当前累计约 89,884 个 star，本周新增 3,770 个。

github · opendatalab · 12月31日 03:47

**「背景」** 这类工具通常用于检索增强生成（RAG）等场景的文档预处理：原始 PDF 和 Office 文件保留复杂版式与表格，不能直接作为模型输入，需要先转换成结构化文本。

**标签**: `#document-parsing`, `#PDF-to-Markdown`, `#LLM-data-preprocessing`, `#Agent-workflows`, `#open-source`

---

<a id="item-github-ai-5"></a>
### [NVIDIA 开源计算机使用代理项目 NOCA：Python 编写，本周新增 4,788 star](https://github.com/NVIDIA/NOCA) ⭐️ 8.0/10

NVIDIA 在 GitHub 开源了 NOCA（NVIDIA Open Computer Agent），这是一个计算机使用代理及配套命令行工具，用于在隔离的目标机器上执行桌面、浏览器和终端工作流。项目以 Python 编写，当前总 star 为 15,011，本周新增 4,788。

github · NVIDIA · 12月31日 03:47

**「背景」** 计算机使用代理指由模型直接操作图形界面、浏览器和命令行来完成任务的软件；近年多家厂商推出类似能力，但操作真实机器往往会带来权限和环境影响方面的风险，NOCA 的描述把「在隔离目标机器上运行」列为设计前提。所给材料仅含仓库描述和 star 数据，未提供文档、安装方式或第三方使用证据。

**标签**: `#AI Agent`, `#Computer Use`, `#CLI`, `#NVIDIA`, `#Open Source`

---

<a id="item-github-ai-6"></a>
### [Firecrawl 登 GitHub 日榜：TypeScript 项目累计 22.6 万 star](https://github.com/firecrawl/firecrawl) ⭐️ 7.0/10

Firecrawl 是用 TypeScript 编写的开源项目，项目自述称它要把网页及其他信息来源接到 AI agent 上，让 agent 获得外部知识。在 GitHub 每日趋势榜上，它当日新增 515 star，累计 star 约 226,541。上述信息来自仓库的推广式描述和趋势榜元数据，材料没有给出发布版本、文档或维护情况。

github · firecrawl · 12月31日 03:47

**「背景」** 这类抓取工具通常负责把网页转换成模型可读的文本或结构化数据，供 AI 应用检索和调用。Firecrawl 在项目描述中将其作用解释为给 agent 增加知识，并提到名为 Alexandria 的资料库，但材料没有提供该资料库的更多细节。

**标签**: `#AI Agents`, `#Web Scraping`, `#Developer Tools`, `#TypeScript`, `#Open Source`

---

<a id="item-github-ai-7"></a>
### [kalil0321/reverse-api-engineer：将网站逆向为带类型 API 客户端的 Python 项目](https://github.com/kalil0321/reverse-api-engineer) ⭐️ 7.0/10

kalil0321/reverse-api-engineer 是一个 Python 项目，声称能把网站逆向为带类型定义的 API 客户端，并可与 Claude Code、Codex、Cursor 和 OpenCode 配合使用。该仓库目前约有 1.62 万 star，本周新增约 7,506，但现有材料只提供一句话简介，没有 README、安装方式或维护记录可供核对。

github · kalil0321 · 12月31日 03:47

**「背景」** 它属于网页接口逆向与代码生成工具这一类，目标是让程序以类型化客户端的形式调用网站接口；目前公开材料未说明其具体实现方式，也未说明“任意网站”这一表述的实际适用范围。

**标签**: `#AI编程代理`, `#API客户端生成`, `#网页逆向`, `#GitHub周榜`

---

## 财经新闻

<a id="item-finance-news-1"></a>
### [美联储纪要：官员预计仍需进一步加息，部分人愿考虑更大幅度](https://www.cnbc.com/2026/12/30/fed-officials-see-more-rate-hikes-ahead-with-some-open-to-bigger-moves-minutes-show.html) ⭐️ 6.0/10

美联储周三公布的 12 月 8 日至 9 日会议纪要显示，官员们预计未来仍需进一步加息，其中部分官员对更大幅度的加息持开放态度。

rss · CNBC Markets · 12月30日 19:43

**「背景」** 在 12 月 9 日的会议上，制定利率的联邦公开市场委员会以 12 比 0 的投票结果，将联邦基金利率目标区间上调 0.25 个百分点至 4%至 4.25%。

**「影响」** 据媒体报道，市场已普遍预期美联储将在明年 1 月再次加息。政策利率进一步上行，意味着与政策利率挂钩的信用卡、汽车贷款等浮动利率借贷成本也会上升。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm">Federal Reserve issues FOMC statement</a></li>
<li><a href="https://www.cnbc.com/2026/12/30/fed-officials-see-more-rate-hikes-ahead-with-some-open-to-bigger-moves-minutes-show.html">Fed officials see more rate hikes ahead , with some open to bigger...</a></li>
<li><a href="https://www.forexfactory.com/news/1448180-fed-minutes-preview-three-things-to-watch-as">Fed minutes preview: three things to watch as markets bet on...</a></li>

</ul>
</details>

**标签**: `#Federal Reserve`, `#monetary policy`, `#interest rates`, `#FOMC minutes`

---

<a id="item-finance-news-2"></a>
### [斯里兰卡向亿航颁发航空运营人证书，系其中国境外首张](https://www.cnbc.com/2026/12/31/sri-lanka-tourism-air-taxis-ehang-china.html) ⭐️ 5.0/10

中国亿航（EHang）周三获得斯里兰卡颁发的航空运营人证书，这是该公司首次在中国以外获得此类证书。

rss · CNBC Markets · 12月30日 23:13

**「背景」** 此前，亿航在中国已有亿航通用航空和合翼航空两家持有运营合格证的公司，在广州和合肥开展日常内部试运行。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://finance.yahoo.com/technology/articles/ehang-reports-third-quarter-2026-080000629.html">EHang Reports Third Quarter 2026 Unaudited Financial Results</a></li>

</ul>
</details>

**标签**: `#Aviation`, `#Air taxis`, `#EHang`, `#Sri Lanka`, `#Regulation`

---

<a id="item-finance-news-3"></a>
### [预测市场交易者对 2027 年加息幅度看法分歧](https://www.cnbc.com/2026/12/30/prediction-market-traders-are-split-on-rate-outlook-for-2027.html) ⭐️ 3.0/10

预测市场交易者认为，美联储在 2027 年加息 25、50 或 75 个基点的可能性大致相当。

rss · CNBC Markets · 12月30日 19:47

**「背景」** 据 CNBC 报道，这些押注在 Kalshi 平台上围绕美联储 2027 年的利率决定展开；2026 年 5 月时，交易者已在评估美联储是否会在 2027 年 7 月前加息。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.cnbc.com/2026/12/30/prediction-market-traders-are-split-on-rate-outlook-for-2027.html">Prediction market traders are split on rate outlook for 2027</a></li>
<li><a href="https://www.cnbc.com/2026/05/19/fed-to-hike-when-traders-see-a-rate-increase-coming.html">Fed to hike? When traders see a rate increase coming - CNBC</a></li>

</ul>
</details>

**标签**: `#monetary policy`, `#interest rates`, `#prediction markets`, `#financial forecasts`

---
{% endraw %}
