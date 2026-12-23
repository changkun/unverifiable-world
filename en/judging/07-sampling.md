---
status: done
synopsis: When not everything can be checked, how many cases are enough, and which ones count?
---
# Sampling {#sec-sampling}

In November 2017, after a local election, the American state of Colorado had county officials pull some paper ballots from storage, read them by eye, and compare them with the records of the counting machines [@lovato2018].

The number each county had to draw differed widely. El Paso County drew only 15. Arapahoe County drew 516. The size of the county was not the reason. In the measure that El Paso audited, the winning side led by 34 percent. In Arapahoe's, the lead was less than 1 percent.

When the lead is large, the machines would have to be wildly wrong to name the wrong winner, and errors on that scale turn up after a few ballots. When the lead is small, a small error could change the result, and it takes more ballots to rule one out.

More surprisingly, the number needed has almost nothing to do with the total number of votes. For the same lead, a town with ten thousand ballots and a city with a million need about the same number.

In the first round, about 2,700 ballots drawn from storage stood for a count of 1.2 million.

## How many are enough

Start with a simpler question. A warehouse holds tens of thousands of light bulbs. You want to know whether many are bad, and you cannot light every one. You draw some at random, and one after another they work. After how many can you relax?

Suppose exactly one percent are bad. A single bulb then works with a chance of 99 percent. Two in a row both work with a chance of 0.99 times 0.99. Keep multiplying, and at the 299th bulb the result falls below 5 percent. So if one percent or more were really bad, three hundred good bulbs in a row would be a rare event, less than one time in twenty. Since it did happen, there is reason to believe that fewer than one percent are bad.

```{figure}
//| figure: draws
//| label: fig-draws
//| fig-cap: The chance of drawing only good bulbs falls with the number drawn. The dashed line marks how much luck is allowed. Move the two sliders to see how many more draws it takes to rule out a smaller share or to allow less luck.
```

There is a rule that is easy to remember [@hanley1983]. If you have drawn some number of cases and none was bad, the share of bad ones is probably no more than three divided by that number. After 30, no more than a tenth. After 300, one percent. After 3,000, one in a thousand. "Probably" here means that if more than this were bad, the chance of drawing so many good ones in a row would be under 5 percent.

The rule is useful in many places. A surgeon reports having done an operation thirty times without an accident. Thirty times shows that the chance of an accident is probably no more than one in ten, which is a long way from safe. A program that was right in a hundred trials probably fails no more than 3 percent of the time. If it runs ten thousand times a day, 3 percent is three hundred failures.

The rule also shows that sampling never yields "none at all". The smaller the share you want to rule out, the more you have to draw, and there is no end to it.

## It has to be random

The calculation has a condition: every bulb is equally likely to be drawn. This is the part most easily skipped.

Before the American presidential election of 1936, the magazine *Literary Digest* mailed out ten million questionnaires and got almost 2.4 million back. It predicted that the Republican, Alf Landon, would win. Franklin Roosevelt received more than 60 percent of the vote, and Landon carried only two states [@lohr2017].

With 2.4 million answers it was one of the largest polls in history, more than a thousand times the size of today's usual polls of one or two thousand people. What went wrong? The usual explanation is that the magazine took its addresses from telephone books and car registrations, and that people with a telephone or a car were better off at the time. Later research found that this is only part of the story. What mattered more was who chose to reply. People unhappy with Roosevelt were more willing to send the form back. If everyone who received one had answered, the magazine would at least have named the right winner [@squire1988].

A larger sample does not make up for a bias in how it was drawn. Three hundred bulbs drawn at random tell you more than three thousand picked out by the manufacturer.

Most of the samples around us are not random. Reviews on the web come from people who were very pleased or very displeased. When a teacher asks the class, the answer usually comes from those with a hand up. What a director sees on a visit to a factory is a workshop that was made ready. Such samples can reveal problems. They cannot be used to estimate how common the problems are.

To draw at random, you cannot rely on your own feeling. You need a method that even you do not control. Colorado rolled dice twenty times in public and let the numbers decide which ballots to draw. This has another benefit. Since nobody can know in advance which ballots will be drawn, nobody can prepare only those.

## Where to look

A random sample answers the question "how many are bad overall?" Sometimes you want to know something else: "where are the bad ones?" Then it does not pay to spread the effort evenly.

If a subway operator only wants to know what share of passengers ride without a ticket, it should inspect trains at random. If it wants to catch as many of them as possible, it should go to the lines where they are common. A doctor examining a patient first tests for the diseases that are most likely and that can least afford delay.

In choosing, look at two things together: how likely an error is here, and how much it would cost. A third can be added: how much you would learn by looking. Going over a place that has been checked many times will tell you little that is new. A place nobody has ever looked at can tell you a lot in one go. There is a branch of mathematics on how to weigh these against each other, and the author's book [*Bayesian Optimization*](https://changkun.de/bobook/) is about it.

It is best to do some of both. If you check only suspicious places, you will never discover a problem you did not suspect. Keeping a small share of the checks random is a way of checking your own suspicions as well.

## What a sample cannot tell you

The result of a sample holds only for the batch and the period it was drawn from. That this year's bulbs passed says nothing about next year's, from a new supplier.

It also covers only the property you checked. That every bulb lights up does not mean that every bulb will last a thousand hours.

And what Colorado compared was whether the machines had counted the paper correctly. If the paper ballots themselves had been swapped, no amount of drawing would show it. The seals and guards at the storage rooms therefore matter just as much. As [@sec-checkable] said, be clear about what is being compared with what.

## The used car

A mechanic looking at a car is taking a sample too. Nobody takes every part out. The mechanic looks at a few places: how the engine starts from cold, rust on the underbody, whether certain bolts have been turned, the fault records left in the car's computer. Experience has picked these places. A fault there costs the most, and they say the most about the rest.

You can add one the seller does not expect. Choose six places that can be opened, roll a die once, and ask to have that one opened.

After the inspection the mechanic says: "This car is all right." How that sentence came about, and how much it can be trusted, is the next question.
