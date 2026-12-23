# Chapter 11: Swap the Problem

> **Thesis:** When you cannot verify what you really want to know, you can answer a different question. One way is to change the object. Find a stand-in that you can check and solve, and work on that (proxy substitution). The other way is to change the form of the answer. Stop demanding a verdict of right or wrong, and act on a probability that matches how often things actually happen (calibration).

You cannot see directly whether a student has understood something, so you set a test and look at the score. You cannot verify today whether it will rain tomorrow, so the forecast says "70 percent." The moves of the last two chapters still went after the truth about the object, by reducing what is uncertain about it or by borrowing someone else's judgment. The two moves of this chapter let that goal go and answer a different question. Proxy substitution, like the test, changes what you verify. Calibration, like the forecast, changes what the verdict looks like.

## Proxy Substitution: Change What You Verify

Here is the first move in general form. When you cannot measure the true target, find a proxy, a stand-in that you can check and that is good enough for the purpose. Then verify or optimize the proxy.

Versions of this move have turned up in almost every earlier chapter. Mathematicians put an equivalent statement in place of a theorem (Chapter 7). Software engineers use tests in place of correctness, and scores on a standard set of tasks (a benchmark) in place of capability. Organizations use key performance indicators (KPIs) in place of health and GDP in place of welfare (Chapter 8). Machine learning uses a reward model, a model trained to score answers, in place of people's true preferences (the RLHF of Chapter 5). Human intuition does it too. In 2002 Kahneman and Frederick<sup class="cite"><a href="#ref-32">32</a></sup> called this "attribute substitution." When the attribute to be judged is hard to assess, people often put an easier one in its place without noticing. As a method, too, the move has forerunners. Pólya advised anyone stuck on a problem to turn first to a related, easier one<sup class="cite"><a href="#ref-30">30</a></sup>. Simon proposed satisficing<sup class="cite"><a href="#ref-31">31</a></sup>: do not look for the best option, and stop at one that is good enough.

This move can fail in two opposite ways, and Chapters 7 and 8 each showed one of them. Two things decide how good a proxy is. Is it faithful: does it really point at the original target? Is it easier: can it really be handled more easily than the original problem? These are the two axes of the figure below, with more faithful higher up and easier further right:

![The two opposite ways proxy substitution fails: faithful × easier](../figures/f07-proxy-2x2.svg)

Mathematicians fail in the upper left. An equivalent rewriting is perfectly faithful but not one bit easier to solve. It only states the same difficulty in other words. Organizations fail in the lower right. The metric is easy to measure, but once it is treated as a target and optimized, it no longer reflects the true target.

Why does a metric stop reflecting the true target once it is optimized? The link between the two was observed under existing conditions. Optimization pushes the system toward extremes that have not occurred before, where the two may no longer agree. Students who usually score well mostly understand more. But a school that pursues scores alone will start drilling for the test, and scores can rise without any gain in understanding.

Social scientists saw this long ago. Goodhart, writing about monetary policy in 1975<sup class="cite"><a href="#ref-1">1</a></sup>, observed that a statistical regularity tends to break down once it is used for control. In 1997 Strathern<sup class="cite"><a href="#ref-5">5</a></sup> gave the version now widely quoted: when a measure becomes a target, it ceases to be a good measure. Campbell made the same observation in 1979<sup class="cite"><a href="#ref-3">3</a></sup> about social indicators used in decisions. Lucas pointed out in 1976<sup class="cite"><a href="#ref-6">6</a></sup> that an economic relation estimated from past data stops being reliable once policy is based on it. People adjust their expectations and behavior to the policy. All of them describe the same mechanism: the relation held under the old conditions, and acting on it changes the conditions. Espeland and Sauder's idea of reactivity<sup class="cite"><a href="#ref-7">7</a></sup> goes one step further: a metric does not just distort, it reshapes the thing it measures.

The same mechanism appears again in machine learning, where it can be measured. In 2016 Amodei and colleagues<sup class="cite"><a href="#ref-10">10</a></sup> named reward hacking as a concrete research problem. An agent, a program that acts on its own, exploits flaws in its reward and scores high without doing what people wanted. Experiments by Pan and colleagues in 2022<sup class="cite"><a href="#ref-12">12</a></sup> found that more capable agents are often better at exploiting the proxy reward. Past some threshold of capability, the true return sometimes falls sharply. Skalse and colleagues proved in 2022<sup class="cite"><a href="#ref-13">13</a></sup> that this can hardly be avoided if there is no limit on how the agent may behave. Any proxy reward that scores different behavior differently can then be hacked, unless it ranks every way of behaving exactly as the true target does. In 2023 Gao and colleagues<sup class="cite"><a href="#ref-14">14</a></sup> measured the curve of this overoptimization. The proxy score keeps rising while the true score rises and then falls, and the curve varies regularly with the size of the reward model (a scaling law). In their experiments the "true" score came from another reward model that stood in for human judges.

So a good proxy has to avoid both failures at once, staying faithful while becoming easier. Very few proxies manage both, and the hard part of this move is finding one.

## Calibration: Change What the Verdict Looks Like

The second move leaves the object alone and changes the form of the verdict. It stops demanding a ruling of "true" or "false." Instead, it gives a calibrated probability, acts on it, and accepts a bounded risk of being wrong.

Calibration means that stated confidence matches how often things actually happen. Of all the things you say you are 70% sure of, about seven in ten should come true in the long run. As a formula,

$$\Pr\big(Y=1 \mid \hat p=p\big)=p,$$

where $\hat p$ is the probability reported and $Y=1$ means that the event happened. This is a weaker thing to know than "right or wrong," but it is attainable, and it can be checked.

In the figure below, the horizontal axis is stated confidence and the vertical axis is how often the event happened. The dashed line is perfect calibration. Where the solid line runs below it, the stated confidence was too high. Where it runs above, the stated confidence was too low.

![The reliability diagram of calibration: how sure you say you are should match how often it comes true](../figures/f11-calibration.svg)

<figure class="uvw-viz" data-static="f11-calibration" role="group" aria-label="Calibration reliability interactive">
<div class="uvw-live" hidden>
<div class="uvw-plot">
<svg viewBox="0 0 480 360" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
<g class="uvw-axes" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.35">
<line x1="90" y1="300" x2="350" y2="300"></line>
<line x1="90" y1="300" x2="90" y2="40"></line>
</g>
<path class="uvw-gap-fill" stroke="none" opacity="0.14"></path>
<line class="uvw-diag" x1="90" y1="300" x2="350" y2="40" stroke="currentColor" stroke-width="1.3" stroke-dasharray="5 5" opacity="0.5"></line>
<path class="uvw-curve" fill="none" stroke-width="2.8"></path>
<line class="uvw-mark-v" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.45"></line>
<line class="uvw-mark-h" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.45"></line>
<circle class="uvw-dot" r="5"></circle>
<text class="uvw-tick" x="90" y="316" text-anchor="middle">0</text>
<text class="uvw-tick" x="350" y="316" text-anchor="middle">100%</text>
<text class="uvw-tick" x="84" y="44" text-anchor="end">100%</text>
<text class="uvw-diag-lab" x="356" y="44">perfect</text>
<text class="uvw-xlab" x="220" y="344" text-anchor="middle">stated confidence →</text>
<text class="uvw-ylab" x="34" y="170" text-anchor="middle" transform="rotate(-90 34 170)">observed frequency →</text>
</svg>
</div>
<div class="uvw-controls">
<label>overconfidence
<input class="uvw-s-over" type="range" min="-100" max="100" value="60" step="1">
</label>
<label>temperature scaling
<input class="uvw-s-temp" type="range" min="0" max="100" value="0" step="1">
</label>
<div class="uvw-readout">
<span class="uvw-chip">stated <b class="uvw-v-stated">70</b>%</span>
<span class="uvw-chip uvw-chip-obs">observed <b class="uvw-v-obs">–</b>%</span>
<span class="uvw-chip uvw-chip-ece">calibration error <b class="uvw-v-ece">–</b></span>
<span class="uvw-chip">Brier <b class="uvw-v-brier">–</b></span>
</div>
<p class="uvw-note"></p>
</div>
</div>
</figure>
<style>
.uvw-viz{margin:1.6em 0;padding:0}
.uvw-viz .uvw-live{border:1px solid var(--line,#e5e7eb);border-radius:10px;padding:14px 16px 18px;background:var(--paper,#fff)}
.uvw-viz svg{width:100%;height:auto;color:var(--ink,#1a1a1a);display:block}
.uvw-viz .uvw-tick,.uvw-viz .uvw-xlab,.uvw-viz .uvw-ylab,.uvw-viz .uvw-diag-lab{fill:var(--muted,#6b7280);font-size:12px}
.uvw-viz .uvw-xlab,.uvw-viz .uvw-ylab{font-size:13px}
.uvw-viz .uvw-controls{margin-top:10px}
.uvw-viz .uvw-controls label{display:flex;align-items:center;gap:10px;font-size:14px;color:var(--muted,#6b7280);margin-top:6px}
.uvw-viz .uvw-s-over,.uvw-viz .uvw-s-temp{flex:1;accent-color:#6366f1}
.uvw-viz .uvw-readout{display:flex;flex-wrap:wrap;gap:8px 14px;margin-top:12px;font-size:14px}
.uvw-viz .uvw-chip b{font-variant-numeric:tabular-nums}
.uvw-viz .uvw-chip-obs b{color:#6366f1}
.uvw-viz .uvw-chip-ece b{color:#d97706}
.uvw-viz .uvw-note{margin:12px 0 0;font-size:13.5px;color:var(--muted,#6b7280);min-height:3.6em;line-height:1.6}
@media (prefers-reduced-motion: no-preference){
.uvw-viz .uvw-curve,.uvw-viz .uvw-gap-fill,.uvw-viz .uvw-dot{transition:d .18s ease,cx .18s ease,cy .18s ease}
}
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
 var sOver=root.querySelector('.uvw-s-over'),sTemp=root.querySelector('.uvw-s-temp');
 var curve=root.querySelector('.uvw-curve'),fill=root.querySelector('.uvw-gap-fill');
 var mv=root.querySelector('.uvw-mark-v'),mh=root.querySelector('.uvw-mark-h'),dot=root.querySelector('.uvw-dot');
 var vObs=root.querySelector('.uvw-v-obs'),vEce=root.querySelector('.uvw-v-ece'),vBrier=root.querySelector('.uvw-v-brier');
 var note=root.querySelector('.uvw-note');
 var X0=90,X1=350,Y0=300,Y1=40;
 var AMBER='#d97706',GREEN='#10b981',PURPLE='#a855f7';
 function sx(x){return X0+(X1-X0)*x;}
 function sy(y){return Y0+(Y1-Y0)*y;}
 function gammaEff(){
  var raw=Math.pow(4,(+sOver.value)/100);
  var t=(+sTemp.value)/100;
  return Math.pow(raw,1-t);
 }
 // share that comes true when p is reported: above one half too low, below too high (g > 1: overconfident)
 function F(x,g){var a=Math.pow(x,1/g),b=Math.pow(1-x,1/g);return a/(a+b);}
 function curveD(g){var d='M'+sx(0).toFixed(1)+','+sy(0).toFixed(1);for(var i=1;i<=100;i++){var x=i/100;d+='L'+sx(x).toFixed(1)+','+sy(F(x,g)).toFixed(1);}return d;}
 function fillD(g){var d='M'+sx(0).toFixed(1)+','+sy(0).toFixed(1);for(var i=1;i<=100;i++){var x=i/100;d+='L'+sx(x).toFixed(1)+','+sy(F(x,g)).toFixed(1);}for(var j=100;j>=0;j--){var xx=j/100;d+='L'+sx(xx).toFixed(1)+','+sy(xx).toFixed(1);}return d+'Z';}
 function metrics(g){var ece=0,brier=0,n=50;for(var i=0;i<n;i++){var x=(i+0.5)/n;var y=F(x,g);ece+=Math.abs(x-y);brier+=(x-y)*(x-y)+y*(1-y);}return{ece:ece/n,brier:brier/n};}
 function upd(){
  var g=gammaEff();
  var col=Math.abs(g-1)<0.06?GREEN:(g>1?AMBER:PURPLE);
  curve.setAttribute('d',curveD(g));curve.style.stroke=col;
  fill.setAttribute('d',fillD(g));fill.style.fill=col;
  var xs=0.70,ys=F(xs,g);
  dot.setAttribute('cx',sx(xs));dot.setAttribute('cy',sy(ys));dot.style.fill=col;
  mv.setAttribute('x1',sx(xs));mv.setAttribute('x2',sx(xs));mv.setAttribute('y1',Y0);mv.setAttribute('y2',sy(ys));
  mh.setAttribute('x1',X0);mh.setAttribute('x2',sx(xs));mh.setAttribute('y1',sy(ys));mh.setAttribute('y2',sy(ys));
  var m=metrics(g),obs=Math.round(ys*100);
  vObs.textContent=obs;vEce.textContent=(m.ece*100).toFixed(1)+'%';vBrier.textContent=m.brier.toFixed(3);
  if(Math.abs(g-1)<0.06){
   note.textContent='The curve lies on the diagonal: say 70% and about seven in ten really come true. You now know how large the risk is. Whether to act is still yours to decide.';
  }else if(g>1){
   note.textContent='Above 50% the curve lies below the diagonal, and below 50% above it: you are overconfident. You say 70%, yet only '+obs+'% come true. Drag temperature scaling to bring it back onto the diagonal.';
  }else{
   note.textContent='Above 50% the curve lies above the diagonal, and below 50% below it: you are underconfident. You say 70%, yet '+obs+'% come true. Drag temperature scaling to bring it back onto the diagonal.';
  }
 }
 sOver.addEventListener('input',upd);sTemp.addEventListener('input',upd);upd();
})();
</script>

This move, too, turns up in many fields. Number theory has probabilistic primality testing, which judges whether a very large number is prime. The "prime with probability $1-\varepsilon$" of Chapter 7 means that the test mistakes a composite number for a prime with probability at most $\varepsilon$. Machine learning has conformal prediction (Vovk, Gammerman, and Shafer 2005<sup class="cite"><a href="#ref-26">26</a></sup>). Instead of a single answer, it gives a set of possible answers and guarantees that the right one lies in it with at least a probability fixed in advance,

$$\Pr\big(Y\in C(X)\big)\ge 1-\alpha,$$

where $X$ is what is known, $Y$ is the right answer, $C(X)$ is the set given, and $\alpha$ is the error rate allowed. The guarantee has a condition: the new case and the earlier cases used to tune the method come from the same source, in an order that does not matter.

Meteorology and forecasting science have a whole mature theory of calibration. In 1950 Brier<sup class="cite"><a href="#ref-15">15</a></sup> introduced a way to score probability forecasts. In 1973 Murphy<sup class="cite"><a href="#ref-17">17</a></sup> decomposed that score into reliability, resolution, and uncertainty. These ask whether confidence matches frequency, whether the forecast separates likely cases from unlikely ones, and how hard the event itself is to predict. DeGroot and Fienberg gave a systematic treatment in 1983<sup class="cite"><a href="#ref-18">18</a></sup>. Gneiting and colleagues set out the modern framework in 2007<sup class="cite"><a href="#ref-24">24</a></sup>. First require the forecast to be calibrated. Then make it as sharp as possible, that is, as concentrated and definite as possible.

Weather forecasting is one of the fields where calibration is done best. When a mature forecasting system says "70% chance of rain tomorrow," it rains on about seven in ten of all the days it says so. Forecasting theory also has an important piece of design, the strictly proper scoring rule. It scores forecasts in such a way that only reporting the probability you actually hold gives you the best expected score,

$$p=\arg\max_{q}\ \mathbb{E}_{Y\sim p}\big[S(q,Y)\big],$$

where $p$ is the probability the reporter actually holds, $q$ is the one reported, and $S(q,Y)$ is the score once the outcome $Y$ is known. Honest reporting then no longer depends on anyone's conscience, because a dishonest report always lowers the expected score (Savage 1971<sup class="cite"><a href="#ref-16">16</a></sup>, Gneiting and Raftery 2007<sup class="cite"><a href="#ref-23">23</a></sup>).

Can calibration be achieved? Theory gives both positive and negative results. A Bayesian actor is someone who updates beliefs on new evidence by the rules of probability. Dawid proved in 1982<sup class="cite"><a href="#ref-19">19</a></sup> that such an actor must expect to be calibrated in the long run. But this is only the actor's own expectation. Oakes proved in 1985<sup class="cite"><a href="#ref-20">20</a></sup> that no set of initial beliefs guarantees calibration for every possible sequence of outcomes. Foster and Vohra proved in 1998<sup class="cite"><a href="#ref-22">22</a></sup> that if forecasts may include some randomness, there is a strategy that is asymptotically calibrated for any sequence.

In practice, Guo and colleagues found in 2017<sup class="cite"><a href="#ref-25">25</a></sup> that the deep neural networks of the time were often miscalibrated, so they need recalibration. One method, temperature scaling, adjusts all the confidences with a single number. The graded trust of Chapter 6 (allow, ask, block) is what calibration looks like once it is turned into action.

Calibration can fail in two ways. The shallower failure is miscalibration. You report 90%, but only six in ten come true, so every decision built on that number goes wrong with it. The deeper failure is harder to notice and matters more. Calibration tells you how likely something is. It does not tell you whether to act. With a "30% chance of rain," someone going for a walk can leave the umbrella at home, while someone holding an outdoor wedding should put up a tent. The answer depends on what a mistake would cost and on what you care about, which is a question of values, not of verification. Confusing the two is a common mistake: people think the probability has made the decision for them, when whether to act is still theirs to judge.

## Why These Two Moves Go Together

Put the two moves side by side, and what they share becomes clear. Proxy substitution changes what you verify, and calibration changes the form of the verdict. Neither answers the original question. Both swap it for a problem you can handle. In other words, both change what you demand of "the answer." Calibration also states how large the remaining risk is.

Even so, these two moves are still trying to get things right. They have only lowered the bar for what counts as "right." The last pair of moves goes further. It stops hoping to get things right and turns to managing what happens when they go wrong. If error cannot be prevented, shrink what it costs, and make sure that when it happens, you find out. That is Chapter 12.

---

## References

> Waypoints: 1. historical scientific judgment; 2. theoretically studied material; 3. how science progresses; 4. how to live in an unverifiable world. This section was checked source by source.

### Proxy substitution: from Goodhart's law to unanticipated consequences

1. C. A. E. Goodhart (1975). "Problems of Monetary Management: The U.K. Experience." *Papers in Monetary Economics*, Vol. I. Reserve Bank of Australia. [2]
   This is the original source of Goodhart's law, from a 1975 monetary-economics conference in Sydney. Discussing the U.K.'s experience of monetary management, Goodhart noted that once a statistical regularity is used as a target for control, the stable relationship previously observed tends to fail. The chapter uses it as the benchmark for proxy distortion: the correlation between a metric and the true target holds only on the distribution that is the status quo, and snaps once it is treated as a target and optimized.

2. R. K. Merton (1936). "The Unanticipated Consequences of Purposive Social Action." *American Sociological Review*, 1(6), 894-904. doi:[10.2307/2084615](https://doi.org/10.2307/2084615) [2]
   Merton gives a systematic discussion of why purposive social action produces consequences the actor never foresaw, and sorts out several sources such as ignorance, the urgency of interest, and the constraint of values. It is an early sociological source for the side effects of proxy substitution, reminding the reader that when one optimizes a proxy, what really bites is often the consequences that never entered the field of measurement.

3. D. T. Campbell (1979). "Assessing the Impact of Planned Social Change." *Evaluation and Program Planning*, 2(1), 67-90. doi:[10.1016/0149-7189(79)90048-x](https://doi.org/10.1016/0149-7189%2879%2990048-x) [2][4]
   The source of Campbell's law: the more a quantitative social indicator is used for social decision-making, the more it is subject to distortion, and the more apt it is to distort and corrupt the social process it was meant to monitor. Alongside Goodhart's law it is another classic cornerstone of proxy distortion, by which the reader can see clearly the path of corruption a metric takes once high stakes are placed on it.

4. S. Kerr (1975). "On the Folly of Rewarding A, While Hoping for B." *Academy of Management Journal*, 18(4), 769-783. doi:[10.2307/255378](https://doi.org/10.2307/255378) [2][4]
   Kerr examines the widespread incentive mismatch in organizations: the behavior A that managers reward is often not the behavior B they truly hope for, so the incentive system stably produces results contrary to its original intent. It is a management classic on the mismatch of incentive and proxy, corresponding exactly to the real face of this chapter's "optimize the proxy, and the true target rots" cell.

5. M. Strathern (1997). "'Improving ratings': audit in the British University system." *European Review*, 5(3), 305-321. doi:[10.1002/(sici)1234-981x(199707)5:3&lt;305::aid-euro184&gt;3.0.co;2-4](https://doi.org/10.1002/%28sici%291234-981x%28199707%295:3%3C305::aid-euro184%3E3.0.co;2-4) [2][4]
   Strathern, drawing on observations of the British university audit system, gives the widely quoted formulation: when a measure becomes a target, it ceases to be a good measure. This chapter's argument that a proxy distorts once treated as a target often takes this as its concise statement, and the reader can find here the original context of that phrasing.

6. R. E. Lucas (1976). "Econometric Policy Evaluation: A Critique." *Carnegie-Rochester Conference Series on Public Policy*, 1, 19-46. doi:[10.1016/s0167-2231(76)80003-6](https://doi.org/10.1016/s0167-2231%2876%2980003-6) [2][3]
   Lucas's critique points out that the parameter relations estimated in an econometric model depend on the existing policy environment, and once policy is changed on that basis, actors' expectations and behavior adjust accordingly, so the original structural relations no longer hold. It is the economic twin of Goodhart's law, used in this chapter to explain why the pressure of optimization pushes a system off the distribution where proxy and true target agree.

7. W. N. Espeland & M. Sauder (2007). "Rankings and Reactivity: How Public Measures Recreate Social Worlds." *American Journal of Sociology*, 113(1), 1-40. doi:[10.1086/517897](https://doi.org/10.1086/517897) [2][4]
   Espeland and Sauder propose the "reactivity" framework: public rankings and quantitative indicators are not merely measurement, they also change the behavior and even the self-conception of the measured, and so reshape the very social reality they were meant to describe. The chapter uses it to push proxy distortion one layer further: a metric not only distorts, it remakes the object it measures.

8. D. Manheim & S. Garrabrant (2018). "Categorizing Variants of Goodhart's Law." [arXiv:1803.04585](https://arxiv.org/abs/1803.04585). [2]
   The two authors attempt to split the loose "Goodhart's law" into several distinct mechanisms (regressional, extremal, causal, and adversarial), whose ways of failing and remedies differ. It gives this chapter's "proxy substitution fails in more than one way" a finer taxonomy, helping the reader tell which kind of distortion they face.

9. J. Z. Muller (2018). *The Tyranny of Metrics*. Princeton University Press. doi:[10.23943/9781400889433](https://doi.org/10.23943/9781400889433) [4]
   Muller, through a wealth of cases from medicine, education, policing, and business, criticizes the fashion of reducing everything to quantifiable indicators and holding people accountable by them, pointing out that this metric worship often brings the consequence of surface compliance and substantive harm. It is a popular survey aimed at the general reader, well suited for recognizing the cost of proxy substitution in life and work.

### Proxy distortion recurring in machine learning: reward hacking and overoptimization

10. D. Amodei, C. Olah, J. Steinhardt, P. Christiano, J. Schulman & D. Mané (2016). "Concrete Problems in AI Safety." [arXiv:1606.06565](https://arxiv.org/abs/1606.06565). [2]
    This widely influential survey breaks AI safety into several concrete, researchable problems, among them reward hacking and scalable supervision. It clearly translates the proxy-target distortion long familiar in the social sciences into the machine-learning context, and is the starting point of this chapter's passage on "the same mechanism replaying in machine learning."

11. P. F. Christiano, J. Leike, T. B. Brown, M. Martic, S. Legg & D. Amodei (2017). "Deep Reinforcement Learning from Human Preferences." *Advances in Neural Information Processing Systems*, 30 (NeurIPS 2017). [arXiv:1706.03741](https://arxiv.org/abs/1706.03741) [2][4]
    The authors use human preference comparisons over pairs of trajectories to train a reward model, then drive reinforcement learning with it, thereby sidestepping an objective function hard to write by hand. This is the founding work of RLHF, and exactly the proxy-substitution model this chapter calls "standing in a reward model for human beings' true preferences," from which the reader can understand why such a proxy is both useful and dangerous.

12. A. Pan, K. Bhatia & J. Steinhardt (2022). "The Effects of Reward Misspecification: Mapping and Mitigating Misaligned Models." ICLR 2022. [arXiv:2201.03544](https://arxiv.org/abs/2201.03544) [2]
    The authors systematically examine the consequences of misspecified rewards, and give a cautionary empirical phenomenon: more capable agents are often better at exploiting the proxy reward, and the true return can even undergo a sharp, sudden phase transition as capability rises. The chapter uses it to show that proxy distortion is not a linear worsening but may flip abruptly at some point.

13. J. Skalse, N. H. R. Howe, D. Krasheninnikov & D. Krueger (2022). "Defining and Characterizing Reward Hacking." *Advances in Neural Information Processing Systems*, 35 (NeurIPS 2022). doi:[10.52202/068431-0687](https://doi.org/10.52202/068431-0687) [2]
    This paper gives a formal definition of reward hacking. It proves that when the available policies are unrestricted, a nontrivial proxy reward is hackable unless it ranks policies exactly as the true reward does; with finitely many policies, exceptions always exist. It provides the theoretical support for this chapter's "good proxies are rare": faithful and robust proxies are scarce for structural reasons, not by some accidental failure of engineering.

14. L. Gao, J. Schulman & J. Hilton (2023). "Scaling Laws for Reward Model Overoptimization." *Proceedings of the 40th International Conference on Machine Learning* (PMLR 202), 10835-10866. [arXiv:2210.10760](https://arxiv.org/abs/2210.10760) [2]
    The authors give a quantitative characterization of reward-model overoptimization, yielding a scaling-law regularity for how true performance varies with the degree of optimization against the proxy reward: past a certain point, the proxy score still rises while true performance turns down. It pushes Goodhart-style distortion from a qualitative observation to a measurable curve, and is the most empirical piece of this chapter's overoptimization argument.

### Calibration: swap the binary verdict for a probability, and constrain it by strictly proper scoring

15. G. W. Brier (1950). "Verification of Forecasts Expressed in Terms of Probability." *Monthly Weather Review*, 78(1), 1-3. doi:[10.1175/1520-0493(1950)078&lt;0001:vofeit&gt;2.0.co;2](https://doi.org/10.1175/1520-0493%281950%29078%3C0001:vofeit%3E2.0.co;2) [2]
    Brier proposed a score for evaluating probabilistic forecasts (later the Brier score), bringing "how much sureness was reported, and whether it happened in the end" into a computable assessment. It is the starting point of the calibration and strictly-proper-scoring system, and this chapter's argument that "probability is checkable" begins here.

16. L. J. Savage (1971). "Elicitation of Personal Probabilities and Expectations." *Journal of the American Statistical Association*, 66(336), 783-801. doi:[10.1080/01621459.1971.10482346](https://doi.org/10.1080/01621459.1971.10482346) [2]
    Savage studies how to design scoring and incentives so that a person is willing to report their subjective probabilities and expectations truthfully. It lays the theoretical foundation for "a proper scoring rule elicits the true probability," corresponding to this chapter's key design: honesty no longer rests on conscience but is enforced by the mathematical structure of the scoring rule.

17. A. H. Murphy (1973). "A New Vector Partition of the Probability Score." *Journal of Applied Meteorology*, 12(4), 595-600. doi:[10.1175/1520-0450(1973)012&lt;0595:anvpot&gt;2.0.co;2](https://doi.org/10.1175/1520-0450%281973%29012%3C0595:anvpot%3E2.0.co;2) [2]
    Murphy decomposes the Brier score into three components, reliability, resolution, and uncertainty, letting one see separately where a forecast is miscalibrated and where it has discriminating power. This decomposition is the quantitative skeleton of the calibration concept, and this chapter's distinction between "calibration" and "sharpness" rests precisely on such a breakdown.

18. M. H. DeGroot & S. E. Fienberg (1983). "The Comparison and Evaluation of Forecasters." *Journal of the Royal Statistical Society: Series D (The Statistician)*, 32(1-2), 12-22. doi:[10.2307/2987588](https://doi.org/10.2307/2987588) [2]
    DeGroot and Fienberg give a systematic treatment of the comparison and evaluation of forecasters, clearly distinguishing calibration from refinement (sharpness) and providing a framework for ranking forecasters accordingly. It is the core theoretical source of this chapter's calibration argument, where the reader can see calibration stated rigorously as a checkable object of knowledge.

19. A. P. Dawid (1982). "The Well-Calibrated Bayesian." *Journal of the American Statistical Association*, 77(379), 605-610. doi:[10.1080/01621459.1982.10477856](https://doi.org/10.1080/01621459.1982.10477856) [2]
    Dawid proves that a coherent Bayesian actor, under its own subjective beliefs, is almost certain to be asymptotically calibrated: it expects its probability assertions to match the actual frequencies in the long run. This is the actor's expectation about itself, not a guarantee that it will be so. The chapter uses it to show that calibration is not an externally imposed demand but can be an intrinsic requirement of rational updating.

20. D. Oakes (1985). "Self-Calibrating Priors Do Not Exist." *Journal of the American Statistical Association*, 80(390), 339-342. doi:[10.1080/01621459.1985.10478117](https://doi.org/10.1080/01621459.1985.10478117) [2]
    Oakes points out that no prior can guarantee self-calibration for all data sequences, thereby drawing a boundary around Dawid-style optimistic results. It stands as a counterweight to Dawid (1982) and the Foster-Vohra attainability result, and is the basis for this chapter's note that "calibration has its limit."

21. M. J. Schervish (1989). "A General Method for Comparing Probability Assessors." *The Annals of Statistics*, 17(4), 1856-1879. doi:[10.1214/aos/1176347398](https://doi.org/10.1214/aos/1176347398) [2]
    Schervish gives a general method for comparing probability assessors, bringing the various proper scoring rules into a unified comparison framework as special cases. It serves to integrate and tidy calibration theory, helping the reader place scattered scoring rules into the same picture.

22. D. P. Foster & R. V. Vohra (1998). "Asymptotic Calibration." *Biometrika*, 85(2), 379-390. doi:[10.1093/biomet/85.2.379](https://doi.org/10.1093/biomet/85.2.379) [2]
    Foster and Vohra prove that even facing an arbitrary (even adversarial) sequence of outcomes, there exists a randomized forecasting strategy that asymptotically achieves calibration; without randomization, some sequence always defeats the forecaster. This is the key theorem on the attainability of calibration, by which this chapter argues that calibration is an object of knowledge weaker than a true-or-false verdict yet genuinely attainable.

23. T. Gneiting & A. E. Raftery (2007). "Strictly Proper Scoring Rules, Prediction, and Estimation." *Journal of the American Statistical Association*, 102(477), 359-378. doi:[10.1198/016214506000001437](https://doi.org/10.1198/016214506000001437) [2]
    This is the authoritative survey of strictly proper scoring rules: it systematically organizes which scoring functions make truthful reporting exactly the expected-score-optimal strategy, and connects them with prediction and estimation. It is the theoretical pillar of this chapter's calibration argument, and the reader who wants to understand "honesty enforced by mathematical structure" may read this piece.

24. T. Gneiting, F. Balabdaoui & A. E. Raftery (2007). "Probabilistic Forecasts, Calibration and Sharpness." *Journal of the Royal Statistical Society: Series B (Statistical Methodology)*, 69(2), 243-268. doi:[10.1111/j.1467-9868.2007.00587.x](https://doi.org/10.1111/j.1467-9868.2007.00587.x) [2]
    The authors propose a modern framework for probabilistic prediction, summing up the goal as "maximize sharpness subject to calibration": first require the forecast to be calibrated, then make it as sharp as possible under that constraint. This chapter's standard for judging whether a probabilistic forecast is good or bad adopts this framework directly.

25. C. Guo, G. Pleiss, Y. Sun & K. Q. Weinberger (2017). "On Calibration of Modern Neural Networks." *Proceedings of the 34th International Conference on Machine Learning* (PMLR 70), 1321-1330. [arXiv:1706.04599](https://arxiv.org/abs/1706.04599) [2]
    The authors find that modern deep neural networks, though often more accurate, are frequently miscalibrated, with confidence systematically deviating from the true correctness rate, and propose simple recalibration methods such as temperature scaling. It is the representative work on the calibration problem on the machine-learning side, corresponding exactly to this chapter's "modern neural networks are in fact often miscalibrated, and so need recalibration."

26. V. Vovk, A. Gammerman & G. Shafer (2005). *Algorithmic Learning in a Random World*. Springer. doi:[10.1007/b106715](https://doi.org/10.1007/b106715) [2]
    This is the founding monograph of conformal prediction: it gives not a single-point judgment but constructs a prediction set with a coverage guarantee, so that the probability of the true value falling in the set has a controllable lower bound. The chapter uses it as one realization of the calibration idea in machine learning, giving the reader an example of a "prediction that carries its own reliability guarantee."

### The methodological roots of judgment, prediction, and the substitution move

27. P. E. Tetlock (2005). *Expert Political Judgment: How Good Is It? How Can We Know?* Princeton University Press. [Google Books](https://books.google.com/books?id=NAeCzQEACAAJ) [1][2]
    Tetlock conducts a large-scale, multi-year tracking of expert political forecasting, finding that the long-run accuracy of many experts is unremarkable and often falls short of simple extrapolation baselines. It is the representative work that puts expert judgment under a checkable framework, and gives empirical support to this chapter's "act on a calibrated probability, rather than trust authoritative assertions."

28. P. E. Tetlock & D. Gardner (2015). *Superforecasting: The Art and Science of Prediction*. Crown. [Google Books](https://books.google.com/books?id=hC_qBQAAQBAJ) [1][4]
    This book popularizes the research findings of the IARPA forecasting tournament, portraying how the standout "superforecasters" decompose problems, give probabilities, and continually fine-tune with evidence. It leans toward practice, telling exactly how to make judgments that can be checked by calibration in an unverifiable world, well suited for the reader to train their own forecasting habits.

29. G. E. P. Box (1976). "Science and Statistics." *Journal of the American Statistical Association*, 71(356), 791-799. doi:[10.1080/01621459.1976.10480949](https://doi.org/10.1080/01621459.1976.10480949) [2][3]
    The paper contains the phrase "all models are wrong"; the full line, "all models are wrong but some are useful," appears in a 1979 article by Box. Box argues that statistical modeling is an iterative process of scientific inquiry, which should pursue not absolute correctness but usefulness and improvability. It serves precisely this chapter's contrast of ways of failing: faithful but intractable, or tractable but only approximate.

30. G. Pólya (1945). *How to Solve It: A New Aspect of Mathematical Method*. Princeton University Press. doi:[10.1515/9781400828678](https://doi.org/10.1515/9781400828678) [2][4]
    Pólya sums up a set of problem-solving heuristics, one of which is to turn first to a related, easier problem, then approach the original through it. This is the methodological prototype of the substitution move in this chapter's title, and the reader may see proxy substitution as a generalization of this ancient problem-solving art to settings that cannot be directly verified.

31. H. A. Simon (1956). "Rational Choice and the Structure of the Environment." *Psychological Review*, 63(2), 129-138. doi:[10.1037/h0042769](https://doi.org/10.1037/h0042769) [2][4]
    Simon proposes bounded rationality and satisficing: when capacity and information are limited, an actor does not seek the optimum but stops upon finding a "good enough" option. It provides the theoretical grounding for "replacing the unattainable optimum with a good-enough proxy," and is the root of this chapter's substitution move in decision science.

32. D. Kahneman & S. Frederick (2002). "Representativeness Revisited: Attribute Substitution in Intuitive Judgment." In T. Gilovich, D. Griffin & D. Kahneman (eds.), *Heuristics and Biases: The Psychology of Intuitive Judgment*, 49-81. Cambridge University Press. doi:[10.1017/cbo9780511808098.004](https://doi.org/10.1017/cbo9780511808098.004) [2]
    Kahneman and Frederick propose "attribute substitution": when the target attribute is hard to assess, a person unconsciously substitutes a more easily assessed attribute to answer in its place. This is the psychological twin of this chapter's proxy-substitution mechanism, showing that swapping the problem is not only an engineering strategy but also the default mode in which human intuition operates.
