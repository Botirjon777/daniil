import type { Section } from '@/types'

export const section6: Section = {
  id: 6,
  title: 'Conditional Probability',
  subtitle: 'Two-way tables, independence, Bayes, total probability',
  color: 'red',
  problems: [
    {
      id: '6.1',
      title: 'University Homework & Passing',
      statement:
        'A survey of 100 students recorded whether each student $did\\ homework$ (A) and whether they $passed$ the course (B). The joint counts are: A∩B = 48, A∩Bᶜ = 12, Aᶜ∩B = 22, Aᶜ∩Bᶜ = 18. Find P(A), P(B), P(A∪B), P(A|B), and P(B|A). Are A and B mutually exclusive? Are they independent?',
      interactive: {
        kind: 'table',
        data: {
          rowLabel: 'Homework',
          colLabel: 'Result',
          rowCategories: ['Did homework (A)', 'No homework (Aᶜ)'],
          colCategories: ['Passed (B)', 'Failed (Bᶜ)'],
          counts: [
            [48, 12],
            [22, 18],
          ],
        },
      },
      solution: [
        {
          label: 'Step 1 — Define events and read the table',
          content:
            'A = student did homework, B = student passed. Grand total n = 100. Row totals: P(A) row = 48+12 = 60; Aᶜ row = 22+18 = 40. Column totals: B col = 48+22 = 70; Bᶜ col = 12+18 = 30.',
        },
        {
          label: 'Step 2 — Marginal probabilities',
          content: 'Divide each marginal count by 100.',
          math: 'P(A) = \\frac{60}{100} = 0.60, \\quad P(B) = \\frac{70}{100} = 0.70',
        },
        {
          label: 'Step 3 — Union via inclusion-exclusion',
          content: 'P(A∩B) = 48/100 = 0.48.',
          math: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = 0.60 + 0.70 - 0.48 = 0.82',
        },
        {
          label: 'Step 4 — Conditional probability P(A|B)',
          content: 'Given the student passed, what fraction did homework?',
          math: 'P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{48/100}{70/100} = \\frac{48}{70} \\approx 0.686',
        },
        {
          label: 'Step 5 — Conditional probability P(B|A)',
          content: 'Given the student did homework, what fraction passed?',
          math: 'P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)} = \\frac{48}{60} = 0.80',
        },
        {
          label: 'Step 6 — Mutual exclusivity check',
          content:
            'Mutually exclusive means A∩B = ∅, i.e. P(A∩B) = 0. Here P(A∩B) = 0.48 ≠ 0, so A and B are NOT mutually exclusive.',
          math: 'P(A \\cap B) = 0.48 \\neq 0',
        },
        {
          label: 'Step 7 — Independence check',
          content:
            'Independent iff P(A|B) = P(A). We found P(A|B) ≈ 0.686 but P(A) = 0.60. They differ, so A and B are NOT independent — doing homework is associated with a higher pass rate.',
          math: 'P(A \\mid B) \\approx 0.686 \\neq 0.60 = P(A)',
        },
        {
          label: 'Venn diagram',
          content: 'The four regions show joint counts out of 100: 48 students did homework AND passed ($A \\cap B$), 12 did homework but failed, 22 passed without doing homework, and 18 neither did homework nor passed.',
          interactive: { kind: 'venn', aLabel: 'A', bLabel: 'B', aOnly: 12, both: 48, bOnly: 22, neither: 18 },
        },
      ],
      finalAnswer:
        'P(A)=0.60,\\ P(B)=0.70,\\ P(A\\cup B)=0.82,\\ P(A\\mid B)\\approx 0.686,\\ P(B\\mid A)=0.80.\\ \\text{Not mutually exclusive; not independent.}',
      note: 'Students who did homework passed at an 80% rate vs. the overall 70% rate, confirming that homework completion and passing are positively associated.',
    },
    {
      id: '6.2',
      title: 'Support Tickets — First-Contact Resolution',
      statement:
        '350 support tickets are classified by type: Technical (T) or Non-technical (Tᶜ), and by whether they were resolved on first contact (S). Counts: T∩S = 90, T∩Sᶜ = 60, Tᶜ∩S = 160, Tᶜ∩Sᶜ = 40. Find P(T∪S), P(S|T), P(S|Tᶜ), and interpret what the difference says about technical tickets.',
      interactive: {
        kind: 'table',
        data: {
          rowLabel: 'Ticket type',
          colLabel: 'Resolution',
          rowCategories: ['Technical (T)', 'Non-technical (Tᶜ)'],
          colCategories: ['Resolved 1st contact (S)', 'Not resolved (Sᶜ)'],
          counts: [
            [90, 60],
            [160, 40],
          ],
        },
      },
      solution: [
        {
          label: 'Step 1 — Read marginals from the table',
          content:
            'Row totals: T = 90+60 = 150; Tᶜ = 160+40 = 200. Column totals: S = 90+160 = 250; Sᶜ = 60+40 = 100. Grand total = 350.',
        },
        {
          label: 'Step 2 — Marginal probabilities',
          math: 'P(T) = \\frac{150}{350} \\approx 0.429, \\quad P(S) = \\frac{250}{350} \\approx 0.714',
        },
        {
          label: 'Step 3 — Union',
          math: 'P(T \\cup S) = P(T) + P(S) - P(T \\cap S) = \\frac{150}{350} + \\frac{250}{350} - \\frac{90}{350} = \\frac{310}{350} \\approx 0.886',
        },
        {
          label: 'Step 4 — P(S|T): first-contact rate for technical tickets',
          math: 'P(S \\mid T) = \\frac{90}{150} = 0.60',
        },
        {
          label: 'Step 5 — P(S|Tᶜ): first-contact rate for non-technical tickets',
          math: 'P(S \\mid T^c) = \\frac{160}{200} = 0.80',
        },
        {
          label: 'Step 6 — Comparison and independence check',
          content:
            'P(S|T) = 0.60 < P(S|Tᶜ) = 0.80, so being technical DECREASES the likelihood of first-contact resolution. T and S are not independent.',
          math: 'P(S \\mid T) = 0.60 \\neq 0.714 = P(S)',
        },
        {
          label: 'Venn diagram',
          content: 'Counts out of 350: 90 tickets are both Technical and resolved on first contact ($T \\cap S$), 60 are Technical but not resolved, 160 are Non-technical and resolved, and 40 are Non-technical and not resolved.',
          interactive: { kind: 'venn', aLabel: 'T', bLabel: 'S', aOnly: 60, both: 90, bOnly: 160, neither: 40 },
        },
      ],
      finalAnswer:
        'P(T\\cup S)\\approx 0.886,\\ P(S\\mid T)=0.60,\\ P(S\\mid T^c)=0.80.\\ \\text{Technical tickets are resolved on first contact less often.}',
      note: 'Despite comprising only 43% of tickets, technical issues are harder to close immediately — a signal to invest in technical support training.',
    },
    {
      id: '6.3',
      title: 'Online Course — Videos vs. Quiz Pass',
      statement:
        '150 users are tracked: W = watched course videos, Q = passed the quiz. Counts: W∩Q = 72, W∩Qᶜ = 18, Wᶜ∩Q = 28, Wᶜ∩Qᶜ = 32. Compute P(Q|W), P(W|Q), P(Q|Wᶜ), and P(W|Qᶜ). Explain why P(Q|W) and P(W|Q) answer different questions.',
      interactive: {
        kind: 'table',
        data: {
          rowLabel: 'Watched videos',
          colLabel: 'Quiz result',
          rowCategories: ['Watched (W)', 'Did not watch (Wᶜ)'],
          colCategories: ['Passed (Q)', 'Failed (Qᶜ)'],
          counts: [
            [72, 18],
            [28, 32],
          ],
        },
      },
      solution: [
        {
          label: 'Step 1 — Marginals',
          content:
            'W total = 72+18 = 90; Wᶜ total = 28+32 = 60. Q total = 72+28 = 100; Qᶜ total = 18+32 = 50. Grand total = 150.',
        },
        {
          label: 'Step 2 — P(Q|W): pass rate among video watchers',
          math: 'P(Q \\mid W) = \\frac{72}{90} = 0.80',
        },
        {
          label: 'Step 3 — P(W|Q): fraction of passers who watched',
          math: 'P(W \\mid Q) = \\frac{72}{100} = 0.72',
        },
        {
          label: 'Step 4 — P(Q|Wᶜ): pass rate among non-watchers',
          math: 'P(Q \\mid W^c) = \\frac{28}{60} \\approx 0.467',
        },
        {
          label: 'Step 5 — P(W|Qᶜ): fraction of failers who watched',
          math: 'P(W \\mid Q^c) = \\frac{18}{50} = 0.36',
        },
        {
          label: 'Step 6 — Interpretation of the two directions',
          content:
            'P(Q|W) = 0.80 answers "does watching the videos help?" — 80% of watchers pass vs. ~47% of non-watchers. P(W|Q) = 0.72 describes the composition of passers — 72% of those who passed had watched. These are different conditional probabilities and must not be confused.',
        },
        {
          label: 'Venn diagram',
          content: 'Counts out of 150: 72 users both watched videos and passed ($W \\cap Q$), 18 watched but failed, 28 passed without watching, and 32 neither watched nor passed.',
          interactive: { kind: 'venn', aLabel: 'W', bLabel: 'Q', aOnly: 18, both: 72, bOnly: 28, neither: 32 },
        },
      ],
      finalAnswer:
        'P(Q\\mid W)=0.80,\\ P(W\\mid Q)=0.72,\\ P(Q\\mid W^c)\\approx 0.467,\\ P(W\\mid Q^c)=0.36.',
      note: 'Watching the videos nearly doubles the pass rate (80% vs. 47%). P(Q|W) measures the effect of watching; P(W|Q) measures who the successful students are — two very different questions.',
    },
    {
      id: '6.4',
      title: 'Workplace Tool Adoption',
      statement:
        '200 employees are surveyed on tool usage: A = uses Tool A, B = uses Tool B. P(A) = 130/200, P(B) = 90/200, and 60 use both. Find the counts for each cell, then compute P(A∪B), the probability of using only A, only B, neither, P(A|B), and P(B|A).',
      interactive: {
        kind: 'table',
        data: {
          rowLabel: 'Tool A',
          colLabel: 'Tool B',
          rowCategories: ['Uses A', 'Does not use A'],
          colCategories: ['Uses B', 'Does not use B'],
          counts: [
            [60, 70],
            [30, 40],
          ],
        },
      },
      solution: [
        {
          label: 'Step 1 — Derive cell counts',
          content:
            'A total = 130, B total = 90, A∩B = 60. Only A = 130−60 = 70. Only B = 90−60 = 30. Neither = 200−130−30 = 40.',
        },
        {
          label: 'Step 2 — Union',
          math: 'P(A \\cup B) = \\frac{130 + 90 - 60}{200} = \\frac{160}{200} = 0.80',
        },
        {
          label: 'Step 3 — Exclusive probabilities',
          math: 'P(A \\text{ only}) = \\frac{70}{200} = 0.35, \\quad P(B \\text{ only}) = \\frac{30}{200} = 0.15, \\quad P(\\text{neither}) = \\frac{40}{200} = 0.20',
        },
        {
          label: 'Step 4 — P(A|B)',
          math: 'P(A \\mid B) = \\frac{60}{90} = \\frac{2}{3} \\approx 0.667',
        },
        {
          label: 'Step 5 — P(B|A)',
          math: 'P(B \\mid A) = \\frac{60}{130} \\approx 0.462',
        },
        {
          label: 'Step 6 — Independence check',
          math: 'P(A) \\cdot P(B) = 0.65 \\times 0.45 = 0.2925 \\neq \\frac{60}{200} = 0.30',
          content: 'Since P(A∩B) ≠ P(A)·P(B), the tools are not adopted independently.',
        },
        {
          label: 'Venn diagram',
          content: 'Counts out of 200: 70 employees use only Tool A, 60 use both ($A \\cap B$), 30 use only Tool B, and 40 use neither tool.',
          interactive: { kind: 'venn', aLabel: 'A', bLabel: 'B', aOnly: 70, both: 60, bOnly: 30, neither: 40 },
        },
      ],
      finalAnswer:
        'P(A\\cup B)=0.80;\\ \\text{only A}=0.35,\\ \\text{only B}=0.15,\\ \\text{neither}=0.20;\\ P(A\\mid B)\\approx 0.667,\\ P(B\\mid A)\\approx 0.462.',
      note: 'Two-thirds of Tool-B users also use Tool A, but fewer than half of Tool-A users also use Tool B — Tool A has broader reach in this workforce.',
    },
    {
      id: '6.5',
      title: 'Streaming App — Independence Check',
      statement:
        '200 subscribers: A = has the mobile app installed, M = watches movies regularly. P(A) = 0.60, P(M) = 0.70, A∩M = 84. Build the full table and determine whether A and M are independent.',
      interactive: {
        kind: 'table',
        data: {
          rowLabel: 'App installed',
          colLabel: 'Watches movies',
          rowCategories: ['Has app (A)', 'No app (Aᶜ)'],
          colCategories: ['Watches movies (M)', 'Does not watch (Mᶜ)'],
          counts: [
            [84, 36],
            [56, 24],
          ],
        },
      },
      solution: [
        {
          label: 'Step 1 — Derive cell counts',
          content:
            'A total = 0.60×200 = 120; M total = 0.70×200 = 140; A∩M = 84. A∩Mᶜ = 120−84 = 36. Aᶜ∩M = 140−84 = 56. Aᶜ∩Mᶜ = 200−120−56 = 24.',
        },
        {
          label: 'Step 2 — P(M|A)',
          math: 'P(M \\mid A) = \\frac{84}{120} = 0.70',
        },
        {
          label: 'Step 3 — P(M|Aᶜ)',
          math: 'P(M \\mid A^c) = \\frac{56}{80} = 0.70',
        },
        {
          label: 'Step 4 — Independence criterion',
          content:
            'P(M|A) = P(M|Aᶜ) = P(M) = 0.70. Also verify multiplicatively:',
          math: 'P(A) \\cdot P(M) = 0.60 \\times 0.70 = 0.42 = \\frac{84}{200} = P(A \\cap M) \\checkmark',
        },
        {
          label: 'Step 5 — Conclusion',
          content:
            'Both conditions confirm independence: knowing whether a subscriber has the app gives no information about whether they watch movies regularly.',
        },
        {
          label: 'Venn diagram',
          content: 'Counts out of 200: 84 subscribers both have the app and watch movies ($A \\cap M$), 36 have the app but do not watch, 56 watch movies without the app, and 24 have neither. Independence means $P(M \\mid A) = P(M) = 0.70$ — the circle overlap is exactly proportional.',
          interactive: { kind: 'venn', aLabel: 'A', bLabel: 'M', aOnly: 36, both: 84, bOnly: 56, neither: 24 },
        },
      ],
      finalAnswer:
        'P(M\\mid A)=P(M\\mid A^c)=P(M)=0.70.\\ A\\ \\text{and}\\ M\\ \\text{are INDEPENDENT.}',
      note: 'App installation and movie-watching habits are statistically independent — the platform is accessed equally across channels, suggesting no channel-specific engagement difference.',
    },
    {
      id: '6.6',
      title: 'Delivery Delays — International vs. Domestic',
      statement:
        '600 parcels: I = international shipment, D = delayed. P(I) = 200/600, P(D) = 60/600, I∩D = 36. Build the table, compute P(D|I), P(D|Iᶜ), test independence, and find P(I|D).',
      interactive: {
        kind: 'table',
        data: {
          rowLabel: 'Shipment type',
          colLabel: 'Delivery outcome',
          rowCategories: ['International (I)', 'Domestic (Iᶜ)'],
          colCategories: ['Delayed (D)', 'On time (Dᶜ)'],
          counts: [
            [36, 164],
            [24, 376],
          ],
        },
      },
      solution: [
        {
          label: 'Step 1 — Derive cell counts',
          content:
            'I total = 200; D total = 60; I∩D = 36. I∩Dᶜ = 200−36 = 164. Iᶜ∩D = 60−36 = 24. Iᶜ∩Dᶜ = 400−24 = 376.',
        },
        {
          label: 'Step 2 — P(D|I): delay rate for international',
          math: 'P(D \\mid I) = \\frac{36}{200} = 0.18',
        },
        {
          label: 'Step 3 — P(D|Iᶜ): delay rate for domestic',
          math: 'P(D \\mid I^c) = \\frac{24}{400} = 0.06',
        },
        {
          label: 'Step 4 — Independence check',
          math: 'P(D) = \\frac{60}{600} = 0.10 \\neq 0.18 = P(D \\mid I)',
          content: 'Not independent — international shipments are 3× more likely to be delayed.',
        },
        {
          label: 'Step 5 — Bayes: P(I|D)',
          content: 'Given a parcel is delayed, what is the probability it was international?',
          math: 'P(I \\mid D) = \\frac{P(I \\cap D)}{P(D)} = \\frac{36}{60} = 0.60',
        },
        {
          label: 'Venn diagram',
          content: 'Counts out of 600: 164 parcels are International but on time, 36 are International AND Delayed ($I \\cap D$), 24 are Domestic and Delayed, and 376 are Domestic and on time.',
          interactive: { kind: 'venn', aLabel: 'I', bLabel: 'D', aOnly: 164, both: 36, bOnly: 24, neither: 376 },
        },
      ],
      finalAnswer:
        'P(D\\mid I)=0.18,\\ P(D\\mid I^c)=0.06,\\ P(I\\mid D)=0.60.\\ \\text{Not independent; international shipments are 3\\times more delay-prone.}',
      note: 'Although international shipments make up only 1/3 of volume, they account for 60% of all delays. Targeted logistics improvements for international routes would have the greatest impact.',
    },
    {
      id: '6.7',
      title: 'Subscription Tiers — Law of Total Probability & Bayes',
      statement:
        '400 customers are split into tiers: High (100), Medium (150), Low (150). Renewal counts: High renews 80, Medium 90, Low 30. Use the law of total probability to find P(Renewed), then apply Bayes\' theorem to find the tier probabilities given renewal.',
      interactive: {
        kind: 'table',
        data: {
          rowLabel: 'Tier',
          colLabel: 'Renewal',
          rowCategories: ['High', 'Medium', 'Low'],
          colCategories: ['Renewed', 'Not renewed'],
          counts: [
            [80, 20],
            [90, 60],
            [30, 120],
          ],
        },
      },
      solution: [
        {
          label: 'Step 1 — Prior probabilities and conditional renewal rates',
          math: 'P(H)=\\frac{100}{400}=0.25,\\quad P(M)=\\frac{150}{400}=0.375,\\quad P(L)=\\frac{150}{400}=0.375',
        },
        {
          label: 'Step 2 — Conditional renewal rates',
          math: 'P(R\\mid H)=\\frac{80}{100}=0.80,\\quad P(R\\mid M)=\\frac{90}{150}=0.60,\\quad P(R\\mid L)=\\frac{30}{150}=0.20',
        },
        {
          label: 'Step 3 — Law of total probability',
          math: 'P(R) = P(H)\\cdot P(R\\mid H)+P(M)\\cdot P(R\\mid M)+P(L)\\cdot P(R\\mid L)',
        },
        {
          label: 'Step 3 (calculation)',
          math: 'P(R) = 0.25\\times 0.80+0.375\\times 0.60+0.375\\times 0.20 = 0.20+0.225+0.075 = 0.50',
        },
        {
          label: 'Step 4 — Bayes: P(H|R)',
          math: 'P(H\\mid R)=\\frac{P(H)\\cdot P(R\\mid H)}{P(R)}=\\frac{0.25\\times 0.80}{0.50}=\\frac{0.20}{0.50}=0.40',
        },
        {
          label: 'Step 5 — Bayes: P(M|R)',
          math: 'P(M\\mid R)=\\frac{0.375\\times 0.60}{0.50}=\\frac{0.225}{0.50}=0.45',
        },
        {
          label: 'Step 6 — Bayes: P(L|R)',
          math: 'P(L\\mid R)=\\frac{0.375\\times 0.20}{0.50}=\\frac{0.075}{0.50}=0.15',
        },
        {
          label: 'Step 7 — Verify',
          math: '0.40+0.45+0.15=1.00 \\checkmark',
        },
        {
          label: 'Probability tree',
          content: 'Each leaf shows the joint probability $P(\\text{Tier}) \\times P(R \\mid \\text{Tier})$. The three Renew leaves sum to $P(R) = 0.20 + 0.225 + 0.075 = 0.50$.',
          interactive: {
            kind: 'tree',
            title: 'Law of total probability',
            root: {
              label: 'customer',
              children: [
                {
                  label: 'High', p: '0.25',
                  children: [
                    { label: 'Renew', p: '0.80', leaf: '0.20' },
                    { label: 'No', p: '0.20' },
                  ],
                },
                {
                  label: 'Medium', p: '0.375',
                  children: [
                    { label: 'Renew', p: '0.60', leaf: '0.225' },
                    { label: 'No', p: '0.40' },
                  ],
                },
                {
                  label: 'Low', p: '0.375',
                  children: [
                    { label: 'Renew', p: '0.20', leaf: '0.075' },
                    { label: 'No', p: '0.80' },
                  ],
                },
              ],
            },
          },
        },
      ],
      finalAnswer:
        'P(R)=0.50;\\ P(H\\mid R)=0.40,\\ P(M\\mid R)=0.45,\\ P(L\\mid R)=0.15.',
      note: 'Even though Medium and Low tiers have the same count, renewers skew heavily toward High and Medium. Low-tier customers renew at only 20%, making them the primary churn risk despite representing 37.5% of the base.',
    },
    {
      id: '6.8',
      title: 'Fraud Detection — Base-Rate Paradox',
      statement:
        '10 000 transactions: 100 are fraudulent (F), 9 900 are legitimate (Fᶜ). A detection system flags suspicious transactions (S) with P(S|F) = 0.98 and P(S|Fᶜ) = 0.03. Build the table, compute P(S), and find P(F|S) — the probability a flagged transaction is actually fraud.',
      interactive: {
        kind: 'table',
        data: {
          rowLabel: 'Transaction',
          colLabel: 'Flagged?',
          rowCategories: ['Fraud (F)', 'Legitimate (Fᶜ)'],
          colCategories: ['Flagged (S)', 'Not flagged (Sᶜ)'],
          counts: [
            [98, 2],
            [297, 9603],
          ],
        },
      },
      solution: [
        {
          label: 'Step 1 — Derive expected counts',
          content:
            'Fraud: 100 × 0.98 = 98 flagged, 2 not flagged. Legitimate: 9900 × 0.03 = 297 flagged, 9603 not flagged.',
        },
        {
          label: 'Step 2 — P(S) via law of total probability',
          math: 'P(S)=P(F)\\cdot P(S\\mid F)+P(F^c)\\cdot P(S\\mid F^c)',
        },
        {
          label: 'Step 2 (calculation)',
          math: 'P(S)=0.01\\times 0.98+0.99\\times 0.03=0.0098+0.0297=0.0395',
        },
        {
          label: 'Step 3 — Bayes: P(F|S)',
          math: 'P(F\\mid S)=\\frac{P(F)\\cdot P(S\\mid F)}{P(S)}=\\frac{0.0098}{0.0395}\\approx 0.248',
        },
        {
          label: 'Step 4 — Interpret the result',
          content:
            'Even with a 98% true-positive rate, only about 24.8% of flagged transactions are genuinely fraudulent. The remaining ~75% are false positives from the large pool of legitimate transactions.',
        },
        {
          label: 'Step 5 — Verify from table',
          math: '\\frac{98}{98+297}=\\frac{98}{395}\\approx 0.248 \\checkmark',
        },
        {
          label: 'Probability tree',
          content: '$P(F \\mid S) = 0.0098 / (0.0098 + 0.0297) \\approx 0.248$ — most flagged transactions are false positives from the much larger pool of legitimate transactions.',
          interactive: {
            kind: 'tree',
            title: 'Bayes tree (fraud detection)',
            root: {
              label: 'transaction',
              children: [
                {
                  label: 'Fraud', p: '0.01',
                  children: [
                    { label: 'Flagged', p: '0.98', leaf: '0.0098' },
                    { label: 'Not flagged', p: '0.02' },
                  ],
                },
                {
                  label: 'Legit', p: '0.99',
                  children: [
                    { label: 'Flagged', p: '0.03', leaf: '0.0297' },
                    { label: 'Not flagged', p: '0.97' },
                  ],
                },
              ],
            },
          },
        },
        {
          label: 'Venn diagram',
          content: 'Per 10 000 transactions: 2 are Fraud but not flagged, 98 are Fraud AND flagged ($F \\cap S$), 297 are Legit but flagged, and 9 603 are Legit and not flagged.',
          interactive: { kind: 'venn', aLabel: 'F', bLabel: 'Flagged', aOnly: 2, both: 98, bOnly: 297, neither: 9603 },
        },
      ],
      finalAnswer:
        'P(S)=0.0395;\\ P(F\\mid S)\\approx 0.248.\\ \\text{Only ~24.8\\% of flagged transactions are truly fraudulent.}',
      note: 'This is the classic base-rate (false-positive) paradox: a rare event (1% fraud rate) means even a highly sensitive detector produces mostly false alarms. Posterior probability depends critically on the prior prevalence.',
    },
    {
      id: '6.9',
      title: 'Order Cancellations by Channel',
      statement:
        'An e-commerce platform processes orders via three channels: Web (50% of orders, 4% cancel), App (35%, 6% cancel), Phone (15%, 10% cancel). Per 1 000 orders, build the table and find the overall cancellation probability P(C). Then use Bayes to find which channel is most responsible for cancellations.',
      interactive: {
        kind: 'table',
        data: {
          rowLabel: 'Channel',
          colLabel: 'Order outcome',
          rowCategories: ['Web', 'App', 'Phone'],
          colCategories: ['Cancelled', 'Completed'],
          counts: [
            [20, 480],
            [21, 329],
            [15, 135],
          ],
        },
      },
      solution: [
        {
          label: 'Step 1 — Per-1000 counts',
          content:
            'Web: 500 orders → 500×0.04 = 20 cancelled, 480 completed. App: 350 orders → 350×0.06 = 21 cancelled, 329 completed. Phone: 150 orders → 150×0.10 = 15 cancelled, 135 completed.',
        },
        {
          label: 'Step 2 — Law of total probability',
          math: 'P(C)=P(\\text{Web})\\cdot P(C\\mid \\text{Web})+P(\\text{App})\\cdot P(C\\mid \\text{App})+P(\\text{Phone})\\cdot P(C\\mid \\text{Phone})',
        },
        {
          label: 'Step 2 (calculation)',
          math: 'P(C)=0.50\\times 0.04+0.35\\times 0.06+0.15\\times 0.10=0.020+0.021+0.015=0.056',
        },
        {
          label: 'Step 3 — P(Web|C)',
          math: 'P(\\text{Web}\\mid C)=\\frac{0.020}{0.056}=\\frac{20}{56}\\approx 0.357',
        },
        {
          label: 'Step 4 — P(App|C)',
          math: 'P(\\text{App}\\mid C)=\\frac{0.021}{0.056}=\\frac{21}{56}=0.375',
        },
        {
          label: 'Step 5 — P(Phone|C)',
          math: 'P(\\text{Phone}\\mid C)=\\frac{0.015}{0.056}=\\frac{15}{56}\\approx 0.268',
        },
        {
          label: 'Step 6 — Verify and interpret',
          math: '0.357+0.375+0.268=1.000 \\checkmark',
          content:
            'The App channel contributes the most cancellations (37.5%) despite Phone having the highest individual cancellation rate (10%), because App handles 35% of volume versus Phone\'s 15%.',
        },
        {
          label: 'Probability tree',
          content: 'Each leaf is the joint probability $P(\\text{channel}) \\times P(C \\mid \\text{channel})$. The three Cancel leaves sum to $P(C) = 0.020 + 0.021 + 0.015 = 0.056$.',
          interactive: {
            kind: 'tree',
            title: 'Cancellation by channel',
            root: {
              label: 'order',
              children: [
                {
                  label: 'Web', p: '0.50',
                  children: [
                    { label: 'Cancel', p: '0.04', leaf: '0.020' },
                  ],
                },
                {
                  label: 'App', p: '0.35',
                  children: [
                    { label: 'Cancel', p: '0.06', leaf: '0.021' },
                  ],
                },
                {
                  label: 'Phone', p: '0.15',
                  children: [
                    { label: 'Cancel', p: '0.10', leaf: '0.015' },
                  ],
                },
              ],
            },
          },
        },
      ],
      finalAnswer:
        'P(C)=0.056;\\ P(\\text{Web}\\mid C)\\approx 0.357,\\ P(\\text{App}\\mid C)=0.375,\\ P(\\text{Phone}\\mid C)\\approx 0.268.',
      note: 'The App channel is responsible for the most cancellations in absolute terms. Even though phone orders cancel most often per order, the app\'s higher volume makes it the dominant source — a volume-weighted view changes the priority for intervention.',
    },
    {
      id: '6.10',
      title: 'Onboarding Tutorial — Comprehensive Analysis',
      statement:
        '500 users: T = completed the onboarding tutorial, C = completed the product setup. Counts: T∩C = 180, T∩Cᶜ = 70, Tᶜ∩C = 120, Tᶜ∩Cᶜ = 130. Compute all marginals, the union, four conditional probabilities, check independence, and quantify the effect of the tutorial.',
      interactive: {
        kind: 'table',
        data: {
          rowLabel: 'Tutorial',
          colLabel: 'Setup completion',
          rowCategories: ['Did tutorial (T)', 'Skipped tutorial (Tᶜ)'],
          colCategories: ['Completed (C)', 'Not completed (Cᶜ)'],
          counts: [
            [180, 70],
            [120, 130],
          ],
        },
      },
      solution: [
        {
          label: 'Step 1 — Marginals',
          content:
            'T total = 180+70 = 250; Tᶜ total = 120+130 = 250. C total = 180+120 = 300; Cᶜ total = 70+130 = 200. Grand total = 500.',
          math: 'P(T)=\\frac{250}{500}=0.50,\\quad P(C)=\\frac{300}{500}=0.60',
        },
        {
          label: 'Step 2 — Union',
          math: 'P(T\\cup C)=P(T)+P(C)-P(T\\cap C)=0.50+0.60-\\frac{180}{500}=0.50+0.60-0.36=0.74',
        },
        {
          label: 'Step 3 — P(C|T): completion rate with tutorial',
          math: 'P(C\\mid T)=\\frac{180}{250}=0.72',
        },
        {
          label: 'Step 4 — P(C|Tᶜ): completion rate without tutorial',
          math: 'P(C\\mid T^c)=\\frac{120}{250}=0.48',
        },
        {
          label: 'Step 5 — P(T|C): fraction of completers who did tutorial',
          math: 'P(T\\mid C)=\\frac{180}{300}=0.60',
        },
        {
          label: 'Step 6 — P(T|Cᶜ): fraction of non-completers who did tutorial',
          math: 'P(T\\mid C^c)=\\frac{70}{200}=0.35',
        },
        {
          label: 'Step 7 — Independence check',
          math: 'P(C\\mid T)=0.72 \\neq 0.60=P(C)',
          content:
            'T and C are NOT independent. Tutorial completion raises the setup completion rate from 48% to 72% — a 24 percentage-point lift.',
        },
        {
          label: 'Step 8 — Effect size summary',
          math: 'P(C\\mid T)-P(C\\mid T^c)=0.72-0.48=0.24',
          content: 'The tutorial is associated with a 24 pp increase in setup completion probability.',
        },
        {
          label: 'Venn diagram',
          content: 'Counts out of 500: 70 users did the tutorial but did not complete setup, 180 did both ($T \\cap C$), 120 completed setup without the tutorial, and 130 did neither.',
          interactive: { kind: 'venn', aLabel: 'T', bLabel: 'C', aOnly: 70, both: 180, bOnly: 120, neither: 130 },
        },
      ],
      finalAnswer:
        'P(T)=0.50,\\ P(C)=0.60,\\ P(T\\cup C)=0.74;\\ P(C\\mid T)=0.72,\\ P(C\\mid T^c)=0.48,\\ P(T\\mid C)=0.60,\\ P(T\\mid C^c)=0.35.\\ \\text{Not independent; tutorial lifts completion by +24 pp.}',
      note: 'Users who did the tutorial complete setup at 72% vs. 48% for those who skipped it. This 24 percentage-point lift is strong evidence that the onboarding tutorial meaningfully improves activation — a compelling case for making it more prominent.',
    },
  ],
}
