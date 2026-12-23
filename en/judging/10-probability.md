---
status: done
synopsis: What "70 percent sure" means, how to tell whether it is accurate, and how sure to be before acting.
---
# Probability {#sec-probability}

The weather forecast says there is a 70 percent chance of rain tomorrow. The next day it does not rain. Was the forecast wrong?

From this one day you cannot tell. Seventy percent for rain leaves thirty percent for no rain. Had it rained, that would not have proved the forecast right either. A single "70 percent" cannot be checked, even when the next day comes.

Put many days together and things change. Pick out all the days on which the forecast said 70 percent, and count how many of them had rain. If it is about seven in ten, the forecast holds up. In the 1970s the forecasters in Chicago went through such a test [@lichtenstein1980]. When they said 10 percent, it rained about 9 percent of the time. When they said 50, it rained 45 percent of the time, and when they said 70, two thirds. On the whole they were slightly too high, and quite close.

One such statement cannot be checked. A thousand of them together can.

## Being calibrated

When things happen as often as you say they will, you are **calibrated**. This is different from guessing right. Someone who says every day that the chance of rain is 30 percent is perfectly calibrated if it rains locally on three days out of ten, and has told you nothing of use. A good forecast is calibrated, and it also says 90 percent on days when rain can be seen coming and 10 percent on days when it clearly will not rain [@gneiting2007].

Being well calibrated is not easy. Nine physicians judged whether more than 1,500 patients with a cough had pneumonia. They wrote down how sure they were, and X-rays were then used to check. Among the patients about whom they were most certain, 88 percent on average, fewer than 20 percent had pneumonia. In another experiment people answered general knowledge questions. Of the answers they called 100 percent certain, only 70 to somewhat over 80 percent were right [@lichtenstein1980].

```{figure}
//| figure: calibration
//| label: fig-calibration
//| fig-cap: How sure people said they were, and how often they were right. On the diagonal the two agree. The forecasters' points were read off a chart in the review and are approximate.
```

The authors of the review suspect that what matters is finding out soon whether you were right. A forecaster answers the same question every day and learns the result the next, which makes over a thousand chances to improve within a few years. A physician's patients all differ, and often nobody reports back how they turned out. If you want to know whether someone's "70 percent" can be believed, ask how often they have said it and whether they ever checked.

You can do this yourself. Keep a notebook and write down "this project will be finished in March, 80 percent" and "he will pay me back on time, 90 percent". When the day comes, write down the result. After fifty entries you will know what your 80 percent is worth.

## Things that happen once

Some things do not come in large numbers. Whether this company will fail next year, whether this friend would make a good partner: each happens only once.

In 1921 the economist Frank Knight distinguished two situations. In one, a thing belongs to a large group of similar things, and the shares of the outcomes can be calculated or counted from past statistics. He called this risk. In the other it is unique, with no group to put it in. He called this uncertainty [@knight1921]. An insurance company can cover fires because there are millions of houses. Nobody can work out in the same way how your partnership will turn out.

About such things people still say "I am 60 percent sure", and that is fine. Just remember that no large group of similar cases stands behind the number. Its use is to make things clear, since at 60 percent you should do something different than at 90. Two more questions are worth asking:

- Is there a group that is roughly similar? There are no statistics on whether this restaurant will succeed, but there are some on how many new restaurants on this street are still open after three years. Start from that share and adjust it for what you see in front of you.
- What would make me change the number? If you cannot say, the number is probably decoration.

If not even a rough group can be found, "I don't know" is better than an invented number. The methods in [@sec-loss] work without numbers.

## How sure to be before acting

Once you know how sure you are, you still have to decide what to do. People often ask how sure is sure enough, as if there were one answer for everything. It depends on what it costs to be wrong.

Take the used car. You have found one and think it is probably fine. There are three ways to go on: buy it, walk away, or pay a mechanic $300 to inspect it and then decide. Suppose a wrong purchase costs an extra $6,000 in repairs. Letting a good car go costs $1,500 in time and travel to find another. To keep the sums simple, suppose also that the mechanic is always right.

First, buying at once. If the chance of a fault is 5 percent, then out of a hundred such purchases five cost an extra $6,000 each. That averages $300 per car, the same as the mechanic. So above 95 percent there is no need for the mechanic, and below it the mechanic is worth the money.

Now, walking away. If the chance that the car is fine is only 20 percent, walking away from a hundred of them means missing twenty good cars. The average loss per car is 20 percent of $1,500, again $300. Below 20 percent an inspection is a waste, and you should leave.

```{figure}
//| figure: thresholds
//| label: fig-thresholds
//| fig-cap: The two lines between acting, asking and stopping are set by the ratio of three costs. The numbers are multiples, with the cost of asking once as the unit.
```

Each line takes one simple division: the cost of asking divided by the cost of wrongly acting, or by the cost of wrongly stopping [@chow1970]. The more it costs to act wrongly, the surer you need to be before going ahead. The cheaper it is to ask, the wider the middle, where asking comes first. The more expensive it is to ask, the narrower the middle. In this example the two lines meet at 80 percent when an inspection costs $1,200. The middle disappears, and the choice is only between buying and leaving.

The same reasoning can be used for software that acts on someone's behalf. Today's AI assistants can read files, send mail and change programs. Before each step an assistant can go ahead, ask first, or refuse. The cost of a mistake should decide which it is. Reading a file can simply be done, while deleting one calls for a question first. What a person would agree to can also be learned from the times they said yes and no [@ou2026calibration].

This calculation depends on two things. One is that the answer you get by asking is reliable. The other is that your "95 percent" really is 95 percent. If you are like the physicians above, whose 90 percent was really 20, the finest lines are of no use.

## How much certainty a record buys

Calibration also shows how trust can be extended little by little.

A new person or a new piece of software has no record at first, and has to ask before everything. Each question adds one more check. If many in a row turn out well, the line can be relaxed a little. How many it takes was worked out in [@sec-sampling]. To say that fewer than one percent go wrong takes about three hundred cases without a mistake, and to say fewer than one in a thousand takes about three thousand.

A few smooth jobs, then, do not entitle anyone to be called "completely reliable". They buy a small amount of certainty, enough to let go only where little is at stake. The three hundred cases must also be of the same kind as what comes next. And the warning in [@sec-trust] still applies: a record rules out carelessness and incompetence, and does not rule out someone who is waiting for a chance. The attacker behind xz also sent in more than two years of patches with nothing wrong in them.

Being sure does not prevent mistakes. Do something often enough and one is almost certain to come. The next step is to see whether, when it does, the loss can be made smaller.
