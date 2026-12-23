---
status: done
synopsis: To verify something is to hold evidence that takes less work to check than to produce, and that gives the same result whoever checks it.
---
# What counts as verified {#sec-verified}

Oranges at a fruit stand are usually stacked in a pyramid, each layer resting in the hollows of the layer below. In 1611 the astronomer Johannes Kepler guessed that no other way of packing equal balls into a large box wastes less space. Everyone thought so too, and for nearly four hundred years nobody could prove it.

In 1998 the mathematician Thomas Hales announced a proof. It ran to about 250 pages, plus a large body of computer programs and data. The *Annals of Mathematics* asked twelve experts to review it. They worked for several years and found no error. In the end they reported that they were 99 percent certain, but had not checked the programs line by line and so could not be completely sure. The editor wrote to Hales that the referees had no energy left to go on [@szpiro2003]. The proof was published later [@hales2005].

Hales was not satisfied with 99 percent. He and his colleagues spent more than ten further years rewriting every step of the proof in a form that a computer can check one by one. In August 2014 the check was complete [@hales2017]. The rewriting took about twenty person-years, the checking about five thousand processor hours. A few hundred small mistakes were corrected along the way. The conclusion stood.

The same proof had now been in two states. In the first, twelve experts had read it for years and believed it was right. In the second, anyone with enough computers could check it again and get the same result, without understanding why it is true and without trusting Hales.

This book calls the second state verified.

## Checkable evidence

Verification needs something to work on, which this book calls **checkable evidence**. It has two properties:

1. checking it takes far less work than producing it;
2. whoever checks it reaches the same conclusion.

Take a large number, 2 to the 67th power minus 1, which written out is 147,573,952,589,676,412,927. Mathematicians in the nineteenth century already believed that it is the product of two smaller numbers, but nobody could find them. In 1903 the American mathematician Frank Cole announced that he had: 193,707,721 times 761,838,257,287 [@cole1903].

A story grew up later that Cole gave his report without saying a word. He multiplied the two numbers on the blackboard, the result matched, and the audience applauded. Asked how long it had taken him, he answered: three years of Sundays. The earliest source for the story is a book written nearly fifty years afterward, and the story may not be true [@corry2010].

Whether it is true makes no difference to the two numbers. You can multiply them now with pencil and paper, and in a few minutes you will have the result Cole had. Finding them was very hard. Checking them takes one multiplication, and it comes out the same for everyone. The two numbers are checkable evidence.

```{figure}
//| figure: findcheck
//| label: fig-findcheck
//| fig-cap: To find a factor, numbers are tried one after another. To check it takes one multiplication. Choose a number and compare the steps on each side.
```

The wider the gap between finding and checking, the more checkable evidence is worth. Someone else put in the hard work, you can confirm it with a little, and you do not have to trust them.

## Checkable evidence in daily life

Checkable evidence exists outside mathematics too, though it is less clean.

Scan the code on a train ticket and you know whether it is genuine. Compare a supermarket receipt with the charge on your bank statement and you know whether you paid too much. The signature on a delivery slip shows that someone took the parcel.

Each of these falls a little short. A receipt has to be compared line by line, which takes some work, and people may disagree about whether a signature looks right. In practice, then, being verified is a matter of degree. It depends on how little work the check takes and how well different checkers agree. It also depends on how hard it is to make a fake, which [@sec-missing] takes up.

Some things, on the other hand, look like checkable evidence and are not.

- **Someone's assurance.** "I can guarantee it" gives you nothing to check.
- **A long document.** If checking a report of three hundred pages means doing all its work again, the report is only material.
- **A stamp.** It shows that somebody stamped something. What that person examined has to be asked separately.
- **Agreement.** That twelve experts believed Hales carries weight, but you cannot check what is in their heads.

These things have their uses. They belong to another kind, which later chapters discuss. Here they only need to be kept apart from checkable evidence.

## Evidence proves only the sentence as written

With checkable evidence in hand, one mistake is still possible: what it proves may not be what you wanted to know.

What the computer checked in 2014 was the statement "no packing is denser than this one". The statement first had to be written in a form the computer understands, with definitions of "ball", "density" and "packing". Had a definition been wrong, the computer would have passed the proof all the same, only of a different statement. So the last step of the project still needed people. They had to read those few lines of definitions and confirm that they really state Kepler's guess.

This is more common in daily life. A car that passes its annual inspection met the standards for lights, brakes and emissions on the day it stood in the testing station. The result does not say that the car is good, or that it would pass again next month. A quality mark on a food package refers to the batch that was sampled. A diploma shows that the required courses were completed, and says nothing about what the holder can do.

Behind every piece of checkable evidence stands one narrowly written sentence. People who hold the evidence often slip, without noticing, into using it for a wider sentence. That is also what the commissioners and Harrison were arguing about in the preface.

Two questions are therefore worth asking of any evidence. What exactly is the sentence it proves? And how far is that from what I want to know?

## Verified and true

Something verified can still be wrong. The ticket system may have a fault, and the program that checks proofs may have its own errors. Something not verified can be true. Kepler's guess was true in 1611. Nobody knew it yet.

Whether something is true is a question about the thing itself. Whether it has been verified is a question about us and the thing: do we hold something that can be checked? This book is about the second question.

Once the two are kept apart, some arguments become easier. One person says "but you have no evidence", another says "but that is how it is". They are often talking about different things, and both may be right.

## Everything else

The decisions of daily life rarely come with evidence like Cole's two numbers. Nobody can hand you two numbers to multiply that will tell you whether to change jobs.

Is that because these things are hard, or because we have not tried hard enough? Sometimes the one, sometimes the other. To know where to try harder and where to do something else, we first need to know why checkable evidence goes missing.
