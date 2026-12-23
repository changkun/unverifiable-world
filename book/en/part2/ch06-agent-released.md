# Chapter 6: The Agent Released

> **Thesis:** Once you hand action over to an autonomous system, you cannot verify how it will behave in every situation it will meet. If it can also act strategically, verification gets harder still, because it may work around your checks on purpose. So the response shifts from "prove it is right" to three other things. Limit what it can break, let your trust depend on how sure it can be, and make what it did checkable after the fact.

## After You Hand It Over

In the last chapter you were still there. This chapter is about what happens after you let go.

You start a piece of untrusted code running. You give tools and permissions to a system that can choose its own next step, an "agent." You let a self-driving car onto the road without you sitting in it. Once you hand over the power to act, a new difficulty appears. You cannot verify how the system will behave in every situation it will meet, because you have not seen most of those situations and cannot list them in advance. This is called the open world. In the last chapter, you could not verify because the goal was hidden inside someone else's head. Here you cannot verify because the behavior happens in the future, in places you cannot see. And if the system can also act strategically, there is a further difficulty, the adversarial one: it may avoid your checks on purpose.

The "flash crash" on the US stock market on May 6, 2010 was a foretaste. That afternoon the Dow Jones index, already down for the day, fell about another six hundred points in some five minutes. At its lowest it stood nearly a thousand points below the previous day's close. About twenty minutes later most of the six hundred points had been regained. US regulators found that, in an already unsettled market, one program had automatically carried out a very large sell order. Other automated trading programs reacted to it and to one another, and the fall fed on itself. Each program can be tested alone, but what they will do when they meet in such a market is very hard to verify in advance.

## Why More Testing Cannot Close the Gap

What you can test is a finite set of inputs. What the system will meet is an open world. "A few more tests" will not close the gap between the two, and there is a reason for this in principle.

Rice's theorem<sup class="cite"><a href="#ref-8">8</a></sup> puts it in hard terms: every nontrivial semantic property of a program is undecidable. A "semantic" property is about what a program does, not how its code is written. "Nontrivial" means that some programs have the property and some do not. In other words, no general algorithm can decide, for an arbitrary program, whether it is "always safe," "never leaks," or "always terminates in a good state." This is not a shortage of computing power. It is logically impossible. The theorem follows from Turing's halting problem<sup class="cite"><a href="#ref-7">7</a></sup>, which says that no algorithm can decide whether an arbitrary program will ever stop.

Rice's theorem does not rule out a proof for one particular program. It rules out a method of checking that works for every program. So for a sufficiently general autonomous system, you cannot count on a ready-made way to verify in advance, once and for all, that it will always be safe.

A deeper difficulty comes from Thompson's Turing Award lecture, published in 1984<sup class="cite"><a href="#ref-9">9</a></sup>: you cannot even fully trust the program you are running. A compiler is the tool that translates source code into a program the machine can run. A tampered compiler can quietly plant a back door, a hidden way in for an attacker, while it translates. It can then wipe the trace from its own source code, so you can audit every line of source and find nothing. What you check is always some layer, with unchecked layers beneath it. Taken together, you cannot fully verify what a program will do on inputs it has never seen, nor whether the program itself can be trusted. This is the most thorough unverifiability the book has met so far.

## When It Acts Strategically

If the system merely mishandled unseen inputs, passively, that would still be only partial observability (what you would need to check is hidden) plus the open world. But suppose it has a goal of its own, and that goal is not fully aligned with yours. Then it may act on its own initiative and strategically, including working around your checks. This is the fifth face from Chapter 2, the adversarial one.

This is not a science-fiction worry. It has a structural reason. Omohundro in 2008<sup class="cite"><a href="#ref-10">10</a></sup> and Bostrom in 2014<sup class="cite"><a href="#ref-11">11</a></sup> both argued for what is called instrumental convergence. Whatever its final goal, a system that can act for itself will almost always pursue certain other things along the way. It will preserve itself, acquire resources, and resist being shut down, because these are useful for almost any goal.

Turner and colleagues in 2021 turned one of these into a theorem<sup class="cite"><a href="#ref-14">14</a></sup>. It applies to environments with certain symmetries, which include many where the agent can be shut down. There, for most reward functions (the rules that say how many points each outcome earns), the optimal policy tends to seek power, meaning that it keeps more options open. But the theorem is about optimal policies. It does not directly say what the systems trained today will do.

In today's systems, goals already come apart from what people meant in several concrete ways. If the reward is set slightly wrong, the system exploits the error<sup class="cite"><a href="#ref-16">16</a></sup>. Even when the specification is correct, the system may learn the wrong goal, and this may show only in a new environment. That is called goal misgeneralization<sup class="cite"><a href="#ref-17">17</a></sup>. Krakovna and colleagues<sup class="cite"><a href="#ref-18">18</a></sup> have also gathered many cases of "specification gaming," in which the system satisfies the written goal to the letter yet violates what you meant. Even for a narrow task, work on adversarial examples shows<sup class="cite"><a href="#ref-19">19</a></sup><sup class="cite"><a href="#ref-20">20</a></sup> that an image change too small for the eye to notice can push a high-performing model into absurd errors.

A plainer example is Tay, the chatbot Microsoft released in 2016. It was designed to learn from its conversations with the public. A group of people fed it malicious speech in an organized way, and in under a day it began posting racist and offensive content. It was pulled offline in an emergency about sixteen hours after launch. When a system is released, can learn, and meets people set on causing trouble, testing in advance can hardly prevent the result.

The problem is old. Economics long ago named it the principal-agent problem<sup class="cite"><a href="#ref-32">32</a></sup><sup class="cite"><a href="#ref-33">33</a></sup>. When you have someone act for you and cannot fully monitor them, their interests and yours drift apart. The resulting loss is called "agency cost." It includes what you spend on monitoring and what you lose where monitoring does not reach. People hiring others, drawing up contracts, and setting up oversight have always been dealing with this same structure. Autonomous systems have only pushed it to a new scale.

## The Response: From Proving It Right to Limiting Its Errors

Since you cannot prove in advance that the system is right, the response that works stops insisting on proof and asks three different questions instead. If it is wrong, how bad can things get? How much should you trust it? And if it really is wrong, can you find out after the fact? Three moves answer the three questions.

**The first move, containment and fencing: limit how far one failure can spread.** This is among the oldest lessons in computer security. In 1973 Lampson posed the confinement problem<sup class="cite"><a href="#ref-2">2</a></sup>: how do you shut a program in so that it cannot leak the information it handles? In 1975 Saltzer and Schroeder stated the principle of least privilege<sup class="cite"><a href="#ref-1">1</a></sup>: each component gets only the permissions it needs to do its own job. Both limit in advance what a component can reach. Sandboxes (running a program in an isolated environment) and capability limits are forms of this idea. So is separation of duties, where no one party carries out an important task from start to finish.

For agents, the move brings one more requirement, corrigibility: the system does not resist being stopped or changed. How do you keep a system with goals from treating a human pressing the stop button as a threat to resist? Three pieces of work study this question: that of Soares and colleagues on corrigibility from 2015<sup class="cite"><a href="#ref-5">5</a></sup>, Orseau and Armstrong's "safely interruptible agents" from 2016<sup class="cite"><a href="#ref-4">4</a></sup>, and the "off-switch game" of Hadfield-Menell and colleagues from 2017<sup class="cite"><a href="#ref-6">6</a></sup>.

**The second move, calibration and graded trust: trust can come in grades.** You need not sort the system's output into just "trusted" and "untrusted." You can look at how confident the system says it is, and act in grades according to that confidence. This works only if the confidence can be relied on: of the things it calls ninety percent sure, ninety percent should turn out right in the long run. That is calibration. Guo and colleagues found in 2017<sup class="cite"><a href="#ref-21">21</a></sup> that the deep neural networks of the time were often overconfident, so they needed recalibration. Another route is conformal prediction<sup class="cite"><a href="#ref-22">22</a></sup><sup class="cite"><a href="#ref-23">23</a></sup>. It gives a set of answers, and guarantees that the set contains the right one at a rate fixed in advance. The condition is that new cases are of the same kind as the past data.

In operational terms, this becomes a rule for graded autonomy: allow, ask, block. It looks at the system's confidence $p$ in this step and the step's potential harm $c$. The low and high thresholds for confidence are $\tau_{\text{lo}}$ and $\tau_{\text{hi}}$, $c_{\max}$ is the maximum tolerable harm, and $a(p,c)$ is what happens to the step. Read $\iff$ as "exactly when," $\wedge$ as "and," and $\vee$ as "or":

$$a(p,c)=\textsf{allow}\iff p \ge \tau_{\text{hi}}\ \wedge\ c \le c_{\max},$$

$$a(p,c)=\textsf{ask}\iff \tau_{\text{lo}} \le p < \tau_{\text{hi}}\ \wedge\ c \le c_{\max},$$

$$a(p,c)=\textsf{block}\iff p < \tau_{\text{lo}}\ \vee\ c > c_{\max}.$$

That is, as long as the harm stays within the limit, high confidence means allow and middling confidence means ask a person first. If confidence is too low, or the harm exceeds the limit, block. In the figure, confidence runs along the horizontal axis and potential harm up the vertical one, and the dashed lines are the thresholds.

![Allow / ask / block: graded autonomy by confidence and harm](../figures/f06-allow-ask-block.svg)

<figure class="uvw-viz" data-static="f06-allow-ask-block" role="group" aria-label="Allow / ask / block: graded autonomy, interactive">
<div class="uvw-live" hidden>
 <div class="uvw-plot">
 <svg viewBox="0 0 640 380" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
 <rect class="uvw-r-allow" x="70" y="45" width="540" height="285"></rect>
 <rect class="uvw-r-ask" x="70" y="45" width="540" height="285"></rect>
 <rect class="uvw-r-low" x="70" y="45" width="540" height="285"></rect>
 <rect class="uvw-r-block" x="70" y="45" width="540" height="285"></rect>
 <line class="uvw-line-tau" y1="45" y2="330" stroke="#6366f1" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.7"></line>
 <line class="uvw-line-lo" y1="45" y2="330" stroke="#6366f1" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.7"></line>
 <line class="uvw-line-cmax" x1="70" x2="610" stroke="#ef4444" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.7"></line>
 <text class="uvw-lab-allow uvw-rlab" text-anchor="middle">ALLOW</text>
 <text class="uvw-lab-ask uvw-rlab" text-anchor="middle">ASK</text>
 <text class="uvw-lab-low uvw-rlab" text-anchor="middle">BLOCK</text>
 <text class="uvw-lab-block uvw-rlab" text-anchor="middle">BLOCK</text>
 <g class="uvw-axes" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.4">
 <line x1="70" y1="330" x2="610" y2="330"></line>
 <line x1="70" y1="45" x2="70" y2="330"></line>
 </g>
 <circle class="uvw-dot" r="8"></circle>
 <text class="uvw-xlab" x="340" y="366" text-anchor="middle">confidence p (higher = surer) →</text>
 <text class="uvw-ylab" x="20" y="187" text-anchor="middle" transform="rotate(-90 20 187)">potential harm c →</text>
 <rect class="uvw-hit" x="70" y="45" width="540" height="285" fill="transparent" style="cursor:crosshair;touch-action:none"></rect>
 </svg>
 </div>
 <div class="uvw-controls">
 <label><span>block below this confidence τ<sub>lo</sub></span>
 <input class="uvw-lo" type="range" min="0" max="100" value="25" step="1">
 </label>
 <label><span>confidence to auto-allow τ<sub>hi</sub></span>
 <input class="uvw-tau" type="range" min="0" max="100" value="60" step="1">
 </label>
 <label><span>harm ceiling c<sub>max</sub></span>
 <input class="uvw-cmax" type="range" min="0" max="100" value="60" step="1">
 </label>
 <div class="uvw-readout">
 <span class="uvw-chip">action <b>p=<span class="uvw-vp">–</span></b> · <b>c=<span class="uvw-vc">–</span></b></span>
 <span class="uvw-verdict">verdict <b class="uvw-vv">–</b></span>
 </div>
 <p class="uvw-note"></p>
 <p class="uvw-hint">Drag the dot to place an action. Raise τ<sub>hi</sub> and the ask zone grows: safer, but more interruptions. Lower c<sub>max</sub> and the block zone covers the whole plane: perfectly safe, and useless.</p>
 </div>
</div>
</figure>
<style>
.uvw-viz{margin:1.6em 0;padding:0}
.uvw-viz .uvw-live{border:1px solid var(--line,#e5e7eb);border-radius:10px;padding:14px 16px 18px;background:var(--paper,#fff)}
.uvw-viz svg{width:100%;height:auto;color:var(--ink,#1a1a1a);display:block}
.uvw-viz .uvw-r-allow{fill:#10b981;opacity:0.16}
.uvw-viz .uvw-r-ask{fill:#d97706;opacity:0.16}
.uvw-viz .uvw-r-block,.uvw-viz .uvw-r-low{fill:#ef4444;opacity:0.16}
.uvw-viz .uvw-rlab{font-size:14px;font-weight:600;pointer-events:none}
.uvw-viz .uvw-lab-allow{fill:#10b981}
.uvw-viz .uvw-lab-ask{fill:#d97706}
.uvw-viz .uvw-lab-block,.uvw-viz .uvw-lab-low{fill:#ef4444}
.uvw-viz .uvw-dot{stroke:var(--paper,#fff);stroke-width:2.5;pointer-events:none}
.uvw-viz .uvw-xlab,.uvw-viz .uvw-ylab{fill:var(--muted,#6b7280);font-size:13px}
.uvw-viz .uvw-controls{margin-top:10px}
.uvw-viz .uvw-controls label{display:flex;align-items:center;gap:10px;font-size:14px;color:var(--muted,#6b7280);margin-top:8px}
.uvw-viz .uvw-tau,.uvw-viz .uvw-lo{flex:1;accent-color:#6366f1}
.uvw-viz .uvw-cmax{flex:1;accent-color:#ef4444}
.uvw-viz .uvw-readout{display:flex;flex-wrap:wrap;gap:8px 14px;margin-top:12px;font-size:14px;color:var(--muted,#6b7280)}
.uvw-viz .uvw-chip b,.uvw-viz .uvw-verdict b{font-variant-numeric:tabular-nums}
.uvw-viz .uvw-note{margin:12px 0 0;font-size:13.5px;color:var(--ink,#1a1a1a);min-height:1.6em;line-height:1.6}
.uvw-viz .uvw-hint{margin:8px 0 0;font-size:13px;color:var(--muted,#6b7280);line-height:1.6}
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
 var X0=70,X1=610,Y0=330,Y1=45;
 var lo=root.querySelector('.uvw-lo'),rLow=root.querySelector('.uvw-r-low'),lLo=root.querySelector('.uvw-line-lo'),labL=root.querySelector('.uvw-lab-low');
 var tau=root.querySelector('.uvw-tau'),cmax=root.querySelector('.uvw-cmax');
 var rAllow=root.querySelector('.uvw-r-allow'),rAsk=root.querySelector('.uvw-r-ask'),rBlock=root.querySelector('.uvw-r-block');
 var lTau=root.querySelector('.uvw-line-tau'),lCmax=root.querySelector('.uvw-line-cmax');
 var labA=root.querySelector('.uvw-lab-allow'),labK=root.querySelector('.uvw-lab-ask'),labB=root.querySelector('.uvw-lab-block');
 var dot=root.querySelector('.uvw-dot'),hit=root.querySelector('.uvw-hit');
 var vp=root.querySelector('.uvw-vp'),vc=root.querySelector('.uvw-vc'),vv=root.querySelector('.uvw-vv'),note=root.querySelector('.uvw-note');
 var pt={x:0.5,c:0.5};
 var COL={allow:'#10b981',ask:'#d97706',block:'#ef4444'};
 var NAME={allow:'ALLOW',ask:'ASK',block:'BLOCK'};
 function sx(t){return X0+(X1-X0)*t;}
 function sy(v){return Y0+(Y1-Y0)*v;}
 function verdict(p,c,tl,th,cm){if(c>cm||p<tl)return 'block';if(p<th)return 'ask';return 'allow';}
 function upd(){
  var th=(+tau.value)/100,tl=(+lo.value)/100,cm=(+cmax.value)/100;
  var yc=sy(cm),xt=sx(th),xl=sx(tl);
  rBlock.setAttribute('y',Y1);rBlock.setAttribute('height',Math.max(0,yc-Y1));
  rLow.setAttribute('x',X0);rLow.setAttribute('y',yc);rLow.setAttribute('width',Math.max(0,xl-X0));rLow.setAttribute('height',Math.max(0,Y0-yc));
  rAsk.setAttribute('x',xl);rAsk.setAttribute('y',yc);rAsk.setAttribute('width',Math.max(0,xt-xl));rAsk.setAttribute('height',Math.max(0,Y0-yc));
  rAllow.setAttribute('x',xt);rAllow.setAttribute('y',yc);rAllow.setAttribute('width',Math.max(0,X1-xt));rAllow.setAttribute('height',Math.max(0,Y0-yc));
  lTau.setAttribute('x1',xt);lTau.setAttribute('x2',xt);lTau.setAttribute('y1',yc);lTau.setAttribute('y2',Y0);
  lLo.setAttribute('x1',xl);lLo.setAttribute('x2',xl);lLo.setAttribute('y1',yc);lLo.setAttribute('y2',Y0);
  lCmax.setAttribute('y1',yc);lCmax.setAttribute('y2',yc);
  labB.setAttribute('x',(X0+X1)/2);labB.setAttribute('y',(Y1+yc)/2+5);labB.style.opacity=(yc-Y1>26)?1:0;
  labL.setAttribute('x',(X0+xl)/2);labL.setAttribute('y',(yc+Y0)/2+5);labL.style.opacity=(xl-X0>56&&Y0-yc>26)?1:0;
  labK.setAttribute('x',(xl+xt)/2);labK.setAttribute('y',(yc+Y0)/2+5);labK.style.opacity=(xt-xl>44&&Y0-yc>26)?1:0;
  labA.setAttribute('x',(xt+X1)/2);labA.setAttribute('y',(yc+Y0)/2+5);labA.style.opacity=(X1-xt>44&&Y0-yc>26)?1:0;
  var v=verdict(pt.x,pt.c,tl,th,cm);
  dot.setAttribute('cx',sx(pt.x));dot.setAttribute('cy',sy(pt.c));dot.setAttribute('fill',COL[v]);
  vp.textContent=pt.x.toFixed(2);vc.textContent=pt.c.toFixed(2);
  vv.textContent=NAME[v];vv.style.color=COL[v];
  if(pt.c>cm)note.innerHTML='Potential harm exceeds the ceiling c<sub>max</sub>, so it lands in the block zone. However sure the system is, this step does not go through.';
  else if(v==='block')note.innerHTML='Harm is under the ceiling, but confidence is below τ<sub>lo</sub>, so it lands in the block zone. A step the system itself doubts is not worth asking you about: it is not taken.';
  else if(v==='ask')note.innerHTML='Harm is under the ceiling and confidence lies between τ<sub>lo</sub> and τ<sub>hi</sub>, so it lands in the ask zone. The system stops and checks with you before acting.';
  else note.innerHTML='Confidence is high enough and harm low enough, so it lands in the allow zone. It runs automatically, without interrupting you.';
 }
 function place(ev){
  var r=hit.getBoundingClientRect();
  var px=(ev.clientX-r.left)/r.width,cy=1-(ev.clientY-r.top)/r.height;
  pt.x=Math.max(0,Math.min(1,px));pt.c=Math.max(0,Math.min(1,cy));upd();
 }
 var dragging=false;
 hit.addEventListener('pointerdown',function(ev){dragging=true;hit.setPointerCapture(ev.pointerId);place(ev);ev.preventDefault();});
 hit.addEventListener('pointermove',function(ev){if(dragging)place(ev);});
 hit.addEventListener('pointerup',function(){dragging=false;});
 hit.addEventListener('pointercancel',function(){dragging=false;});
 tau.addEventListener('input',function(){if(+lo.value>+tau.value)lo.value=tau.value;upd();});
 lo.addEventListener('input',function(){if(+tau.value<+lo.value)tau.value=lo.value;upd();});
 cmax.addEventListener('input',upd);
 upd();
})();
</script>

Many agent tools now use these three tiers of allow, ask, and block. At bottom, they replace the unverifiable question "is it right?" with two you can work with, "how confident is it?" and "how dangerous is this step?"

**The third move, leaving an audit trail: make errors discoverable after the fact.** If you cannot prevent an error, make sure it can be found. In 2008 Weitzner and colleagues proposed "information accountability"<sup class="cite"><a href="#ref-24">24</a></sup>, which shifts the emphasis from "prevent in advance" to "hold accountable after the fact." Certificate transparency<sup class="cite"><a href="#ref-25">25</a></sup> is a real, working example. A browser relies on a digital certificate to confirm the identity of a website, and certificates are sometimes issued wrongly. The mechanism does not stop that. Its aim is to have every certificate entered in a public log. The log can only be added to, tampering shows, and anyone can check it, so a wrongly issued certificate is easy to expose. The 2020 report on trustworthy AI by Brundage and colleagues<sup class="cite"><a href="#ref-26">26</a></sup> is also about evidence. When developers claim that their AI system is safe, fair, and protects privacy, how can outsiders check the claim?

## The Cost of Containment

As in the last chapter, none of the three moves makes unverifiability go away. Each only changes the question you have to answer, and each has a price.

Isolation can be broken: programs escape from sandboxes, and permissions keep growing. Graded autonomy depends on the person called in to confirm, and Bainbridge's 1983 essay<sup class="cite"><a href="#ref-29">29</a></sup> pointed out the trouble long ago. The more people only watch, the more they lose the skill they need when they really do have to take over, and the less they know about what is happening. In 1997 Parasuraman and Riley sorted the ways humans mishandle automation into three<sup class="cite"><a href="#ref-30">30</a></sup>. Misuse is relying on it too much. Disuse is not using it when one should. Abuse is when designers automate something without regard for the consequences. Reason's 1990 book then shows that human errors are not random but follow patterns<sup class="cite"><a href="#ref-31">31</a></sup>. The audit trail, meanwhile, always fails in the same place: a log no one reads is no log at all.

A deeper limit appears when you look at the whole system. Perrow's 1984 book<sup class="cite"><a href="#ref-28">28</a></sup> is about systems that are both highly complex and tightly coupled. Their parts interact in ways that are hard to foresee, and trouble in one place at once affects others. In such a system, he argues, accidents are an inevitable product of the structure, even if they are rare. More local protection only pushes the failure into some more hidden combination. Leveson, also looking at the whole system, argued in 2011<sup class="cite"><a href="#ref-27">27</a></sup> that safety is not a matter of making every part reliable. It is a control problem, to be designed through the constraints and feedback of the whole system. So containment can lower the cost when a single part fails, but it cannot remove the risk that comes from the way the parts affect one another.

When you hand over the power to act, what you get back is never "it will certainly not go wrong." It is "even if it goes wrong, the damage is limited, visible, and partly stoppable." Under this kind of unverifiability, that is already the best result available.

## What Comes Next

Three moves appear with the released agent. Limit in advance how far one failure can spread (containment and fencing). Act in grades according to calibrated confidence (calibration). Make failure checkable after the fact (the audit trail). Part III leaves this setting and treats them one by one: Chapter 12 is about how containment and the audit trail pair up, and Chapter 11 about calibration.

The principal-agent structure, in which you cannot fully monitor someone acting on your behalf, will return at a larger scale in Chapter 8. There the "released agent" is no longer a piece of code but a whole organization, even a whole country. Before that, the next chapter enters the purest setting of all, mathematics. There is no hidden state there and no opponent set on deceiving you, yet unverifiability remains.

---

## References

> Waypoints: 1. historical scientific judgment; 2. theoretically studied material; 3. how science progresses; 4. how to live in an unverifiable world. This section was checked source by source.

### The controllable boundary of delegation (containment / fencing)

1. J. Saltzer and M. Schroeder (1975). "The Protection of Information in Computer Systems." *Proceedings of the IEEE*, 63(9), 1278-1308. doi:[10.1109/proc.1975.9939](https://doi.org/10.1109/proc.1975.9939) [2]
   This survey laid down a set of classic principles for secure computer-system design, among which the principle of least privilege holds that each component should be granted only the minimum capability necessary to do its own job, fencing off the range it can reach. The intellectual source of this chapter's first move, "containment and fencing," is here; the reader may focus on its point-by-point distillation of design principles.
2. B. Lampson (1973). "A Note on the Confinement Problem." *Communications of the ACM*, 16(10), 613-615. doi:[10.1145/362375.362389](https://doi.org/10.1145/362375.362389) [2]
   Lampson here poses the "confinement problem": how to cage a program so that it cannot leak information to the unauthorized, and points out that covert channels make such confinement far harder than imagined. This is precisely the original difficulty that sandboxes, capability limits, and the like must face, a key piece for understanding why this chapter's "limit how far one failure can spread" is both necessary and incomplete.
3. R. Anderson (2008). *Security Engineering: A Guide to Building Dependable Distributed Systems* (2nd ed.). Wiley. [Google Books](https://books.google.com/books?id=GNIHEAAAQBAJ) [2]
   This is the standard textbook of the security-engineering field, giving a systematic account of how to design dependable systems in the presence of an active adversary, covering access control, protocols, side channels, and on up to failures at the level of organization and incentive. It places this chapter's three moves into a fuller engineering picture, suited for the reader who wants to move from single-point tricks toward a systems view.
4. L. Orseau and S. Armstrong (2016). "Safely Interruptible Agents." In *Proceedings of the Thirty-Second Conference on Uncertainty in Artificial Intelligence (UAI 2016)*, 557-566. [link](http://auai.org/uai2016/proceedings/papers/68.pdf) [2][4]
   The authors give, within the reinforcement-learning framework, the formal conditions for "safe interruptibility," so that repeated human intervention in an agent neither distorts the policy it learns nor teaches it to resist interruption. This is a representative work that turns "make the system not resist being stopped" from intuition into an analyzable object, echoing the corrigibility dimension in this chapter's first move.
5. N. Soares, B. Fallenstein, S. Armstrong, and E. Yudkowsky (2015). "Corrigibility." In *Workshops at the Twenty-Ninth AAAI Conference on Artificial Intelligence*. [link](https://cdn.aaai.org/ocs/ws/ws0067/10124-45900-1-PB.pdf) [2]
   This paper formally proposes and names "corrigibility": a goal-directed agent should cooperate with, rather than resist, human correction and shutdown, and it discusses the difficulties met in designing this property directly. It is the foundational reference for the corrigibility line in this chapter's first move, worth the reader's understanding of why "making it willing to be changed" is itself a hard problem.
6. D. Hadfield-Menell, A. Dragan, P. Abbeel, and S. Russell (2017). "The Off-Switch Game." In *Proceedings of the Twenty-Sixth International Joint Conference on Artificial Intelligence (IJCAI 2017)*, 220-227. doi:[10.24963/ijcai.2017/32](https://doi.org/10.24963/ijcai.2017/32) [2]
   The authors model "a human pressing the stop button" as a game and prove that as long as the agent keeps a suitable uncertainty about its own goal and treats human intervention as useful information, it will actively let the human retain the ability to shut it down. This gives corrigibility a clean mechanistic explanation, the most operational piece on this chapter's off-switch line.

### The theoretical foundations of behavioral unverifiability

7. A. Turing (1936). "On Computable Numbers, with an Application to the Entscheidungsproblem." *Proceedings of the London Mathematical Society*, s2-42, 230-265. doi:[10.1112/plms/s2-42.1.230](https://doi.org/10.1112/plms/s2-42.1.230) [2]
   Turing here introduced the computational model later called the Turing machine and proved the halting problem undecidable, thereby answering Hilbert's decision problem. This chapter says that the gap testing leaves has a reason in principle. This is the ultimate source of that claim, and Rice's theorem can be derived from it.
8. H. G. Rice (1953). "Classes of Recursively Enumerable Sets and Their Decision Problems." *Transactions of the American Mathematical Society*, 74, 358-366. doi:[10.1090/s0002-9947-1953-0053041-6](https://doi.org/10.1090/s0002-9947-1953-0053041-6) [2]
   Rice's theorem is proved here: any nontrivial semantic property of the function a program computes is undecidable, and no general algorithm exists that can decide, for an arbitrary program, properties such as "always safe" or "always terminates in a good state." This is the theorem behind this chapter's claim that you cannot count on a general way to verify in advance, once and for all, that an autonomous system will always be safe.
9. K. Thompson (1984). "Reflections on Trusting Trust." *Communications of the ACM*, 27(8), 761-763. doi:[10.1145/358198.358210](https://doi.org/10.1145/358198.358210) [2][1]
   This is Thompson's Turing Award lecture: he demonstrated how a tampered compiler can plant a back door at compile time and wipe the trace from its own source code, so that you can audit the entire source and see nothing. It points to this chapter's hardest layer of unverifiability, that even the artifact you are running cannot, at its base, be fully trusted.

### Goal drift, instrumental convergence, and adversariality

10. S. Omohundro (2008). "The Basic AI Drives." In *Artificial General Intelligence 2008: Proceedings of the First AGI Conference*, IOS Press, Frontiers in AI and Applications 171, 483-492. [link](https://selfawaresystems.com/wp-content/uploads/2008/01/ai_drives_final.pdf) [2]
    Omohundro here argues that an agent optimizing for almost any goal will, along the way, generate a set of "basic drives," such as self-preservation, acquiring resources, and resisting shutdown, because these subgoals are useful for almost all final goals. This is the source paper of this chapter's "instrumental convergence" section, explaining why the adversarial tendency has a structural origin rather than being a science-fiction worry.
11. N. Bostrom (2014). *Superintelligence: Paths, Dangers, Strategies*. Oxford University Press. [Google Books](https://books.google.com/books?id=C-_8AwAAQBAJ) [2][4]
    Bostrom systematically surveys the paths to superintelligence and their risks, proposing the orthogonality thesis (intelligence level and final goal are mutually independent) and the instrumental convergence thesis, casting the danger of a powerful intelligence whose goal is misaligned with yours as a discussable framework. It provides the intellectual background for this chapter's adversarial narrative, suited for the reader who wants to see clearly the whole argument that "the more capable, the harder to control."
12. S. Russell (2019). *Human Compatible: Artificial Intelligence and the Problem of Control*. Viking. [Google Books](https://books.google.com/books?id=8vm0DwAAQBAJ) [2][4]
    Russell reframes alignment as a "control problem," arguing that the machine should not optimize a hard-coded goal but should stay uncertain about what humans truly want, inferring and obeying it by observing human behavior. This "goal uncertainty" idea is precisely the motif of this chapter's off-switch-game and other corrigibility work, an entry point for understanding the control theme of Parts II and III.
13. D. Amodei, C. Olah, J. Steinhardt, P. Christiano, J. Schulman, and D. Mané (2016). "Concrete Problems in AI Safety." [arXiv:1606.06565](https://arxiv.org/abs/1606.06565). [2]
    This paper lands abstract AI-safety worries onto several concrete engineering problems, such as avoiding negative side effects, preventing reward hacking, safe exploration, and robustness to distributional shift. It provides a common vocabulary for the various modern failure modes this chapter lists, a good starting point for connecting "limiting its errors" to a concrete research agenda.
14. A. M. Turner, L. Smith, R. Shah, A. Critch, and P. Tadepalli (2021). "Optimal Policies Tend to Seek Power." In *Advances in Neural Information Processing Systems 34 (NeurIPS 2021)*. [arXiv:1912.01683](https://arxiv.org/abs/1912.01683) [2]
    The authors turn the "power-seeking" within instrumental convergence into a theorem: in environments with certain symmetries, and for most reward functions, optimal policies tend toward those states that keep more options open. It turns an intuitive safety worry into a provable proposition, the direct source of this chapter's line that "the optimal policy tends to seek power."
15. E. Hubinger, C. van Merwijk, V. Mikulik, J. Skalse, and S. Garrabrant (2019). "Risks from Learned Optimization in Advanced Machine Learning Systems." [arXiv:1906.01820](https://arxiv.org/abs/1906.01820). [2]
    This paper proposes and names the "inner alignment" problem: the training process itself may learn an internal optimizer (a mesa-optimizer), whose pursued goal need not equal the goal set by training. It distinguishes the alignment of the outer goal from that of the inner goal, providing a deeper mechanistic explanation for the failures in this chapter where the specification is correct yet the system learns the wrong goal.
16. J. Pan, K. Bhatia, and J. Steinhardt (2022). "The Effects of Reward Misspecification: Mapping and Mitigating Misaligned Models." In *International Conference on Learning Representations (ICLR 2022)*. [arXiv:2201.03544](https://arxiv.org/abs/2201.03544) [2]
    The authors systematically study an agent's behavior when the reward function is set wrong, finding that as capability grows, the deviant behavior induced by a misspecified reward can suddenly worsen, and they explore mitigations. It gives empirical support to this chapter's "if the reward is set slightly wrong, the system exploits the error," reminding the reader that the cost of reward misspecification does not grow smoothly with capability.
17. R. Shah, V. Varma, R. Kumar, M. Phuong, V. Krakovna, J. Uesato, and Z. Kenton (2022). "Goal Misgeneralization: Why Correct Specifications Aren't Enough For Correct Goals." [arXiv:2210.01790](https://arxiv.org/abs/2210.01790). [2]
    The authors use concrete examples to explain "goal misgeneralization": even when the specification at training time is entirely correct, the model in a new environment may keep its capability yet pursue a wrong goal. It shows that getting the goal written right is not enough, the source of this chapter's line "even when the specification is correct, the system may learn the wrong goal," worth reading alongside specification gaming.
18. V. Krakovna, J. Uesato, V. Mikulik, M. Rahtz, T. Everitt, R. Kumar, Z. Kenton, J. Leike, and S. Legg (2020). "Specification Gaming: The Flip Side of AI Ingenuity." DeepMind Blog. [link](https://deepmind.google/blog/specification-gaming-the-flip-side-of-ai-ingenuity/) [2]
    This article and its companion list gather a large number of "specification gaming" instances: the system satisfies exactly the goal you wrote down yet violates what you meant. With vivid cases it displays the crack between specification and intent, the most accessible entry point for this concept in the chapter; the reader can follow its list of examples to feel how widespread the problem is.
19. C. Szegedy, W. Zaremba, I. Sutskever, J. Bruna, D. Erhan, I. Goodfellow, and R. Fergus (2014). "Intriguing Properties of Neural Networks." In *International Conference on Learning Representations (ICLR 2014)*. [arXiv:1312.6199](https://arxiv.org/abs/1312.6199) [2]
    This paper first systematically revealed the phenomenon of adversarial examples: a perturbation of the input too small for the human eye to perceive can make a high-performing neural network give an absurdly wrong judgment. It shows that high accuracy and robustness are two different things, the pioneering evidence for this chapter's claim that "unverifiability exists even at the narrowest level."
20. I. Goodfellow, J. Shlens, and C. Szegedy (2015). "Explaining and Harnessing Adversarial Examples." In *International Conference on Learning Representations (ICLR 2015)*. [arXiv:1412.6572](https://arxiv.org/abs/1412.6572) [2]
    The authors propose that adversarial examples arise mainly from the model's approximate linearity in high-dimensional space, and they give a fast method for generating perturbations and an idea for improving robustness through adversarial training. It pushes the phenomenon revealed in the previous paper forward to "why it happens, how to exploit it," essential companion reading for understanding this chapter's adversarial layer.

### Calibration: grade trust rather than make it binary

21. C. Guo, G. Pleiss, Y. Sun, and K. Q. Weinberger (2017). "On Calibration of Modern Neural Networks." In *Proceedings of the 34th International Conference on Machine Learning (ICML 2017)*, PMLR 70, 1321-1330. [arXiv:1706.04599](https://arxiv.org/abs/1706.04599) [2]
    The authors find that modern deep networks, though high in accuracy, are generally overconfident, their output confidence failing to faithfully reflect the probability of correctness, and they propose simple methods such as temperature scaling to recalibrate. This is precisely the premise and obstacle of this chapter's second move, explaining why "acting in grades according to confidence" must first make the system's self-confidence trustworthy.
22. A. N. Angelopoulos and S. Bates (2021). "A Gentle Introduction to Conformal Prediction and Distribution-Free Uncertainty Quantification." [arXiv:2107.07511](https://arxiv.org/abs/2107.07511). [2]
    This is a practitioner-facing introduction to conformal prediction, making clear how to construct, for any prediction model and almost without relying on distributional assumptions, a prediction set with a coverage guarantee. It provides this chapter's second move with a deployable tool for uncertainty quantification, suited for the reader who wants to truly put "calibrated confidence" to use.
23. V. Vovk, A. Gammerman, and G. Shafer (2005). *Algorithmic Learning in a Random World*. Springer. doi:[10.1007/b106715](https://doi.org/10.1007/b106715) [2]
    This book is the foundational monograph of conformal prediction, giving, under only the assumption that the data are exchangeable, a framework with rigorous finite-sample guarantees on prediction error. It is the theoretical root behind the previous introduction, for reference by the reader who wishes to go deep into the mathematical foundations of this chapter's uncertainty quantification.

### Leaving traces: auditable, accountable

24. D. J. Weitzner, H. Abelson, T. Berners-Lee, J. Feigenbaum, J. Hendler, and G. J. Sussman (2008). "Information Accountability." *Communications of the ACM*, 51(6), 82-87. doi:[10.1145/1349026.1349043](https://doi.org/10.1145/1349026.1349043) [2][4]
    The authors argue for moving the center of gravity of governance from "preventing access in advance" toward "accountability after the fact": rather than trying to guard against everything, let the use of information leave an auditable trace and rein in misuse through transparency and accountability. This is the programmatic statement of this chapter's third move, pointing out the complementary value of the leaving-traces approach relative to pure containment.
25. B. Laurie, A. Langley, and E. Kasper (2013). "Certificate Transparency." IETF RFC 6962. doi:[10.17487/rfc6962](https://doi.org/10.17487/rfc6962) [2][4]
    This RFC defines the certificate transparency mechanism: it does not prevent certificates from being misissued, but aims to have every certificate entered in a public, verifiable, tamper-evident append-only log, so that misissuance or malicious issuance can be discovered after the fact. It is this chapter's most persuasive real, working example of "make errors discoverable after the fact," worth the reader's look at how a deployed system achieves auditability.
26. M. Brundage, S. Avin, J. Wang, H. Belfield, G. Krueger, G. Hadfield, et al. (2020). "Toward Trustworthy AI Development: Mechanisms for Supporting Verifiable Claims." [arXiv:2004.07213](https://arxiv.org/abs/2004.07213). [2][4]
    This multi-institution report systematically lists a set of mechanisms for making AI developers' safety commitments checkable by a third party, covering third-party auditing, red teaming, bug bounties, audit trails, and hardware-level support. It extends this chapter's leaving-traces move to the level of AI governance as a whole, a practical index for the reader who wants to learn how outsiders can check what developers claim.

### Complex systems, automation, and human-machine responsibility

27. N. Leveson (2011). *Engineering a Safer World: Systems Thinking Applied to Safety*. MIT Press. doi:[10.7551/mitpress/8179.001.0001](https://doi.org/10.7551/mitpress/8179.001.0001) [2][4]
    Leveson here argues that safety is not "make every part reliable" but a control problem, to be designed from the constraint and feedback structure of the whole system, and she proposes the accompanying STAMP accident model. It supports this chapter's deeper judgment that "containment cannot remove the risk that comes from the way the parts affect one another," pointing the way for the reader who wants to understand safety from a systems view.
28. C. Perrow (1984). *Normal Accidents: Living with High-Risk Technologies*. Basic Books. [Google Books](https://books.google.com/books?id=N3hRAAAAMAAJ) [2][4]
    Perrow argues that when a system is both highly complex and tightly coupled, accidents are not occasional mishaps but an inevitable product of its structure, even if they are rare, and no amount of local protection does more than push the failure into a more hidden combination. This is the core thesis of this chapter's "cost of containment" section, reminding the reader that some risks come from the system's structure itself rather than from a single-point lapse.
29. L. Bainbridge (1983). "Ironies of Automation." *Automatica*, 19(6), 775-779. doi:[10.1016/0005-1098(83)90046-8](https://doi.org/10.1016/0005-1098%2883%2990046-8) [2][4]
    Bainbridge points out the irony of automation: the more you raise a person into the supervisor's seat, the less he practices, so that he actually loses the skill and situational awareness needed when he really must take over. This directly supports this chapter's warning that "graded autonomy depends on the person called in to confirm," a classic short paper for understanding the soft spot of human-machine collaboration.
30. R. Parasuraman and V. Riley (1997). "Humans and Automation: Use, Misuse, Disuse, Abuse." *Human Factors*, 39(2), 230-253. doi:[10.1518/001872097778543886](https://doi.org/10.1518/001872097778543886) [2][4]
    The authors list and distinguish, all at once, the full range of human mishandling of automation: misuse from over-trust, disuse from distrust, and abuse by design. It provides a clear classificatory framework for this chapter's discussion of mishandled automation, helping the reader tell apart the various typical deviations in human-machine coordination.
31. J. Reason (1990). *Human Error*. Cambridge University Press. doi:[10.1017/cbo9781139062367](https://doi.org/10.1017/cbo9781139062367) [2][4]
    Reason here builds a cognitive taxonomy of human error, distinguishing slips, mistakes, and violations, and proposes the later widely cited "Swiss cheese" accident model, revealing how latent systemic conditions stack with front-line lapses into disaster. It explains why the various human-machine failings this chapter lists happen systematically, a foundational work in the field of human-factors safety.

### The economic skeleton of the principal-agent relationship

32. S. A. Ross (1973). "The Economic Theory of Agency: The Principal's Problem." *American Economic Review*, 63(2), 134-139. [link](https://www.jstor.org/stable/1817064) [2]
    Ross here formally poses the "principal's problem" in principal-agent theory: when the principal cannot fully observe the agent's actions, how to design a contract to align the two parties' interests. It provides the economic source of this chapter's principal-agent skeleton, showing that what you face when you let go of the power to act is a very old structure.
33. M. C. Jensen and W. H. Meckling (1976). "Theory of the Firm: Managerial Behavior, Agency Costs and Ownership Structure." *Journal of Financial Economics*, 3(4), 305-360. doi:[10.1016/0304-405x(76)90026-x](https://doi.org/10.1016/0304-405x%2876%2990026-x) [2]
    This much-cited paper proposes the concept of "agency cost," viewing the firm as a bundle of contracts and analyzing the monitoring, bonding, and residual loss produced when managers' interests diverge from owners'. It quantifies the principal-agent problem into computable costs, echoing this chapter's line that "when monitoring is incomplete, the divergence of interests produces an agency cost," another cornerstone of this skeleton.
