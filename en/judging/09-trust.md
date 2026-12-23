---
status: done
synopsis: When you cannot find out how someone will act, you can look at what they put first, or make them answer for the consequences.
---
# Trust and guarantees {#sec-trust}

In October 2021 someone using the name Jia Tan sent a first patch, a proposal to change a small piece of code, to the software project xz. The software compresses files. Many Linux systems have it installed, and for years one person had maintained it in his spare time. There was nothing wrong with the patch, nor with the many that followed.

The next spring two unfamiliar names appeared on the project's mailing list. They complained again and again that updates were slow, and pressed the maintainer to hand over control. The maintainer, Lasse Collin, answered that he had long had mental health problems, and that this was an unpaid hobby project. Jia Tan had been helping all along and gradually became a co-maintainer. The name was added to the project's description at the end of 2022. The first version released by Jia Tan alone came out in March 2023. In February 2024 Jia Tan hid a backdoor in what looked like test files, put it into the project's code, and then released versions that contained it [@cox2024xz]. A backdoor is a hidden way in that lets those who know it bypass the checks. On some systems the remote login program also happens to use xz, and that program was the target. Two years and four months had passed since the first patch.

Andres Freund, who found the backdoor, works on databases. While preparing a performance test, Freund noticed that the login program was using an unusual amount of processor time, and remembered that a checking tool had reported an error a few weeks earlier that made no sense. The trail led to the problem [@freund2024]. By then the versions with the backdoor had reached the test releases and the continuously updated releases of several Linux systems, but not the stable releases that most people use. Freund said that finding it had taken many coincidences.

Who Jia Tan is has never been publicly established. The two accounts that pressed the maintainer were probably accomplices, since neither left any trace elsewhere, but this too is an inference.

The maintainer had not been careless. Someone sent him useful work for more than two years and was given more access in return, and that is how almost everyone decides whom to trust. The question is what such a record can really show.

## What a good record shows

In the eighteenth century Hume described a sensible knave [@hume1751]. Such a person keeps the rules most of the time, because a reputation for honesty is useful to him. He breaks them only on the one occasion when it pays very well and nobody will find out.

As long as honesty still pays, the sensible knave and the honest person leave identical records. Someone who borrowed small sums ten times and always paid on time has shown that keeping faith over small sums served them, or that they keep faith. The record alone cannot tell you which. A longer record rules out carelessness and incompetence. It does not rule out someone who is waiting for a chance.

This is the range discussed in [@sec-partial]. A record holds only for the situations it went through. If keeping faith was never once expensive, the record does not show what the person will do when it is.

## What they put first

There are, then, two ways of trusting a person. One is to trust the record: as they were, so they will probably be. The other is to trust their priorities: when several good things cannot all be had, which do they put first [@ou2026trusting]? Most of the time the two lead to the same conclusion. They part when something goes wrong.

Priorities show only in a conflict. When honesty is to their advantage, everyone is honest. When criticism will change nothing, everyone welcomes it. Watch for other moments:

- When telling the truth costs something. The mechanic you hired says "don't buy this one", and gives up a commission.
- When the other side cannot strike back. How someone treats people without power says more than how they treat customers.
- When promising is easy and keeping the promise is hard. If someone often says "that I can't do", their promises are worth more.

Economists say that for a signal to separate two kinds of people, it must cost more for those who want to pose as the other kind [@spence1973]. Two years of good patches have a cost, of course. A patient attacker with backing can afford it. The patches show that this person is skilled and willing to spend time. They do not show for whom.

## After a mistake

Everyone makes mistakes. When someone has made one, do you go on trusting them or stop? If you trust the record, you can only turn your trust down a little, without being able to say why. If you look at priorities, you can ask further: was this a mistake of ability or of priorities? Ability can be improved. Priorities are much harder to change.

A mechanic put a part in backward, and your car broke down on the road. Three questions help to tell the two apart.

1. Does the mechanic admit the damage? "I meant well, but I cost you your day" admits it. "I meant well, you can't blame me for this" does not.
2. Has anything changed in how the work is done? If it goes on as before although the consequences are known, the consequences rank low.
3. Did the mechanic know earlier and say nothing? If not, this one does not count. Knowing it, and admitting it only after you found out, puts saving face ahead of your loss.

If the answer to one of the three is bad, it looks more like a mistake of priorities, and trust should be withdrawn.

Researchers had people judge job applicants who faced an accusation. When the accusation concerned ability, an apology restored more trust than a denial. When it concerned integrity, a denial worked better, but if the accusation was then proved, those who had denied it lost more [@kim2004]. Onlookers, too, distinguish the two kinds of mistake, and until the facts are established a denial sometimes pays better.

## Let those who know bear the consequences

All this assumes that you have a chance to get to know the other person. When you buy a used car, you usually meet the seller once, and there are no priorities to observe. Then a different idea helps. Leave aside what kind of person the seller is, and arrange the consequences so that a lie hurts the one who tells it.

In 1970 the economist George Akerlof explained what happens without such an arrangement [@akerlof1970]. Suppose there are a hundred cars, worth anything from zero to $100,000 to their owners, evenly spread, $50,000 on average. To a buyer the same car is worth 50 percent more. Every one of them could be sold. But the buyers cannot tell good from bad and can only offer according to the average. For a car worth $50,000 on average they will pay at most $75,000. The owners of the best cars find that too little and withdraw. The remaining cars are worse on average, the offers fall with them, and another group of owners leaves. After a few rounds only the worst cars are left on the market.

```{figure}
//| figure: lemons
//| label: fig-lemons
//| fig-cap: Buyers offer only what the cars still on sale are worth on average, and the good cars leave round by round. Each bar is a car, taller for a more valuable one. The figures are invented.
```

The real market for used cars has not collapsed. A study by the American Federal Trade Commission in 1986 found no sign that cars up to seven years old were worse when sold privately than when sold elsewhere. Their sellers probably did not know either whether the car would break down. Among cars of eight years and more, those bought from strangers through newspaper ads were clearly worse than those bought from friends and relatives [@lacko1986]. The more the seller knows that the buyer does not, and the less they know each other, the closer Akerlof's story comes to the facts. Dealers, warranties and introductions through acquaintances may be just what has kept the market from collapsing.

Four arrangements are common. Each moves part of the consequences to someone who knows the truth or is able to find it out.

**Warranties.** If the seller repairs the car when it breaks down, the repair bill moves from your risk to theirs. People often say that things sold with a warranty are better. The same study found no such connection. Used cars with a warranty cost about ten percent more and were no better. A warranty means that someone else pays for repairs. It does not necessarily mean that the car is good.

**Deposits.** They work only if they are large enough. In the United States an accused person can be released before trial. Of those released on their own promise alone, about a quarter do not appear on the day. Those who paid a small part of the sum as a deposit do little better. Those who paid the full amount in cash do about as well as those with a commercial bail bond [@helland2004].

**Guarantors.** A third person vouches, and pays if things go wrong. In the same study, among defendants in similar circumstances, those with a commercial bondsman were 28 percent less likely to miss their court date than those released on a promise. Among those who did miss it, they were 53 percent less likely to remain at large for long. The bondsman stands to lose money, and so checks, sends reminders, and goes out to bring people back. A deposit makes one person pay. A guarantor adds a second person with a reason to check.

**Reputation.** A good name can be seen as a deposit built up over many years. Researchers had an eBay seller with many good reviews sell matched lots of old postcards, some under the established account and some under new ones. Buyers paid about 8 percent more to the old account [@resnick2006]. That difference gives the seller a reason to stay honest. It has its limit too. If cheating once brings in more than the account is worth, the deposit is too small.

## Who guards the guards

Audits, licenses, insurance and quality inspection are all guarantees. The sociologist Susan Shapiro pointed out that these institutions pass our trust on to the people who run them. Those people then need someone to watch them as well, and so on, layer upon layer [@shapiro1987].

Software has an example that goes all the way. The code a programmer writes must be translated by another program, called a compiler, into a form the machine can run. In a lecture in 1984 Ken Thompson showed that a compiler can be tampered with so that it secretly adds a backdoor when it translates the login program, and adds the tampering itself when it translates its own code [@thompson1984]. The compiler's code is then restored to its clean state, and only the tampered program remains. From then on, reading either the login program or the compiler line by line shows nothing wrong. Reading the code cannot reveal it. It takes a different kind of check, and that check relies on yet another tool.

The case of xz stopped at such a layer. Part of the backdoor was only in the archive that was released for download and not in the public code, and a maintainer signed and released that archive. People who read the code believed they were examining what everyone was using.

A check always has to stop at some layer, and below it lies trust. What you can do is to have that layer in plain sight. Know whom you are finally trusting, with what, and who bears the loss if it goes wrong, and grant access in proportion. Access to xz was not granted in haste. Jia Tan first sent patches, could change the code directly only after more than a year, and could release versions only some months later. In the end, though, Jia Tan alone could change the code and release it, and no second person looked.

## Back to the used car

The seller knows whether the car has been flooded, and you do not. There are now a few more things you can do. Ask to have "never flooded" written into the contract, with the right to return the car for a full refund if it turns out otherwise. If the sentence is untrue, the seller now pays for it. If the seller refuses to write it, that is information too. Go to a dealer who has been in town for many years, whose name is worth more than that of a seller you meet once. When a mechanic inspects the car, pay the bill yourself and do not let the seller pay it.

After all this you still do not know whether the car was flooded. But if you are wrong, you lose less, and if the seller cheats, it costs the seller more.

Trust therefore comes in degrees. You may be willing to trust a dealer, and still not willing to pay in full without seeing the car. To say how far your trust goes, the two words "trust" and "distrust" are not enough.
