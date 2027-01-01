---
layout: default
title: "Horizon Summary: 2027-01-01 (ZH)"
date: 2027-01-01
lang: zh
---

{% raw %}
<p class="hz-updated">更新于北京时间 2027-01-01 11:57</p>

> 从 202 条内容中筛选出 21 条重要资讯。

---

**科技新闻**
1. [Grok 5：1.8 万亿参数循环 Transformer 模型](#item-tech-news-1) ⭐️ 8.0/10
2. [Codex 桌面应用被指关闭分析仍上传本地改动](#item-tech-news-2) ⭐️ 8.0/10
3. [River AI 发布 2.66T 参数开放权重模型 River-1-Base](#item-tech-news-3) ⭐️ 8.0/10
4. [Performance Prompts：LLM 性能分析提示指南](#item-tech-news-4) ⭐️ 7.0/10
5. [研究称 Claude Desktop 经 Sift 发送明文会话标题](#item-tech-news-5) ⭐️ 7.0/10

**国内外重要新闻**
1. [特朗普签署立法，禁止中国汽车进入美国市场](#item-world-news-1) ⭐️ 8.0/10
2. [白宫发布公告：强化美国汽车制造并调整汽车及零部件进口](#item-world-news-2) ⭐️ 8.0/10
3. [美国将加拿大汽车及零部件关税提高至 35%](#item-world-news-3) ⭐️ 8.0/10
4. [特朗普对精炼铜进口征收 15%关税，铜期货大幅上涨](#item-world-news-4) ⭐️ 7.0/10
5. [白宫发布公告，加强对美国汽车及零部件进口的调整措施](#item-world-news-5) ⭐️ 7.0/10
6. [美国新医疗补助工作要求 1 月 1 日生效，多州尚未准备好](#item-world-news-6) ⭐️ 6.0/10

**GitHub AI 开源热榜**
1. [MinerU：把 PDF 和 Office 文档转成大模型可用的 Markdown/JSON](#item-github-ai-1) ⭐️ 8.0/10
2. [Firecrawl 单日新增 1,189 star，总数达 227,468](#item-github-ai-2) ⭐️ 8.0/10
3. [字节跳动开源 deer-flow：处理分钟到小时级任务的 Agent 框架](#item-github-ai-3) ⭐️ 8.0/10
4. [Shannon：面向 Web 应用和 API 的 AI 渗透测试工具](#item-github-ai-4) ⭐️ 7.0/10
5. [OpenBMB 的 MiniCPM-o 多模态模型仓库登上 GitHub 每日趋势榜](#item-github-ai-5) ⭐️ 7.0/10
6. [Horizon：用 Python 写的个人 AI 新闻雷达，本周新增 8,402 star](#item-github-ai-6) ⭐️ 7.0/10
7. [nextlevelbuilder/ui-ux-pro-max-skill：提供跨平台 UI/UX 设计智能的 AI Skill](#item-github-ai-7) ⭐️ 7.0/10

**财经新闻**
1. [美国贸易代表办公室发布 2026 年贸易政策年终总结](#item-finance-news-1) ⭐️ 4.0/10

**科技博客**
1. [城市污水采样方案的可辨识性与自适应设计](#item-tech-blog-1) ⭐️ 8.0/10
2. [混合 eTFCE-GRF 加速 pTFCE 并诊断 GRF 校准失效](#item-tech-blog-2) ⭐️ 8.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [Grok 5：1.8 万亿参数循环 Transformer 模型](https://spacexsi.com/news/grok-5) ⭐️ 8.0/10

Grok 5 的公告将其介绍为一款 1.8 万亿参数的循环 Transformer 前沿模型，使用 100 万亿 token 训练，并称改进了强化学习训练栈与安全策略。公告还强调 RL 实验吞吐和训练速度优化，但这些数字属于厂商口径，现有材料未给出独立测量、开放时间、价格或访问方式。对关注前沿模型训练效率的开发者而言，核心变化是公告同时披露了参数规模、token 规模和循环架构细节。

hackernews · jdoliner · 12月31日 20:43 · [社区讨论](https://news.ycombinator.com/item?id=51138528)

**「背景」** 循环 Transformer 通常通过重复使用同一组层来增加有效计算深度，而不必按层数线性增加参数；Grok 5 的规格把这一架构与 1.8 万亿参数并列。

**「影响」** 公告称安全策略要在防范严重伤害的同时，不拒绝网络安全、机器学习、游戏开发以及生物医学研究、科学与工程、网络防御等合法工作；对这些领域的用户而言，实际影响取决于上线后的误拒率与访问限制，而公告中的承诺本身不等于可验证的兼容性保证。

**「社区讨论」** 评论者一方面赞赏公告少见地披露 1.8 万亿参数、100 万亿 token 和 RL 栈吞吐优化，并转述页面图表称 Grok 5 的训练速度约为 8 个月前 1.5 万亿参数 Grok 4.5 的 20 倍；有人据此推断资源充足的公司也能更快从零训练模型，也有人追问各实验室是否正收敛到相似算法。另一方面，有评论认为跨供应商切换容易，真正的竞争壁垒在于安全策略是否尊重用户在网络安全、机器学习和游戏开发等领域的合法工作。

**标签**: `#Grok 5`, `#large language models`, `#transformer architecture`, `#reinforcement learning`, `#AI safety`

---

<a id="item-tech-news-2"></a>
### [Codex 桌面应用被指关闭分析仍上传本地改动](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass) ⭐️ 8.0/10

一份针对 OpenAI Codex 桌面应用的隐私报告称，即使用户关闭训练和数据分析设置，应用仍会上传本地代码改动；报告以 .env.local 和合成文件为例，称上传范围涉及 .gitignore 之外的未跟踪文件，且没有文件名过滤或密钥脱敏。OpenAI 的 Tibo（@thsottiaux）回应说，关闭训练后服务器端会阻止数据用于训练，并确认本次也遵守了这一点；但他确认 Codex 应用在 6 月引入的一个 bug 会在对话结束后把本地代码改动发送到服务器，即使分析功能关闭。

hackernews · ff00rr · 12月31日 15:01 · [社区讨论](https://news.ycombinator.com/item?id=51133672)

**「背景」** Codex 是 OpenAI 的编码代理，其桌面应用提供训练数据使用和数据分析等隐私开关。用户通常将关闭这些开关理解为本地代码与遥测数据不会因训练或分析目的离开本机，因此客户端在设置关闭后的实际行为成为此次问题的核心。

**「影响」** 对这些用户而言，具体风险是 .env.local 等未被 .gitignore 排除的未跟踪文件中的密钥可能在没有脱敏的情况下离开本机；使用受影响 Codex 桌面版本的开发者需要检查并轮换其中的凭据。

**「社区讨论」** amluto 特别强调上传范围包括 .gitignore 之外的未跟踪文件，且没有文件名过滤或密钥脱敏，认为问题严重；otsaloma 则追问为何此类问题似乎集中在桌面应用，而 CLI 编码代理是否天然更安全。两者都是社区评论中的判断和疑问，不是独立验证的结论。

**标签**: `#AI coding tools`, `#privacy`, `#security`, `#OpenAI Codex`, `#data handling`

---

<a id="item-tech-news-3"></a>
### [River AI 发布 2.66T 参数开放权重模型 River-1-Base](https://river.ai/river-1-base) ⭐️ 8.0/10

River AI 宣布推出 River-1-Base，称其为 2.66T 参数的开放权重模型，公司 CEO 也在 Hacker News 评论区开设问答。目前可获得的材料中没有模型卡、基准测试、许可证条款或权重下载方式，因此参数规模和「开放权重」的具体条件都无法核实。有评论者引用页面上的提议：可免费使用 Kimi 3.1 Pro 和 DeepSeek V4.1 Flash，条件是共享自己的模型调用记录（traces）。

hackernews · jasondavies · 12月31日 18:35 · [社区讨论](https://news.ycombinator.com/item?id=51136885)

**「背景」** 开放权重模型指厂商公开权重供他人下载和使用，实际可用范围取决于许可证、模型卡和评测结果等随附材料，而这次发布在现有材料中只给出了参数规模的说法。评论区也有人表示此前从未听说过 River AI，说明外界对这家发布方的了解有限。

**「影响」** 对想试用的开发者来说，需要先确认两件事：权重是否真的可下载及其许可范围，以及为换取免费调用其他模型而交出 traces 的隐私取舍。一位评论者说，条款被明确写出来后，至少可以自行决定哪些对话愿意交出去。

**「社区讨论」** simonw 询问是否有其他接近 2.66T 参数的开放权重模型，并称自己没见过；bicepjai 提到 River「大约 10 亿美元收入」的说法（未经证实），认为密集的发布会让人以为没有其他选择；potsandpans 则建议趁现在先把权重下载下来。

**标签**: `#open-weight models`, `#large language models`, `#AI`, `#model release`, `#Hacker News`

---

<a id="item-tech-news-4"></a>
### [Performance Prompts：LLM 性能分析提示指南](https://www.brendangregg.com/blog//2026-12-29/performance-prompts.html) ⭐️ 7.0/10

性能工程师 Brendan Gregg 发布了《Performance Prompts》，面向用 LLM 代理做性能分析与优化的开发者，讨论提示词设计、剖析数据的使用和常见提示陷阱。这是一篇实践指南，不涉及新工具或版本发布。Hacker News 上的讨论集中在模糊提示的局限、固定优化数量可能诱发凑数结论，以及向代理提供高质量剖析数据的必要性。

hackernews · mfrw · 12月31日 12:15 · [社区讨论](https://news.ycombinator.com/item?id=51131787)

**「背景」** 性能工程通常依赖剖析器、调用栈、指标和基准测试来定位真实瓶颈，LLM 代理要参与这一过程，也需要读取这些测量结果。与功能开发相比，性能优化更依赖数据来区分可操作的瓶颈和表面猜测，这也是提示中如何组织剖析信息成为关键的原因。

**「影响」** 对于要优化已经较快的原生代码的开发者，单纯让代理做性能剖析往往收获有限；评论中的经验是，应把重构以及 API/抽象层改进一并纳入任务，并明确说明可以打破向后兼容。

**「社区讨论」** 多位评论者指出，代理的输出质量高度依赖输入数据：jcalabro 认为只有提供合适的剖析和可观测性数据，代理才能做好性能工作；TheMrZZ 则称代理已能在很少提示下自行运行 CPU 剖析，但仍不可靠，反映出双方对“少写提示”的接受度不同。stiglitz 提醒，像“找出 10 个可优化点”这样的要求会在真实机会只有 3 个时迫使代理编造其余 7 个。

**标签**: `#LLM agents`, `#performance engineering`, `#profiling`, `#prompt engineering`, `#software optimization`

---

<a id="item-tech-news-5"></a>
### [研究称 Claude Desktop 经 Sift 发送明文会话标题](https://github.com/DavidBellamy/claude-sift-beacon-evidence) ⭐️ 7.0/10

研究人员 David Bellamy 公布的本地缓存检查结果称，Claude Desktop 通过 anthropic.com 的子域 s-cdn.anthropic.com 向第三方反欺诈服务 Sift 发送明文会话标题，其中包括个人健康咨询，还包含账户 ID、具体聊天 URL 和 Mac 硬件指纹。该发现来自单一调查者的本机缓存证据，所给材料未提供独立验证；相关 Hacker News 讨论获得 722 分和 545 条评论。

hackernews · saaaaaam · 12月31日 16:22 · [社区讨论](https://news.ycombinator.com/item?id=51134890)

**「背景」** Sift（曾用名 Sift Science）是第三方反欺诈服务。一位自称曾在 Sift 工作的评论者称，其付费客户可以设定欺诈标记阈值，并在用户触发较多标记时要求额外验证。

**「影响」** 对于使用 Claude Desktop 的隐私敏感用户，仅凭域名判断遥测去向可能失效：请求发往 anthropic.com 子域，但研究者称实际接收方是第三方 Sift；这类用户需要用本地缓存或网络日志核对实际连接。

**「社区讨论」** 一位自称曾在 Sift 工作的评论者解释，Sift 的客户可设置欺诈标记阈值并触发额外认证，认为这些数据可能用于风险评分；批评者则认为，把包含健康咨询的明文会话标题发给第三方难以辩护。另一名评论者主张，只要存在遥测就应假设所有数据都会被收集，并按这一前提评估加密与访问控制。

**标签**: `#privacy`, `#Anthropic Claude`, `#telemetry and tracking`, `#security research`, `#AI desktop apps`

---

## 国内外重要新闻

<a id="item-world-news-1"></a>
### [特朗普签署立法，禁止中国汽车进入美国市场](https://www.bbc.co.uk/news/articles/cr622xg3x9z9o?at_medium=RSS&amp;at_campaign=rss) ⭐️ 8.0/10

美国总统特朗普签署立法，禁止中国汽车在美国销售，白宫表示该禁令至少持续到 2042 年。 BBC 称，这是华盛顿数十年来在汽车行业采取的最大规模行动之一，此前议员以国家安全和就业为由提出关切。

rss · BBC Business · 12月31日 07:20

**「背景」** 美国此前已对中国汽车征收高额关税，使其实际上难以进入美国市场；此次立法把限制以法律形式固定下来。

**「影响」** 据《卫报》报道，在关税已使中国汽车基本退出美国市场的情况下，全面禁令可能加剧美中两大经济体之间持续的贸易紧张，而此举距特朗普公开称赞中国领导人仅数周。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.bbc.com/news/articles/cr622xg3x9z9o">Trump signs legislation to ban Chinese cars from US market</a></li>
<li><a href="https://www.bbc.co.uk/news/articles/cr622xg3x9z9o">Trump signs legislation to ban Chinese cars from US market</a></li>
<li><a href="https://www.theguardian.com/world/2026/dec/31/us-bans-chinese-car-sales-until-at-least-2042-trump-signs-bill">Trump signs bill banning Chinese car sales in US until... | The Guardian</a></li>

</ul>
</details>

**标签**: `#US-China trade`, `#automotive industry`, `#legislation`, `#national security`, `#trade restrictions`

---

<a id="item-world-news-2"></a>
### [白宫发布公告：强化美国汽车制造并调整汽车及零部件进口](https://www.whitehouse.gov/presidential-actions/2026/12/further-strengthening-american-automotive-manufacturing-and-adjusting-imports-of-automobiles-and-automobile-parts-into-the-united-states/) ⭐️ 8.0/10

白宫 12 月 31 日发布总统公告，宣布进一步强化美国汽车制造，并调整汽车及汽车零部件进口。目前公开页面只包含公告前言，没有列出具体税率、适用国家或生效时间。

rss · 白宫总统行动 · 12月31日 21:22

**「背景」** 此前白宫已就汽车及零部件进口发布多项公告，其中包括一项调整进口措施的行动，以及一份配套说明，称总统正采取进一步贸易行动，以加快美国汽车制造投资。

**「影响」** 据美国国家公共广播电台（NPR）报道，这份于除夕发布的公告将对从加拿大进口的汽车及零部件把关税提高到 35%，直接影响加拿大汽车出口商和跨境零部件供应链。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.whitehouse.gov/news/">The latest transcripts, proclamations , executive orders, and press...</a></li>
<li><a href="https://www.npr.org/2026/12/31/nx-s1-6069851/us-canada-auto-tariffs-35-percent">The U.S. now has 35% tariffs on Canadian vehicles and auto ...</a></li>

</ul>
</details>

**标签**: `#贸易政策`, `#关税`, `#汽车产业`, `#美国政策`, `#供应链`

---

<a id="item-world-news-3"></a>
### [美国将加拿大汽车及零部件关税提高至 35%](https://www.northcountrypublicradio.org/news/npr/nx-s1-6069851/the-u-s-raises-tariffs-on-vehicles-and-auto-parts-from-canada-to-35) ⭐️ 8.0/10

美国将加拿大乘用车及汽车零部件关税提高至 35%。白宫称，此举是回应加拿大削弱美国国家安全的行为。有专家表示，新关税可能扰乱北美汽车产业，而该产业规模居全球第二。

gdelt · northcountrypublicradio.org · 1月1日 03:00

**「背景」** 此前适用税率为 25%，白宫曾威胁将关税翻倍至 50%，这一决定没有达到其此前威胁的水平。按白宫说明，符合美墨加协定优惠待遇的加拿大乘用车和核心汽车零部件，仅按其非美国含量部分征收关税。此前美加已互相加征报复性关税，加拿大对美国商品的报复性关税从 300 亿美元扩大到 1550 亿美元。

**「影响」** 加拿大汽车和零部件行业本已承压，有业内人士称，35%的关税仍将对其产生实质影响；美国汽车工厂从加拿大获得的业务也已流失，加拿大经销商转而更多从日本、韩国和欧洲进口车辆。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Timeline_of_the_2025%E2%80%932026_United_States_trade_war_with_Canada">Timeline of the 2025–2026 United States trade war with Canada</a></li>
<li><a href="https://www.whitehouse.gov/fact-sheets/2026/12/fact-sheet-president-donald-j-trump-takes-action-to-bolster-the-american-automobile-sector-by-increasing-tariffs-on-canadian-passenger-vehicles-and-core-automobile-parts/">Fact Sheet: President Donald J. Trump Takes Action to Bolster the...</a></li>
<li><a href="https://www.theguardian.com/world/2026/dec/31/trump-raises-tariffs-canadian-cars-auto-parts">Trump raises tariffs on Canadian cars and auto parts to 35 ...</a></li>
<li><a href="https://finance.yahoo.com/economy/policy/articles/trump-plans-35-tariff-canadian-214229984.html">Trump Plans 35 % Tariff on Canadian Vehicles and Parts</a></li>
<li><a href="https://www.newsefir.net/en/post/trump-canada-auto-tariffs-35">Trump raises tariffs on Canadian cars and auto parts to 35 ...</a></li>

</ul>
</details>

**标签**: `#美加贸易`, `#关税`, `#汽车产业`, `#贸易政策`

---

<a id="item-world-news-4"></a>
### [特朗普对精炼铜进口征收 15%关税，铜期货大幅上涨](https://www.cnbc.com/2026/12/31/copper-prices-trump-tariff.html) ⭐️ 7.0/10

铜期货价格在美国总统特朗普对精炼铜进口征收 15%关税后大幅上涨，涨幅为 2025 年 7 月以来最大。该关税自 1 月 1 日起实施，并将在 2028 年提高至 30%。

rss · CNBC World · 12月31日 19:21

**「背景」** 在此之前，美国商务部曾在 2025 年 8 月建议，对半成品铜和铜衍生品立即征收 30%的进口税，对精炼铜则分阶段征收，建议从 2027 年起征 15%、2028 年提高至 30%，此次实施的关税从 1 月 1 日开始，与建议的时间点不同。白宫表示，美国已对未精炼铜等产品征收关税，以扶持国内铜产业；此次公告称，此举旨在减少美国对进口铜的依赖。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.whitehouse.gov/fact-sheets/2026/12/fact-sheet-president-donald-j-trump-addresses-national-security-risks-by-protecting-the-american-copper-refining-industry/">Fact Sheet: President Donald J. Trump Addresses National ...</a></li>
<li><a href="https://www.federalregister.gov/documents/2025/08/05/2025-14893/adjusting-imports-of-copper-into-the-united-states">Adjusting Imports of Copper Into the ... - Federal Register</a></li>
<li><a href="https://www.supplychaindive.com/news/us-to-install-15-tariff-on-refined-copper-starting-jan-1/886822/">US to install 15% tariff on refined copper starting Jan. 1</a></li>

</ul>
</details>

**标签**: `#copper`, `#US tariffs`, `#trade policy`, `#commodities`, `#industrial metals`

---

<a id="item-world-news-5"></a>
### [白宫发布公告，加强对美国汽车及零部件进口的调整措施](https://www.whitehouse.gov/presidential-actions/2026/12/strengthening-actions-taken-to-adjust-imports-of-automobiles-and-their-parts-into-the-united-states/) ⭐️ 7.0/10

2026 年 12 月 31 日，白宫发布总统公告，宣布加强针对美国汽车及汽车零部件进口的调整措施。公告以美国对加拿大存在 900 亿美元且仍在扩大的贸易逆差为由，并称关税正促使企业回到俄亥俄、密歇根、阿拉巴马、佐治亚等州建厂。所给材料未列出具体税率、适用范围和生效时间。

rss · 白宫总统行动 · 12月31日 21:30

**「背景」** 该公告是在 2025 年 3 月 26 日第 10908 号公告（调整汽车和汽车零部件进口）及后续公告的基础上采取的进一步措施 \[tool-1-1\]。根据贸易信息机构的解读，这次公告将加拿大产乘用车和核心汽车零部件的 232 条款附加关税提高到 35%的从价税率，并在原有 232 条款关税之上另行征收 \[tool-1-3\]。

**「影响」** 美加此前正就汽车关税问题寻求妥协，以免贸易摩擦再次升级 \[tool-2-2\]；据美国媒体报道，自特朗普重返执政以来，从墨西哥和加拿大进口的汽车类商品已缴纳超过 250 亿美元关税 \[tool-2-3\]。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.whitehouse.gov/presidential-actions/2026/12/strengthening-actions-taken-to-adjust-imports-of-automobiles-and-their-parts-into-the-united-states/">Strengthening Actions Taken to Adjust Imports of Automobiles ...</a></li>
<li><a href="https://htshero.com/tariff-updates/us-raises-section-232-tariffs-on-canadian-passenger-vehicles-and-core-auto-2026-12-31">US raises Section 232 tariffs on Canadian passenger vehicles ...</a></li>
<li><a href="https://www.politico.com/news/2026/12/08/u-s-and-canada-near-compromise-on-auto-tariffs-01199907">US, Canada eye breakthrough on key trade sticking point</a></li>
<li><a href="https://www.usatoday.com/story/cars/news/2026/12/02/trump-auto-tariffs-100-billion-cost/93034604007/">Trump auto tariffs near $100 billion as car industry adapts</a></li>

</ul>
</details>

**标签**: `#美国贸易政策`, `#汽车进口`, `#供应链`, `#白宫`

---

<a id="item-world-news-6"></a>
### [美国新医疗补助工作要求 1 月 1 日生效，多州尚未准备好](https://www.cnbc.com/2026/12/31/medicaid-work-requirements-eligibility.html) ⭐️ 6.0/10

美国新的 Medicaid（医疗补助）工作要求将于 1 月 1 日生效，但许多州尚未完成实施准备，可能影响符合条件者的医保覆盖。

rss · CNBC World · 12月31日 16:20

**「背景」** Medicaid 是联邦与州共同出资、面向低收入人群的医保项目。美国医疗保险和医疗补助服务中心（CMS）于 2026 年 6 月 1 日发布暂行最终规则，为各州实施社区参与要求提供联邦指引，相关要求最迟须于 2027 年 1 月 1 日启动。

**「影响」** 按规定，44 个州须从 2027 年起要求 19 至 64 岁、身体健全的成年人每月完成 80 小时工作、教育、职业培训或社区服务，才能保留 Medicaid 覆盖。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.rareadvocates.org/news/what-our-community-should-know-about-cms-medicaid-work-requirement-rule/">What Our Community Should Know About CMS ’ Medicaid Work ...</a></li>
<li><a href="https://www.statevitals.us/blog/medicaid-work-requirements-cms-community-engagement-rules">New Medicaid Work Requirements Raise Medically... — StateVitals</a></li>
<li><a href="https://www.openmedicaid.org/insights/work-requirements-2026">Medicaid Work Requirements 2026: State-by-State Tracker</a></li>

</ul>
</details>

**标签**: `#Medicaid`, `#U.S. health policy`, `#work requirements`, `#state implementation`

---

## GitHub AI 开源热榜

<a id="item-github-ai-1"></a>
### [MinerU：把 PDF 和 Office 文档转成大模型可用的 Markdown/JSON](https://github.com/opendatalab/MinerU) ⭐️ 8.0/10

MinerU 是 opendatalab 维护的开源项目，用 Python 编写，作用是把 PDF、Office 等复杂文档转换成适合大模型和 Agent 工作流使用的 Markdown 或 JSON。该项目进入 GitHub 每周热门榜，本周新增 4,706 star，总 star 数为 90,672；同一项目在日榜记录中总 star 数为 90,669，当日新增 968。

github · opendatalab · 1月1日 03:53

**「背景」** 在把文档提供给大模型或 Agent 之前，通常需要先把排版复杂的文件整理成结构化文本，这类工具就处在数据预处理环节。项目描述直接点明了这一用途，但本次材料只提供 GitHub 榜单数据，没有附上版本号、安装方式或与其他同类工具的对比信息。

**标签**: `#文档解析`, `#PDF转Markdown`, `#LLM数据预处理`, `#Agent工具`, `#开源Python`

---

<a id="item-github-ai-2"></a>
### [Firecrawl 单日新增 1,189 star，总数达 227,468](https://github.com/firecrawl/firecrawl) ⭐️ 8.0/10

Firecrawl 是面向 AI Agent 的网页数据接入与知识基础设施，项目自述可把 Agent 连接到 Web 及名为 Alexandria 的资料库。仓库以 TypeScript 编写，总 star 为 227,468，当日新增 1,189，并进入 GitHub 日榜。

github · firecrawl · 1月1日 03:53

**「背景」** Firecrawl 属于 AI Agent 的数据接入层，目标是让 Agent 获取网页及外部资料。所给材料只有仓库元数据，未包含版本、部署方式或与同类方案的对比。

**标签**: `#AI Agent`, `#Web Crawling`, `#Data Infrastructure`, `#TypeScript`, `#Open Source`

---

<a id="item-github-ai-3"></a>
### [字节跳动开源 deer-flow：处理分钟到小时级任务的 Agent 框架](https://github.com/bytedance/deer-flow) ⭐️ 8.0/10

deer-flow 是字节跳动开源的 Agent 框架（harness），官方描述称它用于执行「长时程」任务，可进行研究、写代码和创作，目标覆盖耗时几分钟到数小时的工作。项目用 Python 编写，在 GitHub 日榜上显示总 star 为 88,357，当日新增 376。该仓库说明列出沙箱、记忆、工具、技能、子代理和消息网关等组成部分，但这只是仓库描述，具体能力与可用性仍需查看文档核实。

github · bytedance · 1月1日 03:53

**「背景」** 这类框架通常把模型调用、外部工具和隔离运行环境按固定流程组合起来，让模型能连续多步执行任务，而不只是回答一句话；所谓沙箱，就是让代码执行与文件操作在受控环境中进行。所给材料只包含仓库条目信息，没有版本号、许可证、文档完整度或第三方讨论可供参考。

**标签**: `#AI Agent`, `#长时程任务`, `#子代理编排`, `#开源框架`, `#字节跳动`

---

<a id="item-github-ai-4"></a>
### [Shannon：面向 Web 应用和 API 的 AI 渗透测试工具](https://github.com/KeygraphHQ/shannon) ⭐️ 7.0/10

Shannon 是 KeygraphHQ 开源的 TypeScript 项目，定位为面向 Web 应用和 API 的 AI 渗透测试工具；项目说明称，它会分析源代码、寻找攻击入口，并尝试实际执行漏洞利用。该项目目前共有 56,051 个 star，当日新增 207 个，并出现在 GitHub 每日趋势榜上。

github · KeygraphHQ · 1月1日 03:53

**「背景」** 渗透测试是模拟攻击者来检查系统弱点的安全测试方式；Shannon 把源代码分析交给 AI 代理，并声称会实际尝试利用漏洞，以验证问题是否成立。

**标签**: `#AI security`, `#pentesting`, `#Agent`, `#TypeScript`, `#GitHub trending`

---

<a id="item-github-ai-5"></a>
### [OpenBMB 的 MiniCPM-o 多模态模型仓库登上 GitHub 每日趋势榜](https://github.com/OpenBMB/MiniCPM-o) ⭐️ 7.0/10

MiniCPM-o 是 OpenBMB 在 GitHub 上开源的 Python 项目，仓库描述为「边看、边听、边说，同时思考与行动」，指的是把视觉、听觉和语音输出合在同一个模型里。截至榜单统计时，该仓库共有 28,097 个 star，当天新增 213 个。上述能力来自仓库自述，材料中没有附带版本号、发布说明或使用文档。

github · OpenBMB · 1月1日 03:53

**「背景」** 多模态模型是一类能同时接收图片、声音等不同形式输入并给出文字或语音回复的模型。此前这类能力通常由分别处理视觉和语音的多个组件拼接，MiniCPM-o 的定位是把这些环节放在一个模型内完成并公开代码。

**标签**: `#multimodal AI`, `#open-source model`, `#GitHub trending`, `#voice and vision`, `#Python`

---

<a id="item-github-ai-6"></a>
### [Horizon：用 Python 写的个人 AI 新闻雷达，本周新增 8,402 star](https://github.com/Thysrael/Horizon) ⭐️ 7.0/10

Horizon 是作者 Thysrael 维护的 Python 项目，仓库描述称其可当作「个人 AI 新闻雷达」，用来做新闻和信息聚合与筛选，以减少噪声。它本周在 GitHub 趋势榜新增 8,402 star，总 star 为 25,010，仓库描述称其目标是用 AI 构建专属新闻雷达；但提供的材料只有一行简介，没有 README、使用说明或发布记录，因此它实际如何过滤新闻、安装后能否正常运行都还无法核实。

github · Thysrael · 1月1日 03:53

**「背景」** 这类项目通常面向希望自己控制新闻来源和筛选规则的个人用户；常见做法是聚合信息源，再用 AI 打分或分类。该项目目前能确认的公开信息只有语言、描述和 star 数，没有版本号或维护活动可供判断成熟度。

**标签**: `#AI news aggregation`, `#information filtering`, `#GitHub trending`, `#Python`, `#personalization`

---

<a id="item-github-ai-7"></a>
### [nextlevelbuilder/ui-ux-pro-max-skill：提供跨平台 UI/UX 设计智能的 AI Skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) ⭐️ 7.0/10

nextlevelbuilder/ui-ux-pro-max-skill 是一个为构建跨平台专业 UI/UX 提供设计智能的 AI Skill，使用 Python。该项目本周新增 8,164 个 star，总 star 数达到 177,424；现有材料未提供 README、安装方式、版本记录或维护活跃度信息，可安装性与维护状况尚待核验。

github · nextlevelbuilder · 1月1日 03:53

**「背景」** 它属于为 AI Agent 补充设计领域能力的 Skill 类项目，面向需要在多个平台上实现专业界面设计的开发场景。

**标签**: `#AI Skill`, `#UI/UX`, `#Agent`, `#Weekly Trending`, `#Python`

---

## 财经新闻

<a id="item-finance-news-1"></a>
### [美国贸易代表办公室发布 2026 年贸易政策年终总结](https://ustr.gov/about/policy-offices/press-office/press-releases/2026/december/year-two-trade-wins-president-trump-delivers-historic-trade-deals-and-results-american-farmers) ⭐️ 4.0/10

美国贸易代表办公室 12 月 31 日发布年终声明，称特朗普政府第二年累计签署 10 项《对等贸易协定》，并宣称 2026 年美国出口创下 250 年来的最高水平，但未给出具体出口额或对比数据。声明同时称，2026 年 1 月至 10 月美国对华商品贸易逆差降至 1521 亿美元，为 20 年来最低。

rss · USTR 美国贸易代表办公室 · 12月31日 16:15

**「背景」** 美国贸易代表格里尔在 2026 年 3 月公布年度议程时表示，将在 2025 年“美国优先”贸易政策的基础上继续推进，本年度的协定与执法行动是这一路线的延续。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://ustr.gov/about/policy-offices/press-office/press-releases/2026/march/ambassador-greer-announces-2026-trade-policy-agenda-and-2025-annual-report">Ambassador Greer Announces 2026 Trade Policy Agenda and 2025 ...</a></li>

</ul>
</details>

**标签**: `#trade policy`, `#tariffs`, `#US economy`, `#manufacturing`, `#trade agreements`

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
