---
status: done
synopsis: Exchange a question that cannot be checked for another that is certain to have the same answer. Nothing is lost that way, but the new question need not be easier.
---
# Equivalent questions {#sec-equivalent}

Can 7,381,926 be divided by 9 without a remainder? Doing the division takes a while. There is another way. Add up the digits: 7 plus 3 plus 8 plus 1 plus 9 plus 2 plus 6 makes 36. Since 36 can be divided by 9, so can the original number.

"Can this number be divided by 9?" and "can the sum of its digits be divided by 9?" are two different questions with the same answer every time. If one is yes, so is the other, and if one is no, so is the other. Two such questions are called **equivalent**.

An equivalent question is the best exchange there is. You check the easy one, and the answer applies unchanged to the hard one. Before takeoff the cabin crew do not need to ask whether anyone is missing. They count the people in their seats and compare the number with the passengers who checked in. That works as long as everyone's boarding pass was checked at the door.

How often are we this lucky?

## Many ways to state one hard problem

In 1859 the mathematician Bernhard Riemann conjectured that infinitely many special points all lie on one straight line. The conjecture is closely tied to how the primes are distributed, and the Clay Mathematics Institute offered a million dollars for a proof. For more than 160 years nobody was able to give one. A proof was made public only in November 2026, and the end of this section comes to it. Until then, one of the things people tried was to exchange the conjecture for an equivalent question.

The original statement is hard to understand without university mathematics. But mathematicians have found many statements equivalent to it, and some use only school arithmetic. Here is one that Jeffrey Lagarias gave in 2002 [@lagarias2002].

Take any number, say 12. The numbers that divide it are 1, 2, 3, 4, 6 and 12. They are called its divisors, and they add up to 28.

Then compute a limit for 12 from a fixed formula. The formula uses addition, multiplication, exponentials and logarithms, and a scientific calculator can handle it. The limit for 12 is a little over 28.3, and 28 stays below it.

Lagarias proved this: if even one number larger than 1 has divisors that add up to its limit or more, the Riemann hypothesis is false. If there is no such number, the hypothesis is true.

```{figure}
//| figure: lagarias
//| label: fig-lagarias
//| fig-cap: Each dot is a number, and its height is the sum of its divisors as a share of the limit. If a single dot reached the top line, the Riemann hypothesis would be false.
```

So a deep conjecture has become something a student with a calculator can check number by number. Did that make it any easier to prove?

No. You can compute up to a million or a trillion without finding a number that exceeds its limit, and these are still only the examples of [@sec-partial]. What has to be proved is "every number", and there are infinitely many. Lagarias himself joked that the E in the number of his problem might stand for "elementary", and that H for "hard" might suit it better.

On November 20, 2026, a mathematician made public a proof of the Riemann hypothesis, found, according to its author, together with the artificial intelligence model Claude [@alpoge2026]. It has more than 17 million lines, written in a form a computer can check step by step. The next day the two organizations behind the checking program and its mathematical library declared that the statement written in the proof is indeed the Riemann hypothesis, and that the proof had passed the check [@leanrh2026]. On November 25 there was a much shorter proof, which passed the check as well [@sutherland2026]. In the sense of [@sec-verified], the conjecture has been verified. But passing a check does not mean that anyone understands why the proof is right. On releasing the proof, its author wrote of not yet having mastered a large body of the mathematics around it. As of December 2026 the proof has also not been published in a journal. The Clay Mathematics Institute says that the way from the announcement to a rigorous human understanding will be hard [@clay2026].

Since the two questions are equivalent, this proof also answers the one Lagarias asked: for every number larger than 1, the divisors add up to less than the limit. Nobody needs to go on computing them one by one.

## Where the difficulty went

More than a hundred statements equivalent to the Riemann hypothesis are known. Some are about divisors, some about sequences of numbers, some about approximating one kind of curve by another. The mathematician Alain Connes says they are alluring and dangerous. It is easy to be drawn in and to go around from one statement to the next, as if one had fallen into a black hole [@connes2026].

Why did more than a hundred statements not make a proof easier? If two questions always have the same answer, the difficulty usually moves along with the exchange. Sometimes it ends up in the words "every number", sometimes in a quantity that has to be computed exactly.

Why did dividing by 9 work? Because someone had already proved something: any number minus the sum of its digits can be divided by 9. The number and its digit sum therefore always leave the same remainder, and one tells you the other. Someone did that work once, and everyone since has been able to use it.

So when a hard problem has been exchanged for an easy one, ask where the difficulty went. Perhaps someone has already done the work for you, and it can be said who did it and how it was proved. Perhaps it is still there, in another place. Or perhaps the two questions are not equivalent after all.

That equivalent questions are often equally hard is a rule of thumb, and dividing by 9 is an exception. A different statement does sometimes open a new road, because it lets other people and other tools join in, and some great problems were solved that way. An equivalent question does not promise success, but it will not give you a wrong answer either.

::: {.aside title="An equivalence that was checked and is useless"}
A computer can check a mathematical proof step by step. Suppose we ask it to check this statement: "There is a sentence about nothing but the addition and multiplication of whole numbers that is equivalent to the Riemann hypothesis." It will pass.

The proof goes as follows. The Riemann hypothesis is either true or false. If it is true, take the sentence "0 = 0", which is true as well. If it is false, take "0 = 1", which is false as well. In either case there is a sentence that is true or false together with the Riemann hypothesis.

Nothing is wrong with this proof, and it is useless, because it does not say which sentence to take. The person asking wanted "write that sentence down". What was written was "such a sentence exists". As [@sec-verified] said, evidence proves only the sentence as written.

Now that the Riemann hypothesis has a proof, we know that the sentence to take is "0 = 0". We know it from that proof. The few lines above still do not say it.
:::

## Four outcomes

An exchange of one question for another can be judged in two ways: does the answer still count, and has checking become easier?

```{figure}
//| figure: faithful
//| label: fig-faithful
//| fig-cap: Exchanging one question for another has four outcomes.
```

The upper left is the best, with both advantages. Checking a factorization, dividing by 9 and counting passengers belong here. In most of these cases someone did the work beforehand.

In the upper right the answer counts, but it is no easier to get. The use of such an exchange is to see the same thing from another side.

The lower left is the most common and needs the most care. The new question is easier to check, but its answer no longer fully counts. Exam results, credit scores and numbers of likes belong here. They look much like the upper left, because most of the time the two answers do roughly agree.

Nobody chooses the lower right on purpose, yet people often end up there. After many exchanges the question is no easier, and it has moved further and further from the original.

One question separates the upper left from the lower left: could the two answers ever differ? The new one might say "good" while the original is "bad", or the other way around, and both cases have to be ruled out. If you can give the reason and prove that neither can happen, the questions are equivalent. If all you can say is "not usually", you are in the lower left.

## True equivalence is rare in daily life

In everyday matters an equivalent question is hard to find.

To find out whether a car has been flooded, experienced buyers pull the seat belt all the way out and look for a water line at the far end. They lift the carpet and look for rust on the seat bolts. This is very useful. But a seat belt can be replaced, and bolts also rust in sea air. If there is a water line, the car was probably flooded. If there is none, you cannot say that it was not. The two questions are connected without being equivalent.

To find out whether someone can do a job, you can look at their degree. To find out whether a restaurant is good, you can look at the line outside. These, too, are connected and not equivalent.

True equivalence usually exists only where someone designed it. If the code on a ticket is valid, the ticket is genuine. If the seal on a box is intact, the box has not been opened. [@sec-checkable] discusses how to design such things. Even there the equivalence has conditions. The seal, for example, must be impossible to copy.

Everywhere else, making something easier to check usually means accepting that the answer may drift. How far it drifts, and when, is the subject of the next chapter.
