# 第 2 章　不可验证的五种处境

> **论点**：「我无法检验它」这句话，可能指五种结构不同的处境，每一种需要不同的补救。将它们混为一谈，是这一领域的核心错误。

「我无法检验它」这句话，听起来说的是一种处境，实际上却涵盖了五种。没有一种方法能够对每一段程序都判断出，它会不会永远运行下去。棋的下法太多，算不完。病人体内正在发生什么，医生看不见。审稿人本来可以逐行核对，却只有二十分钟。骗子会根据你的提问改变说法。五种情形的原因各不相同，对一种有效的补救，对另一种未必有效。

本章把这五种处境逐一区分开来，全书后半部分的可信度取决于这一步。本书最终要论证的是：事情无法验证的原因各不相同，应对的办法却总是那么几种。如果原因本来就差不多，这个结论便不足为奇；原因相差越远，它才越需要解释。

![不可验证的五种处境：每行一种，从左到右依次是名称、判据（怎样认出它）和补救](../figures/f02-five-faces.svg)

## 第一种：不可判定

判据：在原则上就不存在判定它的算法。问题不在于难，而在于没有这样的办法。

这是验证最彻底的一种失败。1928 年，希尔伯特与阿克曼<sup class="cite"><a href="#ref-4">4</a></sup>明确提出了判定问题（Entscheidungsproblem）：是否存在一套机械的步骤，能够对用逻辑语言写成的任意命题，判定它是否普遍成立？八年之后，丘奇<sup class="cite"><a href="#ref-2">2</a></sup>借助他创立的 lambda 演算，图灵<sup class="cite"><a href="#ref-1">1</a></sup>借助他设想的抽象机器，各自证明答案是否定的。由图灵的证明而来的停机问题（halting problem）说得最简洁：没有一种算法，能够对任意的程序和输入，判定这个程序会停下来，还是永远运行下去。另外三项结果也属于这一类。哥德尔 1931 年<sup class="cite"><a href="#ref-3">3</a></sup>证明的不完备性（incompleteness）说的是，足够强而又不自相矛盾的系统，总有证明不了的真命题。莱斯定理<sup class="cite"><a href="#ref-6">6</a></sup>（Rice's theorem）说的是，关于「程序会做什么」的问题，只要答案因程序而异，就没有通用的判定办法。马季亚谢维奇 1970 年<sup class="cite"><a href="#ref-7">7</a></sup>对希尔伯特第十问题给出的否定回答说的是，没有通用的办法判定一个整系数方程是否有整数解。

这些结果有实际的后果。假设有一款软件，能够对任意程序毫无差错地判定它是否会做坏事，那么用它就能解决停机问题，而停机问题已经证明无解。因此，理论上不存在能够毫无差错地查出所有恶意程序的杀毒软件。

这种处境的补救有一个独有的性质：它永远不会有完整的解。再多的时间、再快的机器都无济于事，因为障碍在于逻辑，而不在于资源。能做的只有退一步：只验证有限的一部分，或者只处理确实可以判定的问题（例如只含加法的算术）。第 7 章还会回到这一点。

## 第二种：难解

判据：算法存在，但代价随规模增长得太快，在实践中无法算完。

这一种处境与上一种很接近，区别在于：它有办法判定，只是做不完。许多问题的答案，一旦给出就很容易核对，要找出来却很费力。以排课表为例：一份排好的课表有没有冲突，核对一遍便知；要排出一份没有冲突的课表，却可能要尝试数量极大的组合。这类问题中最难的一批称为 NP 完全问题：只要其中一个有快速解法，其余的也都有。库克于 1971 年<sup class="cite"><a href="#ref-8">8</a></sup>、列文于 1973 年<sup class="cite"><a href="#ref-9">9</a></sup>各自确立了 NP 完全性（NP-completeness）的概念，卡普则在 1972 年<sup class="cite"><a href="#ref-10">10</a></sup>列出了著名的二十一个 NP 完全问题。其中之一是可满足性问题（satisfiability）：有 $n$ 个「是」或「否」的选择，再给出一组条件，这些条件能否同时满足？这些问题在原则上都有解法。但就可满足性问题而言，目前已知的通用解法在最坏情形下的耗时，都随 $n$ 呈指数增长，大致为

$$T(n)\sim 2^{n},$$

也就是每多一个选择，时间就翻一倍。当 $n=100$ 时，约需 $1.3\times10^{30}$ 步；一台每秒执行 $10^{18}$ 步的超级计算机，也要运行约四万年。

再看几个数，可以对数量级有直观的印象。国际象棋可能的对局约有 $10^{120}$ 种（香农的估计），围棋的合法局面约有 $2\times10^{170}$ 个，而整个可观测宇宙中的原子也不过约 $10^{80}$ 个。这些棋类规则简单，在原则上可以穷举，在实践中却远远做不到。$\mathsf{P}$ 是否等于 $\mathsf{NP}$，问的就是：凡是答案容易核对的问题，是否也都有快速解法。多数研究者认为不是，但至今没有人能够证明。

它的补救与不可判定（undecidable）很不相同。在这里，投入更多资源是有意义的。更重要的是，可以少要求一点，换取负担得起的代价。可以用近似解代替精确解；可以只求在平均情形下够快，不再顾及最坏情形；可以凭经验先试最有希望的方向（启发式搜索）；还可以借助随机化。在不可判定的处境中没有这样的交换：付出再大的代价，也换不来完整的答案。

## 第三种：部分可观测

判据：验证所依据的状态，对你隐藏着。

这里不缺判定的办法，代价也未必很高，困难在于看不见。用户真正的偏好，病人体内正在发生的变化，对手手中的牌，这些状态决定着结果，却不向观察者显现。控制理论很早就用数学处理了这种处境。1965 年，阿斯特罗姆<sup class="cite"><a href="#ref-15">15</a></sup>研究了状态信息不完整时的最优控制问题。斯莫尔伍德与桑迪克在 1973 年<sup class="cite"><a href="#ref-16">16</a></sup>、凯尔布林等人在 1998 年<sup class="cite"><a href="#ref-18">18</a></sup>，又先后把它发展为一个标准框架，即部分可观测马尔可夫决策过程（POMDP）。帕帕季米特里乌与齐齐克利斯于 1987 年<sup class="cite"><a href="#ref-17">17</a></sup>证明，求解这类问题本身也是难解的。因此，第三种处境常常与第二种叠加在一起。

它的补救又不相同：不追求一个确定的判决，而是为隐藏状态的每一种可能给出一个概率。这一组概率称为信念状态（belief state）。每采取一次行动、看到一次结果，就把这组概率更新一次：

$$b'(s')\ \propto\ \Pr(o\mid s')\sum_{s}\Pr(s'\mid s,a)\,b(s).$$

式中 $s$ 是行动之前的隐藏状态，$s'$ 是行动之后的隐藏状态，$a$ 是所采取的行动，$o$ 是随后看到的结果，$b$ 与 $b'$ 分别是更新之前和之后的信念。求和的部分算出，在行动 $a$ 之后，每一种新状态有多大可能。它前面的一项，是在该状态下看到 $o$ 的概率。符号 $\propto$ 表示，最后要把所有概率按同一比例调整，使它们相加等于一。整个式子的意思是：哪些状态更能解释所看到的结果，信念就向哪些状态移动。

因此，这一处境的补救在于推断与主动探查，仅仅追加算力是不够的。第 5 章整章讨论的都是这种处境。

## 第四种：预算受限

判据：在原则上可以验证、可以求解，但你在此时此地缺乏所需的时间、算力或样本。

这一种处境最为朴素，也最为普遍。审稿人可能只有二十分钟阅读一篇论文；医生可能只有几分钟作出诊断；交易员必须在报价消失之前下单。验证在理论上完全可行，只是眼前这个人此刻做不到。这一思路可以追溯到奈特与西蒙。奈特在 1921 年<sup class="cite"><a href="#ref-19">19</a></sup>区分了概率已知的风险与概率未知的不确定性。西蒙在 1955 年<sup class="cite"><a href="#ref-20">20</a></sup>提出了有限理性（bounded rationality）：人的时间、信息和计算能力都有限，只能在这些限制之内找一个够好的选择。其后的研究为它提供了形式化的表述。迪安与博迪在 1988 年<sup class="cite"><a href="#ref-22">22</a></sup>提出随时算法（anytime algorithm）：它可以随时中断，并给出当前的最优解。罗素与苏布拉马尼安则在 1995 年<sup class="cite"><a href="#ref-23">23</a></sup>提出了「有界最优」（bounded optimality）：不再要求决策本身最优，只要求在给定的计算资源之内做到最好。

它的补救具有一个其他处境所没有的特征：资源增加，这种处境就会减轻；只要时间与算力充足，它便不复存在。因此，关键在于分配，即把有限的预算用在收效最大的地方。后文将要讨论的「最优筛查」这一对策，就源于这一思路。

## 第五种：对抗

判据：你所面对的系统，在主动挫败你的验证。

在前四种处境中，困难都来自世界本身：逻辑、规模、状态隐藏或资源不足。第五种则不同：对方是一个有头脑的行动者，它会针对你的检查调整自己的做法。会说谎的对手，会伪装的恶意代码，会操纵指标的被考核者，都属于这种情形。这一处境的经典理论是博弈论（game theory），由冯·诺依曼与摩根斯特恩在 1944 年<sup class="cite"><a href="#ref-24">24</a></sup>奠定。瓦尔德 1945 年<sup class="cite"><a href="#ref-26">26</a></sup>的极小极大准则（minimax）主张，比较每种选择可能带来的最坏结果，选其中最不坏的一种。纳什 1950 年<sup class="cite"><a href="#ref-25">25</a></sup>的均衡（Nash equilibrium），则是指任何一方单独改变做法都得不到好处的局面。

机器学习中也有这种处境。对抗样本（adversarial examples）是指这样的图像：它被改动得极其微小，人眼无法察觉，却能使一个识别率极高的模型认错。塞盖迪等人在 2014 年<sup class="cite"><a href="#ref-29">29</a></sup>报告了这一现象。模型之所以出错，是因为有人专门去寻找这样的改动。马德里等人在 2018 年<sup class="cite"><a href="#ref-31">31</a></sup>用鲁棒优化（robust optimization）把攻防双方写进同一个数学问题：攻击者寻找最坏的改动，训练则使模型在这种改动之下尽量少出错。真实的路牌上也有类似的现象。在 2018 年发表的一项研究中<sup class="cite"><a href="#ref-33">33</a></sup>，研究者在停车标志上贴了几张黑白贴纸，他们所测试的路牌识别模型便把它认作限速标志。实验室拍摄的照片全部认错，行驶的汽车拍下的画面约有百分之八十五认错。而在人看来，它仍然是停车标志。

它的补救在于策略。所要求解的是

$$\min_{x}\ \max_{y}\ L(x,y),$$

其中 $x$ 是你的做法，$y$ 是对手的做法，$L(x,y)$ 是你因此遭受的损失。对手会选择使你损失最大的 $y$，你则选择一个 $x$，使这个最大的损失尽可能小。换言之，就是按最坏情形来防备：不求在某一种固定的情形下做到最好，只求无论对手怎样做，结果都不至于太糟。必要时还要随机行事，使对手无从预测。把对抗（adversarial）当作单纯的看不清（「我只是还没看清它」）来处理，是严重的误判，因为对手会根据你的判断调整自身。

## 五种处境，五种补救

将五种处境并列比较，最要紧的是补救：适用于一种处境的补救，移用到另一种处境上并不奏效。

- 不可判定：永远没有完整的解，只能验证有限的一部分。
- 难解：可以降低要求来换取负担得起的代价，投入更多资源也有意义。
- 部分可观测：依靠推断信念与主动探查。
- 预算受限：随资源增加而减轻，关键在于分配。
- 对抗：本质上是一场博弈，依靠策略与随机化。

倘若有人断言「这件事多投入一些算力就能解决」，不妨先问这是哪一种处境。如果是预算受限，这句话是对的；如果是不可判定，它就是错的；如果是对抗，仅有算力并不够。把不可判定当作预算问题，把对抗当作看不清的问题，都是代价高昂的误认。

这些处境还会叠加在一起。第 6 章讨论的自主系统，会遇到事先无法穷举的情形，而它在这些情形中会怎样行动，没有通用的办法能够判定（不可判定）；它还可能有策略地应对检查（对抗）。第 8 章讨论的组织，则须同时应对部分可观测与对抗。现实中的处境，往往是几种处境的混合。

既然原因如此不同，补救也各不相同，下一个问题便是：人类是否拥有一套成熟的方法，能够长期地、有纪律地与不可验证性共处？答案是肯定的。这套方法就是科学，而它的首要原则，便是公开承认理论永远无法得到证实。

---

## 参考文献

> 落足点：① 历史上科学家的判断　② 理论上被研究过的东西　③ 科学如何进展　④ 如何在无法验证的世界里生活。本节经网络逐条核实。

### 不可判定（②③）

1. A. M. Turing (1936).「On Computable Numbers, with an Application to the Entscheidungsproblem」. Proceedings of the London Mathematical Society, s2-42(1), 230-265. doi:[10.1112/plms/s2-42.1.230](https://doi.org/10.1112/plms/s2-42.1.230) [②③]
   图灵在此引入「可计算数」与抽象计算机器的概念，并由停机问题的不可解推出判定问题没有机械解法。这篇论文是「不可判定」这种处境最干净的样板：障碍是逻辑的而非资源的，本章正以图灵机器与停机问题作为该种处境的标准例证。
2. A. Church (1936).「An Unsolvable Problem of Elementary Number Theory」. American Journal of Mathematics, 58(2), 345-363. doi:[10.2307/2371045](https://doi.org/10.2307/2371045) [②③]
   丘奇用他发展的 lambda 演算证明初等数论中存在不可解问题，从而独立地否决了判定问题，发表上还早于图灵约七个月。它与图灵的结果互为印证，共同坐实了「原则上就不存在判定算法」并非个别现象，本章把两者并列为不可判定一族的开端。
3. K. Gödel (1931).「Über formal unentscheidbare Sätze der Principia Mathematica und verwandter Systeme I」. Monatshefte für Mathematik und Physik, 38, 173-198. doi:[10.1007/bf01700692](https://doi.org/10.1007/bf01700692) [②③]
   哥德尔在此证明不完备性定理：任何足够强的一致形式系统中都存在既不能证明也不能否证的命题。它是不可判定谱系的源头，表明形式方法本身有原则上的极限，本章把它列为这种处境最早的一记警钟。
4. D. Hilbert & W. Ackermann (1928).《Grundzüge der theoretischen Logik》. Springer. [Google Books](https://books.google.com/books?id=fRn8wAEACAAJ) [②③]
   这本数理逻辑教科书第一次明确提出判定问题，即追问是否存在一个机械程序，能判定任意逻辑命题是否普遍成立。正是这个问题催生了丘奇与图灵的否定证明，本章以它作为不可判定处境的出发点，读者可借此看清当年的乐观期待与随后的逻辑碰壁。
5. E. L. Post (1944).「Recursively Enumerable Sets of Positive Integers and Their Decision Problems」. Bulletin of the American Mathematical Society, 50(5), 284-316. doi:[10.1090/s0002-9904-1944-08111-1](https://doi.org/10.1090/s0002-9904-1944-08111-1) [②③]
   波斯特在此系统研究递归可枚举集及其判定问题，并提出后来催生不可解度理论的思路。它把「不可判定」从单个问题推进到对不可解性结构的分级研究，本章引它说明该种处境有自身的层次与谱系，而非铁板一块。
6. H. G. Rice (1953).「Classes of Recursively Enumerable Sets and Their Decision Problems」. Transactions of the American Mathematical Society, 74(2), 358-366. doi:[10.1090/s0002-9947-1953-0053041-6](https://doi.org/10.1090/s0002-9947-1953-0053041-6) [②]
   莱斯定理在此确立：程序所计算的任何非平凡语义性质都不可判定。它把图灵式的不可判定从个别问题推广为一条普遍铁律，本章引它说明，想机械地验证程序「做的对不对」这类问题，原则上就堵死了。
7. Y. V. Matiyasevich (1970).「Enumerable Sets Are Diophantine」. Soviet Mathematics. Doklady, 11(2), 354-357. [链接](https://www.mathnet.ru/eng/dan35274) [②③]
   马季亚谢维奇在此补上最后一环，证明每个递归可枚举集都是丢番图集，由此完成希尔伯特第十问题不可解的证明，即 MRDP 定理。它说明连「丢番图方程有无整数解」这样具体的数学问题都没有判定算法，本章引它佐证不可判定并不限于自指或元数学，而是渗进了寻常数学。

### 难解（②③）

8. S. A. Cook (1971).「The Complexity of Theorem-Proving Procedures」. Proceedings of the 3rd Annual ACM Symposium on Theory of Computing (STOC), 151-158. doi:[10.1145/800157.805047](https://doi.org/10.1145/800157.805047) [②③]
   库克在此开创 NP 完全性概念，证明可满足性问题是 NP 中最难的一类。它给「难解」这种处境下了精确定义：问题有解法，代价却随规模爆炸。本章以它划清第二种与第一种的界限，即「可判定却不可行」不同于「根本没有算法」。
9. L. A. Levin (1973).「Universal Sequential Search Problems」. Problems of Information Transmission, 9(3), 265-266. [链接](https://www.mathnet.ru/eng/ppi914) [②③]
   列文在铁幕另一侧独立得到与库克相同的结果，给出通用搜索问题的完全性刻画，两者合称 Cook-Levin 定理。它说明 NP 完全性的发现是收敛而非偶然，本章引它强化「难解」这种处境的客观性：这是问题结构本身的性质，不因研究路径而异。
10. R. M. Karp (1972).「Reducibility Among Combinatorial Problems」. In R. E. Miller & J. W. Thatcher (Eds.),《Complexity of Computer Computations》(pp. 85-103). Plenum Press. doi:[10.1007/978-1-4684-2001-2\_9](https://doi.org/10.1007/978-1-4684-2001-2_9) [②③]
   卡普用多项式归约证明了二十一个常见组合问题都是 NP 完全的，把库克的单个结果扩展成一张相互归约的网。它表明难解不是个别难题的怪癖，而是横跨调度、划分、覆盖等大量实际问题的普遍现象，本章引它说明这种处境在工程中无处不在。
11. J. Hartmanis & R. E. Stearns (1965).「On the Computational Complexity of Algorithms」. Transactions of the American Mathematical Society, 117, 285-306. doi:[10.1090/s0002-9947-1965-0170805-7](https://doi.org/10.1090/s0002-9947-1965-0170805-7) [②]
   这篇论文用图灵机的运行时间为算法定级，奠定了按资源消耗划分复杂度类的框架，「计算复杂度」一词也由此确立。它提供了度量「难解」所必需的标尺，本章引它说明第二种处境之所以能被精确谈论，前提是先有了刻画代价随规模如何增长的语言。
12. M. R. Garey & D. S. Johnson (1979).《Computers and Intractability: A Guide to the Theory of NP-Completeness》. W. H. Freeman. [Google Books](https://books.google.com/books?id=fjxGAQAAIAAJ) [②]
   这本书系统整理了 NP 完全性理论与证明技巧，并附上一份广为引用的难解问题清单，长期被当作该领域的标准参考。对想由头了解「难解」这种处境的读者，它既是入门指南也是工具书，本章把它列为该主题最可靠的落脚处。
13. M. Sipser (2012).《Introduction to the Theory of Computation》(3rd ed.). Cengage Learning. [Google Books](https://books.google.com/books?id=H94JzgEACAAJ) [②]
   这本广受采用的本科教材清晰讲解自动机、可计算性与复杂度，把图灵机、停机问题、P 与 NP 等概念串成一条连贯的线。它正好覆盖本章前两种处境的理论底子，是想从头打基础的读者最稳妥的起点，初版可上溯到 1997 年。
14. S. Arora & B. Barak (2009).《Computational Complexity: A Modern Approach》. Cambridge University Press. doi:[10.1017/cbo9780511804090](https://doi.org/10.1017/cbo9780511804090) [②]
   这本研究生教材覆盖了从经典复杂度类到随机化、交互证明、近似与去随机化等现代主题，视野远超入门教科书。对想深入「难解」这种处境，尤其想理解人们如何用近似与随机绕开最坏情形的读者，它是更进一步的权威读物。

### 部分可观测（②④）

15. K. J. Åström (1965).「Optimal Control of Markov Processes with Incomplete State Information」. Journal of Mathematical Analysis and Applications, 10, 174-205. doi:[10.1016/0022-247x(65)90154-x](https://doi.org/10.1016/0022-247x%2865%2990154-x) [②]
   阿斯特罗姆在此研究状态信息不完整下的最优控制，提出用关于隐藏状态的概率分布即「信念状态」来概括所有可得信息。这是 POMDP 理论的源头之一，也正是本章为「部分可观测」提出的补救：不追求确定判决，而是维持并更新一个信念。
16. R. D. Smallwood & E. J. Sondik (1973).「The Optimal Control of Partially Observable Markov Processes over a Finite Horizon」. Operations Research, 21(5), 1071-1088. doi:[10.1287/opre.21.5.1071](https://doi.org/10.1287/opre.21.5.1071) [②]
   这篇论文给出有限时域 POMDP 的经典结构性结果，并据此设计出可计算最优策略的方法。它把阿斯特罗姆的信念状态思想推进为可操作的算法，本章引它说明「靠推断信念」并非空话，而有成形的求解技术支撑。
17. C. H. Papadimitriou & J. N. Tsitsiklis (1987).「The Complexity of Markov Decision Processes」. Mathematics of Operations Research, 12(3), 441-450. doi:[10.1287/moor.12.3.441](https://doi.org/10.1287/moor.12.3.441) [②]
   这篇论文系统刻画了马尔可夫决策过程各变体的计算复杂度，证明引入部分可观测会让求解显著变难。它把第三种与第二种处境扣在一起：看不见正确状态的处境，求解本身往往又是难解的，本章正以此说明处境会彼此叠加。
18. L. P. Kaelbling, M. L. Littman & A. R. Cassandra (1998).「Planning and Acting in Partially Observable Stochastic Domains」. Artificial Intelligence, 101(1), 99-134. doi:[10.1016/s0004-3702(98)00023-x](https://doi.org/10.1016/s0004-3702%2898%2900023-x) [②④]
   这篇论文把 POMDP 整理为人工智能里的标准框架，统一了信念更新、规划与行动，并给出可实践的算法。它是「部分可观测」处境最常被引用的代表性文献，本章第 5 章对该种处境的展开正以此为底本，读者可由它系统了解推断加探查的整套做法。

### 预算受限（①④，含有限理性与 anytime 算法）

19. F. H. Knight (1921).《Risk, Uncertainty and Profit》. Houghton Mifflin. [Google Books](https://books.google.com/books?id=XrcJAAAAIAAJ) [①④]
   奈特在此区分可用概率刻画的「风险」与无法量化的「不确定性」，后者即没有可靠概率可依的处境。这一区分是本书谈不可验证的思想起点之一，它提醒读者：有些处境的难处不在算得不够准，而在连下注所需的概率都不存在。
20. H. A. Simon (1955).「A Behavioral Model of Rational Choice」. The Quarterly Journal of Economics, 69(1), 99-118. doi:[10.2307/1884852](https://doi.org/10.2307/1884852) [①④]
   西蒙在此提出有限理性：真实主体的算力、时间与信息都有限，于是不去求全局最优，而是「满意即止」。这是「预算受限」处境的概念源头，本章借它点明，许多验证在理论上可行，落到一个有限的主体身上却必须打折，从而引出后面关于预算分配的思路。
21. M. Boddy & T. Dean (1989).「Solving Time-Dependent Planning Problems」. Proceedings of the 11th International Joint Conference on Artificial Intelligence (IJCAI). [链接](https://www.ijcai.org/Proceedings/89-2/Papers/021.pdf) [②④]
   这篇论文延续作者的随时算法工作，研究如何在计算时间本身受限时安排规划，让系统随时可中断并交出当前最优解。它与下一条同源，本章引这一系列工作来说明「预算受限」处境的应对核心是把有限的时间花在边际收益最高处。
22. T. Dean & M. Boddy (1988).「An Analysis of Time-Dependent Planning」. Proceedings of the 7th National Conference on Artificial Intelligence (AAAI), 49-54. [链接](https://cdn.aaai.org/AAAI/1988/AAAI88-009.pdf) [②④]
   这篇论文正式提出随时算法的概念：算法可在任意时刻被打断并给出当前最优解，质量随计算时间稳步提升。它是「预算受限」处境的代表性形式化，本章引它说明这种处境的独特之处在于会随资源增长而消退，因而应对的关键落在分配而非纯算力。
23. S. J. Russell & D. Subramanian (1995).「Provably Bounded-Optimal Agents」. Journal of Artificial Intelligence Research, 2, 575-609. doi:[10.1613/jair.133](https://doi.org/10.1613/jair.133) [②④]
   这篇论文把有限理性形式化为「有界最优」：不再要求智能体输出最优决策，而是要求它在给定的计算资源约束下做到所能做的最好。它给西蒙的直觉提供了精确定义，本章引它说明「预算受限」处境也能被严肃地理论化，而非只是无可奈何的妥协。

### 对抗（②①④，含决策论与对抗机器学习）

24. J. von Neumann & O. Morgenstern (1944).《Theory of Games and Economic Behavior》. Princeton University Press. [Google Books](https://books.google.com/books?id=AzEHaJOyPNAC) [②①]
   这本书奠定了博弈论，把多方在利益冲突下的互动当作可严格分析的对象，并系统化了零和博弈的极小极大定理。它是「对抗」处境的理论源头，本章正以它支撑该种的核心主张：面对会针对你优化的对手，要按最坏情形布防，而非在某个固定输入上求最优。
25. J. F. Nash (1950).「Equilibrium Points in N-Person Games」. Proceedings of the National Academy of Sciences, 36(1), 48-49. doi:[10.1073/pnas.36.1.48](https://doi.org/10.1073/pnas.36.1.48) [②]
   纳什在这篇短文中证明，任意有限的多人博弈都存在均衡点，即没有任何一方能靠单方面改变策略获益的稳定局面。纳什均衡把博弈分析从零和推广到一般情形，本章引它作为「对抗」处境的核心概念，帮助读者理解策略性互动如何收敛到可预期的稳定结构。
26. A. Wald (1945).「Statistical Decision Functions Which Minimize the Maximum Risk」. Annals of Mathematics, 46(2), 265-280. doi:[10.2307/1969022](https://doi.org/10.2307/1969022) [②]
   瓦尔德在此奠定统计决策理论，提出以极小极大准则选择决策，即在最坏情形下使风险最小。它把「按最坏情形布防」从博弈搬进统计推断，本章引它说明对抗处境的补救在于策略：当对手会顺着你的判断调整时，求稳比求某一处的最优更要紧。
27. L. J. Savage (1954).《The Foundations of Statistics》. Wiley. [Google Books](https://books.google.com/books?id=wqzV4GoYMgEC) [②①]
   萨维奇在此为主观期望效用理论建立公理基础，论证一个理性主体的偏好可被表示为对主观概率求期望效用。它是不确定性下决策的标准框架，本章引它代表「用概率与效用为不确定性立账」的正统立场，也为下一条揭示该立场的边界做了铺垫。
28. D. Ellsberg (1961).「Risk, Ambiguity, and the Savage Axioms」. The Quarterly Journal of Economics, 75(4), 643-669. doi:[10.2307/1884324](https://doi.org/10.2307/1884324) [①④]
   埃尔斯伯格用一个简单的赌局（思想实验加上非正式的询问）指出：许多人回避概率本身不明的「模糊」选项，这种行为违反了萨维奇的公理。它为奈特对风险与不确定性的区分提供了例证，本章引它说明概率框架并非万能，有些不可验证的处境连概率都给不出。
29. C. Szegedy, W. Zaremba, I. Sutskever, J. Bruna, D. Erhan, I. Goodfellow & R. Fergus (2014).「Intriguing Properties of Neural Networks」. International Conference on Learning Representations (ICLR). [arXiv:1312.6199](https://arxiv.org/abs/1312.6199). [②]
   这篇论文首次系统揭示对抗样本：对图像施加人眼几乎察觉不到的微小扰动，就能让识别率极高的神经网络出错。它把「对抗」处境带进现代机器学习，本章引它说明，只要有人专门去找那个扰动，再准的模型也会被骗，这正是对抗不同于单纯可观测缺口的地方。
30. I. J. Goodfellow, J. Shlens & C. Szegedy (2015).「Explaining and Harnessing Adversarial Examples」. International Conference on Learning Representations (ICLR). [arXiv:1412.6572](https://arxiv.org/abs/1412.6572). [②]
   这篇论文把对抗样本归因于模型在高维空间的线性性，提出快速生成扰动的 FGSM 方法，并用对抗训练加以防御。它既解释了对抗样本为何普遍，又给出最早的应对手段，本章引它说明对抗处境的攻与防是一对此消彼长、需要持续博弈的过程。
31. A. Madry, A. Makelov, L. Schmidt, D. Tsipras & A. Vladu (2018).「Towards Deep Learning Models Resistant to Adversarial Attacks」. International Conference on Learning Representations (ICLR). [arXiv:1706.06083](https://arxiv.org/abs/1706.06083). [②④]
   马德里等人把对抗鲁棒性写成一个极小极大优化问题：内层找最坏扰动，外层训练抵御它，并以投影梯度下降作为标准攻击。它用鲁棒优化的语言统一了攻与防，正好把本章对抗处境与最坏情形决策的主张落到机器学习里，是该方向影响深远的一篇。
32. B. Biggio & F. Roli (2018).「Wild Patterns: Ten Years after the Rise of Adversarial Machine Learning」. Pattern Recognition, 84, 317-331. doi:[10.1016/j.patcog.2018.07.023](https://doi.org/10.1016/j.patcog.2018.07.023) [②]
   这篇综述回顾对抗机器学习十年的发展，指出该领域在深度学习走红前就已起步，并梳理了攻击模型、威胁建模与防御的整体脉络。对想从全局把握「对抗」处境的读者，它是权威的总览，本章引它作为该种处境最适合通读的落脚点。
33. K. Eykholt, I. Evtimov, E. Fernandes, B. Li, A. Rahmati, C. Xiao, A. Prakash, T. Kohno & D. Song (2018).「Robust Physical-World Attacks on Deep Learning Visual Classification」. IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR), 1625-1634. doi:[10.1109/CVPR.2018.00175](https://doi.org/10.1109/CVPR.2018.00175) [②]
   这篇论文把对抗样本从数字图像带到真实的路牌：只用几张黑白贴纸，就使研究者自己训练的路牌分类模型把停车标志认作限速标志，实验室照片中的成功率为 100%，行驶车辆拍下的画面中为 84.8%。同一论文中仿涂鸦的另一种贴纸，实验室成功率约为三分之二。本章引它说明，对抗的处境并不限于屏幕上的图像。
