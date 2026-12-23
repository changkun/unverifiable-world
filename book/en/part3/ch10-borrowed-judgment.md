# Chapter 10: Borrowed Judgment

> **Thesis:** When you cannot verify something yourself, you can borrow the ability from outside. One way is to bring in a judge you trust (oracle in the loop). The other is to gather many judges who are unreliable one by one but independent of one another, and trust their agreement (redundancy / consensus).

Suppose you get a medical report you cannot read. You can show it to a specialist you trust. Or you can ask several doctors who do not know one another, and see whether they agree. The previous chapter reduced the unknown through your own checks. What is missing here is not information but the ability to judge, and that has to be borrowed. The specialist is the first move of this chapter: an outside source of answers, which this book calls an oracle. The several doctors are the second move, redundancy, and the agreement you trust is called consensus.

## The Oracle in the Loop: Bring In a Judge

The first move works like this: at the step you cannot verify, bring in an outside judge, and let it make the judgment you cannot make.

The plainest examples are the human in the loop from Chapter 5, the consultation with an expert, and the hard case passed up to a superior. Two examples from mathematics and computer science show the move most clearly.

The first is interactive theorem proving. It runs from de Bruijn's AUTOMATH of 1970<sup class="cite"><a href="#ref-1">1</a></sup> through Edinburgh LCF (Gordon, Milner, and Wadsworth, 1979<sup class="cite"><a href="#ref-2">2</a></sup>) to Coq (Bertot and Castéran, 2004<sup class="cite"><a href="#ref-3">3</a></sup>), which was renamed Rocq in 2025. The division of labor is always the same. The human supplies the idea of the proof, which is hard for a machine to find, and so acts as the oracle. The machine checks every step with complete rigor, which is what the previous chapter called checking a certificate. This matches the asymmetry from Chapter 7: finding is hard, checking is easy.

The second is more surprising: the interactive proof in computational complexity theory. A verifier with very little computing power faces a prover that is powerful but cannot be trusted. How can it get a reliable answer? By asking again and again, with random questions. Suppose you cannot tell red from green, and a friend says that of your two balls one is red and one is green. Hide them behind your back, toss a coin to decide whether to swap them, then show them again and ask whether you did. If the balls are really the same color, your friend can only guess. The chance of guessing right twenty times in a row is less than one in a million.

Goldwasser, Micali, and Rackoff in 1989<sup class="cite"><a href="#ref-6">6</a></sup> and Babai in 1985<sup class="cite"><a href="#ref-7">7</a></sup> turned this method into a mathematical theory. The verifier asks random questions that even it does not know in advance. A prover who lies will almost certainly be caught on one of them. In 1992 Shamir<sup class="cite"><a href="#ref-15">15</a></sup> proved a remarkable result, $\mathrm{IP}=\mathrm{PSPACE}$. On the left are the problems that a weak verifier can settle reliably by such questioning. On the right are all the problems that can be solved with a moderate amount of memory and no limit on time, an enormous class.

Later work brought the method closer to everyday computing. Blum and Kannan's "programs that check their work" of 1995<sup class="cite"><a href="#ref-17">17</a></sup> come with a cheap way to check each result. The "interactive proofs for muggles" of Goldwasser and colleagues in 2015<sup class="cite"><a href="#ref-19">19</a></sup> are named after the people without magic in *Harry Potter*. They let ordinary users check a result computed by a powerful server they cannot trust. So even an oracle that cannot be trusted can give reliable answers, provided you question it in the right way.

What these examples share is this: an outside judge gives you a reliability you could not reach on your own. The standard failure mode is just as plain: the oracle itself is unreliable or biased. And if you bring in someone else to verify the oracle, who verifies that person? The question has no end.

## Redundancy: Build Reliability from Many Unreliable Parts

The second move goes the other way. Instead of bringing in one trustworthy judge, it gathers many who are not trustworthy, and trusts their agreement.

The move rests on two results. In 1956 von Neumann<sup class="cite"><a href="#ref-4">4</a></sup> proved that components that make errors can be combined, with enough repetition and voting, into a computing device as reliable as you like. The condition is that each component fails with a probability below a certain limit, and independently of the others. Condorcet's jury theorem of 1785<sup class="cite"><a href="#ref-5">5</a></sup> gives the arithmetic. Suppose every judge is slightly better than chance (accuracy $p>\tfrac12$) and the judges are independent of one another. Then the larger their number $N$, the closer the probability $P_N$ that the majority is right comes to 1,

$$P_N\to 1\quad(N\to\infty).$$

For example, if each person is right only 60% of the time, a vote among a hundred and one people is right about 98% of the time.

Many fields use this move. In systems made of many computers it is called Byzantine fault tolerance: even if some machines break down or deliberately cause trouble, the others must agree on one result. The name comes from the "Byzantine generals problem" of Lamport and colleagues in 1982<sup class="cite"><a href="#ref-9">9</a></sup>, in which generals must agree on a joint action with traitors among them. Pease, Shostak, and Lamport had already given the classic result in 1980<sup class="cite"><a href="#ref-8">8</a></sup>. If the messages carry no unforgeable signatures, tolerating $f$ traitors takes a total $n$ that satisfies $n\ge 3f+1$. To guard against one traitor, then, you need at least four generals. Castro and Liskov's PBFT of 1999<sup class="cite"><a href="#ref-11">11</a></sup> turned this into a practical system. Fischer, Lynch, and Paterson<sup class="cite"><a href="#ref-10">10</a></sup> proved its limits in 1985. If messages can be delayed for any length of time and even one machine may stop, no algorithm without random choices can guarantee that agreement is eventually reached.

In machine learning it is called an ensemble. The methods discussed by Hansen and Salamon in 1990<sup class="cite"><a href="#ref-20">20</a></sup> and Dietterich in 2000<sup class="cite"><a href="#ref-22">22</a></sup>, and Breiman's random forest of 2001<sup class="cite"><a href="#ref-23">23</a></sup>, let a group of models vote. The result is often better than any single one of them. Among people it is called the "wisdom of crowds" (Surowiecki, 2004<sup class="cite"><a href="#ref-25">25</a></sup>). In 1906 a livestock show in the west of England held a contest: how much would an ox weigh once it was slaughtered and dressed? The competitors wrote down their guesses separately, and Galton later borrowed all the cards, of which 787 were valid. By the figures he published, the average guess was 1197 pounds and the actual weight 1198 pounds, almost exactly right. In 2014 Wallis<sup class="cite"><a href="#ref-30">30</a></sup> found in Galton's worksheets that the true weight was also 1197 pounds, and that 1198 was a copying error. In 2004 Hong and Page<sup class="cite"><a href="#ref-24">24</a></sup> used a mathematical model to argue that diversity can beat ability. Under suitable conditions, a random group of ordinary problem solvers who think differently can outperform a group of the most able ones. How to read this result is disputed. The mathematician Abigail Thompson argued in 2014<sup class="cite"><a href="#ref-31">31</a></sup> that their theorem does little more than restate its own assumptions and cannot be applied to real groups of people. Peer review and replicated experiments in science (Chapter 3) are this move too, and so is the second opinion in medicine. In engineering it is RAID, which stores data redundantly across several disks, and the quorum, where a decision counts only once enough machines confirm it.

But this move has one indispensable condition: independence. Numbers help only when the errors of the judgments are uncorrelated. Take the average. Let every judgment have variance $\sigma^2$ (variance measures how scattered the judgments are), and let $\bar X$ be the average of $N$ judgments. If they are independent, the variance of the average keeps falling as the number grows,

$$\mathrm{Var}(\bar X)=\frac{\sigma^2}{N}.$$

Now suppose any two judgments have a positive correlation $\rho$, where 0 means uncorrelated and 1 means moving completely together. Then the variance does not fall to zero. It stops at a lower limit set by the correlation, which this book calls the correlation floor,

$$\mathrm{Var}(\bar X)=\rho\,\sigma^2+\frac{(1-\rho)\,\sigma^2}{N}\ \xrightarrow{N\to\infty}\ \rho\,\sigma^2.$$

The figure below draws this formula. The horizontal axis is the number of judges $N$. The vertical axis is the normalized variance, that is, the variance of the average divided by the variance of a single judgment. Each solid line is for one fixed $\rho$ and falls as the number grows. The dashed horizontal line is the floor it cannot get below.

![The correlation floor of redundancy: once correlation is present, piling on more judges cannot get past it](../figures/f10-redundancy-floor.svg)

<figure class="uvw-viz" data-static="f10-redundancy-floor" role="group" aria-label="The correlation floor of redundancy, interactive">
<div class="uvw-live" hidden>
  <div class="uvw-plot">
    <svg viewBox="0 0 640 380" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <g class="uvw-axes" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.35">
        <line x1="70" y1="330" x2="610" y2="330"></line>
        <line x1="70" y1="45" x2="70" y2="330"></line>
      </g>
      <line class="uvw-floor" x1="70" x2="610" stroke-width="1.6" stroke-dasharray="6 5"></line>
      <text class="uvw-floorlab" x="600" text-anchor="end">floor ρ</text>
      <path class="uvw-curve" fill="none" stroke-width="2.6"></path>
      <line class="uvw-cursor" y1="45" y2="330" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.55"></line>
      <circle class="uvw-dot" r="5"></circle>
      <text class="uvw-ylab-top" x="64" y="49" text-anchor="end">1</text>
      <text class="uvw-ylab-bot" x="64" y="334" text-anchor="end">0</text>
      <text class="uvw-ylab" x="24" y="190" text-anchor="middle" transform="rotate(-90 24 190)">normalized variance V</text>
      <text class="uvw-xlab" x="340" y="366" text-anchor="middle">number of judges N →</text>
    </svg>
  </div>
  <div class="uvw-controls">
    <label>correlation ρ
      <input class="uvw-rho" type="range" min="0" max="1" value="0.1" step="0.01">
      <b class="uvw-v-rho">0.10</b>
    </label>
    <label>number of judges N
      <input class="uvw-n" type="range" min="1" max="200" value="20" step="1">
      <b class="uvw-v-n">20</b>
    </label>
    <div class="uvw-readout">
      <span class="uvw-chip uvw-chip-var">normalized variance V <b class="uvw-v-var">–</b></span>
      <span class="uvw-chip uvw-chip-eff">effective independent judges <b class="uvw-v-eff">–</b></span>
    </div>
    <p class="uvw-note"></p>
  </div>
</div>
</figure>
<style>
.uvw-viz{margin:1.6em 0;padding:0}
.uvw-viz .uvw-live{border:1px solid var(--line,#e5e7eb);border-radius:10px;padding:14px 16px 18px;background:var(--paper,#fff)}
.uvw-viz svg{width:100%;height:auto;color:var(--ink,#1a1a1a);display:block}
.uvw-viz .uvw-curve{stroke:#6366f1}
.uvw-viz .uvw-floor{stroke:#d97706}
.uvw-viz .uvw-floorlab{fill:#d97706;font-size:12px}
.uvw-viz .uvw-dot{fill:#a855f7}
.uvw-viz .uvw-ylab,.uvw-viz .uvw-xlab,.uvw-viz .uvw-ylab-top,.uvw-viz .uvw-ylab-bot{fill:var(--muted,#6b7280);font-size:13px}
.uvw-viz .uvw-ylab-top,.uvw-viz .uvw-ylab-bot{font-size:12px}
.uvw-viz .uvw-controls{margin-top:10px}
.uvw-viz .uvw-controls label{display:flex;align-items:center;gap:10px;font-size:14px;color:var(--muted,#6b7280);margin-top:6px}
.uvw-viz .uvw-controls label b{font-variant-numeric:tabular-nums;color:var(--ink,#1a1a1a);min-width:2.6em;text-align:right}
.uvw-viz .uvw-rho{flex:1;accent-color:#d97706}
.uvw-viz .uvw-n{flex:1;accent-color:#6366f1}
.uvw-viz .uvw-readout{display:flex;flex-wrap:wrap;gap:8px 14px;margin-top:12px;font-size:14px}
.uvw-viz .uvw-chip b{font-variant-numeric:tabular-nums}
.uvw-viz .uvw-chip-var b{color:#6366f1}
.uvw-viz .uvw-chip-eff b{color:#10b981}
.uvw-viz .uvw-note{margin:12px 0 0;font-size:13.5px;color:var(--muted,#6b7280);min-height:2.4em;line-height:1.6}
</style>
<script>
(function(){
  var root=document.currentScript.previousElementSibling;
  while(root&&!(root.classList&&root.classList.contains('uvw-viz')))root=root.previousElementSibling;
  if(!root)return;
  var live=root.querySelector('.uvw-live');if(!live)return;
  var key=root.getAttribute('data-static');
  if(key){var imgs=document.querySelectorAll('img[src*="'+key+'"]');for(var i=0;i<imgs.length;i++){var p=imgs[i].closest('p')||imgs[i];p.style.display='none';}}
  live.hidden=false;
  var rhoS=root.querySelector('.uvw-rho'),nS=root.querySelector('.uvw-n');
  var curve=root.querySelector('.uvw-curve'),floor=root.querySelector('.uvw-floor'),floorLab=root.querySelector('.uvw-floorlab');
  var dot=root.querySelector('.uvw-dot'),cur=root.querySelector('.uvw-cursor');
  var vRho=root.querySelector('.uvw-v-rho'),vN=root.querySelector('.uvw-v-n');
  var vVar=root.querySelector('.uvw-v-var'),vEff=root.querySelector('.uvw-v-eff'),note=root.querySelector('.uvw-note');
  var X0=70,X1=610,Y0=330,Y1=45,Nmin=1,Nmax=200;
  function sx(n){return X0+(X1-X0)*(n-Nmin)/(Nmax-Nmin);}
  function sy(v){return Y0+(Y1-Y0)*v;}
  function V(n,r){return r+(1-r)/n;}
  function build(r){var d='';for(var i=0;i<=400;i++){var n=Nmin+(Nmax-Nmin)*i/400;d+=(i?'L':'M')+sx(n).toFixed(1)+' '+sy(V(n,r)).toFixed(1)+' ';}return d;}
  function upd(){
    var r=+rhoS.value,n=Math.round(+nS.value);
    vRho.textContent=r.toFixed(2);vN.textContent=n;
    curve.setAttribute('d',build(r));
    var fy=sy(r);
    floor.setAttribute('y1',fy);floor.setAttribute('y2',fy);
    floorLab.setAttribute('y',(fy-6).toFixed(1));floorLab.textContent='floor ρ = '+r.toFixed(2);
    var v=V(n,r);
    dot.setAttribute('cx',sx(n));dot.setAttribute('cy',sy(v));
    cur.setAttribute('x1',sx(n));cur.setAttribute('x2',sx(n));
    var eff=n/(1+(n-1)*r);
    vVar.textContent=v.toFixed(3);
    vEff.textContent=eff.toFixed(1);
    if(r<0.02)note.textContent='The judgments are almost uncorrelated, so adding judges keeps lowering the variance. Redundancy is still doing real work.';
    else note.textContent='The judgments are correlated, so the variance cannot fall below the floor ρ. No matter how many judges you add, they are never worth more than 1/ρ ≈ '+(1/r).toFixed(1)+' independent ones.';
  }
  rhoS.addEventListener('input',upd);nS.addEventListener('input',upd);upd();
})();
</script>

So once the judgments are correlated, adding judges can no longer make the result as reliable as you like. A famous 1986 experiment by Knight and Leveson<sup class="cite"><a href="#ref-13">13</a></sup> tested the assumption of independence. Twenty-seven students independently wrote twenty-seven programs from the same specification, and the programs then went through a million tests. The expectation was that their errors would be uncorrelated. Each program on its own turned out to be very reliable. But the tests in which two or more programs failed together were far more numerous than expected. Eckhardt and Lee<sup class="cite"><a href="#ref-12">12</a></sup> had explained the reason in theory the year before. Some inputs are harder to get right than others. Even programs written separately will tend to fail together on those inputs.

The same floor shows up when a group keeps quiet about disagreements for the sake of unity (groupthink), or when several models are trained on the same flawed data. It shows up when several components fail together from a single cause (common-mode failure). This is the standard failure mode of redundancy: believing in independence where there is actually correlation.

## How These Two Moves Meet

Whether you bring in one oracle or combine many independent judgments, you borrow a power of judgment you do not have yourself. Their failure modes mirror each other. The single oracle may be wrong, and the many judgments may be secretly correlated.

One episode in the history of mathematics ties these two moves to the certificate of the previous chapter. The four color theorem says that any flat map can be colored with four colors so that neighboring regions always differ. Appel and Haken's 1977 proof<sup class="cite"><a href="#ref-26">26</a></sup> relied on a computer to check a great many cases, too many for any person to recheck. It stayed controversial for a long time, because to accept it was to trust an oracle. Later, in 2008, Gonthier<sup class="cite"><a href="#ref-27">27</a></sup> described a formal proof that a machine can check step by step. Hales's team<sup class="cite"><a href="#ref-28">28</a></sup> did the same for the Kepler conjecture, which asks how to pack equal spheres in the least space. Both turned "trusting an oracle" into "checking a certificate."

MacKenzie's *Mechanizing Proof*<sup class="cite"><a href="#ref-29">29</a></sup> tells how this trust moves among people, machines, and social processes. DeMillo and colleagues<sup class="cite"><a href="#ref-14">14</a></sup> argue that a proof is at bottom a social process. On that view, mathematics is credible because many people check it again and again, which is the redundancy of human judgment.

One thing should be clear. Up to this point, the four moves of this chapter and the previous one are all after the same thing: finding out whether something is right or wrong. The two moves of the next chapter go further. They no longer insist on that.

---

## References

> Waypoints: 1. historical scientific judgment; 2. theoretically studied material; 3. how science progresses; 4. how to live in an unverifiable world. This section was checked source by source.

1. N. G. de Bruijn (1970). "The mathematical language AUTOMATH, its usage, and some of its extensions." In *Symposium on Automatic Demonstration*. Springer (Lecture Notes in Mathematics 125), pp. 29-61. doi:[10.1007/bfb0060623](https://doi.org/10.1007/bfb0060623) [2]
   De Bruijn introduced AUTOMATH, one of the earliest formal languages able to let an entire body of mathematics be checked step by step by a machine, with the human writing the proof and the machine verifying that it is sound. It is the earliest engineered specimen of this chapter's "oracle in the loop": the human supplies the idea, the machine does nothing but scrupulously check, and the reader can see in it the source of the division of labor between "finding" and "verifying."
2. M. Gordon, R. Milner, C. Wadsworth (1979). *Edinburgh LCF: A Mechanized Logic of Computation*. Springer (Lecture Notes in Computer Science 78). doi:[10.1007/3-540-09724-4](https://doi.org/10.1007/3-540-09724-4) [2]
   This book proposed the LCF interactive proof system, whose design has been deeply influential: a small trusted kernel guarantees the reliability of every inference step, and no number of proof tactics can ever get around it. It supplies the classic paradigm for this chapter's account of "certificate checking," and the reader can see how the "trusted checker" is contracted into a part as small and as reliable as possible.
3. Y. Bertot, P. Castéran (2004). *Interactive Theorem Proving and Program Development. Coq'Art: The Calculus of Inductive Constructions*. Springer (Texts in Theoretical Computer Science, EATCS Series). doi:[10.1007/978-3-662-07964-5](https://doi.org/10.1007/978-3-662-07964-5) [2]
   This is the authoritative tutorial for the Coq proof assistant, explaining systematically how to construct and machine-check proofs interactively atop the calculus of inductive constructions. It carries the tradition represented by the previous two entries into contemporary practice and is the tool foundation for this chapter's later formalization work on the four color theorem and the Kepler conjecture; the reader who wants to understand "human gives the idea, machine verifies every step" hands-on can start here.
4. J. von Neumann (1956). "Probabilistic Logics and the Synthesis of Reliable Organisms from Unreliable Components." In C. E. Shannon and J. McCarthy, eds., *Automata Studies* (Annals of Mathematics Studies 34). Princeton University Press, pp. 43-98. doi:[10.1515/9781400882618-003](https://doi.org/10.1515/9781400882618-003) [2]
   Von Neumann here proves that one can assemble computation of arbitrarily reliable performance out of components that are themselves error-prone, by stacking redundancy and majority voting, provided the error rate of the components stays below a certain limit. This is one cornerstone of this chapter's "redundancy" move, supplying the earliest rigorous argument for "synthesizing reliability from many unreliable parts," and the reader should read its core idea of how redundancy drives down the error rate.
5. Marquis de Condorcet (1785). *Essai sur l'application de l'analyse à la probabilité des décisions rendues à la pluralité des voix*. Imprimerie Royale, Paris. [Google Books](https://books.google.com/books?id=Mdb00-cUlXwC) [2][4]
   In this work on voting, Condorcet gives the famous jury theorem: if every judge is slightly better than chance and they are independent of one another, the probability that the majority vote is correct tends toward certainty as numbers grow. It supplies the arithmetic skeleton of this chapter's redundancy move and also plants its weak point in advance; the reader should note the theorem's dependence on the premise of "independence."
6. S. Goldwasser, S. Micali, C. Rackoff (1989). "The Knowledge Complexity of Interactive Proof Systems." *SIAM Journal on Computing*, 18(1), pp. 186-208. doi:[10.1137/0218012](https://doi.org/10.1137/0218012) [2]
   This paper founded the theoretical framework of interactive and zero-knowledge proofs: a verifier of limited computational power, through repeated interrogation plus random challenge, can wring a reliable verdict out of an untrustworthy prover. It is the purest mathematical source of this chapter's "interrogating an untrustworthy oracle," and the reader should read how it uses randomness to force out a truthful answer.
7. L. Babai (1985). "Trading Group Theory for Randomness." In *Proceedings of the 17th Annual ACM Symposium on Theory of Computing (STOC)*, pp. 421-429. doi:[10.1145/22145.22192](https://doi.org/10.1145/22145.22192) [2]
   Babai here independently proposed the Arthur-Merlin class of interactive proofs with randomness, staking out the same theoretical territory at almost the same moment as the previous entry. It reinforces this chapter's central idea: the random challenge is the key weapon by which a weak verifier subdues a strong and untrustworthy prover, and the reader can read it alongside the previous entry for the complementary perspective.
8. M. Pease, R. Shostak, L. Lamport (1980). "Reaching Agreement in the Presence of Faults." *Journal of the ACM*, 27(2), pp. 228-234. doi:[10.1145/322186.322188](https://doi.org/10.1145/322186.322188) [2]
   This paper first rigorously characterized how to reach consensus when some nodes may behave arbitrarily maliciously, giving the famous threshold: to tolerate $f$ traitors, the number of nodes must satisfy $n\ge 3f+1$. It is the source of this chapter's redundancy move in its adversarial version within distributed systems, and the reader should read the impossibility argument behind this threshold.
9. L. Lamport, R. Shostak, M. Pease (1982). "The Byzantine Generals Problem." *ACM Transactions on Programming Languages and Systems*, 4(3), pp. 382-401. doi:[10.1145/357172.357176](https://doi.org/10.1145/357172.357176) [2]
   This paper used the famous "Byzantine generals" metaphor to recast the result of the previous entry as a parable, and from then on "Byzantine fault tolerance" became the common name for adversarial consensus. It is the signature text for this chapter's idea of seeking agreement from many mutually distrustful judges, and the reader can read how it dresses an abstract threshold in an intuitively clear story.
10. M. J. Fischer, N. A. Lynch, M. S. Paterson (1985). "Impossibility of Distributed Consensus with One Faulty Process." *Journal of the ACM*, 32(2), pp. 374-382. doi:[10.1145/3149.214121](https://doi.org/10.1145/3149.214121) [2]
   This famous FLP impossibility theorem proves that in a fully asynchronous system, even if only one process may crash, there exists no deterministic consensus algorithm guaranteed to terminate. It marks out the boundary for this chapter's redundancy move, and the reader should read how it shows that consensus is not unconditionally available, thereby understanding why later practical systems must rely on extra assumptions to get around it.
11. M. Castro, B. Liskov (1999). "Practical Byzantine Fault Tolerance." In *Proceedings of the 3rd USENIX Symposium on Operating Systems Design and Implementation (OSDI)*, pp. 173-186. [link](https://www.usenix.org/conference/osdi-99/practical-byzantine-fault-tolerance) [2]
   The PBFT algorithm proposed in this paper was the first to turn Byzantine fault tolerance from theory into a system that runs in a real asynchronous network with acceptable performance. It is the key step by which this chapter's redundancy move descended from paper to engineering, and the reader can read how it kept the $n\ge 3f+1$ threshold while squeezing the overhead into a practical range, and can also recognize the direct precursor of later blockchain consensus.
12. D. E. Eckhardt, L. D. Lee (1985). "A Theoretical Basis for the Analysis of Multiversion Software Subject to Coincident Errors." *IEEE Transactions on Software Engineering*, SE-11(12), pp. 1511-1517. doi:[10.1109/tse.1985.231895](https://doi.org/10.1109/tse.1985.231895) [2]
   This paper argued theoretically that multiversion software, even when developed independently by different people, need not have independent errors: facing the same hard point, different versions tend to fail together, making the gain from redundancy far lower than the independence assumption would predict. It supplies a theoretical prediction of this chapter's "correlation floor" ahead of the experiment, and the reader should read how it characterizes common-cause error.
13. J. C. Knight, N. G. Leveson (1986). "An Experimental Evaluation of the Assumption of Independence in Multiversion Programming." *IEEE Transactions on Software Engineering*, SE-12(1), pp. 96-109. doi:[10.1109/tse.1986.6312924](https://doi.org/10.1109/tse.1986.6312924) [2]
   This is the famous experiment: many programmers were set to write programs independently to the same specification, expecting the errors to be mutually uncorrelated, but several programs were found to fail together on the same test far more often than expected, and the independence assumption was refuted by experience. It supplies the empirical confirmation of the theoretical prediction of the previous entry, and is the most persuasive instance of this chapter's failure mode of "believing in independence where in truth there is correlation."
14. R. A. De Millo, R. J. Lipton, A. J. Perlis (1979). "Social Processes and Proofs of Theorems and Programs." *Communications of the ACM*, 22(5), pp. 271-280. doi:[10.1145/359104.359106](https://doi.org/10.1145/359104.359106) [3][4]
   This famous and controversial paper argues that what makes a mathematical proof credible is not the mechanical correctness of formal derivation but the social process by which the mathematical community repeatedly tests, propagates, and accepts it, and on this basis it questions the prospects of formal program verification. It supports this chapter's view that credibility is in the end placed on the redundancy of human judgment, and the reader should read its argument that a proof is, at bottom, a social process.
15. A. Shamir (1992). "IP = PSPACE." *Journal of the ACM*, 39(4), pp. 869-877. doi:[10.1145/146585.146609](https://doi.org/10.1145/146585.146609) [2]
   Shamir proved how astonishing the power of interactive proof is: by interrogating an untrustworthy prover alone, a weak verifier can reliably adjudicate the whole of PSPACE, an enormous class of problems, that is, $\mathrm{IP}=\mathrm{PSPACE}$. It is the most forceful mathematical footnote to this chapter's "borrowed judgment," and the reader should read how it delimits the ceiling reachable by "cleverly interrogating an oracle."
16. C. Lund, L. Fortnow, H. Karloff, N. Nisan (1992). "Algebraic Methods for Interactive Proof Systems." *Journal of the ACM*, 39(4), pp. 859-868. doi:[10.1145/146585.146605](https://doi.org/10.1145/146585.146605) [2]
   This paper introduced the algebraic method of arithmetizing Boolean formulas and then checking them with polynomials, and it was precisely this technical groundwork that led directly to the proof of $\mathrm{IP}=\mathrm{PSPACE}$ in the previous entry. It reveals the concrete mechanism of "clever interrogation": translating the verification problem into an algebraic identity that can be spot-checked at random. It stands as further reading around this chapter's lineage, and the reader can follow it into this set of techniques.
17. M. Blum, S. Kannan (1995). "Designing Programs That Check Their Work." *Journal of the ACM*, 42(1), pp. 269-291. doi:[10.1145/200836.200880](https://doi.org/10.1145/200836.200880) [2]
   This paper proposed the idea of the "program checker": let a program, when it gives a result, carry an independent and cheap checking routine that verifies whether this particular output is correct, without trusting the program itself. It brings the spirit of interactive proof to everyday computation, and for this chapter it is the model of the idea of "not trusting the producer, only checking its product"; the reader should read the construction of its checker.
18. S. Arora, C. Lund, R. Motwani, M. Sudan, M. Szegedy (1998). "Proof Verification and the Hardness of Approximation Problems." *Journal of the ACM*, 45(3), pp. 501-555. doi:[10.1145/278298.278306](https://doi.org/10.1145/278298.278306) [2]
   This is one of the core papers of the famous PCP theorem: any proof can be rewritten into a special format such that the verifier need only randomly spot-check a constant number of bits in it to judge its truth or falsity with high confidence. It pushes "spot-checking is enough" to the extreme and is the theoretical pinnacle of "how a weak verifier can efficiently check an enormous proof," a natural piece of further reading around this chapter; the reader should read the astonishing conclusion of its probabilistically checkable proofs.
19. S. Goldwasser, Y. T. Kalai, G. N. Rothblum (2015). "Delegating Computation: Interactive Proofs for Muggles." *Journal of the ACM*, 62(4), Article 27. doi:[10.1145/2699436](https://doi.org/10.1145/2699436) [2][4]
   This paper makes interactive proof genuinely serve "mortals": a user of limited computational power outsources a computation to a powerful but untrustworthy server, then checks whether the result is correct at a cost far smaller than recomputing it. It is where this chapter's ideas land in the age of cloud computing, and the reader should read how it turns "delegating computation for the weak, verifiably" into a practically feasible protocol.
20. L. K. Hansen, P. Salamon (1990). "Neural Network Ensembles." *IEEE Transactions on Pattern Analysis and Machine Intelligence*, 12(10), pp. 993-1001. doi:[10.1109/34.58871](https://doi.org/10.1109/34.58871) [2]
   This paper showed, relatively early, that combining several independently trained neural networks to vote can give an overall accuracy significantly higher than any single network. It is the beginning of this chapter's redundancy move within machine learning, and the reader should read how it carries "majority voting lowers error" from logic circuits over to learning models, and again lands on the dependence on decorrelating member errors.
21. A. Krogh, J. Vedelsby (1995). "Neural Network Ensembles, Cross Validation, and Active Learning." In *Advances in Neural Information Processing Systems 7*. MIT Press, pp. 231-238. [link](https://proceedings.neurips.cc/paper/1994/hash/b8c37e33defde51cf91e1e03e51657da-Abstract.html) [2]
   This paper gives the classic decomposition of ensemble error: the overall error of the ensemble equals the average error of the members minus the disagreement among the members. It gives a machine-learning version of the precise "correlation floor" formula that chimes with this chapter, and the reader should read how it shows mathematically that the more diverse the members are, the more each errs in its own way, the more the ensemble is worth.
22. T. G. Dietterich (2000). "Ensemble Methods in Machine Learning." In *Multiple Classifier Systems (MCS 2000)*. Springer (Lecture Notes in Computer Science 1857), pp. 1-15. doi:[10.1007/3-540-45014-9\_1](https://doi.org/10.1007/3-540-45014-9_1) [2]
   This is a widely influential survey that sorts out why ensemble methods work and explains it from three angles: statistical, computational, and representational. It is a convenient entry point for the reader to survey the whole landscape of this chapter's redundancy move within machine learning, gathering the scattered techniques of voting, bagging, and boosting under one framework to be understood together.
23. L. Breiman (2001). "Random Forests." *Machine Learning*, 45(1), pp. 5-32. doi:[10.1023/a:1010933404324](https://doi.org/10.1023/a:1010933404324) [2]
   Breiman's random forest cultivates a crowd of mutually decorrelated decision trees through double randomization over samples and features, then votes to synthesize a powerful and robust predictor. It is one of the most successful practical specimens of the redundancy move, and its significance for this chapter is that its whole power comes precisely from deliberately manufactured independence; the reader can read how it actively drives down the correlation among members.
24. L. Hong, S. E. Page (2004). "Groups of Diverse Problem Solvers Can Outperform Groups of High-Ability Problem Solvers." *Proceedings of the National Academy of Sciences*, 101(46), pp. 16385-16389. doi:[10.1073/pnas.0403723101](https://doi.org/10.1073/pnas.0403723101) [2][3][4]
   Hong and Page argue, by way of a formal model, that under suitable conditions a group made up of diverse ordinary problem solvers can beat a group of homogeneous experts, because the difference in perspective that diversity brings is itself a resource. It generalizes this chapter's intuition that "independence and diversity are the heart of redundancy" to human groups, and the reader should read its thesis of "diversity beats ability" and its boundaries.
25. J. Surowiecki (2004). *The Wisdom of Crowds: Why the Many Are Smarter Than the Few and How Collective Wisdom Shapes Business, Economies, Societies, and Nations*. Doubleday. [Google Books](https://books.google.com/books?id=hHUsHOHqVzEC) [3][4]
   This widely circulated book by Surowiecki argues that under conditions of diversity, independence, decentralization, and a proper aggregation mechanism, the collective judgment of a crowd often beats that of an individual expert, and he repeatedly stresses that once independence is lost and convergence sets in, the crowd turns stupid. It brings this chapter's redundancy move to the everyday and social level, and the reader should read its repeated insistence on "the preconditions under which the wisdom of crowds holds."
26. K. Appel, W. Haken (1977). "Every Planar Map Is Four Colorable. Part I: Discharging." *Illinois Journal of Mathematics*, 21(3), pp. 429-490. doi:[10.1215/ijm/1256049011](https://doi.org/10.1215/ijm/1256049011) [1][3]
   This is the proof of the four color theorem, the first major mathematical proof in history to depend essentially on computer exhaustion of a great many cases, and for that reason it set off a long-running argument over "whether one can trust a machine conclusion that no human hand can check case by case." For this chapter it is the signature case of "trusting an oracle" and its cost, and the reader should read how this argument forced out the demand for a machine-checkable certificate.
27. G. Gonthier (2008). "Formal Proof: The Four-Color Theorem." *Notices of the American Mathematical Society*, 55(11), pp. 1382-1393. [link](https://www.ams.org/notices/200811/tx081101382p.pdf) [2][3]
   Gonthier used Coq to redo the four color theorem as a fully formalized proof that can be checked step by step by machine, thereby converting the "please trust the computer" predicament of the previous entry into "checking a certificate." It is a key point of contrast for this chapter, and the reader should read how it demonstrates that demoting the output of an untrustworthy oracle to an independently verifiable certificate dissolves the controversy along with it.
28. T. Hales et al. (2017). "A Formal Proof of the Kepler Conjecture." *Forum of Mathematics, Pi*, 5, article e2. doi:[10.1017/fmp.2017.1](https://doi.org/10.1017/fmp.2017.1) [2][3]
   Hales's team, after many years, used formal proof systems to machine-check the much-disputed proof of the Kepler conjecture all the way through, settling doubts that even peer review could not fully guarantee. It belongs to the same lineage as the previous entry, and its significance for this chapter is to confirm once more that when a proof grows too large for human checking, shifting trust from the oracle to a checkable certificate is the way back to certainty.
29. D. MacKenzie (2001). *Mechanizing Proof: Computing, Risk, and Trust*. MIT Press. doi:[10.7551/mitpress/4529.001.0001](https://doi.org/10.7551/mitpress/4529.001.0001) [1][3][4]
   This work of sociological history by MacKenzie tracks the rise of computer proof and formal verification, examining how "proof" and "certainty" are repeatedly defined and shifted among mathematicians, machines, and social processes. It supplies this chapter with a connecting perspective, placing oracle, certificate, and redundancy alike within a larger narrative of how trust is established and ceded, and the reader should read its examination of "how mechanized proof changed what we trust."
30. K. F. Wallis (2014). "Revisiting Francis Galton's Forecasting Competition." *Statistical Science*, 29(3), pp. 420-424. doi:[10.1214/14-STS468](https://doi.org/10.1214/14-STS468) [1]
   Wallis checked Galton's worksheets and the letter from the organiser of the contest, and corrected several small errors in the 1907 article: the true weight of the ox was 1197 pounds, and the median guess was 1208 pounds. After the correction, the average of the 787 guesses equals the true weight. This chapter takes the true weight from this article.
31. A. Thompson (2014). "Does Diversity Trump Ability? An Example of the Misuse of Mathematics in the Social Sciences." *Notices of the American Mathematical Society*, 61(9), pp. 1024-1030. doi:[10.1090/noti1163](https://doi.org/10.1090/noti1163) [2][3]
   Thompson examines Hong and Page's theorem and computer simulation step by step. She points out that the theorem lacks a necessary assumption, that it says little new once this is added, and that the simulation does not meet the theorem's conditions. Others disagree with her: Singer, for example, defended the diversity reading in *Philosophy of Science* in 2019. It is best read side by side with entry 24.
