---
status: done
synopsis: No number of examples proves that something always holds. It is possible to step back, guarantee a clearly stated range, and stay inside it.
---
# Guarantees with a range {#sec-partial}

Give every positive whole number a score. The number 1 scores 1 point. A square is a number times itself, such as 4, 9 or 16. Any number that can be divided by a square larger than 1, such as 4, 12 or 18, scores 0. A prime is a number that can be divided only by 1 and itself, such as 2, 3, 5 or 7. Every remaining number is a product of different primes. If the count of those primes is even, it scores 1 point, and if the count is odd, minus 1. So 6, which is 2 times 3, scores 1, and 7, itself a prime, scores minus 1.

Now add up the scores from 1 onward. The positive and negative points cancel each other, and the total goes up and down without ever getting large. In 1897 the mathematician Franz Mertens did this by hand up to ten thousand, and found that the total never went beyond the square root of the number reached: within 10 at 100, within 100 at 10,000. He thought it very likely that this always holds.

```{figure}
//| figure: mertens
//| label: fig-mertens
//| fig-cap: The running total from 1. The dashed lines are the bounds given by the square root. The slider goes up to one hundred thousand.
```

Others later carried the check by computer to 7.8 billion, and every number obeyed. Apart from the first few dozen, the total never even got beyond 60 percent of the way to the bound.

In 1985 two mathematicians proved that the pattern is false [@odlyzko1985]. There is some number at which the total crosses the bound. They did not find the number. They only proved that it exists. To this day nobody knows what it is. It is known to be larger than ten thousand trillion [@hurst2016], and the best upper limit is a number with more than eight million trillion digits [@kim2025].

7.8 billion examples agreed, and the conclusion was still wrong.

## What examples can show

When we believe in a rule, it is mostly because we have seen many examples. The sun rises every day, the buns at this shop have always been good, this colleague has never been late. Such reasoning is useful, and we could not live without it.

Mertens's pattern shows its limits. Examples speak for the cases that were checked. To turn them into "always" is to add a great deal, and nobody has checked what was added.

The number of examples can mislead as well. 7.8 billion sounds like a lot, but the first exception may lie far outside that range, and on that scale 7.8 billion is no different from ten. Checking from the smallest upward always covers the first stretch only, and the numbers beyond may look different. Choosing cases at random is another matter, which [@sec-sampling] discusses.

One more point. Most mathematicians who studied this problem already did not believe in the pattern before 1985. They had other reasons: in theory, the swings of the total should slowly grow, compared with the square root, as the range gets larger. So even when all the examples point one way, it is worth asking whether there is a reason why it should be so. A rule that has only examples behind it, and no reason, is the most likely to fail where nobody has looked.

## One is enough to refute

No number of white swans can prove that all swans are white. In January 1697 Dutch sailors caught several live black swans in what is now Western Australia and brought three of them alive to what is now Jakarta [@heeres1899]. One would have been enough to refute the sentence.

The philosopher Karl Popper drew a piece of advice from this imbalance [@popper1959]. Since proof is out of reach, try hard to refute. If a claim says clearly what would refute it, and people have looked for that seriously and not found it, the claim is worth using for now. If no such thing can be named, the claim says nothing about the world. "This project will succeed in the long run" cannot be refuted, because the long run never arrives.

Trying to refute teaches you much more than looking for examples that fit. If you want to know whether a plan has holes, do not ask people to approve it. Ask someone to find fault with it.

## Drawing a boundary

When "always" cannot be proved, you can step back and guarantee a part.

Related to Mertens's pattern is a much more famous conjecture, the Riemann hypothesis of 1859. It says that infinitely many special points all lie on one straight line. The points can be lined up by height, from low to high. For more than 160 years nobody was able to prove it. A study published in 2021 stepped back and checked the lowest twelve trillion points one by one. All of them are on the line, and the errors of the calculation were strictly controlled [@platt2021].

This did not prove the conjecture. It did give a guarantee with a range: up to this height there is no exception. Some calculations that rely on the Riemann hypothesis only use the part below this height. They could use the result safely at once, without waiting for the conjecture to be proved. A proof was made public only in November 2026, and [@sec-equivalent] comes to it.

A good limited guarantee says three things: what is guaranteed, within what range, and who checked it by what method. Limited guarantees are all around us, though most state only the range. The plate in an elevator says "maximum load 1,000 kg". The leaflet in a medicine box says "safety in children under twelve has not been established". A sign at a bridge gives a weight limit. Who checked it and how is something you have to ask.

Such sentences sound less comforting than "completely safe", and they are far more useful. They tell you where it is safe to stand. They also tell you which step takes you to where nobody has checked.

Some limited guarantees can be had without knowing the details underneath. To work out how much water a pipe can carry, nobody needs to know how the water molecules move, and it is known at how small a scale this stops working. [@sec-coarse] is about where such guarantees come from and where they end. It can be skipped.

## Crossing the boundary

Limited guarantees fail most often by being used outside their range without anyone noticing.

On June 4, 1996, Europe's Ariane 5 rocket was launched for the first time. About thirty seconds after liftoff the system that measured which way it was pointing stopped working. The backup had stopped a few hundredths of a second earlier for the same reason. The rocket veered off course, broke up in the air and destroyed itself [@lions1996].

The fault was in a small piece of software carried over unchanged from the previous rocket, Ariane 4. It converted a number from one format to another, and the new format could only hold smaller numbers. The number depended on the rocket's horizontal speed. Ariane 5 gained horizontal speed much faster than Ariane 4, the number grew too large, and it no longer fitted.

The developers had not forgotten this danger. According to the inquiry, they had analyzed seven numbers that might not fit and protected four of them. The other three were left unprotected because the computer had limited capacity and because in their view these numbers could not get that large. For Ariane 4 that judgment was correct. But the reason was not written in the program, and the parties had agreed to leave the flight path of Ariane 5 out of the system's requirements. So nobody noticed that the guarantee had left its range.

What makes it worse is that the software had no purpose after liftoff. It was kept in Ariane 5 only to stay the same as Ariane 4.

It saves work, of course, to reuse something that has done well elsewhere. The certificate comes along with it. The range that was checked is not written on it.

## Using limited guarantees

**Write the range next to the guarantee.** "Tested" is of no use. "Ran on these three models for a week without a fault" is.

**Put an alarm at the edge.** If a number should never exceed a certain size, have the system report it when it does, instead of waiting for something to break. An elevator that buzzes when overloaded works this way.

**When things change, look at the range again.** After a new supplier, a new place, a new team or tenfold growth, the question to ask is whether what was checked still covers what is there now.

**Do not turn "no problems found" into "no problems".** The two differ by one word, and only the first reports what the check found.

## The used car

After looking at the car, the mechanic writes an inspection sheet: engine, transmission, underbody, brakes, each with a check mark. It is a limited guarantee.

You can question it in the way just described. What was checked? Any part that was not opened should be marked "not inspected" and not left blank. Within what range? The mechanic saw the car today, on flat ground, driven for twenty minutes. If you plan to drive into the mountains every weekend, the guarantee does not cover your use, and you should ask for a drive up a hill.

The part without a guarantee is still there. You still do not know whether the car will break down next year. For that part, perhaps, the question can be put differently.
