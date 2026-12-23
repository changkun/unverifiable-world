# 这个无法验证的世界

> 没有任何东西能告诉你做对了的时候，怎样行动。

在线阅读：<https://changkun.de/unverifiable-world/>，有中文与英文两版，也可下载 PDF 与 EPUB。

软件发布之前，没有人能验证代码中没有缺陷；结婚之前，没有人能验证这段婚姻会长久。大多数要紧的决定都是如此：先要行动，后来才知道对错，有时永远不知道。这本书问的是：在这种时候，善于应对的人实际上是怎样做的？

书中走进四个现场：揣摩用户想法的设计者，放出去自行行事的智能体，面对黎曼猜想的数学家，看不清自己的大型组织。它们无法验证的原因各不相同，行之有效的应对却总是同样几种。这就是全书的核心论点：

> **不可验证性（unverifiability）的来源各不相同，有限主体的应对却一再收敛到同一小组对策。**

有限主体（bounded actor）指时间、信息与算力都有限的行动者，也就是我们每一个人。围绕这个论点，本书给出两样东西：一张对照表，列出同一种对策在各个领域的不同叫法；一个解释，说明为什么恰好是这几种对策。

---

## 八种对策

风险大致等于失败的概率乘以失败的代价。能够改动它的地方只有少数几处，本书识别出的**八种对策**各改动其中一处：

| 对策 | 它改动什么 | 在不同领域的叫法（举例） | 典型的失效方式 |
| --- | --- | --- | --- |
| 代理替换 (proxy substitution) | 所度量和优化的目标 | 以测试代替正确性证明、以基准测试代替能力、KPI、数学中的等价改写 | 指标一旦成为目标就会失灵（古德哈特定律） |
| 证书 / 界 (certificate / bound) | 可检验的局部上的不确定性 | 机器学习的泛化界、数值误差界、类型系统、已验证到某一高度的黎曼零点 | 出了这个局部就不再成立，或者界太松而无用 |
| 神谕入回路 (oracle in the loop) | 自己缺少的判断力 | 人在回路、专家会诊、交互式定理证明 | 请来的判断者本身不可靠 |
| 最优筛查 (optimal screening) | 有限的检查用在哪里 | 实验设计、审计抽样、模糊测试、主动学习 | 对「信息量」的度量设定有误 |
| 限损 / 围栏 (containment / fencing) | 失败波及的范围 | 沙箱、最小权限、职责分离、熔断 | 围栏被绕过 |
| 校准 / 概率接受 (calibration) | 对剩余风险的了解 | 概率素性检验、共形预测、天气预报 | 声称的把握与实际不再相符 |
| 留痕 / 可审计 (audit trail) | 检查的时间：从事前移到事后 | 默克尔树、审计日志、预注册 | 留下了记录，却没有人去查 |
| 冗余 / 共识 (redundancy / consensus) | 几个判断一起出错的可能 | 拜占庭容错、同行评审、数据副本、第二诊疗意见 | 看似独立的判断其实会一起出错 |

用风险的分解来解释这八种对策，是全书最没有把握的一步。目前没有证据说它是**定理**；它至少是一个很强的**经验模式**。第 14 章专门讨论这个问题。

## 不可验证的五种处境

「我没法检验它」这句话，说的其实是五种结构不同的处境。先分清它们，才谈得上比较各种应对：

1. **不可判定 (undecidable)**：原则上就没有判定的程序，例如判断任意一个程序会不会停下来（停机问题）
2. **难解 (intractable)**：有办法，但代价随问题变大而急剧增长，例如 NP 完全问题
3. **部分可观测 (partially observable)**：需要看到的东西看不见，例如用户的真实偏好、分散在组织各处的知识
4. **预算受限 (budget-constrained)**：能够验证，但没有足够的时间、算力或样本
5. **对抗 (adversarial)**：对方在设法让检验落空，例如会说谎的对手

---

## 目录

序：[没有神谕的世界](book/00-preface.md)

**第一部　不可验证**（提出问题，分清五种来源）
- [1. 验证的奢侈](book/part1/ch01-luxury-of-verification.md)
- [2. 不可验证的五种处境](book/part1/ch02-five-faces.md)
- [3. 可证伪，不可证实](book/part1/ch03-falsifiable-not-verifiable.md)
- [4. 摊平的诱惑](book/part1/ch04-temptation-to-flatten.md)

**第二部　化身**（走进四个现场，看人们实际怎样做）
- [5. 控制台前的人](book/part2/ch05-human-at-the-console.md)
- [6. 放出去的智能体](book/part2/ch06-agent-released.md)
- [7. 撞墙的数学家](book/part2/ch07-mathematician-at-the-wall.md)
- [8. 看不见自己的组织](book/part2/ch08-organization-blind-to-itself.md)

**第三部　收敛**（逐一说明每种对策，列成对照表）
- [9. 压缩未知](book/part3/ch09-compress-the-unknown.md)
- [10. 借来的判断](book/part3/ch10-borrowed-judgment.md)
- [11. 换一个能处理的问题](book/part3/ch11-swap-the-problem.md)
- [12. 管住后果](book/part3/ch12-contain-consequences.md)

**第四部　杠杆**（为什么恰好是这几种对策，这个解释有多可靠）
- [13. 八根杠杆](book/part4/ch13-eight-levers.md)
- [14. 是定理，还是模式？](book/part4/ch14-theorem-or-pattern.md)
- [15. 不靠验证的知识](book/part4/ch15-knowledge-without-verification.md)

跋：[学会在没有把握时行动](book/99-afterword.md)

（另见 [`SUMMARY.md`](SUMMARY.md)，供 mdBook / Honkit 构建使用。）

## 全书结构

四部按论证的顺序排列：

- **第一部** 提出问题，并说明不可验证的来源各不相同。来源不同而应对相似，才需要解释。
- **第二部** 走进四个现场，看各种对策怎样以各领域自己的说法交错出现。
- **第三部** 把每一种对策从现场中取出来，单独命名，说明它的机制、它在各领域的叫法和失效方式。对照表就在这里，这是全书最主要的贡献。
- **第四部** 回答为什么恰好是这几种对策，讨论这种收敛是定理还是模式，最后落到「知识是什么」这个问题。

先看现场，再讲对策，是有意的安排：先从案例中看到对策，再给它们命名，读者才能自己判断归纳得对不对。

## 仓库结构

```
book/            正文：每章一个 Markdown 文件，章末自带「参考文献」
  00-preface.md  序
  part1/ … part4/  四部
  99-afterword.md  跋
  en/            英文版，与中文版逐页对应
  figures/       配图（SVG），英文版在 figures/en/
scripts/         工具脚本
  build_book.py        编译 PDF 与 EPUB
  check_citations.py   核查参考文献并下载开放获取 PDF
  figures/             配图的生成脚本（自制图可重新编译）
website/         阅读网站的构建与发布（见其中的 README.md）
SUMMARY.md       目录（mdBook / Honkit）
SUMMARY.en.md    英文目录
GLOSSARY.md      术语表（中英对照）
IMAGES.md        配图索引（来源、许可、下载、生成脚本）
LICENSE          CC BY-NC-ND 4.0
```

## 排版与约定

- 全文 Markdown；数学用 LaTeX（行内 `$...$`、独立 `$$...$$`，KaTeX 渲染，公式内不含中文）；图用脚本生成的 SVG/PNG。
- 中文排版：书／期刊名用《》，论文／报告／预印本用「」；不使用破折号（—／——）。
- 术语首次出现时附英文原文，统一收入 [`GLOSSARY.md`](GLOSSARY.md)。
- 每章自带「参考文献」，每条附一段内容提要，并标明它在书中的用处（落足点）：
  - ① 历史上科学家的判断　② 理论上被研究过的东西　③ 科学如何进展　④ 如何在无法验证的世界里生活

## 参考文献与下载

全书参考文献已逐条联网核实。要核查并下载可开放获取的原文：

```bash
python3 scripts/check_citations.py            # 核查并下载到 sources/pdf/
python3 scripts/check_citations.py --no-download   # 只核查
python3 scripts/check_citations.py --chapter ch07  # 只处理某章
```

脚本经 arXiv 编号或 Crossref 解析 DOI，再用 Unpaywall 找开放获取 PDF；结果见 `sources/REPORT.md` 与 `sources/citations.csv`（`sources/` 不纳入版本库）。

## 配图

配图以自制为主，生成脚本在 [`scripts/figures/`](scripts/figures)，可随时重新编译；每张图的来源、许可与生成方式列在 [`IMAGES.md`](IMAGES.md)。

## 与其他著作的关系

- 最接近的前人：Herbert Simon,《The Sciences of the Artificial》（有限理性，行动者与环境的关系）。
- 关于组织的一章：James C. Scott,《Seeing Like a State》（清晰性，legibility）。
- 需要警惕的先例：《哥德尔、艾舍尔、巴赫》。它的跨领域类比很漂亮，却常被批评为「只是类比」。本书要避免这一点，就必须让自己的解释经得起检验。

## 许可

本作品采用 [CC BY-NC-ND 4.0](LICENSE)（署名、非商业性使用、禁止演绎）。你可自由共享，但须署名、不得商用、不得修改后分发。

## 进度

全书已经写完并上线：序、十五章正文与跋，中英两版逐页对应；11 幅配图与中英对照的术语表也已完成。全书 538 条参考文献均已联网核实，并附内容提要。

2026 年 12 月起逐章校订两版：核对事实、公式与图，并把文字改得更容易读。
