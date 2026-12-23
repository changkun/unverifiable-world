# 第 9 章　压缩未知

> **论点**：有两种对策直接针对不确定性。其一，在能够检验的一个局部，证明误差最多有多大（证书）。其二，检查的次数有限，就把它们用在最能减少不确定性的地方（最优筛查）。

设想仓库里有一万只灯泡，不可能只只试亮。这时可以做两件事。第一，随机抽出三百只来试；如果只只都亮，就有 95% 的把握说，整批里坏的不到百分之一。这虽然说不出某一只灯泡是好是坏，却给整批定出了一个限度。第二，挑选该试哪几箱：刚换的厂家多试，从没出过问题的厂家少试。本章讨论的就是这两种对策，前一种叫证书，后一种叫最优筛查。

在第二部里，各种对策混在一起，说的是各行自己的话。从这一部起，每次只取出一种对策，不用行话说清它是什么，再看它在各个领域里叫什么名字。这样得到的对照表，是本书最主要的贡献。

八种对策两两成对，每章讲一对。这样分组本身是一个主张：同一章的两种对策，处理的是问题的同一个方面，在本章就是不确定性。每种对策究竟作用在哪里，第 13 章再说明。

第 4 章立下的规则在这里继续有效。每提出一种对策，每把两个领域放在一起，都要再问一次：两边是真的相同（机制相同、失效方式相同、权衡相同），还是只是一个好听的比喻？

## 证书：为局部提供可复核的保证

第一种对策的做法是：不去验证整体，只对其中一个局部给出保证。交出去的不是一句「它完全正确」，而是「在这个范围内，误差最多这么大」，外加一份任何人都能很快复核的凭据。本书说的证书（certificate），就是这份凭据和它所担保的界（bound），也就是误差的上限。

这一对策在各个领域的形态相当一致。先看机器学习。一个模型在已经见过的样本上错了多少，可以数出来；它在将来的数据上会错多少，却无法事先验证。泛化界（generalization bound）要做的，就是从前者推出后者的上限。这方面的基础，是瓦利安特 1984 年的 PAC（「概率近似正确」）框架<sup class="cite"><a href="#ref-1">1</a></sup>，以及瓦普尼克与切尔沃年基斯的 VC 维<sup class="cite"><a href="#ref-2">2</a></sup>，后者由布卢默等人 1989 年纳入 PAC 框架<sup class="cite"><a href="#ref-4">4</a></sup>。由此得到的保证是，以至少 $1-\delta$ 的概率<sup class="cite"><a href="#ref-3">3</a></sup>，

$$R(h)\ \le\ \hat R(h)+\sqrt{\frac{d\big(\ln(2n/d)+1\big)+\ln(4/\delta)}{n}}.$$

式中 $R(h)$ 是模型 $h$ 真实的错误率，$\hat R(h)$ 是它在 $n$ 个样本上的错误率，$\delta$ 是保证落空的概率上限。$d$ 就是 VC 维，它衡量一类模型有多灵活：模型越灵活，越容易把样本硬背下来，根号那一项也就越大。例如 $d=10$、$\delta=0.05$ 时，一千个样本给出的附加项约为 0.26，十万个样本则降到约 0.03。

这个保证有一个前提：样本和将来的数据来自同一个来源，而且是独立抽取的。第 1 章说的开放世界里，将来的数据可能变样，那时它就不再成立。为它提供概率基础的是霍夫丁不等式（Hoeffding's inequality）<sup class="cite"><a href="#ref-17">17</a></sup>，这个不等式限定了样本平均值远离真实平均值的概率。麦卡莱斯特的 PAC-Bayes 界<sup class="cite"><a href="#ref-6">6</a></sup>则对这类界作了进一步的精化。

在软件里，这一对策叫类型与证明。类型系统（type system）是对程序的一种自动检查。它不能证明程序「完全正确」，只保证某一条性质成立，例如程序不会把一个整数当成内存地址（指针）来用。换来的好处是，这种检查总能在有限步内得出结果，也可以由机器复核（皮尔斯<sup class="cite"><a href="#ref-7">7</a></sup>）。柯里-霍华德对应（Curry-Howard correspondence，霍华德 1980<sup class="cite"><a href="#ref-8">8</a></sup>）进一步指出，检查一段程序的类型，就相当于检验一份证明。

内库拉 1997 年提出的「携带证明的代码」（proof-carrying code）<sup class="cite"><a href="#ref-9">9</a></sup>把这一对策推到了极致：一段来历不明的代码自带一份安全性的证明，运行它的机器只须很快地核对，不必自己从头推导。同样的想法也做成了工业上的工具。勒罗伊 2009 年介绍的 CompCert<sup class="cite"><a href="#ref-10">10</a></sup> 把源代码翻译成机器指令，翻译前后意思一致这一点，有机器核对过的证明。de Moura 与比约纳 2008 年的 Z3<sup class="cite"><a href="#ref-11">11</a></sup> 能自动判断一组逻辑条件能否同时满足，程序的许多性质都可以这样检查。

在数值计算里，这一对策叫误差界，因为计算机只保留有限位数字，每一步都可能舍入。威尔金森等人发展了后向误差分析，希格姆 2002 年的著作<sup class="cite"><a href="#ref-12">12</a></sup>对此有系统的讲述。它说明，算出的答案恰好是某个稍有改动的问题的精确答案，并限定了改动有多大。摩尔 1966 年的区间算术（interval arithmetic）<sup class="cite"><a href="#ref-13">13</a></sup>则让保证包含真值的区间参加运算，最后得到的是一个有保证的范围，而不是一个可能误导人的数。数学里的例子是第 7 章的黎曼假设：数学家用区间算术验证了高度 $T$ 以下的零点，得到保证的也只是这一部分，假设本身仍未证明。

这些例子的共同点是：证书是局部的、有界的、可以独立复核的保证。它的长处来自第 7 章讲过的那种不对称：找到一份证书可能极难，核对它却很容易。携带证明的代码、数学证明，以及 NP 问题的解（可能很难找，找到后却容易核对，例如数独），靠的都是这一点。

这一对策最常见的失效方式，是给出一个空洞的界：它是真的，却没有用。「误差不超过百分之百」「这个模型的泛化误差是有限的」，逻辑上都挑不出毛病，实际上一文不值。上面的公式也会如此：如果 $d$ 与 $n$ 一样大，附加项就超过 1，等于什么也没说。所以一个界只是成立还不够，还要足够紧，紧到可以据此行动。另一种失效，是把保证用到它的范围之外。数据换了来源，或者零点高过了 $T$，证书便不再担保任何事。

## 最优筛查：把检查分配到信息量最大之处

第二种对策的做法是：获取信息要付出代价，所以把有限的检查用在最划算的地方，也就是每多查一次、能减少最多不确定性的地方。

在统计学和科学研究里，它叫实验设计（design of experiments）。费雪 1935 年的《实验设计》<sup class="cite"><a href="#ref-19">19</a></sup>和博克斯等人的《实验者统计学》<sup class="cite"><a href="#ref-20">20</a></sup>，讲的都是怎样用尽可能少的试验得到尽可能多的信息。要比较不同的实验，还需要一把衡量信息多少的尺子。林德利 1956 年给出了这样的度量<sup class="cite"><a href="#ref-21">21</a></sup>，它建立在香农 1948 年的信息论<sup class="cite"><a href="#ref-14">14</a></sup>之上；沙洛纳与韦尔迪内利的综述<sup class="cite"><a href="#ref-22">22</a></sup>把由此发展出的贝叶斯实验设计整理成了一个体系。瓦尔德 1945 年的序贯检验<sup class="cite"><a href="#ref-23">23</a></sup>让研究者一边收集数据，一边决定要不要继续收集。

在机器学习里，它叫主动学习（active learning）：标注样本要花人工，下一个标注哪一个，收获最大？（科恩等人<sup class="cite"><a href="#ref-33">33</a></sup>；塞特尔斯<sup class="cite"><a href="#ref-34">34</a></sup>）在审计里，它叫抽样：核查哪几笔交易，最有可能发现问题？在界面设计里，它就是第 5 章问过的：应当向用户提哪一个问题？

在软件测试里，它叫模糊测试（fuzzing）：向程序输入大量畸形的数据，看它会不会崩溃。米勒等人 1990 年的开创性实验<sup class="cite"><a href="#ref-35">35</a></sup>用的是随机生成的输入。后来的工具会加以选择：某个输入让程序执行了以前没有执行过的代码，就把它留下，在它的基础上继续变化。谷歌 2016 年启动的 OSS-Fuzz 用这类工具持续测试开源项目。据项目方统计，到 2025 年 5 月，它已在约一千个项目中帮助发现并修复了一万三千多个安全漏洞和五万个缺陷，这是人工测试达不到的规模。

这些做法的理想形式可以写成同一个公式。设未知量是 $\theta$，可以选择的检查是 $q$，检查的结果是 $y_q$。应当选择期望信息增益（expected information gain）最大的那次检查，

$$q^\star=\arg\max_q\ I(\theta;y_q).$$

$I(\theta;y_q)$ 表示，看到结果 $y_q$ 之后，对 $\theta$ 的不确定性平均会减少多少。实际的方法大多只是近似地做到这一点，或者换用一个更容易计算的量。

有时检查要反复进行，而且每一次都马上有得失。设想面前有一排老虎机，每台赢钱的机会不同，你却不知道各是多少：既要试试还不了解的，又想多用目前看来最好的。这就是多臂老虎机（multi-armed bandit）问题，其中的矛盾叫探索与利用（exploration and exploitation）。汤普森 1933 年<sup class="cite"><a href="#ref-24">24</a></sup>提出了最早的解法之一，罗宾斯 1952 年<sup class="cite"><a href="#ref-25">25</a></sup>把它确立为一个数学问题。衡量策略好坏的量叫遗憾（regret），即因为没有始终选择最好的那台而累计损失了多少。赖与罗宾斯 1985 年<sup class="cite"><a href="#ref-26">26</a></sup>证明，如果每台机器的赢率固定不变，任何合理的策略，遗憾至少按试验次数的对数增长，并给出了能达到这一速度的规则。奥尔等人 2002 年<sup class="cite"><a href="#ref-27">27</a></sup>给出了更简单的规则，在任意有限的次数内都能保证

$$\mathrm{Regret}(T)=O(\ln T).$$

这里的 $T$ 是试验次数，$O(\ln T)$ 表示增长不超过 $\ln T$ 的某个固定倍数。这是很慢的：试验从一千次增加到一百万次，$\ln T$ 只增加一倍。

有一种误会需要避免，就是把最优筛查等同于贝叶斯优化。贝叶斯优化用在每测一次都很昂贵的场合：先用一个概率模型（通常是高斯过程，Gaussian process）估计没有测过的地方，再决定下一次测哪里。从库什纳<sup class="cite"><a href="#ref-28">28</a></sup>、莫库斯等人<sup class="cite"><a href="#ref-29">29</a></sup>的早期工作，到琼斯等人 1998 年的高效全局优化<sup class="cite"><a href="#ref-30">30</a></sup>和斯里尼瓦斯等人 2010 年的 GP-UCB<sup class="cite"><a href="#ref-32">32</a></sup>，再到沙赫里亚里等人 2016 年的综述<sup class="cite"><a href="#ref-36">36</a></sup>，这条路线非常有用。但它只是一种实现；实验设计、主动学习、审计抽样、模糊测试与多臂老虎机，同样属于最优筛查。

这一对策的典型失效方式，是衡量信息的尺子选错了。检查做得非常高效，得到的却是另一个问题的答案；或者，全力最大化的那个「信息量」，反映不了人们真正关心的事。例如，审计若只挑金额大的交易来查，就可能漏掉拆成许多小笔的舞弊。方法越精巧，错误的尺子就越快把人带偏。

## 两种对策的关联

证书是在能检验的地方证明误差不超过多少，最优筛查是决定去检验哪里。两者的任务是共同的：在有限的检查预算之内，决定在哪里减少不确定性，减少到什么程度。

不过有些时候，怎样证明、怎样筛查都不够，因为自己根本没有能力作出这个判断。这时只能从外面借来判断。下一章的两种对策，讲的就是这种情形。

---

## 参考文献

> 落足点：① 历史上科学家的判断　② 理论上被研究过的东西　③ 科学如何进展　④ 如何在无法验证的世界里生活。本节经网络逐条核实。

1. L. Valiant (1984).「A Theory of the Learnable」. Communications of the ACM, 27(11), 1134-1142. doi:[10.1145/1968.1972](https://doi.org/10.1145/1968.1972) [②]
   瓦利安特在此提出「概率近似正确」（PAC）的学习框架，把「学会一个概念」严格定义为：以高概率、在多项式时间与样本内，得到一个误差足够小的假设。这篇论文为「能不能学、要多少样本才学得动」给出了第一套可证明的语言，是本章「泛化界」这一做法的源头。
2. V. Vapnik & A. Chervonenkis (1971).「On the Uniform Convergence of Relative Frequencies of Events to Their Probabilities」. Theory of Probability & Its Applications, 16(2), 264-280. doi:[10.1137/1116025](https://doi.org/10.1137/1116025) [②]
   这篇奠基之作证明了经验频率向真实概率一致收敛的条件，并由此引出后来以两位作者命名的 VC 维，用以刻画一个函数族的「容量」。它解释了为何在有限样本上证出的误差界能对未见数据成立，是泛化界背后的概率与组合根基。
3. V. Vapnik (1995).《The Nature of Statistical Learning Theory》. Springer. doi:[10.1007/978-1-4757-2440-0](https://doi.org/10.1007/978-1-4757-2440-0) [②]
   瓦普尼克在这本书里把统计学习理论整理成一个完整体系：以结构风险最小化为核心，权衡经验误差与模型复杂度，并由此导向支持向量机。它是理解「复杂度惩罚」为何出现在泛化界里的标准读物，把第一种对策的直觉讲得清楚而连贯。正文所用的泛化界公式，就是这套理论给出的形式。
4. A. Blumer, A. Ehrenfeucht, D. Haussler & M. Warmuth (1989).「Learnability and the Vapnik-Chervonenkis Dimension」. Journal of the ACM, 36(4), 929-965. doi:[10.1145/76359.76371](https://doi.org/10.1145/76359.76371) [②]
   这篇论文把 VC 维正式接入 PAC 框架，证明一个概念类可被 PAC 学习当且仅当其 VC 维有限，并给出依赖 VC 维的样本复杂度界。正文说 VC 维由此进入 PAC 框架，依据就是这篇论文；它把「容量有限便可学」这一判据确立了下来。
5. A. Blumer, A. Ehrenfeucht, D. Haussler & M. Warmuth (1987).「Occam's Razor」. Information Processing Letters, 24(6), 377-380. doi:[10.1016/0020-0190(87)90114-1](https://doi.org/10.1016/0020-0190%2887%2990114-1) [②]
   这篇短文给出「奥卡姆剃刀」的学习理论版本：一个能把训练数据压缩得足够短的假设，便能以高概率泛化。它把「简洁即可学」从哲学格言变成可证的命题，为本章「压缩未知」的母题提供了一个干净的注脚。
6. D. McAllester (1999).「PAC-Bayesian Model Averaging」. Proceedings of the 12th Annual Conference on Computational Learning Theory (COLT), 164-170. doi:[10.1145/307400.307435](https://doi.org/10.1145/307400.307435) [②]
   麦卡莱斯特在此提出 PAC-Bayes 界：对一族假设上的后验分布给出泛化保证，惩罚项由后验与先验之间的 KL 散度衡量。它是 PAC 界的一次精化，正文称其为第一种对策的「精化」即指此，常给出比经典 VC 界更紧的结果。
7. B. Pierce (2002).《Types and Programming Languages》. MIT Press. [Google Books](https://books.google.com/books?id=hPL6DwAAQBAJ) [②]
   皮尔斯这本教材系统讲解类型系统的理论与构造，核心是类型安全的「进展」与「保型」两条性质，以及它们如何被机械地检查。它正是正文那句「类型系统不证明程序全对，只证某一条性质、换来可判定可复核」的标准依据，是理解证书这一对策在软件中形态的入门书。
8. W. Howard (1980).「The Formulae-as-Types Notion of Construction」. 收于 J. Seldin & J. Hindley 编《To H. B. Curry: Essays on Combinatory Logic, Lambda Calculus and Formalism》, 479-490. Academic Press. [Google Books](https://books.google.com/books?id=r0SRQAAACAAJ) [②]
   霍华德这篇广为流传的文稿（写于 1969 年，1980 年正式发表）确立了「公式即类型、证明即程序」的对应：直觉主义逻辑的命题与类型一一对应，证明与项一一对应。它是柯里-霍华德对应的经典文本，把「检查一段程序的类型」与「检验一个证明」划上等号，正是证书这一对策的逻辑核心。
9. G. Necula (1997).「Proof-Carrying Code」. Conference Record of the 24th ACM SIGPLAN-SIGACT Symposium on Principles of Programming Languages (POPL), 106-119. doi:[10.1145/263699.263712](https://doi.org/10.1145/263699.263712) [②④]
   内库拉提出「携带证明的代码」：不受信的程序自带一张关于自身安全性的形式证明，宿主只需快速核验这张证书，而不必信任代码来源或重新推导。它把第 7 章那道验证不对称用到极致，是本章证书概念最纯粹的工程化身。
10. X. Leroy (2009).「Formal Verification of a Realistic Compiler」. Communications of the ACM, 52(7), 107-115. doi:[10.1145/1538788.1538814](https://doi.org/10.1145/1538788.1538814) [②③]
   勒罗伊报告了 CompCert 的成果：一个用 Coq 形式验证过的 C 编译器，其生成代码在语义上与源程序一致这件事，是被机器证明出来的。它表明「带可复核保证的真实软件」并非空想，是证书这一对策工业化的标志性案例。
11. L. de Moura & N. Bjørner (2008).「Z3: An Efficient SMT Solver」. Tools and Algorithms for the Construction and Analysis of Systems (TACAS), LNCS 4963, 337-340. Springer. doi:[10.1007/978-3-540-78800-3\_24](https://doi.org/10.1007/978-3-540-78800-3_24) [②④]
   这篇论文介绍了 Z3 这一高效的 SMT 求解器，它能判定带有算术、数组等理论的逻辑公式的可满足性，并广泛用于程序验证与符号执行。它把「自动产出可复核证书」做成了一件随手可用的工业工具，是证书这一对策在实践中得以铺开的引擎之一。
12. N. Higham (2002).《Accuracy and Stability of Numerical Algorithms》(2nd ed.). SIAM. doi:[10.1137/1.9780898718027](https://doi.org/10.1137/1.9780898718027) [②]
   希格姆这部权威著作系统讲述数值算法的误差分析，尤其是后向误差分析：与其问「答案偏离真值多少」，不如问「这个答案恰好是哪个被微扰问题的精确解」。它是正文「误差界」这一做法的标准参考，教人如何为浮点计算配上可信赖的保证。
13. R. Moore (1966).《Interval Analysis》. Prentice-Hall. [Google Books](https://books.google.com/books?id=csQ-AAAAIAAJ) [②]
   摩尔这本开创性著作确立了区间算术：让每个量带着一个保证包含真值的区间一起参与运算，输出的便不是一个可能骗人的数，而是一个有保证的范围。它把「交付一个界而非一个点」的思路给了数值计算，正是证书这一对策在该领域的化身。
14. C. Shannon (1948).「A Mathematical Theory of Communication」. Bell System Technical Journal, 27(3), 379-423; 27(4), 623-656. doi:[10.1002/j.1538-7305.1948.tb01338.x](https://doi.org/10.1002/j.1538-7305.1948.tb01338.x) [①②]
   香农这篇创立信息论的论文，用熵度量不确定性，并给出信源编码与信道容量的根本极限。它是「信息有代价、可被度量」这一观念的总源头，林德利的度量和正文的期望信息增益都建立在它之上。
15. J. Rissanen (1978).「Modeling by Shortest Data Description」. Automatica, 14(5), 465-471. doi:[10.1016/0005-1098(78)90005-5](https://doi.org/10.1016/0005-1098%2878%2990005-5) [②]
   里萨宁提出最小描述长度（MDL）原则：最好的模型，是能把数据连同模型自身一起编码得最短的那个。它把「压缩即理解」做成可操作的模型选择准则，与本章「压缩未知」的母题正相呼应，也是奥卡姆剃刀的一个信息论实现。
16. M. Li & P. Vitányi (2008).《An Introduction to Kolmogorov Complexity and Its Applications》(3rd ed.). Springer. doi:[10.1007/978-0-387-49820-1](https://doi.org/10.1007/978-0-387-49820-1) [②]
   这部标准教材系统讲述柯尔莫哥洛夫复杂度：一个对象的复杂度，等于能生成它的最短程序的长度。这是「压缩」的不可计算理想，与 MDL 那种可操作的近似相对照；它为本章压缩母题提供了理论上的天花板，说明最优压缩本身正是一种无法验证的极限。
17. W. Hoeffding (1963).「Probability Inequalities for Sums of Bounded Random Variables」. Journal of the American Statistical Association, 58(301), 13-30. doi:[10.1080/01621459.1963.10500830](https://doi.org/10.1080/01621459.1963.10500830) [②]
   霍夫丁在此给出有界随机变量之和偏离其均值的指数型概率上界。这个不等式是把「经验平均」与「真实期望」之间的差距压进一个置信界的基本工具，正文说它为泛化界提供了概率基础，即指此；证书这一对策的多数集中度论证都从它起步。
18. E. Candès, J. Romberg & T. Tao (2006).「Robust Uncertainty Principles: Exact Signal Reconstruction from Highly Incomplete Frequency Information」. IEEE Transactions on Information Theory, 52(2), 489-509. doi:[10.1109/tit.2005.862083](https://doi.org/10.1109/tit.2005.862083) [②]
   这篇压缩感知的奠基论文证明：只要信号足够稀疏，便能用远少于传统采样定理所要求的测量数，通过凸优化把它精确重建出来。它是「把查验花在刀刃上、用极少观测榨出全部信息」的一个数学典范，呼应本章压缩与最优筛查两条线索。
19. R. Fisher (1935).《The Design of Experiments》. Oliver and Boyd. [Google Books](https://books.google.com/books?id=7DIltAEACAAJ) [①③]
   费雪这本经典确立了现代实验设计的基本原则：随机化、重复、区组化，以及著名的「女士品茶」思想实验。它教人如何用最少的试验榨出最多可信的信息，是最优筛查这一对策在统计与科学中的源头读物。
20. G. Box, W. Hunter & J. Hunter (1978).《Statistics for Experimenters: An Introduction to Design, Data Analysis, and Model Building》. John Wiley & Sons. [Google Books](https://books.google.com/books?id=QaFqAAAAMAAJ) [③④]
   博克斯等人这本广受欢迎的实务著作，把实验设计、数据分析与模型构建讲给真正动手做实验的人，强调析因设计与序贯学习的迭代节奏。它把费雪的原则落到工程现场，是理解「如何把查验安排得最划算」的实践指南。
21. D. Lindley (1956).「On a Measure of the Information Provided by an Experiment」. The Annals of Mathematical Statistics, 27(4), 986-1005. doi:[10.1214/aoms/1177728069](https://doi.org/10.1214/aoms/1177728069) [②]
   林德利用信息论给出「一个实验提供多少信息」的度量，即先验与后验之间的期望信息增益。这正是正文那个最优筛查目标 $\arg\max_q I(\theta;y_q)$ 的理论原型，把「该做哪个实验」变成一个可最大化的量。
22. K. Chaloner & I. Verdinelli (1995).「Bayesian Experimental Design: A Review」. Statistical Science, 10(3), 273-304. doi:[10.1214/ss/1177009939](https://doi.org/10.1214/ss/1177009939) [②]
   这篇综述系统梳理了贝叶斯实验设计：以效用函数（常取期望信息增益）为目标，统一地导出各种最优设计准则。它把林德利的度量整合进一个完整框架，是读者快速掌握「期望信息增益最大化」这一筛查内核的入口。
23. A. Wald (1945).「Sequential Tests of Statistical Hypotheses」. The Annals of Mathematical Statistics, 16(2), 117-186. doi:[10.1214/aoms/1177731118](https://doi.org/10.1214/aoms/1177731118) [①②]
   瓦尔德提出序贯概率比检验：边收数据边判断，一旦证据足够强就停下来下结论，从而平均上比固定样本量的检验省得多。它把「要不要继续查」本身变成最优决策，是最优筛查里「边查边用」这一支的先声。
24. W. Thompson (1933).「On the Likelihood that One Unknown Probability Exceeds Another in View of the Evidence of Two Samples」. Biometrika, 25(3-4), 285-294. doi:[10.2307/2332286](https://doi.org/10.2307/2332286) [①②]
   汤普森在此提出后来以他命名的采样法：按「某个选项确实最优」的后验概率去随机选取它，自然地在探索与利用之间取得平衡。这是多臂老虎机问题最早的解法之一，至今仍是该问题里既简洁又强劲的策略。
25. H. Robbins (1952).「Some Aspects of the Sequential Design of Experiments」. Bulletin of the American Mathematical Society, 58(5), 527-535. doi:[10.1090/s0002-9904-1952-09620-8](https://doi.org/10.1090/s0002-9904-1952-09620-8) [①②]
   罗宾斯这篇论文把多臂老虎机问题正式确立为一个数学对象，并提出最早的序贯分配策略，奠定了「探索与利用如何权衡」这一研究方向。它是后来一整条老虎机文献的起点，本章关于多臂老虎机的讨论由此开端。
26. T. Lai & H. Robbins (1985).「Asymptotically Efficient Adaptive Allocation Rules」. Advances in Applied Mathematics, 6(1), 4-22. doi:[10.1016/0196-8858(85)90002-8](https://doi.org/10.1016/0196-8858%2885%2990002-8) [②]
   赖与罗宾斯证明了多臂老虎机的遗憾下界：任何合理策略的累积遗憾都至少随时间对数增长，并构造出达到这一下界的渐近最优分配规则。它确立了正文那个 $O(\ln T)$ 是无法逾越的极限，给整类问题划定了天花板。
27. P. Auer, N. Cesa-Bianchi & P. Fischer (2002).「Finite-time Analysis of the Multiarmed Bandit Problem」. Machine Learning, 47(2-3), 235-256. doi:[10.1023/a:1013689704352](https://doi.org/10.1023/a:1013689704352) [①②]
   这篇论文给出 UCB1 等基于「乐观面对不确定」的简单算法，并证明其在有限时间内（而非仅渐近）就有对数级的遗憾界。它把赖与罗宾斯的渐近结果落实为可直接使用、可分析的具体策略，是「置信上界」一类方法的标准引用。
28. H. Kushner (1964).「A New Method of Locating the Maximum Point of an Arbitrary Multipeak Curve in the Presence of Noise」. Journal of Basic Engineering, 86(1), 97-106. doi:[10.1115/1.3653121](https://doi.org/10.1115/1.3653121) [①②]
   库什纳这篇早期论文用概率模型刻画一条未知的带噪曲线，并据此选取下一个采样点去寻找极大值，是贝叶斯优化思想的雏形。它说明「该往哪里再测一次」可以被当作一个最优决策来处理，是最优筛查在全局优化里的先驱之作。
29. J. Mockus, V. Tiesis & A. Žilinskas (1978).「The Application of Bayesian Methods for Seeking the Extremum」. 收于 L. Dixon & G. Szegő 编《Towards Global Optimization 2》, 117-129. North-Holland. [Google Books](https://books.google.com/books?id=SUSrAAAAIAAJ) [②]
   莫库斯等人系统发展了贝叶斯全局优化，并提出「期望改进」这一采集函数：在概率模型下选取预计平均改进最大的点去评估。它把库什纳的直觉做成了一套通用方法，是今天贝叶斯优化的直接前身。
30. D. Jones, M. Schonlau & W. Welch (1998).「Efficient Global Optimization of Expensive Black-Box Functions」. Journal of Global Optimization, 13(4), 455-492. doi:[10.1023/a:1008306431147](https://doi.org/10.1023/a:1008306431147) [②④]
   这篇论文提出 EGO 算法，用高斯过程为昂贵的黑箱函数建代理模型，再以期望改进准则挑选下一个评估点，使评估次数大幅减少。它是把贝叶斯优化推广开来的标志性工作，但正文也提醒：它只是最优筛查这个方法族里的一支实现，而非全部。
31. C. Rasmussen & C. Williams (2006).《Gaussian Processes for Machine Learning》. MIT Press. doi:[10.7551/mitpress/3206.001.0001](https://doi.org/10.7551/mitpress/3206.001.0001) [②④]
   这本标准教材系统讲述高斯过程：一种对函数本身赋予先验、并能给出预测不确定性的非参数贝叶斯方法。它是贝叶斯优化所依赖的代理模型的理论底座，读者要理解「不确定性如何被建模并用于决定下一步查哪里」，此书是核心参考。
32. N. Srinivas, A. Krause, S. Kakade & M. Seeger (2010).「Gaussian Process Optimization in the Bandit Setting: No Regret and Experimental Design」. Proceedings of the 27th International Conference on Machine Learning (ICML), 1015-1022. [arXiv:0912.3995](https://arxiv.org/abs/0912.3995) [②]
   斯里尼瓦斯等人提出 GP-UCB 算法，把老虎机里的「置信上界」思路搬到高斯过程优化上，并为其遗憾给出可证的界。它把贝叶斯优化与老虎机理论缝在一起，正好示范了本章两端，证一个界与花掉查验，原本就是同一项任务的两面。
33. D. Cohn, Z. Ghahramani & M. Jordan (1996).「Active Learning with Statistical Models」. Journal of Artificial Intelligence Research, 4, 129-145. doi:[10.1613/jair.295](https://doi.org/10.1613/jair.295) [②④]
   科恩等人给出主动学习的统计框架：在统计模型下，挑选那个能最大程度降低模型方差（或预测不确定性）的样本去标注。它把「下一个该标注哪个最划算」变成可计算的准则，是主动学习作为最优筛查一支的代表性工作。
34. B. Settles (2009).《Active Learning Literature Survey》. Computer Sciences Technical Report 1648, University of Wisconsin-Madison. [链接](https://minds.wisconsin.edu/handle/1793/60660) [②④]
   塞特尔斯这份广为引用的综述系统整理了主动学习的各种查询策略，如不确定性采样、委员会查询、期望误差缩减等，并比较其适用场景。它是快速纵览「标注预算该怎么花」全貌的标准入口，把这一对策的各种实现摆在一起对照。
35. B. Miller, L. Fredriksen & B. So (1990).「An Empirical Study of the Reliability of UNIX Utilities」. Communications of the ACM, 33(12), 32-44. doi:[10.1145/96267.96279](https://doi.org/10.1145/96267.96279) [③④]
   米勒等人用随机生成的输入去喂各种 UNIX 工具，结果让相当一部分程序崩溃或挂死，这就是 fuzzing 的开创性实验。它说明「把算力砸向随机或可疑的输入去撞出故障」是一种廉价而有效的查验方式，是最优筛查在软件测试里的起点。
36. B. Shahriari, K. Swersky, Z. Wang, R. Adams & N. de Freitas (2016).「Taking the Human Out of the Loop: A Review of Bayesian Optimization」. Proceedings of the IEEE, 104(1), 148-175. doi:[10.1109/jproc.2015.2494218](https://doi.org/10.1109/jproc.2015.2494218) [②④]
   这篇综述全面梳理了基于高斯过程的贝叶斯优化：代理模型、采集函数及其在超参数调优等场景的应用。它是了解该方向现状的标准读物，但正文借它提醒读者，不要把「最优筛查」这一普遍姿势缩成「高斯过程」这一件工具。
