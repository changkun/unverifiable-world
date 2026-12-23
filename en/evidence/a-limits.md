---
status: done
synopsis: Mathematics has proved that certain general ways of checking do not exist.
---
# Limits set by mathematics {#sec-limits}

[@sec-missing] said that for some things checkable evidence cannot be made. In daily life such a statement always leaves the suspicion that we have not tried hard enough. Mathematics has two results that remove the suspicion: they prove that certain methods do not exist. A third idea, still unproved, belongs here as well.

## No program can check every program

Programs sometimes hang and spin forever. Could we write a checking program that takes any program at all and tells us whether it will eventually stop or run forever? This is called the halting problem.

No such program exists. The result goes back to Alan Turing's work of 1936 [@turing1936; @poonen2014]. The idea of the proof is short. Suppose the checking program exists. Then we can use it to build a program that makes trouble. This program first asks the checker about itself: will it stop? If the checker says it will stop, it runs forever. If the checker says it will run forever, it stops at once. Whatever the checker answers is wrong. So the checker cannot exist.

Henry Rice later proved that this goes beyond stopping. Take any question about what programs will do. Unless its answer is the same for all programs, no general method can answer it [@rice1953]. So there will never be antivirus software that can say correctly of every program whether it is harmful.

The result is about general methods. For the one program in front of you, a quick look may be enough to be certain that it stops.

There is also an imbalance worth noticing. If a program does stop, there is checkable evidence: run it and watch it stop. If it does not, then however long you run it, all you can say is that it has not stopped yet. It is the black swan again.

## Some statements the axioms cannot settle

The second limit is about single statements.

Mathematics starts from a small number of accepted statements, called axioms, and derives everything else from them. In 1931 Kurt Gödel proved the following [@godel1931], and in 1936 Barkley Rosser weakened its conditions to the form used today [@rosser1936]. Take a set of axioms that can express the addition and multiplication of whole numbers, that does not contradict itself, and for which it can be decided mechanically what is an axiom. Then there are statements that these axioms can neither prove nor refute.

The halting problem asks whether a whole class of questions has one method of solution. Gödel's result says that some particular statement is left open by a particular set of axioms. Add a new axiom and the statement may get an answer. The two results are related, but neither can stand in for the other.

The axiom of choice is such a statement. Roughly, it says that from any collection of heaps, even infinitely many, one item can be picked from each. As long as the other axioms of set theory do not contradict themselves, they can derive neither this statement nor its opposite. Gödel proved in 1938 that they cannot derive the opposite [@godel1938], and Paul Cohen proved in 1963 that they cannot derive the statement [@cohen1963]. Mathematicians may choose to accept it or not. Another book by the author, [*The Axiom of Choice*](https://changkun.de/axiom-of-choice/en/), is about it.

## Hard to find, easy to check

The third idea has not been proved, but it is the closest to this book.

Making a school timetable is hard. Teachers, rooms and classes have to be fitted together, and even a school of modest size means trying countless combinations. Checking a timetable is quick. Given a finished one, a single pass shows whether anything clashes. Whoever makes it works hard, whoever checks it does not, and the checker need not trust the maker. This is exactly the checkable evidence of [@sec-verified].

Computer scientists put the problems whose answers are easy to check into one class, called NP, and the answer that is handed over is called a certificate. That is the same thing as checkable evidence in this book. The problems whose answers are easy to find form another class, called P. Are the two classes the same? That is, is everything that is easy to check also easy to find? Most researchers think not, but in more than fifty years nobody has been able to prove it [@cook1971; @fortnow2009].

If they are right, there is a real gap between finding and checking, and that gap is what makes checkable evidence valuable. What someone else found with great effort, you can confirm with little.

The reverse question is just as interesting. To prove that a school has a timetable without clashes, show one. To prove that it has none, what would you show? You could go through every possible arrangement, but that saves no work. Whether there is an easily checked proof in general, nobody knows.

## What they cover and what they do not

These two results and one conjecture cover very little ground. A certain kind of general method does not exist. Certain statements are left open by certain axioms. Certain answers are probably much harder to find than to check. It does not follow that reason has limits or that truth cannot be known.

They are of no direct use to someone buying a car. What they do is let you give up one kind of effort with a clear conscience. If what you want is a guarantee that holds in every case, failing to get it is often no sign that you did too little. The thing to do is to choose a more modest goal that can be reached, which is the subject of [@sec-partial].
