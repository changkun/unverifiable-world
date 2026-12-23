---
status: done
synopsis: When mistakes cannot be avoided altogether, things can be arranged beforehand so that each one costs only so much.
---
# Limiting loss {#sec-loss}

On the morning of August 1, 2012, the American firm Knight Capital put a new version of its stock trading software into use. When the market opened, its system began to send out orders wildly. In about forty-five minutes it made more than four million trades covering 397 million shares, and was left with billions of dollars' worth of stock it had never wanted. By the time this had been cleared up, the firm had lost more than $460 million [@sec2013knight].

The cause turned out to be small. The new software was to be installed on eight servers. A technician missed one, and no second person checked. The new software also reused an old switch. The switch had once controlled a feature that was retired in 2003, but whose code had been left in place. When the switch was turned on, seven machines ran the new software. The one that had been missed started the old feature and sent out orders without stopping.

Three details deserve more attention than the missed server.

First, the update had been installed in steps over several days. Second, after things went wrong the engineers tried to go back to the old version and removed the new software from the other seven machines. These then started the old feature too, and the losses grew faster. Third, before the market opened that morning, the system had already sent out 97 automatic emails that mentioned the old feature by name. The people who received them did not take them as a warning.

There had been steps, a way back and a warning, and none of them worked.

## In steps

Divide a thing into steps. Do it first on a very small scale, look at the result, and then go further. Software companies often release an update to one percent of users first and, if nothing is wrong, go on to 10 and then 50 percent. If there is a mistake, only a few people run into it.

```{figure}
//| figure: rollout
//| label: fig-rollout
//| fig-cap: The same fault released all at once and in four steps. The red area is the loss to users. Move the time at which it is noticed and see when the steps help.
```

The figures here are invented, but the reasoning is general. How much the steps save depends on the step at which the mistake is found. Found in the first step, it costs a hundredth of what it would have. If it is found only in the last, all users already have the new version, and the steps save much less.

So steps work on one condition: at each one, someone has to look, and there has to be something to see. Knight took several days to install the software, but the switch was off during those days. New and old behaved the same, and looking would have shown nothing. What helps is to have the first step really run, and to compare it with the part that was not changed.

Everyday matters can be divided this way too. If you are thinking of moving to another city, live there for a month first. Before changing suppliers, place a small order. Before changing how a school teaches, try it with one class for one term, and agree beforehand on what to look at and what to compare it with.

## With a way back

Some decisions can be undone and some cannot. Buying clothes that can be returned needs little thought. Selling the family home deserves a few more days. The same thing can often be put into a form that is easier to undo: rent before you buy, sign for one year before you sign for five, archive before you delete.

The lesson of Knight Capital is that a way back has to be verified too. The state you return to must itself be sound. The old version still contained the old feature, and the switch was still on, so going back meant starting it. Backups are the same. Only after you have really restored from one do you know whether it works.

## Waiting

If a step cannot be undone, and you may know more in a while, then holding off has a value of its own. In 1974 several economists showed this with the example of developing a piece of natural land [@arrow1974; @henry1974]. A wetland that is kept can still be developed later. Once developed, it cannot be turned back. So even if development looks slightly better on today's figures, it may be right to wait.

This reasoning has two conditions: the step really cannot be undone, and waiting really will bring more knowledge. If either is missing, waiting is only delay.

The sleeping position of babies is a grave example. From the middle of the 1950s to the end of the 1980s, many books on child care advised putting babies to sleep on their stomachs. In 2005 researchers combined the studies of all those years and calculated again. They found that by 1970 there were already two studies from which it could be seen that babies who slept on their stomachs were almost three times as likely to die suddenly. Nobody at the time had put the two together. Britain began to advise parents to put babies on their backs only in 1991, and the number of sudden deaths then dropped sharply. The researchers estimated that changing the advice twenty years earlier would have saved more than ten thousand babies in Britain alone [@gilbert2005].

The evidence of 1970 was still weak, and one cannot say that the matter had been proved by then. But waiting brought no new knowledge for a long time. For more than ten years after 1970 not a single new study was published. "Leave it as it is for now" also looks like doing nothing, yet every baby put to sleep on its stomach by the old advice was bearing the consequences.

So when you decide to wait, answer two questions at the same time. What are we going to find out while we wait? And until when? If there is no answer, waiting has become a decision that nobody has stated.

## Several lines of defense

The last method is to set up several lines of defense, so that when one falls there is another.

The Fukushima Daiichi nuclear power plant had several. If outside power failed, there were diesel generators. If the generators failed, there were batteries. On March 11, 2011, an earthquake cut the outside power, and the generators started as designed. About fifty minutes later the tsunami came. It reached a height of fourteen to fifteen meters, while the ground on which the buildings stood was only about ten meters high. Sea water flooded the pumps on the shore, the switchboards that distribute the power, most of the generators, and the batteries of three units. Two generators appear to have been undamaged themselves, but with the switchboards under water their power could not be delivered. Of thirteen emergency generators, one could still be used [@iaea2015].

On paper these were independent layers. In fact they all stood low, and all were vulnerable to the same thing. [@sec-many] says that when judgments share a source, their accuracy has a ceiling however many people there are. When lines of defense are vulnerable to the same thing, it is no different, however many there are.

The Onagawa plant, closer to the center of the earthquake, withstood the same tsunami. Its ground had been set at 14.8 meters. When the site was chosen in the 1960s, the tsunamis found in the historical record were only about three meters high. The committee in charge thought that several great earthquakes of earlier centuries might have caused higher waves, and put the ground much higher. The tsunami was 13 meters high when it arrived, and the earthquake had lowered the ground by about one meter, so less than a meter was left. Onagawa lost some lines of defense that day as well. Four of its five outside power lines failed, and water got into one of the two cooling systems of one unit. The rest kept working, because the sea did not rise above the ground on which the buildings stood [@iaea2012].

At Fukushima, too, someone had thought of it. A few years before the accident the power company made a trial calculation, which gave a possible wave height of about fifteen meters. The result was sent for review. The tsunami came before the review was finished, and no temporary measures had been taken in the meantime. This was another wait without an end date.

One question tests any set of defenses: what could make them all fail at once? A power cut, a flood, the same password, the same person falling ill and the same supplier going bankrupt are common answers.

## Which one to choose

| Method | What it requires | How it usually fails |
|---|---|---|
| In steps | Someone looks at each step, and there is something to see | Every step goes well, because nobody compares |
| With a way back | The state you return to has been tried and is sound | There is a backup that was never restored |
| Waiting | The step cannot be undone, and waiting brings knowledge | Nobody is finding out, and there is no end date |
| Several lines of defense | They are vulnerable to different things | One flood and all of them fail |

None of the four requires knowing where the mistake is or having an accurate probability. That is their strength. All of them cost time and money, and most of the time they show no benefit, which is why they are so often left out.

A used car can be handled this way too. A test drive is a step, the right to return the car within seven days is a way back, and not paying a deposit today is waiting. Beyond these, set some money aside for repairs and do not put all your savings into the car. Then a bad purchase is only an annoyance.

All of these methods share one assumption: when something goes wrong, someone must know. Knight's 97 emails had all been sent, and nobody did anything because of them.
