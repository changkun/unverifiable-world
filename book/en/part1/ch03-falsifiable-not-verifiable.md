# Chapter 3: Falsifiable, Not Verifiable

> **Thesis:** Empirical science, which tests ideas by observation and experiment, is the most disciplined way humans have of seeking knowledge. It rests on a public admission: a theory can never be verified, only left unfalsified, that is, not yet overturned by evidence.

The previous chapter ended with a question: do humans have a mature, disciplined way of working, over the long run, with what cannot be verified? They do: empirical science. The surprising thing is its first principle. Science does not claim that it can establish the truth; it admits openly that it never can.

## A Black Swan

"All swans are white." A sentence like this, about every case, is called a universal statement. You have seen a thousand white swans, then a million, and it is still not verified, because the next swan might be black. Yet a single black swan is enough to overturn it. This is not a made-up example. In Europe, "all swans are white" was long taken as unquestioned common sense. In 1697 a Dutch expedition led by Willem de Vlamingh saw black swans on a river in Western Australia, and the common sense turned out to be wrong.

This asymmetry is where the whole chapter starts. To verify a universal statement, you must check every case it covers. Those cases usually have no end, and some lie in the future, so it cannot be done. To falsify the statement, one counterexample is enough. In the notation of logic, let $W(x)$ stand for "swan $x$ is white." "All swans are white" is written $\forall x\,W(x)$, where $\forall$ reads "for every." As long as some swans remain unseen, no finite number of observations can establish it. "Some swan is not white" is written $\exists x\,\lnot W(x)$, where $\exists$ reads "there is" and $\lnot$ reads "not." Once this second statement holds, the first is overturned. The scientific method described in this chapter is built on recognizing and using this asymmetry.

The figure puts the two paths side by side. In the web version you can try it with the buttons. The "confidence" there is only an illustration, not a calculated probability: after $n$ white swans it shows $n/(n+1)$, up to 99%.

![The asymmetry between verification and falsification](../figures/f03-falsification.svg)

<figure class="uvw-viz" data-static="f03-falsification" role="group" aria-label="Interactive figure: the asymmetry between verification and falsification">
<div class="uvw-live" hidden>
<div class="uvw-claim">
<span class="uvw-claim-text">&ldquo;All swans are white&rdquo;</span>
<span class="uvw-state uvw-state-open">Not yet falsified</span>
</div>
<div class="uvw-bar" role="img" aria-label="Confidence progress bar">
<div class="uvw-bar-fill"></div>
<span class="uvw-bar-pct">0%</span>
</div>
<div class="uvw-swans" aria-hidden="true"></div>
<div class="uvw-controls">
<button type="button" class="uvw-btn uvw-btn-white">Add a white swan</button>
<button type="button" class="uvw-btn uvw-btn-black">Add a black swan</button>
<button type="button" class="uvw-btn uvw-btn-reset">Reset</button>
<span class="uvw-count">Confirmations <b class="uvw-v-count">0</b></span>
</div>
<p class="uvw-note"></p>
</div>
</figure>
<style>
.uvw-viz{margin:1.6em 0;padding:0}
.uvw-viz .uvw-live{border:1px solid var(--line,#e5e7eb);border-radius:10px;padding:16px 16px 18px;background:var(--paper,#fff);color:var(--ink,#1a1a1a)}
.uvw-viz .uvw-claim{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px}
.uvw-viz .uvw-claim-text{font-size:16px;font-weight:600}
.uvw-viz .uvw-state{font-size:13px;font-weight:700;letter-spacing:.04em;padding:3px 10px;border-radius:999px;border:1px solid currentColor}
.uvw-viz .uvw-state-open{color:#10b981}
.uvw-viz .uvw-state-broken{color:#dc2626}
.uvw-viz .uvw-bar{position:relative;margin-top:14px;height:30px;border-radius:8px;background:var(--line,#e5e7eb);overflow:hidden}
.uvw-viz .uvw-bar-fill{height:100%;width:0;background:#10b981;border-radius:8px 0 0 8px}
.uvw-viz .uvw-bar-pct{position:absolute;top:0;right:10px;line-height:30px;font-size:13px;font-weight:700;font-variant-numeric:tabular-nums;color:var(--ink,#1a1a1a)}
.uvw-viz .uvw-swans{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;min-height:26px}
.uvw-viz .uvw-swan{width:22px;height:22px;border-radius:50%;box-sizing:border-box}
.uvw-viz .uvw-swan.white{background:#ffffff;border:2px solid #9ca3af}
.uvw-viz .uvw-swan.black{background:#111827;border:2px solid #dc2626}
.uvw-viz .uvw-controls{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:16px}
.uvw-viz .uvw-btn{font:inherit;font-size:14px;cursor:pointer;padding:7px 13px;border-radius:8px;border:1px solid var(--line,#e5e7eb);background:var(--paper,#fff);color:var(--ink,#1a1a1a)}
.uvw-viz .uvw-btn:hover{border-color:var(--muted,#6b7280)}
.uvw-viz .uvw-btn:disabled{opacity:.45;cursor:not-allowed}
.uvw-viz .uvw-btn-white{border-color:#9ca3af}
.uvw-viz .uvw-btn-black{border-color:#dc2626;color:#dc2626}
.uvw-viz .uvw-count{font-size:14px;color:var(--muted,#6b7280);margin-left:auto}
.uvw-viz .uvw-count b{color:var(--ink,#1a1a1a);font-variant-numeric:tabular-nums}
.uvw-viz .uvw-note{margin:14px 0 0;font-size:13.5px;color:var(--muted,#6b7280);min-height:2.6em;line-height:1.6}
@media (prefers-reduced-motion: no-preference){.uvw-viz .uvw-bar-fill{transition:width .35s ease}}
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
var bWhite=root.querySelector('.uvw-btn-white'),bBlack=root.querySelector('.uvw-btn-black'),bReset=root.querySelector('.uvw-btn-reset');
var stream=root.querySelector('.uvw-swans');
var fill=root.querySelector('.uvw-bar-fill'),pct=root.querySelector('.uvw-bar-pct');
var state=root.querySelector('.uvw-state'),vCount=root.querySelector('.uvw-v-count'),note=root.querySelector('.uvw-note');
var n=0,falsified=false,CAP=99;
function conf(){return 100*(1-1/(n+1));}
function render(){
if(falsified){
fill.style.width='0%';
pct.textContent='0%';
state.textContent='Falsified';
state.className='uvw-state uvw-state-broken';
vCount.textContent=n;
note.textContent='One black swan is enough: a single counterexample overturns the universal statement, however many white swans came before it.';
return;
}
var c=Math.min(conf(),CAP);
fill.style.width=c.toFixed(1)+'%';
pct.textContent=Math.round(c)+'%';
state.textContent=n===0?'Not yet falsified':'Still not verified';
state.className='uvw-state uvw-state-open';
vCount.textContent=n;
if(n===0){note.textContent='Click "Add a white swan" and watch the confidence rise step by step without ever reaching 100%.';}
else{note.textContent='White swans seen: '+n+'. Confidence: '+Math.round(c)+'%, still short of 100%. No number of white swans can verify this universal statement.';}
}
function addSwan(cls){var s=document.createElement('span');s.className='uvw-swan '+cls;stream.appendChild(s);}
function setDisabled(d){bWhite.disabled=d;bBlack.disabled=d;}
bWhite.addEventListener('click',function(){if(falsified)return;n++;addSwan('white');render();});
bBlack.addEventListener('click',function(){if(falsified)return;falsified=true;addSwan('black');setDisabled(true);render();});
bReset.addEventListener('click',function(){n=0;falsified=false;stream.innerHTML='';setDisabled(false);render();});
render();
})();
</script>

## Hume and the Problem of Induction

Why can no amount of looking verify the statement? Hume gave the reason in 1739<sup class="cite"><a href="#ref-4">4</a></sup>. What entitles us to believe that a regularity that held in the past will go on holding in the future? Logic gives no support for it. From "the sun has risen every day in the past" it does not follow that the sun must rise tomorrow. That inference already assumes that past patterns will continue into the future, which is what was to be proved. Inferring what we have not seen from what we have seen is called induction. Induction has no logical guarantee. Hume's conclusion was that what we rely on is habit, not proof.

Chapter 1 listed four places where complete verification breaks down, and this is the reason behind the one called "the future." All knowledge of the world's general regularities comes from a finite past, so none of it can be verified in advance. Science therefore cannot make verification its goal, because that goal is out of reach.

## Popper: Falsification Instead of Verification

In 1934 Popper<sup class="cite"><a href="#ref-1">1</a></sup> (writing in German) offered a way out: since verification cannot be had, stop demanding it, and use falsification instead. Whether a theory is scientific does not depend on how much evidence supports it, since support can always be found. It depends on whether the theory makes predictions that could turn out wrong. He later contrasted two examples<sup class="cite"><a href="#ref-2">2</a></sup>. Astrology words its prophecies so vaguely that any outcome can be explained away. A doctrine like that cannot be falsified, so it is not science. General relativity, by contrast, predicted that the sun's gravity would bend starlight by a specific angle. The 1919 eclipse observations might well have measured a different value and refuted the prediction (in fact they agreed with it). The theory was good science because it took the risk of being overturned.

On this view, science never claims to have proved a theory. It says only that the theory has not yet been falsified, so we will use it for now. In other words, "is it true?" cannot be checked, so science asks a question that can: "has it been overturned?" Replacing something you cannot check with something you can is one of this book's eight moves, called proxy substitution. The mathematician in Chapter 7 will do the same.

## A Necessary Qualification

Popper's position is called falsificationism, and it is far from settled in the philosophy of science. This book treats it as a clear point of entry, not as the final word.

The strongest objection comes from the holism of Duhem and Quine (also called the Quine-Duhem thesis). Duhem in 1906<sup class="cite"><a href="#ref-10">10</a></sup> and Quine in 1951<sup class="cite"><a href="#ref-9">9</a></sup> pointed out that no hypothesis can be tested on its own. Every prediction depends on many auxiliary assumptions: the instrument works, the background conditions hold, the approximation is reasonable. When an experiment fails, you can always blame one of those auxiliary assumptions and keep the core hypothesis intact. So the picture in which "a single counterexample cleanly overturns a theory" is not as clean as it looks.

Kuhn in 1962<sup class="cite"><a href="#ref-5">5</a></sup> went further. Scientists normally work inside an accepted framework, which he called a paradigm, and he called such periods normal science. During normal science they are in no hurry to falsify anything, and anomalies, results that do not fit the theory, are set aside. Only when anomalies pile up into a crisis does a revolution come, and a new paradigm replaces the old one. Lakatos in 1970<sup class="cite"><a href="#ref-6">6</a></sup> also gave up black-and-white falsification. What he judged was a whole "research programme," a series of theories built around the same core: over time, is it progressing or degenerating? Feyerabend<sup class="cite"><a href="#ref-7">7</a></sup> was more radical and rejected any unified method at all.

Another route is Bayesian confirmation theory<sup class="cite"><a href="#ref-24">24</a></sup>. It does not rule that a hypothesis holds or fails. Instead it uses evidence to raise or lower the probability with which we believe it:

$$P(H\mid e)=\frac{P(e\mid H)\,P(H)}{P(e)}.$$

Here $H$ is the hypothesis and $e$ is the evidence. $P(H)$ is how strongly we believe $H$ before seeing the evidence, and $P(H\mid e)$ is how strongly we believe it afterward. $P(e\mid H)$ is the probability of such evidence if $H$ holds, and $P(e)$ is its probability overall. If the evidence is more likely under $H$ than overall, belief in $H$ goes up. Writing trust as a probability is also the starting point of the later move of calibration. Calibration asks that when you say you are 70 percent sure, you are right about 70 percent of the time.

Mayo's "severe testing"<sup class="cite"><a href="#ref-14">14</a></sup> carries on and improves falsificationism. A hypothesis deserves acceptance only after it has passed a test that it would very probably have failed if it were false. The philosopher Kyle Stanford<sup class="cite"><a href="#ref-19">19</a></sup> reminds us that there are many explanations nobody has ever thought of, which he calls "unconceived alternatives."

Laying out these disputes is not meant to demolish Popper. This book ought to treat its own claims the same way: state a powerful framework, and say where its limits are.

## Science Found These Moves Long Ago

Later chapters set out eight moves for coping with what cannot be verified. Look at the everyday institutions of science with them in mind, and you find that science has long used several of them, under other names:

- **Peer review** is redundancy and consensus. It does not trust any single judge; it asks several independent reviewers and looks for agreement among them.
- **Replication** is also redundancy. The rule is that a result is not taken seriously until someone else reproduces it independently, somewhere else.
- **Preregistration** is an audit trail, a record that can be checked afterward. The hypothesis and the analysis plan are registered before anyone sees the data. If the target is moved later, or noise is presented as a finding, anyone can see it by comparing with the record.
- **Confidence intervals and error statistics** are certificates and bounds, guarantees that hold within stated limits. They do not claim that a statement is true, only how large the error may be. A 95% confidence interval, for example, means this: if the same procedure is repeated on many samples, about 95% of the intervals will contain the true value.
- **Double-blinding and randomization** are defenses against the fifth face, the adversarial, in which someone is working to defeat your check. Here the adversary is often the researcher's own bias and expectations. Randomization lets chance decide who goes into which group. Double-blinding keeps both participants and researchers from knowing who received the real treatment.
- **The significance threshold** is a crude form of calibration. It fixes in advance how large a chance of a false alarm we accept when there is in fact no effect, usually 5%.

The unverifiability that science faces has its own source: general regularities and the future can never be checked in full. Yet the responses science has been forced into closely resemble the responses in software, mathematics, and organizations. That is this book's claim: the sources differ, but the responses converge, again and again, on the same small set. Science is the first example, and a weighty one.

## When Self-Correction Fails: The Replication Crisis

Looking at it the other way around makes this clearer. When these moves are weakened, science stops correcting its own errors. That is how the replication crisis came about: many published results could not be obtained again when others redid the work. In 2005 Ioannidis<sup class="cite"><a href="#ref-28">28</a></sup> published a paper titled "Why Most Published Research Findings Are False." Using a statistical model, he calculated that in many fields false findings may outnumber true ones. In 2015 the Open Science Collaboration<sup class="cite"><a href="#ref-29">29</a></sup> actually redid a hundred psychology studies. Of the original studies, 97 had reported significant results, meaning results that by statistical convention are not put down to chance. When they were redone, only 35 of those 97 (about 36%) were significant again, fewer than half.

Science's self-correction fails in circumstances like these. Preregistration is missing, so the target can be moved afterward. Samples are too small. Journals publish mostly attractive results (publication bias). Replication is thankless work, and few people take it on.

The diagnosis and the repair both use these same moves: introducing preregistration (audit trail), encouraging and rewarding replication (redundancy), and making tests more severe. Another practice is the registered report, where the journal decides whether to publish before the results are in. This point returns in Chapter 10, on borrowed judgment, and in Chapter 12, on audit trails and auditing.

## What Comes Next

Science has shown one thing: you can seek knowledge in a disciplined way even when you cannot verify, and wherever this is done well, it relies on these same moves. For this book, that is a precedent that already works.

But there is a trap here too. The five faces of Chapter 2 all look like "I cannot check it," and the moves for handling them are so alike. So a very tempting thought arises: why not just say that unverifiability is one problem, with one unified solution? About the problem, this thought is wrong. About the response, it happens to be right. The next chapter is devoted to this temptation.

---

## References

> Waypoints: 1. historical scientific judgment; 2. theoretically studied material; 3. how science progresses; 4. how to live in an unverifiable world. This section was checked source by source.

1. K. Popper (1959). *The Logic of Scientific Discovery*. Hutchinson. [Google Books](https://books.google.com/books?id=iucRkAEACAAJ) [2][3]
   Popper here sets out falsificationism systematically: a scientific theory cannot be empirically verified, only refuted, so falsifiability becomes the line between science and non-science. The original German edition, *Logik der Forschung*, was published by Springer in Vienna, with the copyright page marked 1935 though it actually appeared in late 1934 (hence often dated 1934); this English edition was substantially revised and expanded by the author himself. The section "Popper: Falsification Instead of Verification" is built directly on this, and the reader should attend above all to the epistemological posture of replacing "verification" with "not yet falsified."

2. K. Popper (1963). *Conjectures and Refutations: The Growth of Scientific Knowledge*. Routledge and Kegan Paul. [Google Books](https://books.google.com/books?id=IENmxiVBaSoC) [3]
   This essay collection unfolds falsificationism into a whole view of the growth of knowledge: knowledge advances through bold conjecture and merciless refutation, and the growth of science is not the accumulation of confirmations but the ceaseless weeding out of errors. Compared with the logical skeleton of the earlier work, it shows more vividly how "trial and error" drives scientific progress, and is good reading for understanding this chapter's waypoint of how science progresses.

3. K. Popper (1972). *Objective Knowledge: An Evolutionary Approach*. Clarendon Press. [Google Books](https://books.google.com/books?id=o8oPAQAAIAAJ) [3]
   Popper here likens the growth of knowledge to an evolutionary process of trial and error, and proposes a "third world," the domain of objective knowledge itself, existing independently of any individual subjective mind. It pushes falsificationism toward an ontological picture of how objective knowledge can accumulate without a subject, and offers further reading for those who wish to pursue how science progresses in depth.

4. D. Hume (1739). *A Treatise of Human Nature*. John Noon. [Google Books](https://books.google.com/books?id=JzRgzQEACAAJ) [2]
   Hume here raises the problem of induction, that source-level difficulty: from a past regularity one cannot infer a future regularity, because the inference itself presupposes the "uniformity of nature," which is precisely what is to be proved; our belief in causation and regularity comes, in the end, from habit rather than proof. Books I and II were published by John Noon in 1739, and Book III, *Of Morals*, by Thomas Longman in 1740, with the first edition conventionally dated 1739. The section "Hume and the Problem of Induction" is founded on this, the philosophical footing for understanding why science cannot take "verification" as its goal.

5. T. Kuhn (1962). *The Structure of Scientific Revolutions*. University of Chicago Press. [Google Books](https://books.google.com/books?id=3eP5Y_OOuzwC) [1][3]
   Kuhn, drawing on a great many cases from the history of science, argues that science does not approach truth at a steady pace, but solves puzzles within a shared paradigm during periods of "normal science," and only after anomalies accumulate into crisis does a paradigm-shifting scientific revolution occur, with old and new paradigms being incommensurable. It is an important correction to Popper's picture, showing that scientists are often in no hurry to falsify an anomaly. This chapter's "A Necessary Qualification" cites it to mark the boundary of falsificationism.

6. I. Lakatos (1970). "Falsification and the Methodology of Scientific Research Programmes." In I. Lakatos and A. Musgrave (eds.), *Criticism and the Growth of Knowledge*, pp. 91-196. Cambridge University Press. doi:[10.1017/cbo9781139171434.009](https://doi.org/10.1017/cbo9781139171434.009) [1][3]
   Lakatos uses the "research programme" to reconcile Popper and Kuhn: each programme has a protected hard core and a surrounding belt of adjustable auxiliary assumptions, and the standard of judgment is not a single counterexample but whether the programme as a whole is, over time, "progressing" (continuing to make and fulfill new predictions) or "degenerating" (busy only with patching after the fact). It replaces black-and-white falsification with a historical judgment about a programme's advance or retreat, a key reference when this chapter delimits the boundary of falsificationism.

7. P. Feyerabend (1975). *Against Method: Outline of an Anarchistic Theory of Knowledge*. New Left Books. [Google Books](https://books.google.com/books?id=XL_GAAAAIAAJ) [1][3][4]
   Feyerabend argues forcefully, through cases from the history of science such as Galileo, that there is no universally valid set of scientific methods, and that major advances often come precisely from breaking existing rules, hence his famous slogan "anything goes." It is the most radical opposition to a unified methodology, cited in this chapter to make plain that even a methodological claim as mild as "falsification" is rejected at the root by some.

8. C. G. Hempel (1965). *Aspects of Scientific Explanation and Other Essays in the Philosophy of Science*. Free Press. [Google Books](https://books.google.com/books?id=BjzbAAAAMAAJ) [2]
   In this essay collection Hempel gives a culminating account of the covering-law model of scientific explanation, including both deductive-nomological and inductive-statistical explanation, and discusses the logic of confirmation and its paradoxes. It represents logical empiricism's systematic characterization of the "theoretically studied material," and supplies this chapter with a classic background on what counts as testable and explicable.

9. W. V. O. Quine (1951). "Two Dogmas of Empiricism." *The Philosophical Review*, 60(1), 20-43. doi:[10.2307/2181906](https://doi.org/10.2307/2181906) [2]
   Quine attacks the two dogmas of logical empiricism, the sharp divide between analytic and synthetic and reductionism, and proposes epistemological holism, holding that our beliefs face experience together as one whole web, and that no single statement can be verified or refuted in isolation. Combined with Duhem's holism of testing (jointly called the Quine-Duhem thesis), it strikes directly at the picture in which "a single counterexample cleanly overturns a hypothesis," a core reference for this chapter's delimiting of the boundary of falsificationism.

10. P. Duhem (1906). *La théorie physique: son objet, sa structure*. Chevalier & Rivière. [Google Books](https://books.google.com/books?id=v3IlAAAAMAAJ) [2]
    Duhem here proposes the holism of testing: an experiment in physics never tests an isolated hypothesis but rather "the hypothesis together with a whole set of auxiliary assumptions and background theories," so a failed prediction cannot determine exactly where the error lies. This is the source of what was later, with Quine, called holism, used in this chapter to show that the bearing of a counterexample is not as definite as it appears. The original 1906 French edition is taken as authoritative here; the second edition was published by Marcel Rivière in 1914, and P. P. Wiener's English translation, *The Aim and Structure of Physical Theory*, was issued by Princeton University Press in 1954.

11. M. Polanyi (1958). *Personal Knowledge: Towards a Post-Critical Philosophy*. University of Chicago Press. [Google Books](https://books.google.com/books?id=QPPIBQAAQBAJ) [1][4]
    Polanyi proposes "tacit knowledge": we know far more than we can tell, and in scientific inquiry there is always a layer of personal judgment and craft that cannot be formalized and can only be acquired through practice and apprenticeship. It reminds us that no methodology, however strict, can eliminate the scientist's own, inarticulable judgment, echoing this chapter's waypoints of historical scientific judgment and how to live in an unverifiable world.

12. B. C. van Fraassen (1980). *The Scientific Image*. Clarendon Press. doi:[10.1093/0198244274.001.0001](https://doi.org/10.1093/0198244274.001.0001) [2][4]
    Van Fraassen proposes "constructive empiricism": the aim of science is not to claim a theory is true but only that it is "empirically adequate," that is, that it correctly saves the observable phenomena; to accept a theory is to believe it empirically adequate, not to believe its unobservable parts actually exist. It turns "unverifiable" into a mature scientific attitude, resonating with this chapter's posture of replacing "true" with "not yet overturned."

13. I. Hacking (1983). *Representing and Intervening: Introductory Topics in the Philosophy of Natural Science*. Cambridge University Press. doi:[10.1017/cbo9780511814563](https://doi.org/10.1017/cbo9780511814563) [2][3]
    Hacking shifts philosophical attention from "representing" to "intervening," arguing that the best defense of realism lies not in theory but in experiment: when we can stably manipulate electrons to probe other things, electrons are real ("if you can spray them, they are real"). It opens a new approach to scientific realism grounded in experimental practice, and reminds the reader that scientific progress likewise depends on hands-on intervention, not on theoretical testing alone.

14. D. G. Mayo (1996). *Error and the Growth of Experimental Knowledge*. University of Chicago Press. doi:[10.7208/chicago/9780226511993.001.0001](https://doi.org/10.7208/chicago/9780226511993.001.0001) [3]
    Mayo proposes the philosophy of "error statistics": we have reason to accept a hypothesis only when it has passed a severe test, one that "would very probably have failed if the hypothesis were false." This makes Popper's spirit of falsification operational as a statistical testing procedure, and is a refined heir of falsificationism; this chapter's notion of "severe testing" comes from here (part of the Science and Its Conceptual Foundations series).

15. D. G. Mayo (2018). *Statistical Inference as Severe Testing: How to Get Beyond the Statistics Wars*. Cambridge University Press. doi:[10.1017/9781107286184](https://doi.org/10.1017/9781107286184) [3][4]
    Mayo here reconstructs statistical inference around "severity" as a unifying principle, attempting to get past the long-running "statistics wars" between frequentists and Bayesians, and on this basis responds to criticisms of significance testing in the replication crisis. It develops the programme of item 14 into a methodology facing contemporary statistical practice, and is especially apt for understanding how to use statistical evidence responsibly in an unverifiable world.

16. L. Laudan (1981). "A Confutation of Convergent Realism." *Philosophy of Science*, 48(1), 19-49. doi:[10.1086/288975](https://doi.org/10.1086/288975) [1][2]
    Laudan lists a batch of theories from the history of science that were once successful (able to predict, able to explain) yet were finally abandoned, such as phlogiston and the ether, arguing that the inference "success implies truth" does not hold up, a forceful rebuttal to convergent realism often called the "pessimistic meta-induction." It shows that even empirically very successful theories need not be close to the truth, reinforcing this chapter's claim that science does not take "verifying the truth" as its goal.

17. L. Laudan (1977). *Progress and Its Problems: Towards a Theory of Scientific Growth*. University of California Press. [Google Books](https://books.google.com/books?id=TMuXQgAACAAJ) [3]
    Laudan argues for measuring scientific progress by "problem-solving capacity" rather than approach to truth: whether a research tradition progresses turns on the net gain in the empirical and conceptual problems it solves. It offers a view of progress that bypasses the concept of truth, supplying this chapter's how-science-progresses with an alternative framework that does not depend on verification.

18. P. Kitcher (1993). *The Advancement of Science: Science without Legend, Objectivity without Illusions*. Oxford University Press. [Google Books](https://books.google.com/books?id=H3U8DwAAQBAJ) [3]
    Kitcher, having discarded the "legend" of science as all-knowing and all-powerful, also refuses relativism, and instead rebuilds a moderate and defensible objectivity and view of progress from science's social and cognitive practice. It demonstrates how one can, while admitting that science is shaped by history and society, still hold onto the two concepts of progress and objectivity, in line with this chapter's stance of affirming science while marking its boundaries.

19. P. K. Stanford (2006). *Exceeding Our Grasp: Science, History, and the Problem of Unconceived Alternatives*. Oxford University Press. doi:[10.1093/0195174089.001.0001](https://doi.org/10.1093/0195174089.001.0001) [1][2][3][4]
    Stanford raises the problem of "unconceived alternatives": the history of science shows again and again that past scientists always had theoretical options that only appeared later and were utterly unthinkable at the time, so we have no reason to believe that we have today exhausted all viable explanations. He distills this "new induction" from historical cases such as genetics, directly echoing this book's framework of "an unverifiable world," and reminding the reader that there is always an unconceived possibility beyond our view.

20. N. Goodman (1955). *Fact, Fiction, and Forecast*. Harvard University Press. [Google Books](https://books.google.com/books?id=DcfmEAAAQBAJ) [2]
    Goodman raises the "new riddle of induction": "green" and the artificial predicate "grue" (meaning observed as green before a certain time and blue thereafter) both fit all observations to date equally well, yet yield opposite predictions, which shows that induction cannot be settled by evidence alone but must also depend on which predicates are "projectible." It shows that the difficulty of induction is not only the Humean problem of justification but, more deeply, the indeterminacy of the regularity itself, deepening this chapter's understanding of why induction is unreliable. The first-edition year is commonly given as 1955 (one HUP blurb gives 1954, a slight ambiguity; the widely cited 1955 is followed here).

21. C. G. Hempel and P. Oppenheim (1948). "Studies in the Logic of Explanation." *Philosophy of Science*, 15(2), 135-175. doi:[10.1086/286983](https://doi.org/10.1086/286983) [2]
    Hempel and Oppenheim here lay the foundation of the deductive-nomological (D-N) model of explanation: that a phenomenon is scientifically explained means that it can be logically derived from general laws plus initial conditions. It is the starting point of twentieth-century theories of scientific explanation, defining what "being explicable" means logically, and supplying this chapter with an underlying framework for how science characterizes regularities.

22. R. Carnap (1936-1937). "Testability and Meaning." *Philosophy of Science*, 3(4), 419-471; 4(1), 1-40. doi:[10.1086/286432](https://doi.org/10.1086/286432) [2]
    Carnap here loosens the strict principle of verifiability, using the broader notions of "testability" and "confirmability" to demarcate meaningful empirical statements, and handles the connection between theoretical terms and observation through devices such as disposition predicates. It records logical empiricism's key retreat from "verifiable" to "testable," resonating exactly with this chapter's main line of "verification is out of reach, so use the reachable instead." The text was published in two parts, volume 3 issue 4 (1936) and volume 4 issue 1 (1937).

23. W. C. Salmon (1984). *Scientific Explanation and the Causal Structure of the World*. Princeton University Press. doi:[10.1515/9780691221489](https://doi.org/10.1515/9780691221489) [2]
    Salmon argues that the heart of scientific explanation is not logical derivation but the disclosure of causal mechanisms: to explain a phenomenon is to embed it in the world's web of causal processes and causal interactions. It is an important correction to the covering-law model, shifting the standard of "being explicable" from derivability to traceable causal structure, supplying this chapter's understanding of how science characterizes the world with the dimension of causation.

24. C. Howson and P. Urbach (1989). *Scientific Reasoning: The Bayesian Approach*. Open Court. [Google Books](https://books.google.com/books?id=iYoQAQAAIAAJ) [2][3]
    Howson and Urbach systematically advocate a Bayesian view of scientific reasoning: rather than a true-or-false two-valued verdict, they treat evidence as a continuous adjustment, by Bayes's theorem, to the probability of a belief, and on this basis respond to many difficulties of induction and confirmation. It is the representative work on the Bayesian confirmation theory mentioned in this chapter's text, forming a contrast with falsification and severe testing, and foreshadowing the book's move of calibration.

25. E. Sober (2008). *Evidence and Evolution: The Logic Behind the Science*. Cambridge University Press. doi:[10.1017/cbo9780511806285](https://doi.org/10.1017/cbo9780511806285) [2]
    Sober uses the tools of likelihood theory and statistical inference to analyze in detail "what evidence supports," and discusses which hypotheses are genuinely testable, including an anatomy of why intelligent design is untestable. It brings the abstract question of testability down to concrete scientific inferential practice (especially with evolution as the example), demonstrating how to judge rigorously whether a claim can withstand the test of evidence.

26. P. Godfrey-Smith (2003). *Theory and Reality: An Introduction to the Philosophy of Science*. University of Chicago Press. doi:[10.7208/chicago/9780226300610.001.0001](https://doi.org/10.7208/chicago/9780226300610.001.0001) [2][3]
    Godfrey-Smith's widely praised introduction to the philosophy of science lays out clearly the whole thread from logical empiricism, falsificationism, and Kuhn's paradigm to Bayesianism and the dispute over scientific realism. It serves well as an introductory anchor for the many topics of this chapter, and the reader who wants to build a global map before reading the monographs can begin here.

27. N. Cartwright (1983). *How the Laws of Physics Lie*. Clarendon Press. doi:[10.1093/0198247044.001.0001](https://doi.org/10.1093/0198247044.001.0001) [2][3]
    Cartwright argues that the fundamental laws of physics are universal and elegant precisely because they do not faithfully describe the real world but rather describe highly idealized models; the more fundamental a law, the greater its explanatory power, yet the more it "lies" in description. She turns instead to value the concrete laws and causal capacities closer to the phenomena, reminding the reader that the "truth" of scientific laws is far more complex than usually supposed, deepening this chapter's reflection on the relation between theory and world.

28. J. P. A. Ioannidis (2005). "Why Most Published Research Findings Are False." *PLoS Medicine*, 2(8), e124. doi:[10.1371/journal.pmed.0020124](https://doi.org/10.1371/journal.pmed.0020124) [3][4]
    Ioannidis argues, through concise statistical modeling, that in fields with small effect sizes, flexible study designs, and rampant publication bias, the probability that a published "positive" finding is false is often higher than the probability that it is true, and false positives can systematically outnumber true ones. It is a founding document of the replication crisis, and the core evidence for this chapter's section "When Self-Correction Fails," showing how science's self-correction spins in neutral once it is weakened.

29. Open Science Collaboration (2015). "Estimating the Reproducibility of Psychological Science." *Science*, 349(6251), aac4716. doi:[10.1126/science.aac4716](https://doi.org/10.1126/science.aac4716) [3][4]
    The Open Science Collaboration, coordinating over a hundred researchers, conducted systematic direct replications of a hundred published psychology studies, with the result that fewer than half successfully reproduced the original effect, and the reproduced effects were generally weaker than originally reported. It turns the replication crisis from argument into large-scale evidence, the empirical core of this chapter's "replication crisis" section, and underscores why moves such as replication and preregistration are indispensable.
