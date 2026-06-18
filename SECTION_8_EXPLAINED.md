# Section 8 — Statistical Inference

> **What this section is really about:** the leap from *probability* (we know the model, predict the data) to *statistics* (we see the data, infer the model). You only ever observe a finite sample; the true parameter is hidden. This section is the toolkit for saying something rigorous about the hidden truth — and, just as importantly, for being honest about how uncertain that statement is.

This is the **simulation-heavy** section. Almost every problem pairs a formula with a live simulator so you can *see* the theory happen. The 10 problems build from the two foundational theorems (LLN, CLT) up to a complete real-world investigation.

---

## The big picture — the storyline of the 10 problems

| Problem | Topic | Role in the argument |
|---|---|---|
| **8.1 — LLN** | Law of Large Numbers | *Why* a sample average is close to the truth at all |
| **8.2 — n vs R** | Sample size vs # of samples | Don't confuse real precision (n) with picture quality (R) |
| **8.3 — Sampling distribution of p̂** | Mean & SE of a proportion | The estimator is itself random — it has a distribution |
| **8.4 — CLT** | Central Limit Theorem | *Why* that distribution is bell-shaped, whatever the data |
| **8.5 — CI for a proportion** | Wald 95% interval | Quantify *precision* of an estimate |
| **8.6 — CI for a mean** | t-interval, t vs z | Same idea when σ is unknown → use the t-distribution |
| **8.7 — Hypothesis test (coin)** | z-test & simulated p-value | Could chance alone explain what we saw? |
| **8.8 — Chi-square GoF** | Test a whole distribution | Extend testing to categorical data / many categories |
| **8.9 — Permutation test** | Compare two groups | Assumption-free testing via relabelling |
| **8.10 — Final investigation** | Full 7-step framework | Tie everything together end-to-end |

**One-sentence summary:** *The LLN says the sample mean converges to the truth, the CLT says it does so in a predictable bell-shaped way, confidence intervals turn that into a statement of precision, and hypothesis tests turn it into a yes/no decision about whether chance alone could explain the data.*

---

## The two theorems everything rests on

### Law of Large Numbers (8.1)
For i.i.d. X₁, X₂, … with mean μ, the sample mean **converges in probability** to μ:

> Pr( |X̄ₙ − μ| > ε ) → 0  as n → ∞.

This is *why* statistics works at all: averaging more data pulls your estimate toward the truth. Fluctuations early on are wild, then shrink like 1/√n. **Convergence in probability, not equality** — for any finite n you can still be unlucky.

### Central Limit Theorem (8.4)
For i.i.d. data with finite mean μ and variance σ²:

> X̄ ≈ N(μ, σ²/n),  equivalently  Zₙ = (X̄ − μ)/(σ/√n) → N(0,1).

The magic: **this holds no matter the shape of the population** (the simulator uses a skewed Exponential and the average of just 30 still looks bell-shaped). The normality lives **in the estimator, not the raw data** — which is why z-tests, t-tests, and CIs work even on non-normal data.

> **LLN → CLT → inference** is the spine of the whole section: LLN says the average lands near μ; CLT says *how* it's scattered around μ; CIs and tests are built directly on that scatter.

---

## The one distinction students always get wrong (8.2)

- **n = sample size** → controls *real statistical precision*. Bigger n ⇒ smaller standard error ⇒ narrower sampling distribution ⇒ better estimates. **This is a real-world quantity.**
- **R = number of repetitions/simulations** → controls only how *smooth and detailed the histogram picture* is. Bigger R does **not** make any single estimate more accurate. **This is a computational quantity.**

Running more simulations (R) does not improve your estimator. Collecting more data (n) does. Be ready to say this clearly — it's a favourite exam trap.

---

## The sampling distribution of a proportion (8.3)

The estimator p̂ = (1/n)Σ Xᵢ is itself a random variable. From linearity of expectation and independence:

- **Mean:** E[p̂] = p  (so p̂ is **unbiased**).
- **Variance:** Var(p̂) = p(1−p)/n.
- **Standard error:** SE(p̂) = √(p(1−p)/n).
- By the CLT it's approximately normal once **np ≥ 10 and n(1−p) ≥ 10**.

Worked check: p = 0.4, n = 100 → SE = √(0.24/100) ≈ 0.049, and 40 ≥ 10, 60 ≥ 10, so normal approximation is safe.

---

## Confidence intervals — quantifying precision

### For a proportion (8.5) — Wald interval
> **p̂ ± 1.96 · √(p̂(1−p̂)/n)**  (95%, because 1.96 is the 97.5th percentile of N(0,1))

For n = 100, p̂ = 0.5 → (0.402, 0.598). Width ∝ 1/√n, so to **halve** the margin of error you need **4×** the data (n: 100 → 400).

**The correct interpretation (critical — they will ask):** A 95% CI does **NOT** mean "there's a 95% probability p is in this interval." The true p is *fixed*; the interval is *random*. The correct statement is: *if we repeated the whole procedure many times, about 95% of the intervals produced would contain the true p.* The confidence simulator shows exactly this — ~95% of intervals are green (cover p), ~5% are red (miss it).

### For a mean (8.6) — t-interval
- If σ is known (rare): x̄ ± z · σ/√n.
- If σ is unknown (the real world): estimate it with s and use the **t-distribution** with ν = n−1 degrees of freedom:
  > **x̄ ± t_{n−1, 0.025} · s/√n**

**Why t and not z?** Replacing the true σ with the estimate s adds extra uncertainty. The t-distribution has **heavier tails** to account for it, giving a wider, more honest interval. For small n the difference is large (t₉ = 2.262 vs z = 1.96); as n → ∞, t → z. *Rule of thumb: for n ≥ 30 the difference is negligible.*

> **Why proportions use z but means use t:** for a proportion the variance p(1−p) is a known function of the parameter, so nothing extra is estimated → z. For a mean, σ is genuinely unknown and must be estimated by s → t.

---

## Hypothesis testing — could chance alone explain this?

### Coin fairness (8.7)
Observe 61 heads in 100 flips. Test H₀: p = 0.5 vs H₁: p ≠ 0.5 (two-sided).

- Under H₀, SE₀ = √(0.5·0.5/100) = 0.05.
- z = (0.61 − 0.50)/0.05 = **2.20**.
- Two-tailed p-value = 2·Φ(−2.20) ≈ **0.028**.
- 0.028 < 0.05 ⇒ **reject H₀**: statistically significant evidence the coin is biased.
- **Simulation version:** draw 800 samples of size 100 from a fair coin, count the fraction with |p̂ − 0.5| ≥ 0.11. It should match ≈ 0.028 (the simulated and analytic p-values agree for large n by the CLT).

**Key caveat to state aloud:** statistical significance ≠ practical importance. 61% vs 50% is *detectable*; whether it *matters* depends on context.

### Chi-square goodness-of-fit (8.8)
Tests whether a whole categorical distribution fits. Die rolled 120 times, observed [18,22,17,25,19,19], expected 20 each.

> D = Σ (Oᵢ − Eᵢ)² / Eᵢ = (4+4+9+25+1+1)/20 = 44/20 = **2.2**

Under H₀, D ~ χ²(k−1) = χ²(5); critical value at α = 0.05 is **11.07**. Since 2.2 < 11.07 → **fail to reject**: the data are consistent with a fair die. (Degrees of freedom = categories − 1 = 6 − 1 = 5.)

### Permutation test for two groups (8.9)
Group A mean 52.3, Group B mean 47.8, observed difference **T = 4.5**.

- **Logic:** under H₀ (the groups have the same distribution), the labels "A" and "B" are *exchangeable*. So pool all 40 values, randomly relabel 20 as A and 20 as B, recompute the difference, repeat ~5000 times → this is the null distribution.
- **p-value** = fraction of permuted |T*| ≥ |4.5| (two-tailed).
- **Why it's powerful:** it makes **no distributional assumption** beyond exchangeability — ideal for small samples or non-normal data.
- Complement it with a Welch t confidence interval for the difference: (X̄_A − X̄_B) ± t · √(s_A²/n_A + s_B²/n_B), which reports the *magnitude* and *uncertainty* of the effect.

---

## The capstone — a complete investigation (8.10)

The 7 steps every real data analysis follows:

1. **State the random experiment** — population, sampling mechanism, outcome variable, independence.
2. **Identify fixed vs random** — the parameter p is fixed-but-unknown; the estimator p̂ is random.
3. **Collect / generate data** — record n, outcomes; check data quality.
4. **Compute estimators** — p̂ and SE; note unbiasedness and consistency.
5. **Build a confidence interval** — and state it in plain language.
6. **Run a hypothesis test** — H₀ vs H₁, choose α, compute statistic and p-value, decide.
7. **Interpret with caution** — significant? practically meaningful? limitations? next steps?

**How the pieces connect:** *LLN* guarantees the estimate is close to the truth for large n; the *CLT* justifies the normal-based CI and z-test; the *CI* reports precision; the *test* reports whether chance alone is a plausible explanation. None of them replaces subject-matter judgment.

---

## What you learnt (say this to the professor)

1. **Statistics inverts probability:** data are observed, the parameter is inferred, and every conclusion carries quantified uncertainty.
2. **LLN + CLT are the engine:** the sample mean converges to μ (LLN) and is approximately normal around it (CLT), whatever the population shape.
3. **An estimator is a random variable** with its own mean and standard error — that's the "sampling distribution."
4. **Confidence intervals quantify precision** and have a frequentist interpretation (coverage over repeated experiments), *not* a probability statement about a fixed p.
5. **Hypothesis tests ask whether chance alone could produce the observed data**, via either an analytic statistic (z, t, χ²) or a resampling method (simulation, permutation).
6. **n vs R, z vs t, significance vs importance** — the three distinctions that separate a careful analyst from a careless one.

## Likely defence questions
- *"What does the LLN actually guarantee?"* → convergence *in probability* of X̄ₙ to μ, not equality at any finite n.
- *"Why does the CLT matter if my data aren't normal?"* → normality is in the *estimator* (the sample mean), not the raw data; that's why z/t methods still work.
- *"Interpret a 95% CI correctly."* → not "95% chance p is inside"; rather, 95% of intervals from repeated experiments would cover the fixed true p.
- *"When t instead of z?"* → when σ is unknown and estimated by s (i.e. for a mean); t's heavier tails account for that extra uncertainty; they coincide as n → ∞.
- *"Difference between increasing n and increasing R?"* → n improves real precision (narrower sampling distribution); R only smooths the simulated histogram.
- *"What's a p-value?"* → the probability, *assuming H₀ is true*, of observing data at least as extreme as what you got.
- *"Why does the chi-square test have 5 degrees of freedom?"* → k categories minus 1 constraint (the counts must sum to n): 6 − 1 = 5.
- *"Why use a permutation test?"* → it needs no distributional assumption, only exchangeability of labels under H₀ — robust for small or non-normal samples.
- *"Significant but not important — explain."* → with enough data a tiny, irrelevant effect can be statistically significant; always report effect size and CI, not just the p-value.
