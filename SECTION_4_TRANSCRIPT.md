# Section 4 — What I'd Say to the Professor (read-aloud script)

*Speak naturally. The "[pause]" and "[show grid]" notes are just for you — don't read them out.*

---

So, Section 4 is called **Discovering Formalism**, and I think the whole point of it is different from the other sections. The earlier sections were about computing — counting outcomes, getting numbers. This one is about *understanding why the rules of probability are the way they are*. It moves from intuition to a proper mathematical foundation. The professor wanted full reasoning here, not short answers, so let me walk through the idea.

The tool that runs through the whole section is the **event grid**. The idea is simple: if my experiment has two parts — like two coins, or two dice — I can lay out every possible outcome as a cell in a grid. Each cell is one elementary outcome. An event is then just a set of marked cells. And if all the outcomes are equally likely, the probability of an event is simply the number of marked cells divided by the total number of cells. [pause] That sounds trivial, but it's actually the bridge to the formal definition — that *an event is a subset of the sample space*.

Let me go through the six problems, because they tell one continuous story.

**Problem 1** is two coins. I have a 2×2 grid — rows are the first toss, columns are the second toss, four cells: HH, HT, TH, TT. So "exactly one head" is the two off-diagonal cells, HT and TH, that's 2 out of 4, one-half. "Both the same" is the diagonal, HH and TT — and I like that one because it's the complement of "exactly one head," and the two probabilities add to one, which is a nice consistency check. The real lesson of Problem 1 is learning to go both ways: write an event as a grid, *and* read a grid back into words.

**Problem 2** is two dice — the same idea, but now a 6×6 grid with 36 outcomes, and here something nice happens: the *shape* of the marked region tells me what kind of event it is. A constant sum, like sum equals 8, is a diagonal line. "First die bigger than the second" is a triangle below the main diagonal — that's 1 plus 2 plus 3 plus 4 plus 5, fifteen cells. "At least one six" is an L-shape — the bottom row plus the right column — and this is where I first meet inclusion–exclusion, because the corner cell (6,6) is in both the row and the column, so I count six plus six minus one, eleven cells. The geometry makes the counting obvious.

**Problem 3** is the weather over a week — a 3 by 7 grid, three weather states by seven days. What I think is interesting here is that the two axes mean *completely different things* — one is a state, one is a day. So it shows the grid idea is general, it's not just for repeating the same experiment. And here the probabilities use independence — "no rain all week" is two-thirds to the power of seven, because each day independently avoids rain.

**Problem 4** is where set algebra becomes visual. I take three events on the dice grid and build unions, intersections, and complements. A union is every cell in either event, an intersection is only the shared cells, a complement is everything outside. And the key thing I can demonstrate is inclusion–exclusion just by counting cells — the size of A union C equals size of A plus size of C minus their overlap. One lesson that jumps out is that intersecting two conditions usually makes the event very small — "sum is seven *and* at least one six" is only two outcomes out of thirty-six.

**Problem 5** is the pivot of the whole section. I take real data — a die rolled a thousand times — and compute relative frequencies. And I notice three things that are *always* true, just from how counting works. First, frequencies are never negative. Second, the frequencies of all six faces add up to exactly one. And third, for events that can't happen together — disjoint events — the frequency of their union is just the sum of the frequencies, because nothing gets double-counted. And I also show what goes *wrong* for overlapping events: if two events share an outcome, just adding them double-counts that outcome, and I have to subtract the overlap — that's inclusion–exclusion again.

And that leads to **Problem 6**, the destination: **Kolmogorov's axioms**. Because those three properties I just found in the data are *exactly* the three axioms of probability. Axiom one: probability is non-negative — that's the non-negativity of frequencies. Axiom two: the probability of the whole sample space is one — that's normalisation, every trial lands somewhere. Axiom three: for disjoint events, the probability of the union is the sum — that's additivity. [pause] So the axioms aren't arbitrary. They're the three things frequencies always do, just promoted into definitions.

The one genuinely new piece is that the third axiom is actually stated for *countably infinite* collections of events, not just finite ones. And I want to be honest about this — that stronger version cannot be derived from any finite experiment, because you can never observe infinitely many disjoint events. So countable additivity is the one thing we *assume* rather than observe. And the reason we need it is to handle infinite and continuous sample spaces — things like the real line, or limit theorems like the Law of Large Numbers. It's what connects probability to calculus.

So if I had to summarise the section in one sentence: *we used grids to see events as sets, we used data to discover the three properties frequencies always have, and then we declared exactly those three properties to be the axioms of probability.* That's the journey from intuition to formalism.

[That's the end — happy to take questions.]
