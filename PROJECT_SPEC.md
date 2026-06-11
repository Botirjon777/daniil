# Probabilistic Methods — Interactive Problem Solver
### Student: Danylo Bevziuk | Index: 45564
### Course: Probabilistic Methods (Basic)

---

## Project Overview

Build a **Next.js 14** single-page web application that presents all 8 task lists from the Probabilistic Methods course. The app has a **left sidebar** with 8 sections and a **right main panel** showing problems with full solutions, step-by-step explanations, and interactive visualizations.

This app is a personal study tool — every problem must include not just the answer but a clear, readable explanation that allows the student to present and defend the solution verbally.

**Source material (fetch all content from these URLs):**
- List 1 — Events & Probability: https://dchorazkiewicz.github.io/Math_Problems_Repo/4_Metody_probabilistyczne/basic/01_events_and_probability/
- List 2 — Combinatorics: https://dchorazkiewicz.github.io/Math_Problems_Repo/4_Metody_probabilistyczne/basic/02_combinatorics/
- List 3 — Probability Distributions: https://dchorazkiewicz.github.io/Math_Problems_Repo/4_Metody_probabilistyczne/basic/03_probability_distributions/
- List 4 — Discovering Formalism: https://dchorazkiewicz.github.io/Math_Problems_Repo/4_Metody_probabilistyczne/basic/04_discovery_formalism/
- List 5 — PMF, PDF, and CDF: https://dchorazkiewicz.github.io/Math_Problems_Repo/4_Metody_probabilistyczne/basic/05_pmf_pdf_cdf/
- List 6 — Conditional Probability: https://dchorazkiewicz.github.io/Math_Problems_Repo/4_Metody_probabilistyczne/basic/06_conditional_probability/
- List 7 — Data Analysis: https://dchorazkiewicz.github.io/Math_Problems_Repo/4_Metody_probabilistyczne/basic/07_data_analysis/
- List 8 — Statistical Inference: https://dchorazkiewicz.github.io/Math_Problems_Repo/4_Metody_probabilistyczne/basic/08_statistical_inference/

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Math rendering | KaTeX via `react-katex` |
| Charts / plots | Recharts |
| Simulations | Pure JavaScript (React state + useEffect) |
| Icons | lucide-react |
| No backend required | All data is static / client-side |

Install dependencies:
```bash
npx create-next-app@latest prob-methods --typescript --tailwind --app
cd prob-methods
npm install react-katex katex recharts lucide-react
npm install --save-dev @types/katex
```

Add KaTeX CSS in `app/layout.tsx`:
```tsx
import 'katex/dist/katex.min.css'
```

---

## Layout Architecture

```
┌─────────────────────────────────────────────────────────────┐
│  HEADER — "Probabilistic Methods" | Danylo Bevziuk 45564    │
├──────────────────┬──────────────────────────────────────────┤
│                  │                                          │
│   LEFT SIDEBAR   │          RIGHT MAIN PANEL               │
│   (w-72, fixed)  │     (flex-1, scrollable)                │
│                  │                                          │
│  § 1 Events &    │  [Section Title]                        │
│    Probability   │  [Problem number + title]               │
│                  │                                          │
│  § 2 Combina-    │  ┌─────────────────────────────────┐    │
│    torics        │  │  PROBLEM STATEMENT (blue card)  │    │
│                  │  └─────────────────────────────────┘    │
│  § 3 Prob.       │                                          │
│    Distributions │  ┌─────────────────────────────────┐    │
│                  │  │  SOLUTION + EXPLANATION (white) │    │
│  § 4 Discovering │  │  with step-by-step reasoning    │    │
│    Formalism     │  └─────────────────────────────────┘    │
│                  │                                          │
│  § 5 PMF/PDF/CDF │  [Next problem...]                      │
│                  │                                          │
│  § 6 Conditional │                                          │
│    Probability   │                                          │
│                  │                                          │
│  § 7 Data        │                                          │
│    Analysis      │                                          │
│                  │                                          │
│  § 8 Statistical │                                          │
│    Inference     │                                          │
│                  │                                          │
└──────────────────┴──────────────────────────────────────────┘
```

---

## File Structure

```
prob-methods/
├── app/
│   ├── layout.tsx              ← Root layout with KaTeX CSS
│   ├── page.tsx                ← Redirects to /section/1
│   └── section/
│       └── [id]/
│           └── page.tsx        ← Dynamic section page
├── components/
│   ├── Sidebar.tsx             ← Left navigation
│   ├── Header.tsx              ← Top bar with student info
│   ├── ProblemCard.tsx         ← Blue problem statement card
│   ├── SolutionCard.tsx        ← White solution + explanation card
│   ├── MathBlock.tsx           ← KaTeX renderer wrapper
│   ├── AsciiGrid.tsx           ← Monospace ASCII table renderer (List 4)
│   ├── InteractiveSimulator.tsx ← Monte Carlo / coin / die simulator
│   ├── DistributionChart.tsx   ← PMF/PDF/CDF chart (Recharts)
│   └── TwoWayTable.tsx         ← Conditional probability data tables
├── data/
│   ├── section1.ts             ← All problems + solutions for List 1
│   ├── section2.ts             ← All problems + solutions for List 2
│   ├── section3.ts             ← All problems + solutions for List 3
│   ├── section4.ts             ← All problems + solutions for List 4
│   ├── section5.ts             ← All problems + solutions for List 5
│   ├── section6.ts             ← All problems + solutions for List 6
│   ├── section7.ts             ← All problems + solutions for List 7
│   └── section8.ts             ← All problems + solutions for List 8
└── types/
    └── index.ts                ← Shared TypeScript types
```

---

## TypeScript Types (`types/index.ts`)

```ts
export type SolutionStep = {
  label: string        // e.g. "Step 1", "Key Idea", "Formula"
  content: string      // explanation in plain text
  math?: string        // optional KaTeX string
}

export type Problem = {
  id: string           // e.g. "1-1", "1-2a"
  title: string        // e.g. "Task 1 — Coin Tossing"
  statement: string    // full problem text
  subproblems?: string[]  // lettered sub-questions if any
  solution: SolutionStep[]
  finalAnswer?: string    // KaTeX string for the boxed answer
  note?: string           // extra tip for verbal explanation
  interactive?: 'simulator' | 'distribution' | 'grid' | 'table'
}

export type Section = {
  id: number
  title: string
  subtitle: string
  color: string        // Tailwind color class e.g. "blue"
  problems: Problem[]
}
```

---

## Sidebar Component (`components/Sidebar.tsx`)

- Fixed left panel, `w-72`, dark background (`bg-gray-900`)
- Top: student name and index number in small text
- List of 8 sections, each as a clickable nav item
- Active section highlighted with accent color
- Each section shows a colored dot and number badge
- Sections numbered 1–8 with their full titles
- Clicking a section navigates to `/section/[id]`
- Collapse/expand optional but not required

```tsx
const sections = [
  { id: 1, title: "Events & Probability",    icon: "🎲", color: "blue"   },
  { id: 2, title: "Combinatorics",           icon: "🔢", color: "purple" },
  { id: 3, title: "Probability Distributions", icon: "📊", color: "green" },
  { id: 4, title: "Discovering Formalism",   icon: "📐", color: "yellow" },
  { id: 5, title: "PMF, PDF, and CDF",       icon: "📈", color: "orange" },
  { id: 6, title: "Conditional Probability", icon: "🔀", color: "red"    },
  { id: 7, title: "Data Analysis",           icon: "🗂️", color: "teal"   },
  { id: 8, title: "Statistical Inference",   icon: "🔬", color: "indigo" },
]
```

---

## Main Panel Layout

Each section page renders:

1. **Section header** — large title, subtitle, colored top border
2. **Problem list** — all problems for that section in order
3. Each problem renders two stacked cards:
   - **ProblemCard** (blue-tinted, left border accent): shows the full problem statement with math rendered in KaTeX
   - **SolutionCard** (white/gray): shows numbered solution steps, final answer box, and a verbal explanation note

### ProblemCard design
```
┌─ border-l-4 border-blue-500 bg-blue-50 rounded-lg p-6 ──────┐
│  Task N — Title                                               │
│  ─────────────────────────────────────────────────────────   │
│  [Problem text with rendered math]                           │
│                                                               │
│  a) Sub-question one                                         │
│  b) Sub-question two                                         │
└──────────────────────────────────────────────────────────────┘
```

### SolutionCard design
```
┌─ bg-white border border-gray-200 rounded-lg p-6 shadow-sm ──┐
│  ✓ Solution                                [▼ collapse btn]  │
│  ─────────────────────────────────────────────────────────   │
│  Step 1: [label]                                             │
│    [explanation text]                                        │
│    [math block]                                              │
│                                                              │
│  Step 2: [label]                                             │
│    ...                                                       │
│                                                              │
│  ┌── Answer ───────────────────────────────────────────┐    │
│  │  [KaTeX final answer, boxed]                        │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                              │
│  💡 Explanation tip: [verbal explanation note]              │
└──────────────────────────────────────────────────────────────┘
```

---

## Section-by-Section Content Requirements

### SECTION 1 — Events & Probability
**Source:** https://dchorazkiewicz.github.io/Math_Problems_Repo/4_Metody_probabilistyczne/basic/01_events_and_probability/

**10 Tasks total.** Tasks 1–5 define sample spaces; Tasks 6–10 compute event probabilities.

Include for every task:
- Full problem statement
- Complete solution with all sub-parts answered
- Sample spaces written out explicitly (e.g. Ω₁ = {H, T})
- Tree diagram represented in ASCII where applicable
- All probabilities computed as fractions and decimals
- Verbal note: how to explain this to a professor in 2 sentences

**Key tasks to solve fully:**

**Task 1 — Coin Tossing**
- Ω₁ = {H, T}, |Ω₁| = 2
- Ω₂ = {HH, HT, TH, TT}, |Ω₂| = 4
- Ω₃ = {HHH, HHT, HTH, HTT, THH, THT, TTH, TTT}, |Ω₃| = 8
- Elementary outcome = one complete sequence of tosses

**Task 2 — Rolling a Die**
- Ω₁ = {1,2,3,4,5,6}, |Ω₁| = 6
- |Ω₂| = 36, |Ω₃| = 216

**Task 3 — Drawing Cards**
- |Ω₁| = 52
- |Ω₂| with replacement = 52² = 2704
- |Ω₂'| without replacement = 52×51 = 2652

**Task 4 — Weekly Weather**
- |Ω₁| = 3, |Ω₂| = 9, |Ω₇| = 3⁷ = 2187

**Task 5 — Buffon's Needle**
- Continuous sample space: Ω = {(x,θ) : x ∈ [0, d/2], θ ∈ [0, π/2]}
- Explain why it is continuous (uncountably many outcomes)

**Task 6 — Coin Probabilities**
- A₁ = {H}, P(A₁) = 1/2
- A₂ (exactly one head) = {HT, TH}, P = 2/4 = 1/2
- A₃ (exactly two heads) = {HHT, HTH, THH}, P = 3/8
- B₃ (at least one tail) = complement of {HHH}, P = 7/8
- C₃ (all same) = {HHH, TTT}, P = 2/8 = 1/4

**Task 7 — Die Probabilities**
- A₁ (even) = {2,4,6}, P = 3/6 = 1/2
- B₁ (>4) = {5,6}, P = 2/6 = 1/3
- A₂ (sum=7): 6 favorable pairs out of 36, P = 6/36 = 1/6
- B₂ (both same): 6 pairs, P = 6/36 = 1/6
- C₂ (sum≥10): pairs (4,6),(5,5),(5,6),(6,4),(6,5),(6,6) = 6, P = 6/36 = 1/6

**Task 8 — Card Probabilities**
- P(heart) = 13/52 = 1/4
- P(king) = 4/52 = 1/13
- P(not face card) = 40/52 = 10/13
- P(both hearts with replacement) = (1/4)² = 1/16
- P(both hearts without replacement) = (13/52)×(12/51) = 156/2652 = 1/17

**Task 9 — Weather Probabilities** (each day independent, P(S)=P(C)=P(R)=1/3)
- P(entire weekend sunny) = (1/3)² = 1/9
- P(Wed+Thu+Fri all rainy) = (1/3)³ = 1/27
- P(at least one sunny day) = 1 - (2/3)⁷ = 1 - 128/2187 = 2059/2187
- P(no rainy day) = (2/3)⁷ = 128/2187
- P(exactly two sunny days) = C(7,2)×(1/3)²×(2/3)⁵ = 21×(1/9)×(32/243) = 672/2187

**Task 10 — Buffon's Needle Probabilities** (L ≤ d)
- P(A: needle crosses line) = 2L/(πd)
- P(B: no crossing) = 1 - 2L/(πd)
- P(C: angle < π/6) = (π/6)/(π/2) = 1/3
- P(D: center within d/4 of line) = (d/4)/(d/2) = 1/2
- P(E: crosses AND angle > π/4) = computed by double integral

---

### SECTION 2 — Combinatorics
**Source:** https://dchorazkiewicz.github.io/Math_Problems_Repo/4_Metody_probabilistyczne/basic/02_combinatorics/

**12 Tasks total.** All computational combinatorics.

Include for every task:
- Which counting model applies (from the decision tree) and why
- Full numeric computation with formula shown
- Final numeric answer

**Key solutions:**

**Task 1 — Recognizing Models**
1. Arranging 7 students in a line → Permutation, P₇ = 7! = 5040
2. Choosing 4 from 12 for committee → Combination, C(12,4) = 495
3. Assigning gold/silver/bronze among 15 → k-Permutation, P(15,3) = 2730
4. 6-digit PIN → Sequence with repetition, 10⁶ = 1,000,000
5. Arranging letters of BANANA → Permutation with repeats, 6!/(3!2!1!) = 60
6. Seating 6 around round table → Circular permutation, (6-1)! = 120

**Task 2 — Permutations**
1. 8 books on shelf: 8! = 40320
2. 8 people, two must sit together: treat pair as unit → 7! × 2! = 10080
3. Two must NOT sit together: 8! - 10080 = 30240
4. 10 questions, first fixed: 9! = 362880

**Task 3 — Permutations with Repeated Elements**
1. MISSISSIPPI: 11 letters, M=1, I=4, S=4, P=2 → 11!/(1!4!4!2!) = 34650
2. STATISTICS: 10 letters, S=3, T=3, A=1, I=2, C=1 → 10!/(3!3!1!2!1!) = 50400
3. STATISTICS starting with S: fix S, arrange remaining 9 → 9!/(2!3!1!2!1!) = 15120

**Task 4 — Circular Permutations**
1. 8 people around round table: (8-1)! = 5040
2. Two must sit next to each other: treat as unit, (7-1)! × 2! = 1440
3. Two must sit opposite each other: fix one, place other opposite, arrange rest: (8-1)!/... = 1440 (fix one, specific seat for other, arrange 6 remaining = 6!/1 = 720... full derivation in app)

**Task 5 — Combinations**
1. Committee of 4 from 12: C(12,4) = 495
2. Committees containing a specific student: C(11,3) = 165
3. Committees with at least one of two specific students: C(12,4) - C(10,4) = 495 - 210 = 285
4. Exactly two women from 7M+5W: C(5,2)×C(7,2) = 10×21 = 210

**Task 6 — Card Combinations**
1. 5-card hand with exactly 2 hearts: C(13,2)×C(39,3) = 78×9139 = 712842
2. At least one heart: C(52,5) - C(39,5) = 2598960 - 575757 = 2023203
3. No face cards: C(40,5) = 658008

**Task 7 — k-Permutations**
1. Top 3 from 12 runners: P(12,3) = 12×11×10 = 1320
2. 4-digit numbers from 1–9, distinct digits: P(9,4) = 9×8×7×6 = 3024
3. Divisible by 5: last digit must be 5, choose 3 from remaining 8: P(8,3) = 336

**Task 8 — Sequences with Repetition**
1. 5-digit PIN, digits may repeat: 10⁵ = 100000
2. At least one repeated digit: 100000 - P(10,5) = 100000 - 30240 = 69760
3. All digits different: P(10,5) = 30240

**Task 9 — Digit Restrictions**
1. 5-digit numbers (first digit 1–9): 9×10⁴ = 90000
2. Even 5-digit numbers: 9×10³×5 = 45000... (correct: 4×10³×5 for middle, recalculate: first digit 1–9: 9 choices, last digit even: 5 choices, middle 3: 10³ → 9×10³×5 = 45000... = 45000)
3. No repeated digits: 9×9×8×7×6 = 27216
4. At least one repeated: 90000 - 27216 = 62784

**Task 10 — Urn Models** (5 red, 4 blue, 3 green = 12 total)
1. 3 balls without replacement, order ignored: C(12,3) = 220
2. Exactly two red: C(5,2)×C(7,1) = 10×7 = 70
3. 3 balls, order of colors recorded: P(12,3) = 1320
4. Exactly two red in order: P(5,2)×7×3 = 20×7×3 = 420... (choose 2 red: P(5,2)=20, choose 1 non-red: 7, arrange 3 in order: 3 arrangements = 20×7×3 = 420)

**Task 11 — Modeling Outcomes** (4R, 4B, 3G = 11 balls)
1. All 11, indistinguishable same color: 11!/(4!4!3!) = 11550
2. All individually labeled: 11! = 39916800
3. Explanation: labels create distinct objects
- Order ignored, 3 balls, color only: multiset with repetition — C(3+3-1,3) = C(5,3)=10 but better: count (r,b,g) triplets with r+b+g=3, r≤4,b≤4,g≤3
- Order recorded: 12×11×10 = 1320 (from 12 labeled balls)

**Task 12 — Mixed Problem**
1. Student IDs (2 letters from {A-E} + 3 digits):
   - Letters+digits may repeat: 5²×10³ = 25000
   - Letters no repeat, digits repeat: P(5,2)×10³ = 20×1000 = 20000
   - Neither repeats: P(5,2)×P(10,3) = 20×720 = 14400
2. Medals (12 runners): P(12,3) = 1320; both specific runners must medal: P(2,2)×P(10,1) = 2×10 = 20... (pick which of 3 medals go to the 2 specific: P(3,2)=6, assign remaining medal to any of 10 others: 6×10=60)
3. Committee 4 from 10 (6M, 4W):
   - Total: C(10,4) = 210
   - Exactly 2W: C(4,2)×C(6,2) = 6×15 = 90
   - At least 1W: C(10,4) - C(6,4) = 210 - 15 = 195
4. 7 around round table: (7-1)!=720; two together: 2!×(6-1)!=240
5. Passwords (36 chars: 0-9 + A-Z):
   - With repetition: 36⁵ = 60466176
   - No repetition: P(36,5) = 36×35×34×33×32 = 45239040

---

### SECTION 3 — Probability Distributions
**Source:** https://dchorazkiewicz.github.io/Math_Problems_Repo/4_Metody_probabilistyczne/basic/03_probability_distributions/

**10 Tasks total.** Tasks 1–5 describe models; Tasks 6–10 compute probabilities.

**Key solutions:**

**Task 1 — Binomial (Quality Control, p=defect rate, n=3 screws)**
- Sample space Ω = {GGG, GGD, GDG, DGG, GDD, DGD, DDG, DDD}
- P(GGG) = (1-p)³, P(exactly 1 defect) = 3p(1-p)², etc.
- Success = finding a defective screw
- X ~ Bin(3, p)

**Task 2 — Hypergeometric (20 components: 5 defective, 15 functional, draw 4)**
- X = number of defective in sample
- X ~ Hypergeometric(N=20, K=5, n=4)
- P(X=k) = C(5,k)×C(15,4-k) / C(20,4)
- C(20,4) = 4845
- P(X=0) = C(5,0)×C(15,4)/4845 = 1365/4845 ≈ 0.2817
- P(X=1) = C(5,1)×C(15,3)/4845 = 5×455/4845 = 2275/4845 ≈ 0.4696
- P(X=2) = C(5,2)×C(15,2)/4845 = 10×105/4845 = 1050/4845 ≈ 0.2168
- P(X=3) = C(5,3)×C(15,1)/4845 = 10×15/4845 = 150/4845 ≈ 0.0309
- P(X=4) = C(5,4)×C(15,0)/4845 = 5/4845 ≈ 0.0010

**Task 3 — Geometric (p=error prob per page)**
- P(first error on page k) = (1-p)^(k-1) × p
- CDF: P(X≤k) = 1-(1-p)^k

**Task 4 — Poisson (λ=3 error reports/hour)**
- P(X=k) = e^(-3) × 3^k / k!
- λ = 3 means expected 3 events per hour

**Task 5 — Multinomial (die rolled 5 times, 3 categories each prob 1/3)**
- P(n₁ small, n₂ medium, n₃ large) = 5!/(n₁!n₂!n₃!) × (1/3)^5

**Task 6 — Binomial (p=0.04, n=10)**
- P(X=2) = C(10,2)×(0.04)²×(0.96)⁸ = 45×0.0016×0.7214 ≈ 0.0519
- P(X≥1) = 1 - P(X=0) = 1 - (0.96)¹⁰ = 1 - 0.6648 ≈ 0.3352

**Task 7 — Hypergeometric (12 working + 3 defective = 15, draw 5, want exactly 2 defective)**
- P(X=2) = C(3,2)×C(12,3) / C(15,5) = 3×220/3003 = 660/3003 ≈ 0.2198

**Task 8 — Geometric (p=0.1)**
- P(first error on 4th compilation) = (0.9)³×0.1 = 0.0729
- P(error by 3rd compilation) = 1-(0.9)³ = 1-0.729 = 0.271

**Task 9 — Poisson (λ=5)**
- P(X=3) = e^(-5)×5³/3! = e^(-5)×125/6 ≈ 0.0067×20.833 ≈ 0.1404
- P(X≥1) = 1 - P(X=0) = 1 - e^(-5) ≈ 1 - 0.00674 ≈ 0.9933

**Task 10 — Multinomial (p₁=0.4, p₂=0.35, p₃=0.25, n=6, want 3 strawberry + 2 lemon + 1 mint)**
- P = 6!/(3!2!1!) × (0.4)³×(0.35)²×(0.25)¹
- = 60 × 0.064 × 0.1225 × 0.25
- = 60 × 0.00196
- ≈ 0.1176

---

### SECTION 4 — Discovering Formalism
**Source:** https://dchorazkiewicz.github.io/Math_Problems_Repo/4_Metody_probabilistyczne/basic/04_discovery_formalism/

**6 Problems total. Conceptual and essay-style — requires full written reasoning, not just numbers.**

This section is different from all others. The professor explicitly requires:
- Full argumentation, not just answers
- ASCII grid representations of events (mandatory)
- No short compressed answers
- Movement from intuition to formalism

Render a **special UI** for this section:
- Problems have an ASCII grid renderer component
- Solutions show the grids with X markers
- Each solution has a "Verbal explanation" expandable block
- Longer, essay-style text paragraphs

**Problem 1 — Coin × Coin**

Grid representation (two coin tosses):
```
      H   T
H     .   .
T     .   .
```

Part A solutions:
1. Exactly one head: {HT, TH}
```
      H   T
H     .   X
T     X   .
```

2. Both tosses same: {HH, TT}
```
      H   T
H     X   .
T     .   X
```

3. At least one head: {HH, HT, TH}
```
      H   T
H     X   X
T     X   .
```

4. First toss is tails: {TH, TT}
```
      H   T
H     .   .
T     X   X
```

5. Second toss is heads: {HH, TH}
```
      H   T
H     X   .
T     X   .
```

Part B interpretations:
- Case 1 (top row marked): "First toss is heads" → A = {HH, HT}
- Case 2 (diagonal marked): "Both tosses are the same" → A = {HH, TT}

**Problem 2 — Die × Die**

Part A — mark on 6×6 grid:
1. Sum = 8: (2,6),(3,5),(4,4),(5,3),(6,2) — 5 cells
2. First die > second die: lower triangle — 15 cells
3. Both even: {2,4,6}×{2,4,6} — 9 cells
4. At least one die shows 6: entire row 6 + entire column 6 minus corner = 11 cells
5. Exactly one die shows 1: row 1 without (1,1) + column 1 without (1,1) = 10 cells

Part B interpretations:
- Case 1: first die ≥ 3 AND second die ≥ 3 → "Both dice show at least 3"
- Case 2: diagonal cells (i=j) → "Both dice show the same number"

**Problem 3 — Weather (7 days × 3 states)**

Part A:
1. Monday is sunny: mark row S, column Mon
2. Weekend rainy: mark (R,Sat) and (R,Sun)
3. Rains on Wed OR Fri: mark row R, columns Wed and Fri
4. No rainy day: mark rows S and C for ALL days
5. Thursday not sunny: mark rows C and R for Thursday

Part B:
- Case 1: (S,Sat) and (S,Sun) marked → "The entire weekend is sunny"
- Case 2: all days in S or C (row R completely empty) → "It does not rain at all during the week"

**Problem 4 — Building Complex Statements (Die × Die)**

Basic events on 6×6 grid:

Event A (sum = 7):
```
      1 2 3 4 5 6
1     . . . . . X
2     . . . . X .
3     . . . X . .
4     . . X . . .
5     . X . . . .
6     X . . . . .
```
P(A) = 6/36 = 1/6

Event B (first > second):
```
      1 2 3 4 5 6
1     . . . . . .
2     X . . . . .
3     X X . . . .
4     X X X . . .
5     X X X X . .
6     X X X X X .
```
P(B) = 15/36 = 5/12

Event C (at least one die = 6):
```
      1 2 3 4 5 6
1     . . . . . X
2     . . . . . X
3     . . . . . X
4     . . . . . X
5     . . . . . X
6     X X X X X X
```
P(C) = 11/36

Compound events:
1. A∪C (sum=7 OR at least one 6): union of A and C grids, P = 6+11-1 = 16/36
2. A∩C (sum=7 AND at least one 6): only (1,6) and (6,1), P = 2/36
3. B∩C: first>second AND at least one 6: cells in both B and C
4. A∩B^c: sum=7 AND first ≤ second: {(1,6),(2,5),(3,4)}, P = 3/36
5. A∩C^c: sum=7 AND no 6: {(2,5),(3,4),(4,3),(5,2)}, P = 4/36
6. C∩A^c: at least one 6 AND sum≠7: 11-2=9 cells, P = 9/36
7. A^c∩B: sum≠7 AND first>second: 15-3=12, P = 12/36
8. B^c∩C: first≤second AND at least one 6: 11-5=6, P = 6/36 (cells in C not in B)
9. (A∪C)^c = A^c∩C^c: not(sum=7) AND no 6: 36-16=20, P = 20/36
10. (A∩C)^c = A^c∪C^c: 36-2=34, P = 34/36

**Problem 5 — From Frequencies to Probability** (1000 die rolls)
Data: n(1)=168, n(2)=154, n(3)=181, n(4)=167, n(5)=160, n(6)=170

Part A:
- f({2,4,6}) = (154+167+170)/1000 = 491/1000 = 0.491
- f({1,2,3}) = (168+154+181)/1000 = 503/1000 = 0.503
- f({5,6}) = (160+170)/1000 = 330/1000 = 0.330
- f({1,3,5}) = (168+181+160)/1000 = 509/1000 = 0.509
- f({1,2,3,4}) = (168+154+181+167)/1000 = 670/1000 = 0.670

Part B: Verify additivity for disjoint events — explain σ-additivity
Part C: M={1,2,3}, N={3,4,5}: f(M∪N) ≠ f(M)+f(N) because element 3 counted twice
Part D: Sum of all six elementary frequencies = 1 (they partition Ω)
Part E: Properties of probability measure derived from observed frequencies
Part F: Connect three levels — elementary outcomes → observed frequencies → probability as mathematical abstraction

**Problem 6 — Axiomatic Point of View**
Full written discussion:
- Kolmogorov axioms: P(A)≥0, P(Ω)=1, countable additivity
- Non-negativity: frequencies are never negative
- Normalization: all outcomes together happen with frequency 1
- Finite additivity: suggested by Part D of Problem 5
- Countable additivity: goes beyond finite experiments — requires infinite sample spaces

---

### SECTION 5 — PMF, PDF, and CDF
**Source:** https://dchorazkiewicz.github.io/Math_Problems_Repo/4_Metody_probabilistyczne/basic/05_pmf_pdf_cdf/

**10 Tasks + 1 optional project.** Technical distribution work with graphs.

This section requires **interactive charts**. Use `DistributionChart` component with Recharts.
Each task should show:
- PMF/PDF formula (KaTeX)
- CDF formula (KaTeX)
- Interactive chart (bar chart for discrete, line for continuous)
- Parameter sliders where applicable
- Computed probability examples

**Task 1 — PMF Table**
Given: P(X=-2)=0.10, P(X=0)=0.25, P(X=1)=0.30, P(X=3)=0.20, P(X=5)=0.15
- Sum check: 0.10+0.25+0.30+0.20+0.15 = 1.00 ✓
- CDF:
  - F(x) = 0 for x < -2
  - F(x) = 0.10 for -2 ≤ x < 0
  - F(x) = 0.35 for 0 ≤ x < 1
  - F(x) = 0.65 for 1 ≤ x < 3
  - F(x) = 0.85 for 3 ≤ x < 5
  - F(x) = 1.00 for x ≥ 5
- Show bar chart of PMF and step chart of CDF

**Task 2 — CDF Table → PMF**
Given CDF values: F(-1)=0.15, F(0)=0.35, F(2)=0.60, F(4)=0.85, F(6)=1.00
- Reconstruct PMF from jumps:
  - P(X=-1) = 0.15
  - P(X=0) = 0.35-0.15 = 0.20
  - P(X=2) = 0.60-0.35 = 0.25
  - P(X=4) = 0.85-0.60 = 0.25
  - P(X=6) = 1.00-0.85 = 0.15

**Task 3 — Binomial Distribution Bin(n,p)**
- PMF: P(X=k) = C(n,k)×p^k×(1-p)^(n-k)
- CDF: F(k) = Σᵢ₌₀ᵏ C(n,i)×p^i×(1-p)^(n-i)
- Show charts for: Bin(10,0.3), Bin(10,0.5), Bin(10,0.7), Bin(20,0.3)
- Applications: quality control, clinical trials, poll surveys

**Task 4 — Geometric Distribution**
- PMF: P(X=k) = (1-p)^(k-1)×p
- CDF: F(k) = 1-(1-p)^k
- Support: k=1,2,3,...  (infinite)
- Show charts for p=0.2, p=0.5, p=0.8
- Applications: number of attempts until first success

**Task 5 — Poisson Distribution**
- PMF: P(X=k) = e^(-λ)×λ^k/k!
- Show charts for λ=1, λ=3, λ=5, λ=10
- Applications: arrivals, error counts, radioactive decay

**Task 6 — Hypergeometric Distribution**
- PMF: P(X=k) = C(K,k)×C(N-K,n-k)/C(N,n)
- Parameters: N=population, K=success states, n=draws
- Show charts and compare with binomial

**Task 7 — Negative Binomial**
- PMF: P(X=k) = C(k-1,r-1)×p^r×(1-p)^(k-r)
- Generalizes geometric (r=1 gives geometric)

**Task 8 — Beta Distribution**
- PDF: f(x) = x^(α-1)×(1-x)^(β-1)/B(α,β), x∈[0,1]
- Show for (α,β) = (1,1) uniform, (2,2) symmetric, (5,2) right-skewed, (0.5,0.5) U-shaped

**Task 9 — Gamma Distribution**
- PDF: f(x) = x^(k-1)×e^(-x/θ)/(θ^k×Γ(k)), x≥0
- Chi-square is special case: k=ν/2, θ=2

**Task 10 — Normal Distribution N(μ,σ²)**
- PDF: f(x) = (1/(σ√(2π)))×e^(-(x-μ)²/(2σ²))
- Show for different μ and σ combinations
- P(X=a) = 0 for continuous distributions (explain why)
- Applications: measurement errors, heights, scores

---

### SECTION 6 — Conditional Probability
**Source:** https://dchorazkiewicz.github.io/Math_Problems_Repo/4_Metody_probabilistyczne/basic/06_conditional_probability/

**10 Problems total.** All based on two-way tables with numeric data.

Use `TwoWayTable` component to render data tables nicely.
Each problem: show table → define events → compute probabilities step by step.

**Problem 1** (University homework data: 100 students)
- P(A∩B) = 48/100 = 0.48
- P(A∩B^c) = 12/100 = 0.12
- P(A^c∩B) = 22/100 = 0.22
- P(A^c∩B^c) = 18/100 = 0.18
- P(A) = 60/100 = 0.60
- P(B) = 70/100 = 0.70
- P(A∪B) = 0.48+0.12+0.22 = 0.82
- P(A|B) = P(A∩B)/P(B) = 0.48/0.70 ≈ 0.686
- P(B|A) = P(A∩B)/P(A) = 0.48/0.60 = 0.80
- Not mutually exclusive (P(A∩B)=0.48≠0)
- Not independent: P(A|B)≠P(A) (0.686≠0.60)

**Problem 2** (Support tickets: 350 total)
- T∩S: 90/350, T∩S^c: 60/350, T^c∩S: 160/350, T^c∩S^c: 40/350
- Sum = 350/350 = 1 ✓
- P(T∪S) = (90+60+160)/350 = 310/350 ≈ 0.886
- P(S|T) = 90/150 = 0.60
- P(S|T^c) = 160/200 = 0.80
- Being technical DECREASES probability of first-contact resolution

**Problem 3** (Online course: 150 users)
- P(Q|W) = 72/90 = 0.80
- P(W|Q) = 72/100 = 0.72
- P(Q|W^c) = 28/60 ≈ 0.467
- P(W|Q^c) = 18/50 = 0.36
- P(Q|W) answers "does watching help?" → yes (80% vs 47%)
- P(W|Q) describes "who are the students who pass?" → 72% watched

**Problem 4** (Tool usage: 200 employees)
- P(A) = 130/200 = 0.65
- P(B) = 90/200 = 0.45
- P(A∩B) = 60/200 = 0.30
- P(A∪B) = 0.65+0.45-0.30 = 0.80
- A\B: 70/200=0.35, B\A: 30/200=0.15, neither: 40/200=0.20
- P(A|B) = 0.30/0.45 ≈ 0.667
- P(B|A) = 0.30/0.65 ≈ 0.462

**Problem 5** (Streaming: 200 users — independence check)
- P(A) = 120/200 = 0.60
- P(M) = 140/200 = 0.70
- P(A∩M) = 84/200 = 0.42
- P(M|A) = 84/120 = 0.70 = P(M) → INDEPENDENT
- P(M|A^c) = 56/80 = 0.70 = P(M) ✓

**Problem 6** (Delivery: 600 parcels — dependence check)
- P(I) = 200/600 = 1/3
- P(D) = 60/600 = 0.10
- P(I∩D) = 36/600 = 0.06
- P(D|I) = 36/200 = 0.18
- P(D|I^c) = 24/400 = 0.06
- NOT independent: 0.18 ≠ 0.06, international parcels are 3× more likely to be delayed
- P(I|D) = 36/60 = 0.60

**Problem 7** (Subscriptions: 400 customers — law of total probability)
- P(H)=100/400=0.25, P(M)=150/400=0.375, P(L)=150/400=0.375
- P(R|H)=80/100=0.80, P(R|M)=90/150=0.60, P(R|L)=30/150=0.20
- P(R) = 0.25×0.80 + 0.375×0.60 + 0.375×0.20 = 0.20+0.225+0.075 = 0.50
- P(H|R) = P(R|H)P(H)/P(R) = (0.80×0.25)/0.50 = 0.40
- P(M|R) = (0.60×0.375)/0.50 = 0.45
- P(L|R) = (0.20×0.375)/0.50 = 0.15

**Problem 8** (Fraud detection: 10,000 transactions — Bayes)
- P(F) = 100/10000 = 0.01
- P(S|F) = 98/100 = 0.98
- P(S|F^c) = 297/9900 = 0.03
- P(S) = 0.01×0.98 + 0.99×0.03 = 0.0098+0.0297 = 0.0395
- P(F|S) = (0.98×0.01)/0.0395 = 0.0098/0.0395 ≈ 0.248
- Only 24.8% of suspicious transactions are actually fraudulent!
- This is the base rate problem / false positive paradox

**Problem 9** (Order cancellations — total probability)
- P(C) = 0.50×0.04 + 0.35×0.06 + 0.15×0.10 = 0.020+0.021+0.015 = 0.056
- P(W|C) = (0.50×0.04)/0.056 = 0.020/0.056 ≈ 0.357
- P(A|C) = (0.35×0.06)/0.056 = 0.021/0.056 = 0.375
- P(H|C) = (0.15×0.10)/0.056 = 0.015/0.056 ≈ 0.268
- Most likely channel among cancelled: mobile app (37.5%), despite phone having highest rate (10%)

**Problem 10** (Onboarding: 500 users — comprehensive)
- T∩C=180/500=0.36, T∩C^c=70/500=0.14, T^c∩C=120/500=0.24, T^c∩C^c=130/500=0.26
- P(T)=0.50, P(C)=0.60, P(T∪C)=0.36+0.14+0.24=0.74
- P(C|T)=180/250=0.72
- P(C|T^c)=120/250=0.48
- P(T|C)=180/300=0.60
- P(T|C^c)=70/200=0.35
- NOT independent: P(C|T)=0.72 ≠ P(C)=0.60
- Tutorial increases completion rate from 48% to 72%

---

### SECTION 7 — Data Analysis
**Source:** https://dchorazkiewicz.github.io/Math_Problems_Repo/4_Metody_probabilistyczne/basic/07_data_analysis/

**10 Problems + 1 final report.** All data-generation based with Python code.

This section is unique: problems provide Python code to generate CSV datasets. The app cannot run Python, but should:
1. Show the Python code in a code block (syntax-highlighted)
2. Show what the dataset looks like (describe columns and example rows)
3. Show the analysis tasks clearly
4. Provide expected answers and interpretation guidance for each task
5. Include embedded Recharts simulations where possible (die rolls, coin tosses)

**For Problems 1 & 2** (die rolls, coin tosses) — build a live JavaScript simulation in the app using `InteractiveSimulator` component, so the student can see the law of large numbers visually without running Python.

**Problem descriptions to include:**
- Problem 1: Biased die (p=[0.14,0.16,0.17,0.18,0.16,0.19]) — analyze empirical vs theoretical distribution
- Problem 2: Biased coin (p=0.52 heads) — watch relative frequency converge
- Problem 3: Exam scores, two groups (N(68,12²) vs N(74,18²)) — compare mean/median/std/pass rates
- Problem 4: Delivery times (lognormal with outliers) — skewness, IQR, outlier detection
- Problem 5: Customer survey (age, channel, satisfaction, renewal) — conditional frequencies, renewal rates
- Problem 6: Factory measurements (3 machines, target 50mm) — spec limits, machine comparison
- Problem 7: Call center hourly requests (Poisson, λ varies by time of day)
- Problem 8: Waiting times (gamma distribution, standard vs priority) — empirical CDF
- Problem 9: Warehouse orders (5 warehouses, 5 product groups) — demand and return rates
- Problem 10: Correlation traps (quadratic relationship + outliers) — why r≈0 doesn't mean no relationship

Key statistical formulas to show for each problem:
- Mean: x̄ = (1/n)Σxᵢ
- Variance: s² = (1/(n-1))Σ(xᵢ-x̄)²
- IQR = Q₃ - Q₁
- Outlier rule: x < Q₁-1.5×IQR or x > Q₃+1.5×IQR
- Pearson correlation: r = Σ(xᵢ-x̄)(yᵢ-ȳ) / (√Σ(xᵢ-x̄)² × √Σ(yᵢ-ȳ)²)

---

### SECTION 8 — Statistical Inference
**Source:** https://dchorazkiewicz.github.io/Math_Problems_Repo/4_Metody_probabilistyczne/basic/08_statistical_inference/

**10 Problems + 1 final project.** Simulation-heavy — Law of Large Numbers, CLT, confidence intervals, hypothesis tests.

This section is best served with **live interactive simulations** built in React:
- Sliders for n (sample size) and R (number of samples)
- Real-time charts updating as parameters change
- Visual demonstration of theoretical results

**Problem 1 — Law of Large Numbers**
Build an interactive coin flip simulator:
- Slider for number of flips (10 to 10000)
- Line chart of relative frequency vs trial number
- Reference line at p=0.5
- Button to run multiple paths simultaneously
- Show convergence visually

**Problem 2 — Sample Size vs Number of Samples**
- Two sliders: n (sample size) and R (repetitions)
- Show histogram of p̂ values
- Demonstrate: larger n → narrower histogram; larger R → smoother histogram shape

**Problem 3 — Sampling Distribution of a Proportion**
For X ~ Bernoulli(p), show distribution of p̂ = X/n:
- Theoretical standard error: √(p(1-p)/n)
- Show histogram approaches normal as n increases
- Overlay normal curve for comparison

**Problem 4 — Central Limit Theorem**
Key formula: Z = (X̄ - μ) / (σ/√n) ~ N(0,1) as n→∞
- Show histograms of sample means for different n
- Start with uniform or exponential (non-normal) source
- Show convergence to bell curve

**Problem 5 — Confidence Intervals for Proportion**
95% CI: p̂ ± 1.96√(p̂(1-p̂)/n)
- Show many intervals on one plot
- Highlight intervals that miss the true p
- Show empirical coverage ≈ 95%
- CI width = 2×1.96×√(p̂(1-p̂)/n)

**Problem 6 — Confidence Intervals for Mean**
t-based CI: x̄ ± t_{n-1, 0.025} × s/√n
- Compare normal vs t-distribution for small n
- Show coverage for normal and skewed data

**Problem 7 — Hypothesis Testing (Coin)**
H₀: p=0.5 vs H₁: p≠0.5
- Simulate Binomial(n, 0.5) many times
- Show null distribution histogram
- Mark observed value
- Compute simulation-based p-value

**Problem 8 — Chi-Square Goodness of Fit**
D = Σ(Oᵢ-Eᵢ)²/Eᵢ
- Show observed vs expected bar chart
- Simulate D under fair-die assumption
- Compare with χ²(5) distribution

**Problem 9 — Comparing Two Groups**
- Permutation test: shuffle group labels, recompute difference
- Show null distribution of differences
- Mark observed difference
- Two-sample t confidence interval for difference in means

**Problem 10 — Final Investigation**
Complete framework shown:
1. State the random experiment
2. Identify what is fixed vs random
3. Collect/generate data
4. Compute estimators
5. Build confidence interval
6. Run hypothesis test
7. Interpret with appropriate caution

---

## UI Component Specifications

### MathBlock Component
```tsx
// Renders inline or display KaTeX math
// Usage: <MathBlock math="\frac{n!}{k!(n-k)!}" display />
import { InlineMath, BlockMath } from 'react-katex'

export function MathBlock({ math, display = false }) {
  return display
    ? <BlockMath math={math} />
    : <InlineMath math={math} />
}
```

### AsciiGrid Component (Section 4)
```tsx
// Renders monospace ASCII event grids with X markers
// Accepts a 2D array and highlights cells
export function AsciiGrid({ rows, cols, marked, rowLabels, colLabels }) {
  // Renders a grid where marked cells show X, others show .
  // Uses font-mono, bg-gray-50, border styling
}
```

### InteractiveSimulator Component (Sections 7 & 8)
```tsx
// Controls: slider for n, button to run simulation
// Output: Recharts LineChart or BarChart
// State: simulation results array, running flag
export function InteractiveSimulator({ type, params }) {
  // type: 'coin' | 'die' | 'proportion' | 'clt' | 'confidence'
}
```

### DistributionChart Component (Section 5)
```tsx
// Shows PMF (bar chart) or PDF (line chart) + CDF
// Accepts distribution name and parameters
// Uses Recharts ComposedChart
export function DistributionChart({ distribution, params }) {
  // distribution: 'binomial' | 'geometric' | 'poisson' | 
  //               'hypergeometric' | 'normal' | 'gamma' | 'beta'
}
```

### TwoWayTable Component (Section 6)
```tsx
// Renders a styled two-way frequency/probability table
// Highlights margin rows/columns
// Shows both counts and probabilities
export function TwoWayTable({ data, rowLabel, colLabel }) {}
```

---

## Styling Guidelines (Tailwind)

### Color scheme per section:
| Section | Accent color | Tailwind classes |
|---|---|---|
| 1 — Events | Blue | `border-blue-500 bg-blue-50 text-blue-900` |
| 2 — Combinatorics | Purple | `border-purple-500 bg-purple-50 text-purple-900` |
| 3 — Distributions | Green | `border-green-500 bg-green-50 text-green-900` |
| 4 — Formalism | Yellow/Amber | `border-amber-500 bg-amber-50 text-amber-900` |
| 5 — PMF/PDF/CDF | Orange | `border-orange-500 bg-orange-50 text-orange-900` |
| 6 — Conditional | Red | `border-red-500 bg-red-50 text-red-900` |
| 7 — Data Analysis | Teal | `border-teal-500 bg-teal-50 text-teal-900` |
| 8 — Inference | Indigo | `border-indigo-500 bg-indigo-50 text-indigo-900` |

### Sidebar:
- Background: `bg-gray-900`
- Active item: `bg-gray-700 border-l-4` with section accent color
- Text: `text-gray-100`, hover: `text-white`
- Section number badge: colored circle

### Problem card:
- `border-l-4` with section color, `bg-{color}-50`, `rounded-lg p-6`
- Problem title: `text-xl font-semibold`
- Math blocks centered, `my-4`

### Solution card:
- `bg-white border border-gray-200 rounded-lg p-6 shadow-sm`
- Step labels: `font-semibold text-gray-700 text-sm uppercase tracking-wide`
- Answer box: `bg-gray-50 border border-gray-300 rounded p-4 font-mono`
- Tip block: `bg-yellow-50 border-l-4 border-yellow-400 p-3 italic text-sm`

### Header:
- `bg-white border-b border-gray-200 h-16`
- Left: course title `text-xl font-bold text-gray-800`
- Right: student name + index in gray text

---

## Important Implementation Notes

1. **All math is rendered client-side with KaTeX** — wrap in `'use client'` directive where needed. Never render KaTeX on server.

2. **Section 4 (Formalism) solutions must include full ASCII grids** — never replace grids with prose descriptions alone.

3. **Section 5 charts should use Recharts** — not canvas. BarChart for discrete PMFs, LineChart for continuous PDFs and CDFs.

4. **Section 7 Python code blocks** — display using `<pre><code className="language-python">` with `bg-gray-900 text-green-300` styling for dark code blocks.

5. **Section 8 simulations should be interactive** — use `useState` and `useEffect` with `setInterval` or immediate computation. Show a "Run simulation" button and a progress indicator.

6. **All solutions are collapsible** — use a `useState(false)` toggle for each SolutionCard so the student can practice without immediately seeing the answer.

7. **KaTeX fractions and formulas** — always use display math (`$$...$$` syntax or `BlockMath`) for standalone formulas. Use inline math (`$...$` or `InlineMath`) within text.

8. **The app is entirely client-side** — no API routes, no database, no authentication. Pure static + client React.

9. **All problem data lives in `/data/sectionN.ts` files** — this keeps pages clean and data separate from rendering logic.

10. **Progress tracking (optional)** — use `localStorage` to mark problems as "reviewed" with a green checkmark in the sidebar.

---

## Quick-Start Sequence for Building

Build in this order:
1. Layout + Sidebar + Header (static shell)
2. Types and data files (fill in section1.ts through section8.ts)
3. ProblemCard + SolutionCard + MathBlock components
4. Section pages with routing
5. AsciiGrid for Section 4
6. TwoWayTable for Section 6
7. DistributionChart for Section 5
8. InteractiveSimulator for Sections 7 & 8
9. Polish: colors, collapse animations, mobile responsiveness

---

*This document contains the complete specification for building the Probabilistic Methods study app for Danylo Bevziuk (index: 45564). All 8 task lists are fully described with problem statements, solutions, and implementation guidance. Hand this file to Claude or any AI coding assistant to generate the complete Next.js application.*
