---
title: "Ollama 创始人 Michael：从一条命令到千万开发者——精益团队与本地推理的机会"
original_title: "How Ollama Stays Lean While Serving 10 Million Developers"
author: "Y Combinator"
category: "创业与融资"
date: "2026-12-08"
tags: ["创业与融资","Y Combinator"]
source_url: "https://www.youtube.com/watch?v=kVrbqGu1NQM"
thumbnail: "https://img.youtube.com/vi/kVrbqGu1NQM/maxresdefault.jpg"
---

<!-- learning-quality:2 -->

> 片长 23:51 · 字幕覆盖 99.56% · 3 段已按原始时间戳复核。

## 📋 Brief

本期访谈由 Diana 主持，回顾 Ollama 从 YC 时期的 Kubernetes 基础设施公司转型为开源本地模型工具的历程：三年前运行开源模型需编译 llama.cpp、调试 GPU，如今一条命令即可完成，每天约数万亿 token 经 Ollama 运行。Michael 分享了在 Hacker News 评论区发布当晚即超往年增长的起点，以及 16 人团队服务超 1000 万开发者的精益经营方式，并对统一内存架构、台湾硬件供应链与创业选址给出判断。（[00:08](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=8s)、[02:23](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=143s)、[04:38](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=278s)、[06:55](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=415s)、[09:11](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=551s)、[11:27](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=687s)、[13:42](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=822s)、[15:55](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=955s)、[19:36](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=1176s)、[19:36](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=1176s)、[22:24](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=1344s)、[22:24](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=1344s)）

## ⏱️ 内容分段导航

| 时间段 | 内容摘要 |
|---|---|
| 00:08 – 09:14 | Ollama 创始人访谈：从 Docker 到开源本地模型工具的转型、增长与精益团队经营 |
| 09:11 – 18:13 | Ollama 创始人 Michael 的创业历程：从硬件工程师到创始人、说服家人、湾区经历与建议 |
| 18:11 – 23:51 | Ollama 谈台湾硬件供应链优势、统一内存趋势、llama.cpp 起源与创业建议 |

## 📖 详细内容

### 01｜Ollama 创始人访谈：从 Docker 到开源本地模型工具的转型、增长与精益团队经营

00:08 – 09:14

**核心观点**

- 主持人 Diana 介绍自己曾创办 AR SDK 公司 Asher Reality 并经历 YC 2017 夏季批次，其技术曾用于 Pokémon GO。她指出三年前运行开源模型很困难：需编译 llama.cpp、调试 GPU、寻找合适的量化模型，而 Ollama 让这一切只需一条命令即可完成，并提到每天约有数万亿 token 通过 Ollama 运行。（[00:08](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=8s)）
- Michael 讲述 Ollama 的来源：团队 2021 冬季加入 YC 时做的是 Kubernetes 基础设施公司，发现多家 AI 公司接入其产品后，他们为理解如何安全运行 AI 工作负载而自学，用现成组件 llama.cpp 搭出本地模型方案，并于 2023 年 7 月 18 日在 Hacker News 评论区发布，当晚的增长超过了此前数年。（[02:23](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=143s)）
- Michael 分析 2025 年 1 月后的变化：扩展定律持续生效，DeepSeek R1 之后，月之暗面 Kimi、智谱 GLM、阿里 Qwen 等中国开源模型率先支持代理任务，美国模型实验室也随之跟进，各家迭代周期不断加快。他还举例 Nvidia 与伯克利粒子加速器实验室用本地部署的 Ollama 构建内部 AI 助手规划 X 射线研究。（[04:38](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=278s)）
- 访谈提到 Ollama 拥有超 18 万 GitHub 星、支持超 1000 万开发者，但团队仅 16 人；相比之下 Docker 服务千万开发者时员工超百人。Michael 分享精益经营思路：把简单任务交给 AI 代理而非招聘以省去管理开销，例如用代理汇总客户通话要点、生成待办与工单并辅助排序，提高工程效率；并建议创业者少做宏观分析、快速构建和发布，缩短学习循环。（[06:55](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=415s)）

**重要原话**（[02:23](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=143s)）

> we quickly took off the shelf parts um llama CPP and build an easy solution for teams

我们很快用现成的组件 llama.cpp 搭建了一个让团队快速上手的简易方案

### 02｜Ollama 创始人 Michael 的创业历程：从硬件工程师到创始人、说服家人、湾区经历与建议

09:11 – 18:13

**核心观点**

- 主持人介绍讲者在台北长大、迁居加拿大，在滑铁卢大学读电机工程，曾在 AMD 做硅片调试，并问其为何在读书期间就偏离常规路径去创业。（[09:11](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=551s)）
- 讲者称自己在学业之外极度好奇，大学期间与后来的联合创始人 Jeff 等朋友做购物应用、游戏等原型；因硬件发布难、迭代周期长，而软件可立即触达全球数百万开发者，于是转向软件产品。（[09:11](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=551s)）
- 主持人指出如今硬件也可以像软件一样迭代，YC 顶级硬科技公司正以软件公司方式运营硬件；讲者认同，并说以事后眼光看也许本应留在硬件领域，AI 与自动化可缩短各行业的迭代周期。（[11:27](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=687s)）
- 讲者描述暂停学业去创业时与母亲（亚洲家长）的艰难沟通：母亲希望他完成学业包括读研；他最初承诺边上学边创业，后来发现两线并行更难，最终休学去建设基于其前公司 Kismatic 被收购的 Docker 桌面产品。（[11:27](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=687s)）
- 讲者称去湾区是其改变人生的经历：在加拿大周围的人保守地质疑 Docker 有何用处，而湾区的人问的是产品能帮你实现什么，话题与氛围完全不同；主持人也补充湾区有无限乐观的能量。讲者认为你只需要一两条成功路径就足够。（[13:42](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=822s)）
- 给台北创业者的建议：要身处行动发生的中心，与硅谷建立桥梁；讲者用 agentic AI 类比说当面交流能大幅加快学习循环，并指出模型实验室与硬件公司都在湾区有据点；同时认为台北听众兼具两地经验是竞争优势。（[15:55](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=955s)）

### 03｜Ollama 谈台湾硬件供应链优势、统一内存趋势、llama.cpp 起源与创业建议

18:11 – 23:51

**核心观点**

- 讲者指出 RTX Spark 是 NVIDIA、Ollama、联发科等多方在台北合作设计的本地推理产品，几乎整个台湾算力供应链共同造就了这一独特产品。（[18:11](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=1091s)）
- Ollama 团队认为身处台湾等硬件制造地可提前获知硬件路线图，因此能在众多硬件设备发布前预留充分时间准备软件，实现发布即支持。（[19:36](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=1176s)）
- 讲者认为行业正转向统一内存架构（Apple、AMD、NVIDIA、Qualcomm 乃至 Intel），支持推理和下一代软件的软件栈仍在构建与优化中，是巨大机会；具备硬件知识的开发者可针对特定平台深度优化，获得市场优势。（[19:36](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=1176s)）
- 主持人回顾 Ollama 起源于 llama.cpp 在不同硬件架构上的深度系统优化；讲者承认 Ollama 早期只是原型阶段的封装，但表示他曾花数月与硬件伙伴沟通推广 llama.cpp。（[21:00](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=1260s)）
- 讲者回忆许多硬件伙伴起初不理解为何需要本地推理工具，经过其长期沟通后才接受 llama.cpp；如今本地推理生态已广泛使用 llama.cpp 和苹果设备上的 MLX。（[22:24](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=1344s)）
- 面向想创业的听众，讲者建议开源工具和开发者工具易于起步并持续发布，虽难立即成功但能快速形成学习循环，同时建议建立覆盖 YC 合伙人等的网络，搭建与湾区的桥梁以了解用户需求。（[22:24](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=1344s)）

## 🧭 导师带你想

### 第1课｜从客户问题中长出产品

**他想让你先想一想：** 如何在原有业务之外发现新方向，并让发布即获得关注？

**他的答案（术）：** Michael 的路径是：先服务真实客户（多家 AI 公司接入其基础设施产品），为理解如何安全运行 AI 工作负载而自学；再用现成组件 llama.cpp 搭出本地模型方案；最后选择开发者聚集的 Hacker News 评论区发布，而非隆重造势。（[02:23](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=143s)、[00:08](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=8s)）

**学以致用：** 本周列出你现有客户或用户反复出现的一个痛点，用现成开源组件搭一个最小原型，选一个目标社区以普通帖子的方式发布，收集真实反馈。

**怎么知道学会了：** 发布后 24 小时内是否有陌生用户主动试用并留下具体反馈；发布渠道带来的增长是否超过你过往推广手段。

### 第2课｜用 AI 代理替代招聘扩大产能

**他想让你先想一想：** 团队人数有限时，如何服务千万级开发者而不被管理开销拖垮？

**他的答案（术）：** Ollama 以 16 人支持超 1000 万开发者，而 Docker 服务千万开发者时员工超百人。Michael 的做法是：把简单、重复的任务交给 AI 代理而非招人，例如用代理汇总客户通话要点、自动生成待办与工单并辅助排序，从而提高工程效率、省去管理人员带来的开销。（[06:55](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=415s)）

**学以致用：** 盘点团队中每周重复三次以上的流程（如客户通话整理、工单录入），为其中一项配置代理自动生成要点与待办，并让代理按紧急度辅助排序，人工只做审核。

**怎么知道学会了：** 同一流程的人工耗时是否明显下降；代理产出的要点与工单经人工核验后的准确率是否达到可放心使用的水平。

### 第3课｜贴近硬件生态，抢跑软件栈

**他想让你先想一想：** 如何在新硬件平台发布时就完成适配，并把生态趋势变成自己的机会？

**他的答案（术）：** Ollama 团队身处台湾等硬件制造地，可提前获知硬件路线图，从而在设备发布前预留充分时间准备软件，实现发布即支持；Michael 判断行业正转向统一内存架构（Apple、AMD、NVIDIA、Qualcomm、Intel），支持推理的软件栈仍在构建中，具备硬件知识的开发者可针对特定平台深度优化以获得市场优势。（[19:36](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=1176s)、[19:36](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=1176s)）

**学以致用：** 选定一个你关注的硬件平台，梳理其路线图信息渠道（供应商沟通、行业活动），针对该平台的内存或算力特性列一份深度优化清单，并排定在设备发布前完成的里程碑。

**怎么知道学会了：** 目标平台正式发布时，你的软件是否能在当日直接运行；相比未做优化的通用方案，你的版本是否有可测量的性能差异。

### 第4课｜身处行动中心，缩短学习循环

**他想让你先想一想：** 在哪里创业、与谁交流，能最快获得关键信息与反馈？

**他的答案（术）：** Michael 认为要身处行动发生的中心并与硅谷建立桥梁：湾区的人问的是产品能帮你实现什么，而保守环境只会质疑产品有何用处；他用 agentic AI 类比指出当面交流能大幅加快学习循环，模型实验室与硬件公司都在湾区有据点。他也建议建立覆盖 YC 合伙人等的人脉网络来了解用户需求。（[13:42](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=822s)、[15:55](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=955s)、[22:24](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=1344s)）

**学以致用：** 列一份目标行业里关键公司与其湾区据点清单，每季度安排一次面对面的交流行程或线上深度会谈，把每次交流后的新认知在两周内转化为产品或动作的调整。

**怎么知道学会了：** 每次重要交流后是否产出了具体的行动改变；获取同类关键信息的平均时间是否比以前缩短。

### 第5课｜选择迭代周期短的方向

**他想让你先想一想：** 创业方向与职业路径，该如何评估迭代速度与机会成本？

**他的答案（术）：** Michael 因硬件发布难、迭代周期长，而软件可立即触达全球数百万开发者，转向软件产品；但他事后看也许本应留在硬件，因为 AI 与自动化正缩短各行业迭代周期。对想创业的听众，他建议开源工具和开发者工具易于起步并持续发布，虽难立即成功但能快速形成学习循环。（[09:11](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=551s)、[11:27](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=687s)、[22:24](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=1344s)）

**学以致用：** 对你当前的方向写一页纸：从想法到用户反馈需要多久、每轮能学到什么；若周期超过一个月，找出可以拆小、可提前发布的最小版本。

**怎么知道学会了：** 是否实现了按周或更短周期的持续发布；每轮发布是否带来可用于下一步决策的真实用户信息。

## 🌳 背后的道

以下为基于访谈的编辑归纳。

**树根｜底层信念：** 软件与开源工具能极大压缩学习循环：快速构建发布、贴近硬件生态与用户，比宏观分析更能决定创业成败。

**树干｜核心思考框架：** 从 1.2 看，团队因服务 AI 公司而自学安全运行 AI 工作负载，用现成组件 llama.cpp 搭出方案，发布即爆发，说明顺势切入真实需求的重要性；1.3 指出扩展定律与开源模型迭代加快使本地部署价值上升；1.4 给出承接增长的组织方式：16 人团队靠 AI 代理处理汇总通话、生成工单等任务，省去招聘的管理开销，并强调少做宏观分析、快速发布。2.2 与 2.3 解释其从硬件转向软件的迭代周期逻辑，又承认 AI 正让硬件也可快速迭代；3.2 与 3.3 说明身处硬件制造地可提前获知路线图、统一内存是软件栈机会；3.5 与 3.6 补充长期沟通推广 llama.cpp，及开源工具易起步、建湾区桥梁的建议。

**枝叶对照：** [00:08](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=8s)、[02:23](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=143s)、[04:38](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=278s)、[06:55](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=415s)、[09:11](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=551s)、[11:27](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=687s)、[13:42](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=822s)、[15:55](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=955s)、[19:36](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=1176s)、[19:36](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=1176s)、[22:24](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=1344s)、[22:24](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=1344s)

- Ollama 创始人访谈：从 Docker 到开源本地模型工具的转型、增长与精益团队经营（[00:08](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=8s)）

**这棵树的边界：** 这些经验基于开源开发者工具与基础设施产品的场景：用户是开发者、可即时分发、反馈周期天然短。对强监管、长销售周期或硬件重资产创业，发布即学习循环的节奏与精益团队规模未必直接适用；同时本地推理的机会判断依赖扩展定律持续生效与开源模型生态现状（1.3），行业变化可能改变前提。

**带走一句心法：** 把学习循环压到最短：少做宏观分析，快速构建发布，用代理而非招聘承接增长。

## 💎 精华收获

起点可以来自服务客户时的自学：用现成组件搭原型，在开发者聚集处发布，当晚增长即超往年（1.2）。承接增长靠精益：16 人服务千万开发者，简单任务交给 AI 代理，如汇总通话要点、生成工单并辅助排序（1.4）。生态判断要贴硬件：提前获知路线图实现发布即支持（3.2），统一内存软件栈是巨大机会（3.3）。选址与网络影响学习速度：身处行动中心、与湾区建桥（2.6、3.6），当面交流大幅加快学习循环（2.6）。（[00:08](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=8s)、[02:23](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=143s)、[04:38](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=278s)、[06:55](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=415s)、[09:11](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=551s)、[11:27](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=687s)、[13:42](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=822s)、[15:55](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=955s)、[19:36](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=1176s)、[19:36](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=1176s)、[22:24](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=1344s)、[22:24](https://www.youtube.com/watch?v=kVrbqGu1NQM&t=1344s)）
