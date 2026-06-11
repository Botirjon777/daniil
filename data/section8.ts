import type { Section } from '@/types'

export const section8: Section = {
  id: 8,
  title: 'Statistical Inference',
  subtitle: 'LLN, CLT, confidence intervals, hypothesis tests',
  color: 'indigo',
  problems: [
    {
      id: '8.1',
      title: 'Law of Large Numbers',
      statement:
        'Flip a fair coin repeatedly and track the running relative frequency of heads after each flip. What happens to the relative frequency as the number of flips grows? State the Law of Large Numbers precisely.',
      interactive: { kind: 'simulator', type: 'lln', params: { p: 0.5 } },
      solution: [
        {
          label: 'Setup',
          content:
            'Let $X_1, X_2, \\ldots$ be i.i.d. Bernoulli(p) random variables (1 = heads, 0 = tails). The running relative frequency after n flips is the sample mean.',
          math: '\\bar{X}_n = \\frac{X_1 + X_2 + \\cdots + X_n}{n}',
        },
        {
          label: 'Law of Large Numbers (LLN)',
          content:
            'The Weak LLN states that for any $\\varepsilon > 0$, the probability that the sample mean deviates from the true expected value by more than $\\varepsilon$ goes to zero as $n \\to \\infty$.',
          math: '\\Pr\\!\\left(|\\bar{X}_n - \\mu| > \\varepsilon\\right) \\to 0 \\quad \\text{as } n \\to \\infty',
        },
        {
          label: 'Application to coin flips',
          content:
            'For a fair coin, $\\mu = E[X] = p = 0.5$. The simulator above draws from Bernoulli(0.5) and plots $\\bar{X}_n$ vs $n$. Watch the running frequency bounce wildly at first, then stabilize near the red reference line at 0.5.',
          interactive: { kind: 'simulator', type: 'lln', params: { p: 0.5 } },
        },
        {
          label: 'Interpretation',
          content:
            'The LLN guarantees convergence in probability, not almost-sure equality for any finite n. Early fluctuations are large; they shrink as $1/\\sqrt{n}$. The LLN is the theoretical foundation for using observed frequencies to estimate true probabilities.',
        },
      ],
      finalAnswer: 'As $n \\to \\infty$, $\\bar{X}_n \\xrightarrow{P} \\mu = 0.5$.',
      note: 'The LLN applies to any sequence of i.i.d. random variables with finite expectation, not just Bernoulli.',
    },
    {
      id: '8.2',
      title: 'Sample Size vs Number of Samples',
      statement:
        'A simulation draws R independent samples of size n from Bernoulli(p=0.5) and records each sample proportion $\\hat{p}$. Investigate separately: (a) what happens to the histogram shape and spread when you increase n (holding R fixed), and (b) what happens when you increase R (holding n fixed).',
      interactive: { kind: 'simulator', type: 'proportion', params: { n: 50, p: 0.5, R: 500 } },
      subproblems: [
        '(a) Fix R = 500. Compare histograms for n = 10, 50, 200. Describe the change in center, spread, and shape.',
        '(b) Fix n = 50. Compare histograms for R = 50, 500, 5000. Describe the change.',
        '(c) Which parameter controls statistical precision of the estimator, and which controls the smoothness of the simulation picture?',
      ],
      solution: [
        {
          label: 'Effect of larger n (sample size)',
          content:
            'Increasing n reduces the standard error of $\\hat{p}$. The histogram of $\\hat{p}$ values becomes narrower and more concentrated around the true p. This reflects real statistical precision: you are collecting more data per estimate.',
          math: 'SE(\\hat{p}) = \\sqrt{\\frac{p(1-p)}{n}} \\quad \\Rightarrow \\quad \\text{larger } n \\Rightarrow \\text{smaller SE}',
          interactive: { kind: 'simulator', type: 'proportion', params: { n: 200, p: 0.5, R: 500 } },
        },
        {
          label: 'Effect of larger R (number of repetitions)',
          content:
            'Increasing R does NOT change the spread of the histogram; it only makes the histogram smoother and less ragged. You are simply drawing more replications to better approximate the theoretical sampling distribution. R is a simulation parameter, not a data parameter.',
          interactive: { kind: 'simulator', type: 'proportion', params: { n: 50, p: 0.5, R: 500 } },
        },
        {
          label: 'Key distinction',
          content:
            'n governs statistical precision (real-world quantity). R governs simulation quality (computational quantity). Confusing the two is a common mistake: running more simulations does not make your estimator more accurate in practice.',
        },
      ],
      finalAnswer:
        'Larger n narrows the sampling distribution (better real estimates). Larger R smooths the histogram (better picture of the distribution).',
    },
    {
      id: '8.3',
      title: 'Sampling Distribution of a Proportion',
      statement:
        'Let $X_1, \\ldots, X_n$ be i.i.d. Bernoulli(p). Define the sample proportion $\\hat{p} = \\frac{1}{n}\\sum_{i=1}^n X_i$. Derive the mean and standard error of $\\hat{p}$, then use a simulator to verify that the sampling distribution is approximately normal for large n.',
      interactive: { kind: 'simulator', type: 'proportion', params: { n: 100, p: 0.4, R: 600 } },
      solution: [
        {
          label: 'Mean of $\\hat{p}$',
          content:
            'Because $E[X_i] = p$ for each i, linearity of expectation gives the mean of the sampling distribution.',
          math: 'E[\\hat{p}] = E\\!\\left[\\frac{1}{n}\\sum_{i=1}^n X_i\\right] = \\frac{1}{n} \\cdot n \\cdot p = p',
        },
        {
          label: 'Variance and Standard Error of $\\hat{p}$',
          content:
            'Since the $X_i$ are independent with $\\mathrm{Var}(X_i) = p(1-p)$, the variance of the sum scales by $1/n^2$.',
          math: '\\mathrm{Var}(\\hat{p}) = \\frac{p(1-p)}{n}, \\qquad SE(\\hat{p}) = \\sqrt{\\frac{p(1-p)}{n}}',
        },
        {
          label: 'Normal approximation via CLT',
          content:
            'By the Central Limit Theorem, for large n the standardized $\\hat{p}$ is approximately standard normal.',
          math: '\\frac{\\hat{p} - p}{\\sqrt{p(1-p)/n}} \\xrightarrow{d} N(0,1) \\quad \\text{as } n \\to \\infty',
        },
        {
          label: 'Simulator verification',
          content:
            'With p = 0.4, n = 100, the theoretical SE = $\\sqrt{0.4 \\cdot 0.6 / 100} = 0.049$. Run the simulator and check that the histogram spread matches this value and that the bell shape is visible.',
          math: 'SE = \\sqrt{\\frac{0.4 \\times 0.6}{100}} = \\sqrt{0.0024} \\approx 0.049',
          interactive: { kind: 'simulator', type: 'proportion', params: { n: 100, p: 0.4, R: 600 } },
        },
        {
          label: 'Rule of thumb',
          content:
            'The normal approximation is reliable when $np \\geq 10$ and $n(1-p) \\geq 10$. Here $100 \\times 0.4 = 40$ and $100 \\times 0.6 = 60$, both well above 10.',
        },
      ],
      finalAnswer: '$E[\\hat{p}] = p$, $\\;SE(\\hat{p}) = \\sqrt{p(1-p)/n} \\approx 0.049$ for $p=0.4, n=100$.',
    },
    {
      id: '8.4',
      title: 'Central Limit Theorem',
      statement:
        'Let $X_1, \\ldots, X_n$ be i.i.d. with mean $\\mu$ and finite variance $\\sigma^2$. State the Central Limit Theorem and illustrate it by drawing repeated samples from a non-normal (exponential) source and plotting the distribution of sample means.',
      interactive: { kind: 'simulator', type: 'clt', params: { n: 30, R: 600 } },
      solution: [
        {
          label: 'Statement of the CLT',
          content:
            'No matter the shape of the population distribution (provided it has finite mean and variance), the standardized sample mean converges in distribution to the standard normal as $n \\to \\infty$.',
          math: 'Z_n = \\frac{\\bar{X} - \\mu}{\\sigma / \\sqrt{n}} \\xrightarrow{d} N(0,1)',
        },
        {
          label: 'Equivalently',
          content:
            'The sample mean $\\bar{X}$ is approximately normal for large n, regardless of the shape of the population.',
          math: '\\bar{X} \\approx N\\!\\left(\\mu,\\, \\frac{\\sigma^2}{n}\\right)',
        },
        {
          label: 'Non-normal source: Exponential',
          content:
            'An Exponential($\\lambda=1$) distribution is right-skewed with $\\mu = 1$ and $\\sigma = 1$. Individual values are nowhere near normal. But the simulator draws n = 30 values, computes their mean, and repeats R = 600 times.',
          interactive: { kind: 'simulator', type: 'clt', params: { n: 30, R: 600 } },
        },
        {
          label: 'What to observe',
          content:
            'Even with n = 30, the histogram of $\\bar{X}$ is approximately bell-shaped and centered at $\\mu = 1$. The spread is $\\sigma/\\sqrt{n} = 1/\\sqrt{30} \\approx 0.183$.',
          math: '\\sigma_{\\bar{X}} = \\frac{\\sigma}{\\sqrt{n}} = \\frac{1}{\\sqrt{30}} \\approx 0.183',
        },
        {
          label: 'Practical importance',
          content:
            'The CLT is why so many statistical procedures (z-tests, t-tests, confidence intervals) work even when the data are not normally distributed. The normality is in the estimator, not the raw data.',
        },
      ],
      finalAnswer:
        'For i.i.d. data with finite $\\mu$ and $\\sigma^2$: $\\bar{X} \\approx N(\\mu,\\, \\sigma^2/n)$ for large $n$, regardless of the population shape.',
    },
    {
      id: '8.5',
      title: 'Confidence Intervals for a Proportion',
      statement:
        'You observe $\\hat{p}$ from n = 100 Bernoulli trials. Construct a 95% confidence interval for p. Interpret what "95% confidence" means using a simulation that generates many such intervals.',
      interactive: { kind: 'simulator', type: 'confidence', params: { n: 100, p: 0.5 } },
      solution: [
        {
          label: 'Wald 95% CI formula',
          content:
            'Using the normal approximation and the fact that the 97.5th percentile of N(0,1) is 1.96, the two-sided 95% CI is:',
          math: '\\hat{p} \\pm 1.96\\,\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}',
        },
        {
          label: 'Width of the interval',
          content:
            'The total width of the 95% CI depends on $\\hat{p}$ and n. The maximum width (over p) occurs at $p = 0.5$.',
          math: 'W = 2 \\times 1.96\\,\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}} \\leq \\frac{1.96}{\\sqrt{n}}',
        },
        {
          label: 'Simulation-based interpretation',
          content:
            'Run the confidence simulator: for each of many simulations, a fresh $\\hat{p}$ is drawn and its 95% CI plotted. Green intervals contain the true p = 0.5; red ones miss it. About 95% should be green.',
          interactive: { kind: 'simulator', type: 'confidence', params: { n: 100, p: 0.5 } },
        },
        {
          label: 'Correct interpretation',
          content:
            'A 95% CI does NOT mean "there is a 95% probability that p is in this interval." The true p is fixed. The interval is random. The correct statement: if we repeated this procedure many times, 95% of the resulting intervals would contain the true p.',
        },
        {
          label: 'Effect of changing n',
          content:
            'Increasing n from 100 to 400 cuts the interval width roughly in half (since width $\\propto 1/\\sqrt{n}$). You need 4 times as much data to halve the margin of error.',
          math: 'n = 400: \\; W \\approx \\frac{1.96}{\\sqrt{400}} = \\frac{1.96}{20} = 0.098',
        },
      ],
      finalAnswer:
        '95% CI: $\\hat{p} \\pm 1.96\\sqrt{\\hat{p}(1-\\hat{p})/n}$. For n=100, $\\hat{p}=0.5$: $(0.402,\\, 0.598)$.',
    },
    {
      id: '8.6',
      title: 'Confidence Intervals for a Mean',
      statement:
        'You observe a random sample of size n with sample mean $\\bar{x}$ and sample standard deviation s. Construct a confidence interval for the population mean $\\mu$. When should you use a t-distribution instead of a normal, and why?',
      interactive: { kind: 'simulator', type: 'confidence', params: { n: 100, p: 0.5 } },
      solution: [
        {
          label: 'CI when $\\sigma$ is known',
          content:
            'If the population standard deviation $\\sigma$ is known (rare in practice), use the z-based interval.',
          math: '\\bar{x} \\pm z_{\\alpha/2}\\,\\frac{\\sigma}{\\sqrt{n}}',
        },
        {
          label: 'CI when $\\sigma$ is unknown — the t-interval',
          content:
            'In practice $\\sigma$ is unknown and estimated by s. Replacing $\\sigma$ with s introduces extra variability, which the t-distribution accounts for. With degrees of freedom $\\nu = n-1$:',
          math: '\\bar{x} \\pm t_{n-1,\\,\\alpha/2}\\,\\frac{s}{\\sqrt{n}}',
        },
        {
          label: 'Why t has heavier tails',
          content:
            'The t-distribution with $\\nu$ degrees of freedom is wider than N(0,1). For small n, $t_{n-1, 0.025}$ can be much larger than 1.96, leading to a wider (more honest) interval. As $n \\to \\infty$, $t_{\\nu} \\to N(0,1)$.',
          math: 't_{9,\\,0.025} \\approx 2.262, \\quad t_{29,\\,0.025} \\approx 2.045, \\quad t_{\\infty,\\,0.025} = 1.960',
        },
        {
          label: 'When normality of data matters',
          content:
            'For large n the CLT makes the t-interval valid regardless of the data distribution. For small n, the t-interval requires approximately normal data. The interval is more sensitive to skewness when n is small.',
        },
        {
          label: 'Confidence simulator analogy',
          content:
            'The same coverage idea from Problem 8.5 applies: run the confidence simulator to see that about 95% of t-intervals contain the true mean when the data are normal.',
          interactive: { kind: 'simulator', type: 'confidence', params: { n: 100, p: 0.5 } },
        },
      ],
      finalAnswer:
        'Use $\\bar{x} \\pm t_{n-1,\\,0.025}\\,s/\\sqrt{n}$. For small n, t-critical values exceed 1.96; for $n \\geq 30$ the difference is negligible.',
      note: 'For proportions we used z because the variance is a known function of p. For means we use t because $\\sigma$ must be estimated.',
    },
    {
      id: '8.7',
      title: 'Hypothesis Testing: Coin Fairness',
      statement:
        'You flip a coin 100 times and observe 61 heads. Test $H_0: p = 0.5$ vs $H_1: p \\neq 0.5$ at significance level $\\alpha = 0.05$ using (a) a simulation-based p-value and (b) a z-test. Interpret the result.',
      interactive: { kind: 'simulator', type: 'proportion', params: { n: 100, p: 0.5, R: 800 } },
      solution: [
        {
          label: 'State the hypotheses',
          content:
            'The null hypothesis is that the coin is fair; the alternative is two-sided (coin could be biased either way).',
          math: 'H_0: p = 0.5, \\qquad H_1: p \\neq 0.5',
        },
        {
          label: 'Observed test statistic',
          content:
            'The observed proportion is $\\hat{p} = 61/100 = 0.61$. Under $H_0$, the standard error is computed using $p_0 = 0.5$.',
          math: '\\hat{p} = 0.61, \\quad SE_0 = \\sqrt{\\frac{0.5 \\times 0.5}{100}} = 0.05',
        },
        {
          label: 'Simulation-based p-value',
          content:
            'Use the simulator to generate 800 samples of size 100 from Bernoulli(0.5) (the null distribution). The p-value is the fraction of simulated $\\hat{p}$ values at least as extreme as 0.61.',
          math: '\\text{p-value} = \\Pr_{H_0}(|\\hat{p} - 0.5| \\geq |0.61 - 0.5|) = \\Pr_{H_0}(\\hat{p} \\leq 0.39 \\text{ or } \\hat{p} \\geq 0.61)',
          interactive: { kind: 'simulator', type: 'proportion', params: { n: 100, p: 0.5, R: 800 } },
        },
        {
          label: 'Analytical z-test',
          content:
            'Standardize the observed $\\hat{p}$ under $H_0$ to get a z-score, then find the two-tailed p-value from the standard normal.',
          math: 'z = \\frac{\\hat{p} - p_0}{SE_0} = \\frac{0.61 - 0.50}{0.05} = 2.20',
        },
        {
          label: 'p-value from z',
          content:
            'The two-tailed p-value is $2\\Phi(-|z|)$ where $\\Phi$ is the standard normal CDF.',
          math: '\\text{p-value} = 2\\,\\Phi(-2.20) \\approx 2 \\times 0.0139 = 0.0278',
        },
        {
          label: 'Decision and interpretation',
          content:
            'Since $0.0278 < 0.05$ we reject $H_0$ at the 5% level. There is statistically significant evidence that the coin is not fair. However, statistical significance does not imply practical significance: 61% vs 50% may or may not be meaningful depending on context.',
        },
      ],
      finalAnswer: '$z = 2.20$, p-value $\\approx 0.028 < 0.05$. Reject $H_0$; evidence of bias.',
      note: 'The simulation and analytical p-values should agree closely for large n due to the CLT.',
    },
    {
      id: '8.8',
      title: 'Chi-Square Goodness-of-Fit Test',
      statement:
        'Roll a six-sided die 120 times and observe the counts: [18, 22, 17, 25, 19, 19]. Test whether the die is fair using a chi-square goodness-of-fit test at $\\alpha = 0.05$.',
      interactive: { kind: 'simulator', type: 'die' },
      solution: [
        {
          label: 'Hypotheses',
          content:
            'Under the null, each face has probability 1/6; the expected count for each face is $E_i = 120/6 = 20$.',
          math: 'H_0: p_1 = p_2 = \\cdots = p_6 = \\tfrac{1}{6}, \\qquad H_1: \\text{at least one } p_i \\neq \\tfrac{1}{6}',
        },
        {
          label: 'Chi-square statistic',
          content:
            'Compute the chi-square test statistic by summing the squared deviations of observed from expected, divided by expected.',
          math: 'D = \\sum_{i=1}^{6} \\frac{(O_i - E_i)^2}{E_i}',
        },
        {
          label: 'Numerical calculation',
          content:
            'With observed counts [18, 22, 17, 25, 19, 19] and expected 20 for each:',
          math: 'D = \\frac{(18-20)^2}{20} + \\frac{(22-20)^2}{20} + \\frac{(17-20)^2}{20} + \\frac{(25-20)^2}{20} + \\frac{(19-20)^2}{20} + \\frac{(19-20)^2}{20}',
        },
        {
          label: 'Result',
          content:
            'Summing the terms: $4/20 + 4/20 + 9/20 + 25/20 + 1/20 + 1/20 = 44/20 = 2.2$.',
          math: 'D = \\frac{4+4+9+25+1+1}{20} = \\frac{44}{20} = 2.2',
        },
        {
          label: 'Null distribution: $\\chi^2(k-1)$',
          content:
            'Under $H_0$, D follows approximately a chi-square distribution with $k - 1 = 5$ degrees of freedom. The critical value at $\\alpha = 0.05$ is $\\chi^2_{5,\\,0.05} = 11.07$.',
          math: 'D \\sim \\chi^2(5) \\text{ under } H_0, \\qquad \\chi^2_{5,\\,0.05} = 11.07',
        },
        {
          label: 'Decision',
          content:
            'Since $D = 2.2 < 11.07$, we fail to reject $H_0$. The data are consistent with a fair die. Use the die simulator to see what typical D values look like from a fair die.',
          interactive: { kind: 'simulator', type: 'die' },
        },
        {
          label: 'Simulation check',
          content:
            'You can also simulate D under $H_0$ by rolling a fair die 120 times, computing D, and repeating thousands of times. The resulting histogram should match $\\chi^2(5)$, confirming the theoretical result.',
        },
      ],
      finalAnswer: '$D = 2.2 < \\chi^2_{5,\\,0.05} = 11.07$. Fail to reject $H_0$; no evidence against fairness.',
    },
    {
      id: '8.9',
      title: 'Comparing Two Groups: Permutation Test',
      statement:
        'Group A (n=20): mean = 52.3, Group B (n=20): mean = 47.8. The observed difference in means is 4.5. Test whether this difference is statistically significant using a permutation test, and construct a 95% CI for the difference in population means.',
      solution: [
        {
          label: 'Permutation test logic',
          content:
            'Under the null hypothesis $H_0: \\mu_A = \\mu_B$, all group labels are exchangeable. We can shuffle the 40 observations between the two groups, recompute the mean difference, and repeat many times to build the null distribution.',
          math: 'H_0: \\mu_A - \\mu_B = 0 \\qquad H_1: \\mu_A - \\mu_B \\neq 0',
        },
        {
          label: 'Step 1 — compute observed statistic',
          content:
            'The observed test statistic is the difference in sample means.',
          math: 'T_{\\text{obs}} = \\bar{X}_A - \\bar{X}_B = 52.3 - 47.8 = 4.5',
        },
        {
          label: 'Step 2 — build the permutation null distribution',
          content:
            'Pool all 40 values. For each of B = 5000 permutations: randomly assign 20 to "group A" and 20 to "group B", compute $T^* = \\bar{X}^*_A - \\bar{X}^*_B$. The collection $\\{T^*_1, \\ldots, T^*_{5000}\\}$ approximates the null distribution of the test statistic.',
        },
        {
          label: 'Step 3 — compute the p-value',
          content:
            'Count the fraction of permuted differences at least as extreme as the observed value (two-tailed).',
          math: '\\text{p-value} = \\frac{\\#\\{|T^*_b| \\geq |T_{\\text{obs}}|\\}}{B}',
        },
        {
          label: 'Step 4 — two-sample t CI for the mean difference',
          content:
            'Assuming approximately normal data (or invoking the CLT), a 95% CI uses the Welch t-approximation with pooled standard error.',
          math: '(\\bar{X}_A - \\bar{X}_B) \\pm t_{\\nu,\\,0.025} \\cdot \\sqrt{\\frac{s_A^2}{n_A} + \\frac{s_B^2}{n_B}}',
        },
        {
          label: 'Advantages of the permutation approach',
          content:
            'The permutation test makes no distributional assumptions beyond exchangeability under $H_0$. It is especially valuable for small samples or non-normal data. The t-based CI is complementary: it quantifies the magnitude and uncertainty of the difference.',
        },
        {
          label: 'Interpretation',
          content:
            'If the permutation p-value is below $\\alpha = 0.05$, the observed difference is unlikely under exchangeability — evidence that the groups differ. The CI tells us the plausible range of the true difference $\\mu_A - \\mu_B$.',
        },
      ],
      finalAnswer:
        '$T_{\\text{obs}} = 4.5$. Compare to permutation null distribution; if p-value $< 0.05$, reject $H_0$. Report 95% CI: $4.5 \\pm t_{\\nu,0.025}\\sqrt{s_A^2/n_A + s_B^2/n_B}$.',
      note: 'The permutation test p-value and the Welch t-test p-value are usually similar; differences arise with small n or heavy tails.',
    },
    {
      id: '8.10',
      title: 'Final Investigation: Complete Statistical Framework',
      statement:
        'Design and carry out a complete statistical investigation. Starting from a random experiment of your choice, work through every stage of the inferential process: from defining the experiment and identifying parameters, through data collection, estimation, confidence intervals, and hypothesis testing, to a careful final interpretation.',
      interactive: { kind: 'simulator', type: 'proportion', params: { n: 80, p: 0.5, R: 600 } },
      solution: [
        {
          label: 'Step 1 — State the random experiment',
          content:
            'Clearly describe the data-generating process. Identify the population, the sampling mechanism, and the outcome variable. Example: "We recruit 80 visitors to a website and record whether each one clicks a call-to-action button (1) or not (0)." State what makes the outcomes random and whether independence is plausible.',
        },
        {
          label: 'Step 2 — Identify what is fixed vs random',
          content:
            'Separate the fixed unknowns (parameters) from the random quantities (statistics). The true click probability p is a fixed but unknown parameter. The sample proportion $\\hat{p}$ is a random variable that varies across repetitions of the experiment.',
          math: 'p = \\text{fixed, unknown parameter} \\qquad \\hat{p} = \\frac{\\text{number of clicks}}{n} = \\text{random estimator}',
        },
        {
          label: 'Step 3 — Collect or generate data',
          content:
            'Obtain the data. For a simulation, draw n = 80 Bernoulli(p) values. For a real study, collect observations from the population. Record $n$, the individual outcomes, and any relevant covariates. Check for obvious data quality issues (missing values, implausible entries).',
          interactive: { kind: 'simulator', type: 'proportion', params: { n: 80, p: 0.5, R: 600 } },
        },
        {
          label: 'Step 4 — Compute estimators',
          content:
            'Calculate point estimates of the parameters of interest. Verify their properties: unbiasedness ($E[\\hat{p}] = p$), standard error, and consistency (SE $\\to 0$ as $n \\to \\infty$).',
          math: '\\hat{p} = \\frac{\\sum_{i=1}^n X_i}{n}, \\qquad SE(\\hat{p}) = \\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}',
        },
        {
          label: 'Step 5 — Build a confidence interval',
          content:
            'Construct a 95% CI for the parameter using the appropriate method (Wald z-interval for proportions; t-interval for means). State it in plain language: "We are 95% confident the true click rate is between a% and b%."',
          math: '\\text{95\\% CI: } \\hat{p} \\pm 1.96\\,\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}',
        },
        {
          label: 'Step 6 — Run a hypothesis test',
          content:
            'State the null and alternative hypotheses, choose $\\alpha$ (usually 0.05), compute the test statistic and p-value, and state the decision. Example: test $H_0: p = 0.5$ vs $H_1: p \\neq 0.5$.',
          math: 'z = \\frac{\\hat{p} - 0.5}{\\sqrt{0.5 \\cdot 0.5 / n}}, \\qquad \\text{p-value} = 2\\,\\Phi(-|z|)',
        },
        {
          label: 'Step 7 — Interpret with appropriate caution',
          content:
            'Draw conclusions that are consistent with both the CI and the hypothesis test. Address four key questions: (1) Is the result statistically significant? (2) Is it practically meaningful? (3) What are the limitations (sample size, non-randomness, confounding)? (4) What would you do next?',
        },
        {
          label: 'Connecting the pieces',
          content:
            'The LLN guarantees your estimate is close to the truth for large n. The CLT justifies the normal-based CI and z-test. The CI tells you precision; the test tells you whether chance alone could explain the result. Neither replaces subject-matter judgment.',
          math: '\\underbrace{\\bar{X}_n \\to \\mu}_{\\text{LLN}} \\quad \\Longrightarrow \\quad \\underbrace{\\bar{X} \\approx N\\!\\left(\\mu, \\frac{\\sigma^2}{n}\\right)}_{\\text{CLT}} \\quad \\Longrightarrow \\quad \\underbrace{\\text{CI and z-test}}_{\\text{inference}}',
        },
        {
          label: 'Common pitfalls to avoid',
          content:
            'Do not say "the probability that p is in the CI is 95%" (p is not random). Do not equate statistical significance with practical importance. Do not ignore multiple testing. Do not extrapolate beyond the sampled population. Report effect sizes and CIs, not just p-values.',
        },
      ],
      finalAnswer:
        'A complete investigation requires: stating the experiment, identifying parameters, collecting data, computing $\\hat{p}$ and SE, building the 95% CI $\\hat{p} \\pm 1.96\\,SE$, testing $H_0$ with a z or t statistic, and interpreting results in context.',
      note: 'This capstone unifies all topics from Section 8. Every real data analysis follows these seven steps, though not always in strict order.',
    },
  ],
}
