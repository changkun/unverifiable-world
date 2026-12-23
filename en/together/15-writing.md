---
status: done
synopsis: It is getting cheaper and cheaper to write something that looks right, and no cheaper to find out whether it is. Who gets the extra work?
---
# Writing faster than checking {#sec-writing}

In March 2023 two lawyers in New York submitted a document to a federal court, opposing the other side's request to dismiss their case. It cited a number of earlier decisions. The other side's lawyers looked them up and told the court in writing that some of them could not be found.

The judge ordered the two to hand over the full text of these decisions. They did. The texts looked like judgments, with judges' names, case numbers and reasoning. Six of the cases had never existed, and their texts had been written by ChatGPT. For one more, not even a false text could be produced. The lawyer who had written the document admitted that he had looked for one of the cases and not found it. The other lawyer, who had signed it, had neither read the decisions nor checked them [@mata2023].

In June the judge fined the two lawyers and their firm $5,000 in total and ordered them to write to every judge whose name had been put on a false decision. There is nothing wrong in itself, he said, with using a reliable tool for assistance, but lawyers are responsible for the accuracy of what they submit. They were punished because they went on defending the false decisions after these had been questioned. Had they come clean at that point, things would have been very different.

It did not stop there. One researcher collects court decisions from around the world that mention invented material. By December 21, 2026, there were 2,470 [@charlotin2026].

## Two prices

[@sec-verified] said that the advantage of checkable evidence is that it takes effort to find and little to check. Artificial intelligence brings the reverse: little effort to write, and a lot to check.

A decent-looking document used to take days, and now takes minutes. Finding out whether it is right still means looking up the sources one by one, understanding them and comparing. A complete and well-formatted text used to show, to some degree, that someone had taken trouble over it, and readers could check a little less. That signal is gone.

The maintainers of the software curl have recorded the change [@stenberg2025; @stenberg2026]. curl is a program for transferring data. It is in almost every device that connects to a network, and its security team has seven people. In 2025 about a fifth of the reports of security flaws they received were empty text written by machines, and only about 5 percent described a real flaw. Every report looked convincing. Three or four people had to spend between half an hour and three hours each to establish that it had found nothing. In January 2026 the project gave up a practice of many years: paying a reward to anyone who reported a real flaw [@stenberg2026bounty].

A few months later things changed again. The empty reports had almost disappeared, and the quality was better. The number, however, had grown to four or five times that of two years before [@stenberg2026pressure]. Most reports had been made with artificial intelligence, and more of them had found something real. For the maintainers it was even more tiring, because real reports also have to be checked one by one. In July they stopped accepting reports for a month [@stenberg2026bliss].

So the burden of checking does not come only from what is false. Whenever writing speeds up more than checking, those who check become the bottleneck, whether what is written is true or not.

## Cheap to check, and nobody checked

Some things are in fact very cheap to check.

A study in 2026 examined the references of about 2.5 million biomedical papers. In 2023 about one paper in 2,800 cited a work that does not exist. By early 2026 it was one in 277 [@topaz2026]. Another study, of papers at computer science conferences, estimated that checking all the references of a paper by program costs about four cents [@russinovich2026]. These studies did not show that every false reference came from artificial intelligence.

It costs a few cents, and nobody did it. The authors may have thought that software could not be that wrong. The reviewers may have thought that the authors had of course read what they cited. The readers may have thought that the journal had checked.

This kind of mistake does not fit the table in [@sec-missing]. The standard is clear. The event is in the past. The evidence is in the library, everyone can see it, checking costs next to nothing, and usually nobody meant to cheat. What is missing is only a person who checks. The expired certificate in [@sec-records] is the same kind of case.

## The person in the middle

The usual remedy is to have a person check the result. It sounds safe. How much it achieves depends on the position that person is in.

In 1983 the engineering psychologist Lisanne Bainbridge wrote a very short paper about automated factories [@bainbridge1983]. The machine takes over the easy parts and leaves the hardest to people. People are asked to watch a machine that rarely goes wrong, but nobody can keep their attention for even half an hour on something that hardly changes. Without practice they slowly lose their skill, and yet they are the ones who have to take over when something does go wrong.

Experiments forty years later found similar difficulties. Researchers had radiologists read X-ray images with suggestions that were said to come from artificial intelligence. Some of the suggestions were wrong on purpose. When the suggestion was wrong, the accuracy of very experienced doctors fell from more than 80 percent to less than half [@dratsch2023]. In another study recruiters had to screen résumés. Those who were given a weaker AI system judged more accurately, which the researcher attributes to their having stayed alert [@dellacqua2022]. That second study has not been formally published.

Someone who has to click "approve" several hundred times a day often has no time to look at the content. Things pass through that person's hands and the responsibility stays there, but nobody has made a judgment.

The two lawyers were not that busy, and they too only passed things on. One passed on what a program had written, and the other put a signature under what had been passed to him.

## What a signature means

A signature on a court document means "I have checked this, and I answer for it". Many other signatures mean the same: an accountant's on a financial statement, a doctor's on a prescription, an engineer's on a drawing, an author's on a paper.

The tools have changed and the meaning of the sentence has not. But for it to stay true, someone has to do the checking. If there is too much to check, the honest thing is to narrow what the signature covers and to say what was checked and what was not: "I have verified each figure in section 3. The quotations in section 5 have not been checked." A sentence like this is far more useful than a vague signature, because readers know where they need to look next.

## What can be done

**Whoever writes supplies the evidence.** With a citation, give a link that opens and the page number. With a report of a flaw, give the steps that reproduce it. With a change to a program, give a test that can be run. The work of checking is then spread over many people, each of whom checks only their own part. What comes without evidence may be turned away.

**Accept only as much as you can check.** If a reviewer can read only three papers a month with care, do not send ten. curl stopped accepting reports for a month. The paper archive arXiv no longer accepts review articles in computer science directly [@arxiv2025]. Both admit that they cannot check everything. Some good things will be missed this way, and that is better than pretending that everything has been checked.

**Put people where a mistake is expensive.** As [@sec-probability] said, the lines between acting, asking and stopping are set by costs. Let the small things that can easily be undone go through, and people will have the energy to look at the few that really matter.

**Let machines help with checking, but use a different source.** Checking references by program is quick and cheap, and there is no reason not to do it. Be careful about having a model check its own writing. Where it goes wrong in writing, it often fails to notice in reading. This is the situation described in [@sec-many].

**Keep some of the work for yourself.** People who have never written anything of their own find it hard to see where others went wrong.

Supervising machines whose output is beyond people's ability to judge is a field of research of its own. The author's book [*An Introduction to Scalable Oversight*](https://changkun.de/scalable-oversight/en/) is about it. How to test a program that acts on its own is treated in more detail in [*Agent Evaluation*](https://changkun.de/agent-eval/en/).

## The used car

Descriptions on used car websites now mostly read smoothly too: "good condition, regularly serviced, clean interior". Such words were never checkable evidence. In the past, though, a seller who wrote well had at least put in a little effort.

What deserves attention is what the seller has attached. Are there photographs of the service receipts? Is the vehicle number in them the number of this car? Where may you take it to be inspected?

The chapters so far have made many claims and given much advice. They, too, are something that was written. Now it is their turn to be checked.
