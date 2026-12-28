---
title: "用智能体搭建自我改进的增长营销闭环"
original_title: "Grok Bot is scary good at marketing"
author: "Greg Isenberg"
category: "AI构建者"
date: "2026-12-18"
tags: ["AI构建者","Greg Isenberg"]
source_url: "https://www.youtube.com/watch?v=d-M1mV0rUmc"
thumbnail: "https://img.youtube.com/vi/d-M1mV0rUmc/maxresdefault.jpg"
---

<!-- learning-quality:2 -->

> 片长 44:03 · 字幕覆盖 99.53% · 5 段已按原始时间戳复核。

## 📋 Brief

本篇访谈演示了如何用Grokbot配合工具整合层快速组建AI营销团队：发送URL授权即完成连接，几分钟创建约20个子代理负责爬虫、广告、外联与SEO。核心机制是给增长装上大脑与eval反馈闭环，评审智能体每周分析数据、把有效经验回写进技能，让单次约2%到3%的改进经多周复利累积。当人人都能用同样的工具与开源技能时，差异化在于闭环与让用户停下滑动的真实内容。（[00:00](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=0s)、[42:04](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=2524s)）

## ⏱️ 内容分段导航

| 时间段 | 内容摘要 |
|---|---|
| 00:00 – 09:03 | 用 Trog 将 Grok Bot 搭建为营销增长团队的介绍 |
| 09:01 – 18:06 | 使用Grokbot与Trog搭建营销增长团队：一站式工具连接、自动组建子代理与基于eval的改进闭环 |
| 18:03 – 27:06 | 用智能体构建带反馈闭环的增长营销体系，以及在同质化竞争中如何差异化 |
| 27:04 – 36:07 | 用 Grokbot 配合 Trello 等工具构建低成本广告监测与营销闭环 |
| 36:04 – 44:03 | 多模型营销评测结果、技能仍有价值及 Grok Bot 展望 |

## 📖 详细内容

### 01｜用 Trog 将 Grok Bot 搭建为营销增长团队的介绍

00:00 – 09:03

**核心观点**

- 本期节目预告：嘉宾“boring marketer”将演示如何把 Grok Bot 设置成一支营销团队，由 AI 智能体负责写内容、做广告、监视竞争对手，实现 24/7 增长业务。（[00:00](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=0s)）
- 嘉宾自述其长期痛点是：搭建智能体时需要在各处抓取 API 密钥、集中管理并保证安全，而现有集成工具缺少营销、销售与 go-to-market 所需的工具覆盖。（[02:16](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=136s)）
- 中途插入约一分钟的 Google 赞助广告，介绍图像模型 Nano Banana 3：支持分层编辑、单对象修改、精确色值与透明背景，并已在 Gemini 应用及 API 中上线。（[02:16](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=136s)）
- 嘉宾推荐名为 Trog 的工具（网站 treg.io），并强调自己与该产品无隶属关系，只是每天都在与智能体搭配使用的产品。（[04:29](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=269s)）
- 嘉宾将 Trog 类比为营销销售领域的 OpenRouter：一个 API 密钥即可访问各类工具、监控支出、团队共享，并集中覆盖社媒、SEO/AEO、广告等场景。（[04:29](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=269s)）
- 针对社媒数据难以直接获取的问题，Trog 会筛选成本效益好的抓取器整合进目录供智能体调用；发帖则底层使用 Postus，邮件查找会按瀑布式在 Hunter、Apollo 等多来源间协调，直到找到结果。（[06:46](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=406s)）

**重要原话**（[05:05](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=305s)）

> Treg does that for any kind of marketing or sales tool

Trog 对任何营销或销售工具都能做到这一点

### 02｜使用Grokbot与Trog搭建营销增长团队：一站式工具连接、自动组建子代理与基于eval的改进闭环

09:01 – 18:06

**核心观点**

- 讲者指出用户面对众多工具时难以挑选，而Trog这类工具可代为寻找并封装skills，用户只需提供一个key或MCP即可接入，免去了协调多个账号的麻烦，且加入自己的公司数据与context能进一步提升工具效果。（[09:01](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=541s)）
- 讲者表示自己喜欢用Grokbot，因为它能快速启动主动工作的代理，支持工具、插件、连接、skills和计算机操作，无需从头搭建代理框架，适合想快速行动的人；两位嘉宾对此均表示认同。（[09:01](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=541s)）
- 讲者演示了在Grokbot中接入Trog的过程：只需发送URL，Grokbot弹出确认框，通过OAuth登录并授权后即完成连接，无需复杂的MCP配置或API key共享。（[11:17](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=677s)）
- 讲者让Grokbot搭建完整增长团队，几分钟内创建了约20个子代理，包括网页爬虫、广告投放专员、外联名单构建与enrichment专员、SEO和AEO专员，可抓取竞品信息并在各渠道投放广告。（[11:17](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=677s)）
- 讲者强调增长领域缺失的'大脑（brain）'概念：代理应持续记录哪些营销做法有效、哪些无效及其原因，并将这些数据存入company brain（如Obsidian），用于改进skills，使产出随时间变好；他发布的开源营销skills可免费使用。（[13:32](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=812s)）
- 另一位讲者提出增长营销领域低估了eval based loop：eval是给代理一项已知标准答案的任务并给结果打分，loop是每次只改一个变量、分数提升才保留改动；这取代了多数人凭'感觉/氛围'评判代理的做法，两位讲者认为该议题值得专门讨论。（[15:46](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=946s)）

### 03｜用智能体构建带反馈闭环的增长营销体系，以及在同质化竞争中如何差异化

18:03 – 27:06

**核心观点**

- 讲者介绍其增长系统的闭环机制：每周收集统计数据与素材，交由评审智能体分析表现与规律，判断结果是否具有统计显著性；若有意义则记录学习成果，并回写进技能，使后续内容创作持续获得小幅提升。他强调单次约2%到3%的改进经过多周复利累积，会对长期增长产生显著效果。（[18:03](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=1083s)）
- 讲者将这一机制与人类学习类比，对谈人补充说人与之相似：都是基于'这次这样做效果更好'的实时经验调整下次行为。讲者随后回顾2012年前后Sean Ellis等人定义的增长黑客方法，即用科学方式提出实验、写简报、上线、收集数据再迭代，但当时流程高度依赖人工。（[18:03](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=1083s)）
- 讲者指出智能体可接管原本繁琐的人工环节，如撰写实验简报、查看数据等，非常适合交给智能体团队完成并写入'大脑'。他还把整套系统封装成自用的MCP，与团队共享：团队成员做营销时基于同样的数据、更新后的技能和记录，各自的AI都能调用这些共享信息。（[20:18](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=1218s)）
- 讲者现场演示其Grokbot，为不同任务创建了多个Treg专家智能体，并下达指令让智能体用ad spy工具查找当前顶级D2C品牌的广告；期间他还调侃若指令表述不当可能搜出无关人员信息。同时他归纳搭建增长团队的三种方式：手动搭建技能并连接工具、下载开源代码库，或使用类似Traeg的工具，也可混合使用。（[20:18](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=1218s)）
- 演示进行中，讲者说明他已让多个bot并行抓取顶级DTC品牌的广告并爬取其网站，后续将汇总数据并制作素材。他进一步提出：当任何人都能通过工具访问同样的增长API和开源技能时，真正拉开差距的是反馈闭环——有闭环的技能会不断变好、上限持续抬高；没有改进闭环，输出会停滞不前，且消费者对广告和内容会产生'横幅盲'效应。（[22:33](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=1353s)）
- 双方讨论差异化策略：讲者认为营销关键是'让用户停下滑动'，要反其道而行——当人人批量生产同质内容时，可以转向线下活动、举办聚会、构建真实社区，或花一周打磨一件比别人好10倍的作品，而当下很少营销人在这样做。对谈人补充两个思路：一是选择被低估的渠道如线下活动和事件，仍可用AI辅助执行；二是重新思考ICP，在营销工程师都聚焦向AI从业者卖AI时，寻找那些需要好产品却未被服务的客群。（[24:50](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=1490s)）

### 04｜用 Grokbot 配合 Trello 等工具构建低成本广告监测与营销闭环

27:04 – 36:07

**核心观点**

- 两位讲者讨论 Grokbot 群聊与子代理的取舍：一位偏好单一联系人由主代理调度子代理；另一位经 Louisa 提醒后尝试群聊，发现其消耗大量 token，但认为当 Treq scraper 与 Treq ads 等子代理需要相互沟通时群聊更实用，适合特定场景。（[27:04](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=1624s)）
- 演示中 Grokbot 通过 Trello 抓取了 11 个 DTC 品牌的 Meta 广告，成本约 6 美分。两位讲者都强调价格极低，其中一人感慨过去他们人工做这类工作要花数小时，如今几乎免费，既便宜又快速。（[29:19](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=1759s)）
- 讲者表示集中计费是被低估的好处：迁移到 Trello 这类工具前，他曾同时使用五到十个不同工具，账单累积却不清楚总开支；现在能在同一处查看各工具调用的花费。（[29:19](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=1759s)）
- 讲者演示可组织完整营销闭环：每周让 AI 抓取竞争对手新广告、找出行业里投放最久的广告，每周一基于竞品数据产出 10 个新广告创意，用 Image Gen 生成素材，再发布到 Facebook 并汇报效果；Trello 还能调用最新图像和视频模型，并可让 Grokbot 为用例挑选最合适的模型。（[31:34](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=1894s)）
- 两位讲者认为 DTC 电商品牌是最值得学习的广告样本，因其测试量最大、花费最多，CAC 和 ROAS 的小幅差异可决定业务成败；他们的重心在于好钩子、阻止划走，以及用恰当文案和风格的落地页把冷访客转化为客户。讲者提及 Whisperflow 等 AI 营销者自称从 DTC 学习流程。（[33:48](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=2028s)）
- 讲者提出把抓广告、生成、投放、回收数据并存入 Obsidian、GitHub 或 Notion 等公司大脑，可构建成长/营销闭环，并借此数据自我改进内部技能；另一位主持提议就公司大脑在营销评估中的搭建做单独一期节目，呼吁观众留言表示兴趣。（[33:48](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=2028s)）

### 05｜多模型营销评测结果、技能仍有价值及 Grok Bot 展望

36:04 – 44:03

**核心观点**

- 讲者James表示他测试了各模型在不同营销任务上的表现，结果显示Claude（Soul/Opus）在多数任务中胜出，Opus在视频剪辑和文案方面表现突出。（[36:04](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=2164s)）
- 讲者指出Gemini依托谷歌渠道和数据，在搜索广告、YouTube缩略图等任务上表现优异，因此建议营销工作采用多模型分工策略以获得效率提升。（[36:04](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=2164s)）
- 针对'技能是否还有意义'的疑问，讲者的评测结论是：模型越强输出越好，但在营销任务上叠加自己的技能和上下文仍能提升各模型的得分。（[38:06](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=2286s)）
- 两位讲者展示Grok Bot整理品牌数据的输出，认为其格式清晰、可分享给客户和团队，以往需订阅SaaS或搭建抓取工具才能完成的工作现在一个工具即可实现。（[38:06](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=2286s)）
- 讲者提出创业视角：利用技能和评测循环找出高质量工作流后可以做成收费服务，主打面向Main Street和中小企业的套利机会，例如基于成功DTC广告格式生成广告。（[40:04](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=2404s)）
- 在收尾环节，讲者表示营销工程的核心是构建能自我改进、并将任务路由到合适模型与技能的系统，而非单纯投放广告；主持人随后致谢并预告后续关于'第二大脑'的跟进内容。（[42:04](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=2524s)）

## 🧭 导师带你想

### 第1课｜用一站式工具层解决密钥碎片化

**他想让你先想一想：** 搭建智能体时如何在各处抓取API密钥、集中管理并保证安全？

**他的答案（术）：** 嘉宾推荐Trog（自述无隶属关系），将其类比为营销销售领域的OpenRouter：一个API密钥即可访问各类工具、监控支出、团队共享，覆盖社媒、SEO/AEO、广告场景；它筛选成本效益好的抓取器入目录，发帖底层用Postus，邮件查找按瀑布式在Hunter、Apollo等多来源协调直到找到结果（1.4、1.5、1.6）。（[02:16](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=136s)、[04:29](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=269s)、[06:46](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=406s)、[29:19](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=1759s)）

**学以致用：** 盘点你智能体用到的所有API密钥与账单，试改用统一接入层，记录接入方式（一个key或MCP）前后耗时对比。

**怎么知道学会了：** 一周内能在一个界面看到各工具调用花费，且无需在多账号间手动协调即可让代理调用社媒或邮件工具。

### 第2课｜用Grokbot快速组建子代理团队

**他想让你先想一想：** 想让代理主动工作，如何免去从头搭建代理框架？

**他的答案（术）：** 讲者喜欢Grokbot，因为它能快速启动主动工作的代理，支持工具、插件、连接、skills和计算机操作（2.2）。接入Trog只需发送URL，弹出确认框经OAuth登录授权即完成，无需复杂MCP配置或API key共享（2.3）。随后让Grokbot搭建完整增长团队，几分钟内创建约20个子代理：网页爬虫、广告投放、外联名单构建与enrichment、SEO和AEO专员等（2.4）。（[09:01](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=541s)、[11:17](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=677s)、[11:17](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=677s)）

**学以致用：** 选一个增长任务清单，向你的机器人发出组建指令，逐一命名每个子代理的职责并确认其可调用的工具。

**怎么知道学会了：** 从发送指令到子代理可用不超过一次演示级别的时间，且每个代理有明确分工而非单一代理承担全部任务。

### 第3课｜给增长装上大脑与eval闭环

**他想让你先想一想：** 代理产出如何随时间变好而不是停滞？

**他的答案（术）：** 讲者强调增长缺失的大脑概念：代理应持续记录哪些营销做法有效、无效及原因，存入company brain如Obsidian，用于改进skills（2.5）。另一位讲者提出eval based loop：给代理一项已知标准答案的任务并打分，每次只改一个变量、分数提升才保留改动，取代凭感觉评判代理（2.6）。系统上每周收集数据交评审智能体分析是否具统计显著性，有意义则回写进技能；单次约2%到3%的改进经多周复利累积会产生显著效果（3.1）。（[13:32](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=812s)、[15:46](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=946s)、[18:03](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=1083s)、[20:18](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=1218s)）

**学以致用：** 为你的核心营销任务设计一个带标准答案的小评测集，本周起每次只改一个变量并记录分数。

**怎么知道学会了：** 数周后能在company brain中查到带原因的有效做法记录，且技能版本对应可复现的分数提升。

### 第4课｜低成本竞品监测与每周创意循环

**他想让你先想一想：** 如何以极低成本持续监测竞品并产出新广告？

**他的答案（术）：** 演示中Grokbot通过Trello抓取11个DTC品牌的Meta广告，成本约6美分，讲者感慨过去人工要花数小时（4.2）。可组织完整营销闭环：每周抓取竞争对手新广告、找出投放最久的广告，每周一基于竞品数据产出10个新创意，用Image Gen生成素材，发布到Facebook并汇报效果；还能让Grokbot为用例挑选最合适的模型（4.4）。DTC品牌因测试量最大、CAC和ROAS的小幅差异可决定成败，被视为最值得学习的广告样本，重心在好钩子与阻止划走（4.5）。（[29:19](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=1759s)、[31:34](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=1894s)、[33:48](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=2028s)）

**学以致用：** 把抓广告、生成、投放、回收数据的每周流程写成一条固定指令链，先跑一个品牌作为试点。

**怎么知道学会了：** 每周一能稳定产出基于竞品数据的新创意并收到投放效果汇报，单轮监测成本保持在极低量级。

### 第5课｜同质化时代的差异化与多模型分工

**他想让你先想一想：** 当人人都能用同样的API和开源技能，如何拉开差距？

**他的答案（术）：** 讲者提出有闭环的技能会不断变好、上限持续抬高，没有闭环则输出停滞并产生横幅盲（3.5）。营销关键是让用户停下滑动，可反其道而行：做线下活动、聚会、真实社区，或花一周打磨一件比别人好10倍的作品；也可选被低估渠道，或重新思考ICP寻找未被服务的客群（3.6）。模型评测显示Claude在多数营销任务胜出，Gemini在搜索广告、YouTube缩略图表现优异，建议多模型分工；且叠加自己的技能和上下文仍能提升各模型得分（5.1、5.2、5.3）。（[22:33](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=1353s)、[24:50](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=1490s)、[36:04](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=2164s)、[36:04](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=2164s)、[38:06](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=2286s)）

**学以致用：** 列出你所在赛道人人都在批量生产的内容类型，规划一个反方向的载体，如一场小型线下活动或一件深度打磨的作品。

**怎么知道学会了：** 一个月内至少产出一件非同质化的内容或活动，并在数据中观察到停留或参与指标区别于批量内容。

## 🌳 背后的道

以下为基于访谈的编辑归纳。

**树根｜底层信念：** 增长系统应是能自我改进、把任务路由到合适模型与技能的系统，而非单纯投放广告。

**树干｜核心思考框架：** 先解决工具碎片化问题：嘉宾的痛点是抓取管理各处API密钥且集成工具缺营销覆盖，Trog被类比为营销销售领域的OpenRouter，一个密钥接入多工具并监控支出。接着选载体：Grokbot能快速启动主动工作的代理，URL加OAuth授权即可连接，几分钟生成约20个子代理。然后补上关键缺口：给代理配记录有效做法的company brain，并用eval based loop取代凭感觉评判，每次只改一个变量、分数提升才保留。闭环运转后，工具人人可得，差异最终落在反馈闭环与反同质的内容策略上。

**枝叶对照：** [00:00](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=0s)、[42:04](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=2524s)

- 用 Trog 将 Grok Bot 搭建为营销增长团队的介绍（[00:00](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=0s)）

**这棵树的边界：** 该框架适用于需要持续产出内容与广告、且能拿到可量化反馈数据的营销增长场景；演示成本与子代理数量来自特定工具组合与现场条件，迁移到其他工具栈或数据稀少、难以归因的业务时不一定成立。群聊模式消耗大量token，仅适合子代理需相互沟通的特定场景。

**带走一句心法：** 工具人人可用，带反馈闭环的技能才是护城河。

## 💎 精华收获

1.用Trog类工具统一密钥与计费，免除多账号协调。2.Grokbot发URL授权即接入，几分钟生成约20个子代理。3.eval loop每次只改一个变量，分数提升才保留，取代凭感觉评判。4.单次约2%到3%的改进经多周复利累积产生显著长期效果。5.当工具与开源技能人人可得，差异化靠闭环和让用户停下滑动的真实内容。6.营销任务可按模型特长多模型分工。（[00:00](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=0s)、[42:04](https://www.youtube.com/watch?v=d-M1mV0rUmc&t=2524s)）
