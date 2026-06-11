import type { Section } from '@/types'

export const section3: Section = {
  id: 3,
  title: 'Probability Distributions',
  subtitle: 'Binomial, hypergeometric, geometric, Poisson, multinomial models',
  color: 'green',
  problems: [
    {
      id: '3-1',
      title: 'Task 1 — Binomial (Quality Control)',
      statement: 'A batch of screws has defect probability $p$. Three screws are drawn independently. Let $X$ be the number of defective screws, $X \\sim \\text{Bin}(3, p)$. Describe the sample space, compute key probabilities, and identify the binomial structure.',
      solution: [
        {
          label: 'Sample space',
          content: 'Each screw is Good (G) or Defective (D), giving $2^3 = 8$ equally structured outcomes:',
          math: '\\Omega = \\{GGG,\\, GGD,\\, GDG,\\, DGG,\\, GDD,\\, DGD,\\, DDG,\\, DDD\\}',
        },
        {
          label: 'P(no defects)',
          content: 'All three screws are good. Since trials are independent:',
          math: 'P(GGG) = (1-p)^3',
        },
        {
          label: 'P(exactly 1 defect)',
          content: 'There are $\\binom{3}{1}=3$ positions for the defective screw (GGD, GDG, DGG):',
          math: 'P(X=1) = \\binom{3}{1}p^1(1-p)^2 = 3p(1-p)^2',
        },
        {
          label: 'Binomial model',
          content: 'The three draws are independent, each with constant success probability $p$ (finding a defective screw). This is a fixed number of Bernoulli trials → binomial distribution.',
          math: 'X \\sim \\text{Bin}(3,\\, p),\\quad P(X=k) = \\binom{3}{k}p^k(1-p)^{3-k},\\quad k=0,1,2,3',
        },
        {
          label: 'Illustration with p = 0.2',
          content: 'For $p=0.2$: $P(X=0)=(0.8)^3=0.512$; $P(X=1)=3\\cdot0.2\\cdot(0.8)^2=0.384$; $P(X=2)=3\\cdot(0.2)^2\\cdot0.8=0.096$; $P(X=3)=(0.2)^3=0.008$.',
          math: 'P(X=0)=0.512,\\quad P(X=1)=0.384,\\quad P(X=2)=0.096,\\quad P(X=3)=0.008',
        },
      ],
      finalAnswer: 'P(X=1)=3p(1-p)^2;\\quad X\\sim\\text{Bin}(3,p)',
      note: 'The binomial model applies whenever: (1) fixed number of trials, (2) each trial is independent, (3) each trial has the same success probability $p$.',
      interactive: { kind: 'distribution', distribution: 'binomial', params: { n: 3, p: 0.2 } },
    },
    {
      id: '3-2',
      title: 'Task 2 — Hypergeometric (Component Sampling)',
      statement: 'A lot contains $N=20$ components: $K=5$ defective and $15$ functional. A sample of $n=4$ is drawn without replacement. Let $X$ be the number of defective components in the sample.',
      solution: [
        {
          label: 'Model',
          content: 'Sampling without replacement from a finite population with two types → hypergeometric distribution.',
          math: 'X \\sim \\text{Hypergeometric}(N=20,\\, K=5,\\, n=4),\\quad P(X=k) = \\frac{\\binom{5}{k}\\binom{15}{4-k}}{\\binom{20}{4}}',
        },
        {
          label: 'Total combinations',
          content: 'The denominator counts all ways to choose 4 from 20:',
          math: '\\binom{20}{4} = \\frac{20!}{4!\\,16!} = 4845',
        },
        {
          label: 'P(X = 0)',
          content: 'No defective: choose 0 from 5 defective and all 4 from 15 functional.',
          math: 'P(X=0) = \\frac{\\binom{5}{0}\\binom{15}{4}}{4845} = \\frac{1 \\cdot 1365}{4845} \\approx 0.2817',
        },
        {
          label: 'P(X = 1)',
          content: 'Exactly 1 defective: choose 1 from 5 and 3 from 15.',
          math: 'P(X=1) = \\frac{\\binom{5}{1}\\binom{15}{3}}{4845} = \\frac{5 \\cdot 455}{4845} = \\frac{2275}{4845} \\approx 0.4696',
        },
        {
          label: 'P(X = 2)',
          content: 'Exactly 2 defective: choose 2 from 5 and 2 from 15.',
          math: 'P(X=2) = \\frac{\\binom{5}{2}\\binom{15}{2}}{4845} = \\frac{10 \\cdot 105}{4845} = \\frac{1050}{4845} \\approx 0.2168',
        },
        {
          label: 'P(X = 3)',
          content: 'Exactly 3 defective: choose 3 from 5 and 1 from 15.',
          math: 'P(X=3) = \\frac{\\binom{5}{3}\\binom{15}{1}}{4845} = \\frac{10 \\cdot 15}{4845} = \\frac{150}{4845} \\approx 0.0309',
        },
        {
          label: 'P(X = 4)',
          content: 'All 4 defective: choose 4 from 5 and 0 from 15.',
          math: 'P(X=4) = \\frac{\\binom{5}{4}\\binom{15}{0}}{4845} = \\frac{5 \\cdot 1}{4845} = \\frac{5}{4845} \\approx 0.0010',
        },
        {
          label: 'Verification',
          content: 'All probabilities must sum to 1:',
          math: '\\frac{1365+2275+1050+150+5}{4845} = \\frac{4845}{4845} = 1 \\checkmark',
        },
      ],
      finalAnswer: 'P(X=0)\\approx0.2817,\\quad P(X=1)\\approx0.4696,\\quad P(X=2)\\approx0.2168,\\quad P(X=3)\\approx0.0309,\\quad P(X=4)\\approx0.0010',
      note: 'Unlike the binomial, the hypergeometric model accounts for sampling without replacement — drawing one component changes the composition of the remaining lot.',
      interactive: { kind: 'distribution', distribution: 'hypergeometric', params: { N: 20, K: 5, n: 4 } },
    },
    {
      id: '3-3',
      title: 'Task 3 — Geometric (First Error on a Page)',
      statement: 'A document is proofread page by page. Each page independently contains an error with probability $p$. Let $X$ be the page number on which the first error is found. Derive the PMF and CDF of $X$.',
      solution: [
        {
          label: 'Model',
          content: 'We perform independent Bernoulli trials (each page either has an error or not) and wait for the first success → geometric distribution.',
          math: 'X \\sim \\text{Geom}(p),\\quad X \\in \\{1, 2, 3, \\ldots\\}',
        },
        {
          label: 'PMF derivation',
          content: 'For the first error to appear on page $k$, the first $k-1$ pages must be error-free and page $k$ must have an error:',
          math: 'P(X=k) = (1-p)^{k-1}\\cdot p,\\quad k = 1, 2, 3, \\ldots',
        },
        {
          label: 'CDF derivation',
          content: 'The probability that the first error appears on or before page $k$ equals 1 minus the probability of no errors in the first $k$ pages:',
          math: 'P(X \\le k) = 1 - (1-p)^k',
        },
        {
          label: 'Expected value and variance',
          content: 'Key properties of the geometric distribution:',
          math: 'E[X] = \\frac{1}{p},\\qquad \\text{Var}(X) = \\frac{1-p}{p^2}',
        },
        {
          label: 'Memoryless property',
          content: 'The geometric distribution is memoryless: given that no error was found in the first $m$ pages, the distribution of remaining pages until the first error is the same as the original.',
          math: 'P(X > m+k \\mid X > m) = P(X > k) = (1-p)^k',
        },
        {
          label: 'Illustration with p = 0.2',
          content: 'For $p=0.2$: $P(X=1)=0.2$; $P(X=2)=0.8\\cdot0.2=0.16$; $P(X=3)=0.64\\cdot0.2=0.128$; $E[X]=1/0.2=5$.',
          math: 'P(X=k) = (0.8)^{k-1}\\cdot 0.2,\\qquad E[X] = 5',
        },
      ],
      finalAnswer: 'P(X=k)=(1-p)^{k-1}p;\\quad P(X\\le k)=1-(1-p)^k',
      note: 'The geometric distribution is the discrete analogue of the exponential distribution and shares the memoryless property. It models the number of trials until the first success.',
      interactive: { kind: 'distribution', distribution: 'geometric', params: { p: 0.2 } },
    },
    {
      id: '3-4',
      title: 'Task 4 — Poisson (Error Reports per Hour)',
      statement: 'A software system receives error reports at an average rate of $\\lambda = 3$ per hour. Assume reports arrive independently and at a constant rate. Let $X$ be the number of error reports in one hour, $X \\sim \\text{Poisson}(3)$.',
      solution: [
        {
          label: 'Model',
          content: 'Events (error reports) occur independently at a constant average rate $\\lambda$ per unit time → Poisson distribution.',
          math: 'X \\sim \\text{Pois}(\\lambda),\\quad P(X=k) = \\frac{e^{-\\lambda}\\lambda^k}{k!},\\quad k = 0, 1, 2, \\ldots',
        },
        {
          label: 'PMF with λ = 3',
          content: 'Substituting $\\lambda = 3$:',
          math: 'P(X=k) = \\frac{e^{-3} \\cdot 3^k}{k!}',
        },
        {
          label: 'Key probabilities',
          content: 'Computing the first few values ($e^{-3} \\approx 0.0498$):',
          math: 'P(X=0)=e^{-3}\\approx 0.0498,\\quad P(X=1)=3e^{-3}\\approx 0.1494,\\quad P(X=2)=\\frac{9}{2}e^{-3}\\approx 0.2240,\\quad P(X=3)=\\frac{9}{2}e^{-3}\\approx 0.2240',
        },
        {
          label: 'Mean and variance',
          content: 'A key property of the Poisson distribution is that the mean equals the variance:',
          math: 'E[X] = \\lambda = 3,\\qquad \\text{Var}(X) = \\lambda = 3',
        },
        {
          label: 'Poisson as a limit',
          content: 'The Poisson distribution approximates $\\text{Bin}(n, p)$ when $n$ is large, $p$ is small, and $np = \\lambda$ is moderate. Here $\\lambda = 3$ means 3 expected events per hour.',
          math: '\\text{Bin}(n,p) \\xrightarrow{n\\to\\infty,\\; np\\to\\lambda} \\text{Pois}(\\lambda)',
        },
      ],
      finalAnswer: 'P(X=k)=\\frac{e^{-3}\\cdot 3^k}{k!};\\quad E[X]=\\text{Var}(X)=3',
      note: 'The Poisson model is appropriate when: events occur independently, the average rate $\\lambda$ is constant over time, and two events cannot occur simultaneously.',
      interactive: { kind: 'distribution', distribution: 'poisson', params: { lambda: 3 } },
    },
    {
      id: '3-5',
      title: 'Task 5 — Multinomial (Die with Three Categories)',
      statement: 'A fair die is rolled $n=5$ times. Outcomes are grouped into three categories: Small (1–2), Medium (3–4), Large (5–6), each with probability $\\frac{1}{3}$. Let $(N_1, N_2, N_3)$ be the counts in each category. Describe the multinomial model and compute a specific probability.',
      solution: [
        {
          label: 'Model',
          content: 'We have $n=5$ independent trials, each resulting in one of 3 categories with constant probabilities $p_1=p_2=p_3=\\frac{1}{3}$. The joint distribution of counts is multinomial.',
          math: '(N_1, N_2, N_3) \\sim \\text{Multinomial}\\!\\left(5;\\, \\tfrac{1}{3}, \\tfrac{1}{3}, \\tfrac{1}{3}\\right)',
        },
        {
          label: 'Multinomial PMF',
          content: 'For non-negative integers $n_1, n_2, n_3$ with $n_1+n_2+n_3=5$:',
          math: 'P(N_1=n_1, N_2=n_2, N_3=n_3) = \\frac{5!}{n_1!\\, n_2!\\, n_3!} \\cdot \\left(\\frac{1}{3}\\right)^5',
        },
        {
          label: 'Multinomial coefficient',
          content: 'The factor $\\frac{5!}{n_1!\\,n_2!\\,n_3!}$ counts the number of arrangements of the 5 rolls into the given category counts. For example, $(n_1,n_2,n_3)=(2,2,1)$:',
          math: '\\frac{5!}{2!\\,2!\\,1!} = \\frac{120}{2\\cdot2\\cdot1} = 30',
        },
        {
          label: 'P(2 Small, 2 Medium, 1 Large)',
          content: 'Probability of exactly 2 small, 2 medium, 1 large outcome:',
          math: 'P(N_1=2,N_2=2,N_3=1) = 30 \\cdot \\left(\\frac{1}{3}\\right)^5 = \\frac{30}{243} \\approx 0.1235',
        },
        {
          label: 'P(all in one category)',
          content: 'Probability all 5 rolls fall in the same category (any of the 3):',
          math: 'P(\\text{all same}) = 3 \\cdot \\frac{1}{3^5} = \\frac{3}{243} = \\frac{1}{81} \\approx 0.0123',
        },
        {
          label: 'Marginal distributions',
          content: 'Each marginal $N_i \\sim \\text{Bin}(5, \\frac{1}{3})$, so $E[N_i] = \\frac{5}{3} \\approx 1.667$ and $\\text{Var}(N_i) = 5\\cdot\\frac{1}{3}\\cdot\\frac{2}{3} = \\frac{10}{9} \\approx 1.111$.',
          math: 'E[N_i] = np_i = \\frac{5}{3},\\quad \\text{Var}(N_i) = np_i(1-p_i) = \\frac{10}{9}',
        },
      ],
      finalAnswer: 'P(N_1=n_1,N_2=n_2,N_3=n_3)=\\frac{5!}{n_1!n_2!n_3!}\\left(\\frac{1}{3}\\right)^5',
      note: 'The multinomial is a generalization of the binomial to more than 2 categories. There is no single-chart visualization for the joint multinomial distribution, so no interactive chart is attached.',
    },
    {
      id: '3-6',
      title: 'Task 6 — Binomial (Defective Items)',
      statement: 'A machine produces items with defect probability $p=0.04$. In a sample of $n=10$ items, let $X$ be the number of defective items, $X \\sim \\text{Bin}(10, 0.04)$. Find $P(X=2)$ and $P(X \\ge 1)$.',
      solution: [
        {
          label: 'Model',
          content: 'Fixed $n=10$ independent trials, each with constant defect probability $p=0.04$ → binomial distribution.',
          math: 'P(X=k) = \\binom{10}{k}(0.04)^k(0.96)^{10-k}',
        },
        {
          label: 'P(X = 2)',
          content: 'Substitute $k=2$, $n=10$, $p=0.04$, $1-p=0.96$:',
          math: 'P(X=2) = \\binom{10}{2}(0.04)^2(0.96)^8 = 45 \\cdot 0.0016 \\cdot 0.7214 \\approx 0.0519',
        },
        {
          label: 'P(X ≥ 1) via complement',
          content: 'The complement of "at least one defect" is "no defects":',
          math: 'P(X \\ge 1) = 1 - P(X=0) = 1 - (0.96)^{10} \\approx 1 - 0.6648 = 0.3352',
        },
      ],
      finalAnswer: 'P(X=2)\\approx 0.0519,\\quad P(X\\ge 1)\\approx 0.3352',
      note: 'Binomial fits because trials are independent with a fixed success probability; use the complement for "at least one".',
      interactive: { kind: 'distribution', distribution: 'binomial', params: { n: 10, p: 0.04 } },
    },
    {
      id: '3-7',
      title: 'Task 7 — Hypergeometric (Drawing Defective Units)',
      statement: 'A batch contains 15 items: 12 working and 3 defective. A quality inspector draws 5 items without replacement. Let $X$ be the number of defective items in the sample. Find $P(X=2)$.',
      solution: [
        {
          label: 'Model',
          content: 'Sampling without replacement from a finite population: $N=15$ total, $K=3$ defective, $n=5$ drawn → hypergeometric distribution.',
          math: 'X \\sim \\text{Hypergeometric}(N=15,\\, K=3,\\, n=5),\\quad P(X=k) = \\frac{\\binom{3}{k}\\binom{12}{5-k}}{\\binom{15}{5}}',
        },
        {
          label: 'Total combinations',
          content: 'Number of ways to choose 5 items from 15:',
          math: '\\binom{15}{5} = \\frac{15!}{5!\\,10!} = 3003',
        },
        {
          label: 'Favorable outcomes for X = 2',
          content: 'Choose 2 defective from 3, and 3 working from 12:',
          math: '\\binom{3}{2}\\binom{12}{3} = 3 \\cdot 220 = 660',
        },
        {
          label: 'P(X = 2)',
          content: 'Divide favorable by total:',
          math: 'P(X=2) = \\frac{660}{3003} \\approx 0.2198',
        },
        {
          label: 'Other probabilities for context',
          content: 'Completing the distribution:',
          math: 'P(X=0)=\\frac{\\binom{3}{0}\\binom{12}{5}}{3003}=\\frac{792}{3003}\\approx 0.2638,\\quad P(X=1)=\\frac{3\\cdot 330}{3003}=\\frac{990}{3003}\\approx 0.3297,\\quad P(X=3)=\\frac{1\\cdot 84}{3003}=\\frac{84}{3003}\\approx 0.0280',
        },
      ],
      finalAnswer: 'P(X=2)=\\frac{660}{3003}\\approx 0.2198',
      note: 'With only 3 defective items in 15, $P(X=1)\\approx 0.33$ is the most likely outcome; drawing all 3 defective items ($P(X=3)\\approx 0.028$) is rare.',
      interactive: { kind: 'distribution', distribution: 'hypergeometric', params: { N: 15, K: 3, n: 5 } },
    },
    {
      id: '3-8',
      title: 'Task 8 — Geometric (First Compilation Error)',
      statement: 'Each compilation attempt independently fails (produces an error) with probability $p=0.1$. Let $X$ be the attempt number on which the first error occurs. Find the probability the first error occurs on the 4th attempt, and the probability that an error occurs by the 3rd attempt.',
      solution: [
        {
          label: 'Model',
          content: 'Independent Bernoulli trials with constant error probability $p=0.1$; waiting for the first error → geometric distribution.',
          math: 'X \\sim \\text{Geom}(0.1),\\quad P(X=k) = (0.9)^{k-1} \\cdot 0.1',
        },
        {
          label: 'P(first error on 4th attempt)',
          content: 'The first 3 attempts must succeed (no error) and the 4th must fail:',
          math: 'P(X=4) = (0.9)^3 \\cdot 0.1 = 0.729 \\cdot 0.1 = 0.0729',
        },
        {
          label: 'P(error by 3rd attempt)',
          content: 'Use the CDF: probability of first error on attempt 1, 2, or 3. Equivalently, 1 minus the probability of no errors in 3 attempts:',
          math: 'P(X \\le 3) = 1 - (0.9)^3 = 1 - 0.729 = 0.271',
        },
        {
          label: 'Expected attempt number',
          content: 'On average, the first error is expected after:',
          math: 'E[X] = \\frac{1}{p} = \\frac{1}{0.1} = 10 \\text{ attempts}',
        },
      ],
      finalAnswer: 'P(X=4)=(0.9)^3\\cdot0.1=0.0729;\\quad P(X\\le 3)=1-(0.9)^3=0.271',
      note: 'The geometric distribution models waiting time to the first success/failure in a sequence of independent trials. With $p=0.1$, errors are rare and one expects to wait 10 attempts on average.',
      interactive: { kind: 'distribution', distribution: 'geometric', params: { p: 0.1 } },
    },
    {
      id: '3-9',
      title: 'Task 9 — Poisson (Server Requests)',
      statement: 'A server receives requests at an average rate of $\\lambda = 5$ per minute. Assume requests arrive independently at a constant rate. Let $X$ be the number of requests in one minute, $X \\sim \\text{Pois}(5)$. Find $P(X=3)$ and $P(X \\ge 1)$.',
      solution: [
        {
          label: 'Model',
          content: 'Events (requests) arrive independently at constant rate $\\lambda=5$ per minute → Poisson distribution.',
          math: 'P(X=k) = \\frac{e^{-5} \\cdot 5^k}{k!},\\quad k = 0, 1, 2, \\ldots',
        },
        {
          label: 'P(X = 3)',
          content: 'Substitute $k=3$, $\\lambda=5$ ($e^{-5} \\approx 0.006738$):',
          math: 'P(X=3) = \\frac{e^{-5} \\cdot 5^3}{3!} = \\frac{e^{-5} \\cdot 125}{6} \\approx \\frac{0.006738 \\cdot 125}{6} \\approx 0.1404',
        },
        {
          label: 'P(X ≥ 1) via complement',
          content: 'The complement of "at least one request" is "no requests":',
          math: 'P(X \\ge 1) = 1 - P(X=0) = 1 - e^{-5} \\approx 1 - 0.006738 \\approx 0.9933',
        },
        {
          label: 'Mean and variance',
          content: 'For Poisson, mean equals variance:',
          math: 'E[X] = \\lambda = 5,\\qquad \\text{Var}(X) = \\lambda = 5,\\qquad \\text{SD}(X) = \\sqrt{5} \\approx 2.236',
        },
      ],
      finalAnswer: 'P(X=3)=\\frac{e^{-5}\\cdot 125}{6}\\approx 0.1404;\\quad P(X\\ge 1)=1-e^{-5}\\approx 0.9933',
      note: 'With $\\lambda=5$, receiving at least one request in a minute is almost certain ($99.33\\%$). The most likely counts are near the mean: $P(X=4)=P(X=5)\\approx 0.1755$.',
      interactive: { kind: 'distribution', distribution: 'poisson', params: { lambda: 5 } },
    },
    {
      id: '3-10',
      title: 'Task 10 — Multinomial (Candy Flavor Selection)',
      statement: 'A candy machine dispenses three flavors: Strawberry with probability $p_1=0.4$, Lemon with probability $p_2=0.35$, and Mint with probability $p_3=0.25$. Six candies are dispensed independently. Find the probability of getting exactly 3 Strawberry, 2 Lemon, and 1 Mint.',
      solution: [
        {
          label: 'Model',
          content: '$n=6$ independent trials, each resulting in one of 3 outcomes with fixed probabilities $p_1=0.4$, $p_2=0.35$, $p_3=0.25$ (note $p_1+p_2+p_3=1$) → multinomial distribution.',
          math: '(N_1,N_2,N_3)\\sim\\text{Multinomial}(6;\\,0.4,\\,0.35,\\,0.25)',
        },
        {
          label: 'Multinomial PMF',
          content: 'For counts $(n_1, n_2, n_3)$ with $n_1+n_2+n_3=6$:',
          math: 'P(N_1=n_1,N_2=n_2,N_3=n_3) = \\frac{6!}{n_1!\\,n_2!\\,n_3!}\\cdot p_1^{n_1}\\cdot p_2^{n_2}\\cdot p_3^{n_3}',
        },
        {
          label: 'Multinomial coefficient',
          content: 'Count the arrangements of 3 Strawberry, 2 Lemon, 1 Mint among 6 positions:',
          math: '\\frac{6!}{3!\\,2!\\,1!} = \\frac{720}{6 \\cdot 2 \\cdot 1} = 60',
        },
        {
          label: 'Probability factors',
          content: 'Compute each flavor\'s contribution:',
          math: '(0.4)^3 = 0.064,\\quad (0.35)^2 = 0.1225,\\quad (0.25)^1 = 0.25',
        },
        {
          label: 'Final computation',
          content: 'Multiply the multinomial coefficient by the probability factors:',
          math: 'P(N_1=3,N_2=2,N_3=1) = 60 \\cdot 0.064 \\cdot 0.1225 \\cdot 0.25 = 60 \\cdot 0.00196 \\approx 0.1176',
        },
        {
          label: 'Expected counts',
          content: 'The expected number of each flavor in 6 draws:',
          math: 'E[N_1]=6\\cdot0.4=2.4,\\quad E[N_2]=6\\cdot0.35=2.1,\\quad E[N_3]=6\\cdot0.25=1.5',
        },
      ],
      finalAnswer: 'P(N_1=3,N_2=2,N_3=1)=60\\cdot(0.4)^3(0.35)^2(0.25)\\approx 0.1176',
      note: 'The multinomial coefficient $60$ accounts for all orderings of the 6 candies; the probability factors account for the likelihood of each specific ordering. No distribution chart is attached for multinomial tasks.',
    },
  ],
}
