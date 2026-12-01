---
title: "Supabase 的增长，不只靠 AI，还靠更快完成第一次查询"
original_title: "How To Build The Future: Supabase"
author: "Y Combinator"
category: "产品与战略"
date: "2026-11-30"
tags: ["产品与战略","Y Combinator"]
source_url: "https://www.youtube.com/watch?v=B73FE9Pypt0"
thumbnail: "https://img.youtube.com/vi/B73FE9Pypt0/maxresdefault.jpg"
---

<!-- learning-quality:2 -->

> 片长 54:01 · 字幕覆盖 99.43% · 6 段已按原始时间戳复核。

## 📋 Brief

Paul Copplestone 和 Ant Wilson 回顾 Supabase 怎样从实时 Postgres 切口走到一套容易接入的后端服务。节目从 Hacker News 上的意外发布谈到计时首次查询，再区分向量扩展、构建工具和通用代理三波变化，并讨论规模、成本与分发入口的代价。（[00:10](https://www.youtube.com/watch?v=B73FE9Pypt0&t=10s)、[05:01](https://www.youtube.com/watch?v=B73FE9Pypt0&t=301s)、[11:02](https://www.youtube.com/watch?v=B73FE9Pypt0&t=662s)、[15:11](https://www.youtube.com/watch?v=B73FE9Pypt0&t=911s)、[18:13](https://www.youtube.com/watch?v=B73FE9Pypt0&t=1093s)、[27:15](https://www.youtube.com/watch?v=B73FE9Pypt0&t=1635s)、[33:49](https://www.youtube.com/watch?v=B73FE9Pypt0&t=2029s)、[37:53](https://www.youtube.com/watch?v=B73FE9Pypt0&t=2273s)、[46:41](https://www.youtube.com/watch?v=B73FE9Pypt0&t=2801s)、[51:23](https://www.youtube.com/watch?v=B73FE9Pypt0&t=3083s)）

## ⏱️ 内容分段导航

| 时间段 | 内容摘要 |
|---|---|
| 00:10 – 09:14 | 从自己的开发痛点选择数据库入口 |
| 09:12 – 18:16 | 一句定位验证了需求，但产品仍要兑现 |
| 18:13 – 27:16 | 缩短第一次查询，并让团队能异步成长 |
| 27:15 – 36:19 | 前两波 AI：向量扩展、低代码构建与开放接口 |
| 36:16 – 45:20 | 第三波 AI：更多构建者，以及新的容量和运营成本 |
| 45:18 – 53:52 | 从第一天陪客户做大，到下一波入口和数据可携带性 |

## 📖 详细内容

### 01｜从自己的开发痛点选择数据库入口

**核心观点**

- Supabase 的创始人在节目开头把产品描述为围绕 Postgres 的后端服务。他们披露的平台规模包括管理逾五千万个数据库、每周部署逾百万个，以及新增数据库约七成由 AI 部署；这些是创始人对自家平台的说法，不是独立市场统计。（[00:10](https://www.youtube.com/watch?v=B73FE9Pypt0&t=10s)）
- 两人从游戏和编程入行。一位谈到大学时为农业公司做由大型数据库支撑的实时仪表板，这段经历与后来把实时能力接到 Postgres 的需求相连。（[01:36](https://www.youtube.com/watch?v=B73FE9Pypt0&t=96s)）
- 他们在新加坡的创业项目中认识，先各自创业，后来在共居的开发者社群中合作。团队选择和 YC 申请同时考虑，他们看到这个环境有助于推进开发者产品。（[03:15](https://www.youtube.com/watch?v=B73FE9Pypt0&t=195s)）
- 早期产品来自实际迁移痛点：先前在用 Firebase 的项目遇到规模需求，迁到 Postgres 后需要补一层实时能力。因此切口不是重造数据库，而是让开发者更容易获得熟悉的后端体验。（[05:01](https://www.youtube.com/watch?v=B73FE9Pypt0&t=301s)）
- 专做开发者工具的优势是创始人自己懂痛点，比进入不熟悉的行业更容易看到客户没说出来的需求。案例反映团队与问题的贴合，不代表陌生市场总比熟悉市场差。（[07:16](https://www.youtube.com/watch?v=B73FE9Pypt0&t=436s)）

### 02｜一句定位验证了需求，但产品仍要兑现

**核心观点**

- 团队在 2020 年初开工，并在疫情刚把面试移到线上时申请 YC。访谈里的投资人回顾，团队已有数据库领域经验和连续创业的积累。（[09:12](https://www.youtube.com/watch?v=B73FE9Pypt0&t=552s)）
- 他们原先强调实时 Postgres，读者不一定知道能解决什么。换成面向熟悉 Firebase 的开发者的公开定位后，潜在用户能迅速看出替代价值，社区用户把网站发到了 Hacker News。（[11:02](https://www.youtube.com/watch?v=B73FE9Pypt0&t=662s)）
- 最初的产品还缺身份验证等功能，创始人明确提醒用户不要用未准备好的方式接入真实应用。这次关注验证的是需求，不能当作当时已有完整功能的证据。（[13:26](https://www.youtube.com/watch?v=B73FE9Pypt0&t=806s)）
- 团队把评论变成待办清单，并从用户反馈看出他们在意与 Postgres 一致的使用方式。后来发布身份验证，又回到社区告诉人们原先缺的能力已补齐。（[15:11](https://www.youtube.com/watch?v=B73FE9Pypt0&t=911s)）
- 后来设置付费层级后，即使收款系统还没建齐，用户升级和企业主动询问已提供比浏览量更具体的信号。团队据此与有实际需求的企业一起完善方案。（[16:40](https://www.youtube.com/watch?v=B73FE9Pypt0&t=1000s)）

**重要原话**（[12:44](https://www.youtube.com/watch?v=B73FE9Pypt0&t=764s)）

> open source Firebase alternative

意译：开源的 Firebase 替代方案

### 03｜缩短第一次查询，并让团队能异步成长

**核心观点**

- 他们用计时器测量从部署到发出首次查询的过程，并逐步去掉用户手动连接组件的步骤。创始人回忆，当时把自己的流程做到约四十秒，用首次得到结果的时间与传统方案比较。（[18:13](https://www.youtube.com/watch?v=B73FE9Pypt0&t=1093s)）
- 疫情后团队已经分布多国，部分好成员来自开源社区。为了让不在总部的人也能参与，团队依赖书面决策和异步协作，而不是等共同开会。（[20:07](https://www.youtube.com/watch?v=B73FE9Pypt0&t=1207s)）
- 创始人把较多决策交给具体负责的人，也描述了不按地理位置区分相同岗位薪酬的做法。他们认为这让自己能从更大范围招人；这不是适合所有团队的处方。（[21:48](https://www.youtube.com/watch?v=B73FE9Pypt0&t=1308s)）
- 在融资条件从宽松转向紧缩时，他们回顾自己此前就不愿为了跟风过度招聘，也强调区分会直接帮助营收的投入和暂时能缓的支出。这给团队保留了适应市场的空间。（[23:19](https://www.youtube.com/watch?v=B73FE9Pypt0&t=1399s)）

### 04｜前两波 AI：向量扩展、低代码构建与开放接口

**核心观点**

- 第一波是向量检索。社区贡献者因自己的应用需要提交 Postgres 向量扩展的支持，团队随后发布。创始人将它视为通用数据库的一项能力，没有把整个平台改押向量赛道。（[27:15](https://www.youtube.com/watch?v=B73FE9Pypt0&t=1635s)）
- 第二波是 Lovable、Bolt 等构建工具在后台部署应用数据库。流量变化快到团队起初误以为平台被滥用；后来确认用户确实在创建应用。（[30:27](https://www.youtube.com/watch?v=B73FE9Pypt0&t=1827s)）
- 平台团队讨论过是否自己做构建界面，最终继续以数据为中心，把存储、身份验证和接口等能力连起来，对外部应用构建器提供一个较完整的后端。（[32:05](https://www.youtube.com/watch?v=B73FE9Pypt0&t=1925s)）
- 早期 FlutterFlow 集成遇到接口覆盖不足，推动团队让公开接口尽量与仪表板功能对齐。后来的合作方能自行接入，不必每一步都等 Supabase 团队处理。（[33:49](https://www.youtube.com/watch?v=B73FE9Pypt0&t=2029s)）

### 05｜第三波 AI：更多构建者，以及新的容量和运营成本

**核心观点**

- 创始人说采用率突然变高时，问题增长比招聘快。团队要处理容量与故障，也得避免一直靠少数熟悉历史系统的成员救火。（[36:16](https://www.youtube.com/watch?v=B73FE9Pypt0&t=2176s)）
- 代理带来了与人工操作不同的模式：创建数据库后立即做多项动作、重复读取日志、由非技术用户或代理提交支持件。这些变化使原有容量、支持和成本假设需要调整。（[37:53](https://www.youtube.com/watch?v=B73FE9Pypt0&t=2273s)）
- 规模扩大后，创始人减少了亲自参与每件事的做法，开始信任其他负责人，同时保留自己特别想深入的范围。访谈用招聘与重复面试来说明这个过程。（[39:35](https://www.youtube.com/watch?v=B73FE9Pypt0&t=2375s)）
- 第三波是模型让原先不会写软件的人也能开始构建，创始人把关注点从开发者扩到更广的构建者。他们认为关系数据库的结构适合作为模型的上下文，并说采用及付费有所增长；同时容量和地址资源成为实际瓶颈。（[41:07](https://www.youtube.com/watch?v=B73FE9Pypt0&t=2467s)）

### 06｜从第一天陪客户做大，到下一波入口和数据可携带性

**核心观点**

- 他们说很难估计新市场的大小，策略不是先抢走企业已有的大型数据库，而是在新产品第一天成为可用的选项，并在需求增长时继续支撑它。市场越变越大是观点，不是对所有人的预测。（[45:18](https://www.youtube.com/watch?v=B73FE9Pypt0&t=2718s)）
- 节目举公司内部工具说明构建门槛下降后的新需求：过去没有开发资源的项目开始有机会被做出来，有的管理者又能参与制作小工具。这类使用也让平台在企业内更容易被认识。（[48:16](https://www.youtube.com/watch?v=B73FE9Pypt0&t=2896s)）
- 主持人谈到把个人项目逐步接入数据库，并以个人资料说明为什么希望掌控上下文。它能说明小规模定制需求，但并不意味着这类实验默认就具备合适的安全或隐私条件。（[49:49](https://www.youtube.com/watch?v=B73FE9Pypt0&t=2989s)）
- 创始人承认不知道未来所有用户会如何构建，较有把握的是数据仍需可携带。第四波可能经由已有代理和应用出现，Supabase 在后台提供能力；平台同时要面对自己不控制前台入口的风险。（[51:23](https://www.youtube.com/watch?v=B73FE9Pypt0&t=3083s)）

## 🧭 导师带你想

### 第1课｜好的定位让客户知道该期待什么

**他想让你先想一想：** 读到你的产品介绍，客户能否说出它能替自己解决哪件旧事？

**他的答案（术）：** 用用户熟悉的结果命名，而不是先介绍实现。观众把新定位当成补缺功能的清单，团队从反馈知道下一步必须兑现什么。（[11:02](https://www.youtube.com/watch?v=B73FE9Pypt0&t=662s)、[13:26](https://www.youtube.com/watch?v=B73FE9Pypt0&t=806s)、[15:11](https://www.youtube.com/watch?v=B73FE9Pypt0&t=911s)）

**学以致用：** 拿旧版与新版两句介绍给不了解产品的人看，分别让他描述预期的第一件事。把承诺错位的部分标成计划，不写成已有。

**怎么知道学会了：** 读者能准确说出两项已有功能与一项暂未实现的能力，让定位清楚而不过度许诺。

### 第2课｜给第一次得到价值计时

**他想让你先想一想：** 新用户需要走几步才拿到第一个可见结果？

**他的答案（术）：** 创始人从选择、部署到查询全程计时，优化的是完整路径，而不是单个功能的运行速度。（[18:13](https://www.youtube.com/watch?v=B73FE9Pypt0&t=1093s)、[20:07](https://www.youtube.com/watch?v=B73FE9Pypt0&t=1207s)）

**学以致用：** 约两个人从新页面开始，计时到首次看到真实测试结果。记录等待、表单和失败三个节点，先去掉最常见的一次手工操作。

**怎么知道学会了：** 能把用时变化和某一个具体步骤关联，并让新用户独立完成。

### 第3课｜把合作伙伴会用到的接口当产品

**他想让你先想一想：** 如果外部团队无法约到你，能否自己完成第一次集成？

**他的答案（术）：** 第一次合作暴露了有些步骤只能在仪表板里做。团队把自动化接口与仪表板能力对齐，让后来者可自行接入。（[32:05](https://www.youtube.com/watch?v=B73FE9Pypt0&t=1925s)、[33:49](https://www.youtube.com/watch?v=B73FE9Pypt0&t=2029s)、[36:16](https://www.youtube.com/watch?v=B73FE9Pypt0&t=2176s)）

**学以致用：** 选一个最常见的集成，从空白开始写出需要的动作。逐个查哪些必须复制粘贴、手工开权限或人工答疑；挑一项做成可检查的接口。

**怎么知道学会了：** 让另一个人只依说明完成集成，不需要你代做。遇到异常时有可阅读日志，不泄露真实数据。

### 第4课｜给代理流量换一套容量假设

**他想让你先想一想：** 如果一个人工步骤会被代理连续执行许多次，你的成本与支持会在哪先吃紧？

**他的答案（术）：** 访谈记录了代理反复访问日志、部署后密集调用与新增支持件。不能用旧的人类调用节奏推断新工作负载。（[36:16](https://www.youtube.com/watch?v=B73FE9Pypt0&t=2176s)、[37:53](https://www.youtube.com/watch?v=B73FE9Pypt0&t=2273s)、[43:00](https://www.youtube.com/watch?v=B73FE9Pypt0&t=2580s)）

**学以致用：** 只在自己控制的测试环境复现一个典型构建流程。用固定数据测量调用次数、日志成本和错误时的重试效果，给负担最高的节点设置观察指标。

**怎么知道学会了：** 说得清新的用量为何变化、上限在哪里，以及超过时要如何保护服务。

## 🌳 背后的道

以下为基于访谈的编辑归纳。

**树根｜底层信念：** 容易开始和能持续增长不是同一个问题。用可见结果缩短入门，用贴近真实用量的服务支撑留下来的人。

**树干｜核心思考框架：** 社区反馈帮团队发现需要解决的缺口，接口让别的产品带来使用，数据可携带与长期运维让产品扩张时仍可选择留在平台。

**枝叶对照：**

| 观点 | 参考证据 |
|---|---|
| 好的定位让客户知道该期待什么 | [11:02](https://www.youtube.com/watch?v=B73FE9Pypt0&t=662s)、[13:26](https://www.youtube.com/watch?v=B73FE9Pypt0&t=806s)、[15:11](https://www.youtube.com/watch?v=B73FE9Pypt0&t=911s) |
| 给第一次得到价值计时 | [18:13](https://www.youtube.com/watch?v=B73FE9Pypt0&t=1093s)、[20:07](https://www.youtube.com/watch?v=B73FE9Pypt0&t=1207s) |
| 把合作伙伴会用到的接口当产品 | [32:05](https://www.youtube.com/watch?v=B73FE9Pypt0&t=1925s)、[33:49](https://www.youtube.com/watch?v=B73FE9Pypt0&t=2029s)、[36:16](https://www.youtube.com/watch?v=B73FE9Pypt0&t=2176s) |

**这棵树的边界：** 样本中的增长、容量及平台数字由创始人在访谈内报告。它们既不保证任何外部项目的增长，也不表示未来分发一定经由某一个入口。

**带走一句心法：** 如果只看 AI 带来的注册增长，就会错过更能复制的设计：缩短从想法到第一条查询，让外部团队能够自行集成，再根据真实用量调整成本和稳定性。

## 💎 精华收获

如果只看 AI 带来的注册增长，就会错过更能复制的设计：缩短从想法到第一条查询，让外部团队能够自行集成，再根据真实用量调整成本和稳定性。（[00:10](https://www.youtube.com/watch?v=B73FE9Pypt0&t=10s)、[05:01](https://www.youtube.com/watch?v=B73FE9Pypt0&t=301s)、[11:02](https://www.youtube.com/watch?v=B73FE9Pypt0&t=662s)、[15:11](https://www.youtube.com/watch?v=B73FE9Pypt0&t=911s)、[18:13](https://www.youtube.com/watch?v=B73FE9Pypt0&t=1093s)、[27:15](https://www.youtube.com/watch?v=B73FE9Pypt0&t=1635s)、[33:49](https://www.youtube.com/watch?v=B73FE9Pypt0&t=2029s)、[37:53](https://www.youtube.com/watch?v=B73FE9Pypt0&t=2273s)、[46:41](https://www.youtube.com/watch?v=B73FE9Pypt0&t=2801s)、[51:23](https://www.youtube.com/watch?v=B73FE9Pypt0&t=3083s)）
