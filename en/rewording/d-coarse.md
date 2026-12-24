---
status: done
synopsis: Why a rough description can ignore the details, and where that ends. Why a theory that predicts with extreme accuracy still leaves open what it is about.
---
# Reliable without knowing what lies beneath {#sec-coarse}

To work out how much water a pipe can carry in a minute, you need the density and the viscosity of water, that is, how heavy it is and how thick. The shape of the water molecules and the way they collide do not come into it, and the result is still very accurate.

Yet water is made of molecules, and they move fast and in disorder. If nothing is known of the details, why should a rough calculation be reliable?

[@sec-partial] described guarantees with a range. This one is special: without knowing the details, you can still say what it depends on and when it fails.

## Merging two by two

Begin with a much smaller example. Roll one die, and the six numbers have the same chance. Roll two and take the average, and the middle numbers come up more often than the ones at the ends. Now roll many times, average the results two by two, average the new numbers two by two again, and keep going. The averages crowd together more and more, so after each merging the picture is enlarged a little to look as wide as before. That makes it possible to see how the shape changes.

```{figure}
//| figure: merge
//| label: fig-merge
//| fig-cap: Choose a start, drag the number of times merged, and watch how the shape approaches the bell curve. The horizontal axis is enlarged again each time.
```

A die, a coin, and a draw won one time in ten begin with completely different shapes. With each merging, the difference between them and the same bell curve gets smaller. In the end only two things are left, the average and the spread. Know those two, and you know what the merged numbers look like. Whether it all began with a die or a coin no longer matters.

This guarantee has conditions. The numbers must not affect one another, or only weakly, and their spread must be finite. The fourth start in the figure usually gives numbers of modest size, but now and then an extremely large one, with no limit to how large, and so it fails the second condition. One huge number can outweigh all the others, and however often you merge, no bell appears.

## Matter can be merged the same way

Water molecules differ from dice in that they collide with one another. Fortunately a molecule usually affects only the few that are very close to it. Divide the water into small patches, each much larger than that distance, and the patches hardly affect one another, so averaging still works. The restlessness of the molecules averages out at a very small scale, and what remains is a few numbers such as density and viscosity. Water flowing in a pipe is a simple case of this kind.

There are hard cases too. When water boils, the water is dense and the steam is thin, and the two are clearly separate. The higher the pressure, the higher the temperature at which it boils, and the closer the two densities. At 218 atmospheres and 374 degrees Celsius they become equally dense and can no longer be told apart. This is called the **critical point**. Near it there are drops and bubbles of every size, from visible ones down to the size of molecules. The influence of a molecule is handed on from one to the next, and the closer to the critical point, the farther it reaches. At the critical point itself, patches of any size still affect one another, and averaging once is no longer enough [@wilson1983].

In 1971 the physicist Kenneth Wilson found a way to calculate this: go up level by level. Combine a few small patches into a larger one, and work out how the larger patches affect one another. Then combine those into still larger ones and work it out again. At each level, see which influences have become smaller and which larger. Methods of this kind are called **renormalization**, and merging dice is the simplest example [@jonalasinio2001]. It turns out that the influence of most details shrinks from level to level, and only a few do not.

That is why very different things can behave alike. Physicists compared a number of fluids. They measured the temperature and density of each against its own critical point, and then looked at how the difference in density between liquid and vapor shrinks on the way there. All of them fell on one curve. A certain kind of magnet loses its magnetism when heated to a certain temperature, and close to that temperature its magnetism weakens by the same rule as the difference in density [@kadanoff2010]. There is no water in a magnet, and no steam. The two are alike only in the few things that remain. Both fill three-dimensional space and are not thin sheets. And at every place inside there is a choice between two, like a liquid or like a vapor in one case, up or down in the other. The temperature of the critical point still depends on the details of the molecules. The rule for approaching it does not.

## Where the guarantee ends

In the following three situations, a rough description cannot be used as it stands.

**Looking too closely.** The equations for flowing water hold all the way down to about a nanometer, the width of a few water molecules. In gaps narrower than that, each patch has only a few molecules left, and averaging loses its meaning [@bocquet2010].

**All sizes mixed together.** Here averaging once is not enough, and the calculation has to go level by level. For the critical point, Wilson's method succeeded. In turbulent water, large eddies contain smaller ones, and again all sizes are present. There, he said, the method had not yet got very far [@wilson1983].

**Leaving out something that matters.** When a magnet is about to lose its magnetism, a slight magnetic field from outside changes the whole greatly, because the influence of the field grows with every level [@kadanoff2010]. Renormalization can tell you which of the things already in the calculation matter. It cannot remind you of what was never put in. So the result still has to be compared with experiment.

## The rough view does not reveal the details

The same thing has another side. Details that leave no trace in the rough view cannot be found from the rough view.

A drop of ink spreads in water. How fast it spreads can be measured, but how the molecules collide cannot be worked out from that, because many different kinds of collision give the same speed [@machta2013]. In the table of [@sec-missing] this is a difficulty in the row "You can see it", and nobody is hiding anything from you. Repeating the same measurement a hundred times does not help. You need an instrument of another kind, one that sees finer detail.

## Extremely accurate, and open to several readings

Quantum mechanics has a situation like this as well, and a more difficult one: several accounts lead to the same results, and so far no instrument can separate them.

First, how accurate it is. An electron is like an extremely small magnet. Its strength, in the unit physicists commonly use, has been measured as 1.00115965218059, and only the last two digits are uncertain [@fan2023]. When quantum mechanics is applied to electrons and light, the calculated number agrees with this to about one part in a trillion. That is like measuring a road of a thousand kilometers and being off by a thousandth of a millimeter.

Yet physicists do not agree on what kind of world quantum mechanics describes. Take the game in [@sec-physics]. Everyone agrees that at most 85 percent of the rounds can be won. Everyone also agrees that the three assumptions and the answers written beforehand cannot all be kept. The interpretations differ in which of them they give up:

- **The Copenhagen interpretation** gives up the written answers. It says, roughly, that the theory is for calculating the results of measurements, and that one should not ask what the particle was like before. Why the results on the two sides match, it does not explain any further.
- **The many-worlds interpretation** gives up the third assumption. It says that every possible result happens, each in its own branch, and that we see only the branch we are in [@everett1957].
- **Bohm's interpretation** gives up the first. It says that particles always have definite positions and are guided by a wave. But the result of a measurement does not depend only on what the particle itself carries. How the other side is measured affects this side immediately, however far apart they are [@bohm1952]. This influence cannot be used to send a message.

There are also people who give up the second, and hold that the questions and the particles were arranged together long ago.

The first three interpretations make the same predictions, and these agree with every experiment done so far [@myrvold2016]. In 2025 the journal Nature asked researchers for their views, and more than 1,100 replied. The most common choice was the Copenhagen interpretation, with 36 percent. Many worlds had 15 percent and Bohm 7. Only 24 percent thought that the one they had chosen was actually correct [@gibney2025]. Counting heads does not settle who is right, and so far experiments do not settle it here either.

One more group of proposals is different, because their predictions really do differ. According to the equation of quantum mechanics, a particle can be in several possibilities at once, and the equation by itself never makes it settle into one of them. These proposals change the equation: the larger a thing is, the faster it settles into one by itself, with nobody needed to measure it [@ghirardi1986]. With this change the results differ a little from the original ones, so it can be checked.

One way is to see whether large clumps still behave like waves. Send the clumps through several fences made of light. If each clump spreads out like a wave and does not settle into one place by itself, the clumps end up in stripes, crowded in some places and sparse in others, and how strong the stripes are can be calculated. In an experiment published in 2026, clumps of more than seven thousand sodium atoms still gave such stripes, in agreement with the calculation from the original equation [@pedalino2026]. Another way is to look for faint radiation, because this kind of settling gives charged particles a slight push that makes them radiate. An underground laboratory in Italy found none, and so ruled out the simplest version of one proposal, in which it is gravity that makes things settle [@donadi2021]. Of the other versions, some have been ruled out and some have not [@ghirardi2002].

So three statements have to be kept apart. The predictions of quantum mechanics have been checked in very fine detail. The first three interpretations all agree on those predictions, so however accurate the predictions are, they cannot tell us which one to believe. The proposals that change the equation are different theories, and experiments are now testing them.

## How to use this

When the details are unclear, the rough conclusions can still be used, as long as you stay within the range that has been checked. In the other direction, if several accounts of the details lead to the same conclusions, then however accurate those conclusions are, they cannot choose one of the accounts for you.

Everyday life has cases like this too. When a drug has passed strict trials and been shown to work, it does not follow that the seller's explanation of it is right. The trials checked whether it works. They did not check why.
