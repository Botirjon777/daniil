# Section 4 — Discovering Formalism

> **What this section is really about:** taking the loose, intuitive idea of "probability" you used in Sections 1–3 and rebuilding it on a solid mathematical foundation. You move *from intuition to formalism* — from "I just count the favourable cases" to "here are the precise axioms that make all of that counting valid."

This is the **conceptual / essay section**. The professor does **not** want short numeric answers here. He wants full reasoning: *why* the rules of probability are what they are. The 6 problems form one continuous argument that ends at **Kolmogorov's axioms**.

---

## The big picture — the storyline of the 6 problems

| Problem | What it does | Role in the argument |
|---|---|---|
| **1 — Coin × Coin** | Represent events on a 2×2 grid | Learn the language: *an event is a subset of the sample space* |
| **2 — Die × Die** | Same idea on a 6×6 grid | See that event *shapes* (diagonals, triangles, blocks) encode event *types* |
| **3 — Weather (3×7)** | Grid where the two axes mean *different* things | Generalise: grids work even when axes aren't symmetric |
| **4 — Compound events** | Unions, intersections, complements on the 6×6 grid | Set algebra becomes *visual*; verify inclusion–exclusion by counting cells |
| **5 — 1000 die rolls** | Relative frequencies from real data | Discover the 3 properties that frequencies *always* obey |
| **6 — Kolmogorov's axioms** | State the formal axioms | Elevate those 3 empirical properties into exact mathematical axioms |

**One-sentence summary of the whole section:** *We use grids to see events as sets, we use data to discover that frequencies are always non-negative, sum to 1, and add up for disjoint events — and then we declare exactly those three facts to be the axioms of probability.*

---

## The central tool: the event grid

Every experiment with two components has a natural **Cartesian-product sample space**, and we lay it out as a grid:

- **Each cell = one elementary outcome.**
- **An event = a set of marked cells.**
- **P(event) = (number of marked cells) / (total cells)** — *when all outcomes are equally likely.*

The grid is not just a drawing aid. It is the bridge between the intuitive "list the outcomes" picture and the formal "an event is a subset of Ω" definition. Recognising the **geometry** of an event lets you read off its probability instantly.

### Geometry → meaning dictionary (memorise this)
- **A whole row** → a condition on the *first* component (e.g. "first die = 6").
- **A whole column** → a condition on the *second* component.
- **The main diagonal** → "both components are equal" (doubles / both tosses the same).
- **An anti-diagonal** → "the sum is constant" (sum = 7 is the longest anti-diagonal of the 6×6 grid).
- **A triangle below the diagonal** → an inequality, "first > second".
- **A rectangular sub-block** → a joint constraint, "both components ≥ 3".
- **An L-shape** → "at least one component equals X" (a row ∪ a column, overlapping in one corner cell).

---

## Problem-by-problem

### Problem 1 — Coin × Coin (the 2×2 grid)
Two fair coins, Ω = {HH, HT, TH, TT}, each outcome has probability 1/4. Rows = first toss, columns = second toss.

- Exactly one head = {HT, TH} → P = 2/4 = 1/2
- Both the same = {HH, TT} → P = 1/2 (this is the *complement* of the above; they sum to 1 — a built-in consistency check)
- At least one head = {HH, HT, TH} → P = 3/4 (easier via complement: 1 − P(TT) = 1 − 1/4)
- First toss tails → whole bottom row; second toss heads → whole left column

**Point of the problem:** learn to *write* an event as a set/grid (Part A) and to *read* a grid back into words (Part B). This is the two-way fluency the rest of the section depends on.

### Problem 2 — Die × Die (the 6×6 grid)
36 equally likely pairs (i, j). This is where the **shape dictionary** comes alive:

- Sum = 8 → anti-diagonal, 5 cells → 5/36
- First > second → lower triangle, 1+2+3+4+5 = 15 cells → 15/36 = 5/12
- Both even → {2,4,6}×{2,4,6} sub-grid, 9 cells → 1/4
- At least one 6 → L-shape, 6 + 6 − 1 = 11 cells → 11/36 (the −1 is the corner (6,6) counted once — your first taste of inclusion–exclusion)
- Exactly one 1 → cross with the corner removed, 10 cells → 5/18

**Point of the problem:** the *type* of condition determines the *shape*, and the shape makes the count obvious.

### Problem 3 — Weekly Weather (the 3×7 grid)
Rows = weather state (S, C, R), columns = days (Mon–Sun). Now the two axes mean **fundamentally different things** — a state and a time.

- This shows the grid idea is general: it isn't limited to "same experiment twice."
- Row-wide conditions ("no rain all week" → row R empty) vs column-wide conditions ("Thursday not sunny" → two cells in the Thu column).
- Probabilities now use **independence**: P(no rain) = (2/3)⁷ because each of 7 days independently avoids rain.

**Point of the problem:** an event is still just a subset of cells, even when the sample space is a process over time.

### Problem 4 — Building Complex Events (set algebra on the grid)
Three base events on the 6×6 grid: A = "sum = 7", B = "first > second", C = "at least one 6". Then 10 compound events.

- **Union (A ∪ C):** mark every cell in either → count with inclusion–exclusion |A| + |C| − |A ∩ C| = 6 + 11 − 2 = 15.
- **Intersection (A ∩ C):** only shared cells = {(1,6),(6,1)} → 2 cells. *Lesson: intersecting two conditions usually shrinks the event dramatically.*
- **Complement (Aᶜ):** every cell NOT in the event; |Aᶜ| = 36 − |A|.

**Point of the problem:** the three set operations (∪, ∩, ᶜ) and inclusion–exclusion are made *visible and checkable* by counting cells. (Note: the spec text once writes A∪C as 16/36, but the correct count, used in the app, is 15/36, because A and C overlap in **two** cells not one.)

### Problem 5 — From Frequencies to Probability (the pivot)
A die rolled 1000 times with observed counts. We compute **relative frequencies** f(A) = n(A)/1000 and discover three things that hold **for any finite experiment, exactly, by the way counting works**:

1. **Non-negativity:** f(A) ≥ 0 always (counts are never negative).
2. **Normalisation:** the six elementary frequencies sum to exactly 1 (every roll lands somewhere).
3. **Additivity for disjoint events:** if A and B can't both happen, f(A ∪ B) = f(A) + f(B) — because nothing is double-counted.

And the crucial caution: for **non-disjoint** events (M = {1,2,3}, N = {3,4,5}), plain addition *fails* by exactly the overlap — outcome 3 is counted twice. The fix is **inclusion–exclusion**: f(M ∪ N) = f(M) + f(N) − f(M ∩ N).

**Point of the problem:** these three properties are not assumptions — they are *forced* facts about frequencies. They are the empirical seeds of the axioms.

### Problem 6 — Kolmogorov's Axioms (the destination)
A probability space is a triple **(Ω, 𝓕, P)**: a sample space Ω, a σ-algebra 𝓕 of events, and a measure P obeying three axioms:

1. **P(A) ≥ 0** — motivated by non-negativity of frequencies.
2. **P(Ω) = 1** — motivated by normalisation (every trial lands in Ω).
3. **Countable additivity:** for disjoint A₁, A₂, … , P(⋃ Aₖ) = Σ P(Aₖ) — motivated by additivity for disjoint events.

The one genuinely **new** ingredient is going from *finite* additivity (which Problem 5 proves empirically) to *countable* (σ-) additivity. You can never observe infinitely many disjoint events in a finite experiment, so σ-additivity cannot be derived from data — it must be **assumed**. It is the price of admission for handling infinite sample spaces, continuous distributions, and limit theorems (LLN, CLT). Countable additivity is equivalent to *continuity* of P, which is what lets probability theory connect to calculus/analysis.

**Point of the problem:** the axioms are not arbitrary — they are the minimal distillation of the three universal properties of frequencies, plus one assumption (σ-additivity) needed to go beyond finite experiments.

---

## What you learnt (say this to the professor)

1. **An event is a subset of the sample space**, and a grid makes that subset visible.
2. **The geometry of an event encodes its meaning** — rows/columns are single-component conditions, diagonals are equalities, triangles are inequalities, blocks are joint constraints, L-shapes are "at least one."
3. **Set operations on events = visual operations on the grid**, and inclusion–exclusion is just careful cell-counting.
4. **Relative frequencies always obey three rules** (non-negative, sum to 1, additive for disjoint events) as exact facts of counting.
5. **Kolmogorov's three axioms are exactly those three rules promoted to definitions**, with countable additivity added as the one non-empirical assumption that makes the infinite/continuous theory possible.

## Likely defence questions
- *"Why is at-least-one-6 equal to 11/36 and not 12/36?"* → row 6 and column 6 overlap in the single cell (6,6); inclusion–exclusion subtracts it: 6 + 6 − 1 = 11.
- *"Why does additivity fail for M and N in Problem 5?"* → they share outcome 3, so adding f(M) + f(N) counts it twice; subtract f(M ∩ N).
- *"What's the difference between a frequency and a probability?"* → a frequency is observed, finite, and varies run-to-run; a probability is a fixed theoretical quantity that frequencies approach in the limit (Law of Large Numbers).
- *"Why do we need countable, not just finite, additivity?"* → to assign probabilities to events that aren't finite unions of outcomes (e.g. on the real line, or "heads infinitely often"); it gives P continuity under limits.
- *"Why a σ-algebra 𝓕 instead of all subsets?"* → on uncountable spaces you cannot consistently assign a probability to *every* subset (Vitali's non-measurable set), so 𝓕 specifies which sets are measurable.
