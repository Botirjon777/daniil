import type { Section } from '@/types'

export const section2: Section = {
  id: 2,
  title: 'Combinatorics',
  subtitle: 'Counting models — permutations, combinations, sequences',
  color: 'purple',
  problems: [
    {
      id: '2-1',
      title: 'Task 1 — Recognizing Models',
      statement: 'Identify the correct counting model for each scenario and compute the result.',
      subproblems: [
        'Arrange 7 students in a line.',
        'Choose 4 of 12 people for a committee.',
        'Award gold, silver, and bronze among 15 competitors.',
        'Create a 6-digit PIN (digits may repeat).',
        'Arrange the letters of BANANA.',
        'Seat 6 people around a round table.',
      ],
      solution: [
        {
          label: 'Model key',
          content:
            'Order matters + no repetition → permutation. Order irrelevant + no repetition → combination. Order matters + repetition allowed → sequence. Circular arrangement → circular permutation. Repeated elements present → permutation with repeats.',
        },
        {
          label: '(1) Line of 7 students',
          content: 'Order matters, no repetition — full permutation of 7 distinct objects.',
          math: '7! = 5040',
        },
        {
          label: '(2) Committee of 4 from 12',
          content: 'Order does not matter, no repetition — combination.',
          math: '\\binom{12}{4} = 495',
        },
        {
          label: '(3) Gold / silver / bronze among 15',
          content: 'Order matters (different medals), no repetition — 3-permutation.',
          math: 'P(15,3) = \\frac{15!}{(15-3)!} = 15 \\cdot 14 \\cdot 13 = 2730',
        },
        {
          label: '(4) 6-digit PIN with repetition',
          content: 'Each position independently chooses from 10 digits — sequence with repetition.',
          math: '10^{6} = 1{,}000{,}000',
        },
        {
          label: '(5) Letters of BANANA',
          content:
            'BANANA has 6 letters: B×1, A×3, N×2. Order matters but identical letters are indistinguishable — permutation with repeated elements.',
          math: '\\frac{6!}{3!\\,2!\\,1!} = \\frac{720}{6 \\cdot 2 \\cdot 1} = 60',
        },
        {
          label: '(6) 6 people around a round table',
          content:
            'Rotations of the same arrangement are identical — circular permutation. Fix one person to remove rotational equivalence.',
          math: '(6-1)! = 5! = 120',
        },
        {
          label: 'Visual: compare the counts',
          content: 'Comparing the five finite results (the $10^6$ PIN sequence is excluded — it dwarfs the rest).',
          interactive: {
            kind: 'bars',
            title: 'Counts by model',
            format: 'int',
            bars: [
              { label: 'Line of 7 (7!)', value: 5040 },
              { label: 'Committee C(12,4)', value: 495 },
              { label: 'Medals P(15,3)', value: 2730 },
              { label: 'BANANA repeats', value: 60 },
              { label: 'Round table (5!)', value: 120 },
            ],
          },
        },
      ],
      finalAnswer: '5040,\\quad 495,\\quad 2730,\\quad 10^{6}=1000000,\\quad 60,\\quad 120',
      note: 'The model is determined by two questions: does order matter? and is repetition allowed? Circular arrangements divide by n (equivalently fix one element) to remove rotational duplicates.',
    },
    {
      id: '2-2',
      title: 'Task 2 — Permutations',
      statement: 'Count arrangements of people subject to given conditions.',
      subproblems: [
        '8 distinct books arranged on a shelf.',
        '8 people seated in a row; two specific people must sit adjacent.',
        '8 people seated in a row; two specific people must NOT sit adjacent.',
        '10 exam questions arranged in a list; the first question is fixed.',
      ],
      solution: [
        {
          label: '(1) 8 books on a shelf',
          content: 'All 8 distinct objects, order matters — full permutation.',
          math: '8! = 40320',
        },
        {
          label: '(2) Two people must sit adjacent',
          content:
            'Glue the pair into one unit, giving 7 objects to arrange. The pair can swap internally in 2! ways.',
          math: '7! \\times 2! = 5040 \\times 2 = 10080',
        },
        {
          label: '(3) Two people must NOT sit adjacent',
          content: 'Subtract the adjacent cases from the unrestricted total.',
          math: '8! - 7! \\times 2! = 40320 - 10080 = 30240',
        },
        {
          label: '(4) First question fixed',
          content: 'One position is determined; freely arrange the remaining 9 questions.',
          math: '9! = 362880',
        },
        {
          label: 'Visual: compare the counts',
          content: 'The first three results share the same order of magnitude and are easy to compare directly (9! = 362880 is charted separately as it is nearly 9$\\times$ larger).',
          interactive: {
            kind: 'bars',
            title: 'Arrangements of 8 people',
            format: 'int',
            bars: [
              { label: '8! unrestricted', value: 40320 },
              { label: 'Two adjacent (7!×2)', value: 10080 },
              { label: 'Two NOT adjacent', value: 30240 },
            ],
          },
        },
      ],
      finalAnswer: '40320,\\quad 10080,\\quad 30240,\\quad 362880',
      note: 'The "gluing" trick converts an adjacency constraint into a smaller permutation problem. Complement counting (subtract bad cases) handles "must NOT" constraints efficiently.',
    },
    {
      id: '2-3',
      title: 'Task 3 — Permutations with Repeated Elements',
      statement: 'Count distinct arrangements when some elements are identical.',
      subproblems: [
        'Arrange the letters of MISSISSIPPI.',
        'Arrange the letters of STATISTICS.',
        'Arrangements of STATISTICS that begin with the letter S.',
      ],
      solution: [
        {
          label: 'Formula',
          content:
            'When a word of length $n$ contains repeated letters with frequencies $n_1, n_2, \\ldots$, the number of distinct arrangements is $\\frac{n!}{n_1!\\,n_2!\\,\\cdots}$.',
        },
        {
          label: '(1) MISSISSIPPI',
          content:
            'Letters: M×1, I×4, S×4, P×2. Total 11 letters.',
          math: '\\frac{11!}{1!\\,4!\\,4!\\,2!} = \\frac{39916800}{1 \\cdot 24 \\cdot 24 \\cdot 2} = 34650',
        },
        {
          label: '(2) STATISTICS',
          content:
            'Letters: S×3, T×3, A×1, I×2, C×1. Total 10 letters.',
          math: '\\frac{10!}{3!\\,3!\\,1!\\,2!\\,1!} = \\frac{3628800}{6 \\cdot 6 \\cdot 1 \\cdot 2 \\cdot 1} = 50400',
        },
        {
          label: '(3) STATISTICS starting with S',
          content:
            'Fix one S in position 1. The remaining 9 letters are: S×2, T×3, A×1, I×2, C×1.',
          math: '\\frac{9!}{2!\\,3!\\,1!\\,2!\\,1!} = \\frac{362880}{2 \\cdot 6 \\cdot 1 \\cdot 2 \\cdot 1} = 15120',
        },
        {
          label: 'Visual: compare the counts',
          content: 'All three results are within the same order of magnitude — a direct comparison is readable.',
          interactive: {
            kind: 'bars',
            title: 'Distinct arrangements with repeated letters',
            format: 'int',
            bars: [
              { label: 'MISSISSIPPI', value: 34650 },
              { label: 'STATISTICS (all)', value: 50400 },
              { label: 'STATISTICS (starts S)', value: 15120 },
            ],
          },
        },
      ],
      finalAnswer: '34650,\\quad 50400,\\quad 15120',
      note: 'Dividing by the factorials of each repeated-letter count corrects for arrangements that look identical when identical letters are swapped.',
    },
    {
      id: '2-4',
      title: 'Task 4 — Circular Permutations',
      statement: 'Count seating arrangements around a round table.',
      subproblems: [
        '8 people seated around a round table (no other restrictions).',
        '8 people; two specific people must sit next to each other.',
        '8 people; two specific people must sit directly opposite each other.',
      ],
      solution: [
        {
          label: 'Circular permutation principle',
          content:
            'In a circular arrangement of $n$ people, rotations are equivalent, so we fix one person and arrange the remaining $n-1$, giving $(n-1)!$ arrangements.',
        },
        {
          label: '(1) Unrestricted circular arrangement of 8',
          math: '(8-1)! = 7! = 5040',
          content: 'Fix one person; arrange the other 7 freely.',
        },
        {
          label: '(2) Two specific people must be adjacent',
          content:
            'Treat the two people as a single unit → 7 units in a circle, giving $(7-1)! = 720$ arrangements. The pair can sit in 2! = 2 internal orders.',
          math: '(7-1)! \\times 2! = 720 \\times 2 = 1440',
        },
        {
          label: '(3) Two specific people must sit directly opposite',
          content:
            'Fix person A at one seat. In an 8-seat table there is exactly one seat directly opposite; person B must occupy it (1 way). The remaining 6 people fill the other 6 seats freely.',
          math: '1 \\times 6! = 720',
        },
        {
          label: '(3) Alternative view with both orientations',
          content:
            'If we also count A and B swapping positions (B fixed, A opposite), that doubles the count: $2 \\times 6! = 1440$. Whether we get 720 or 1440 depends on whether the two individuals are distinguishable in the "opposite" relation — since they are distinct people, fixing either one gives $6!= 720$; however, noting that fixing A or fixing B gives the same set of arrangements, the answer is $6! = 720$. We will state the careful derivation: fix A, B is forced to the opposite seat (no additional factor), arrange the remaining 6 people: $6! = 720$.',
          math: '6! = 720',
        },
        {
          label: 'Visual: compare the counts',
          content: 'All three results are of the same order of magnitude — the adjacency and opposite constraints reduce the unrestricted count by similar factors.',
          interactive: {
            kind: 'bars',
            title: 'Circular seating arrangements (8 people)',
            format: 'int',
            bars: [
              { label: 'Unrestricted (7!)', value: 5040 },
              { label: 'Two adjacent', value: 1440 },
              { label: 'Two opposite', value: 1440 },
            ],
          },
        },
      ],
      finalAnswer: '5040,\\quad 1440,\\quad 720',
      note: 'For opposite-seat problems, fixing one of the constrained pair removes rotational equivalence and forces the other into a unique seat, leaving a straight permutation of the rest.',
    },
    {
      id: '2-5',
      title: 'Task 5 — Combinations',
      statement: 'A club has 7 men and 5 women (12 members total). Various committees are formed.',
      subproblems: [
        'How many committees of 4 are possible?',
        'How many committees of 4 contain a specific student?',
        'How many committees of 4 contain at least one of two specific students?',
        'How many committees of 4 contain exactly two women?',
      ],
      solution: [
        {
          label: 'Model',
          content: 'Order does not matter, no repetition — combination.',
        },
        {
          label: '(1) Any committee of 4 from 12',
          math: '\\binom{12}{4} = 495',
          content: 'Choose any 4 of 12 members.',
        },
        {
          label: '(2) Committee containing a specific person',
          content: 'Fix that person; choose 3 of the remaining 11.',
          math: '\\binom{11}{3} = 165',
        },
        {
          label: '(3) At least one of two specific students',
          content:
            'Complement: subtract committees that include neither of the two specific students (choose 4 from the other 10).',
          math: '\\binom{12}{4} - \\binom{10}{4} = 495 - 210 = 285',
        },
        {
          label: '(4) Exactly two women',
          content: 'Choose 2 women from the 5 women AND 2 men from the 7 men — multiply by the product rule.',
          math: '\\binom{5}{2} \\cdot \\binom{7}{2} = 10 \\cdot 21 = 210',
        },
        {
          label: 'Visual: compare the counts',
          content: 'All four committee counts sit in the same range, making a direct bar comparison straightforward.',
          interactive: {
            kind: 'bars',
            title: 'Committee counts (12 members, size 4)',
            format: 'int',
            bars: [
              { label: 'Any committee', value: 495 },
              { label: 'Contains specific person', value: 165 },
              { label: 'At least one of two', value: 285 },
              { label: 'Exactly 2 women', value: 210 },
            ],
          },
        },
      ],
      finalAnswer: '\\binom{12}{4}=495,\\quad \\binom{11}{3}=165,\\quad 285,\\quad 210',
      note: 'Fixing a required member reduces both $n$ and $k$ by the number fixed. Complement counting efficiently handles "at least one" constraints.',
    },
    {
      id: '2-6',
      title: 'Task 6 — Card Combinations',
      statement: 'A standard 52-card deck. Count 5-card hands satisfying each condition.',
      subproblems: [
        'Exactly 2 hearts.',
        'At least one heart.',
        'No face cards (remove Jacks, Queens, Kings — 12 face cards total, leaving 40).',
      ],
      solution: [
        {
          label: 'Total 5-card hands',
          content: 'There are $\\binom{52}{5} = 2{,}598{,}960$ equally likely hands.',
          math: '\\binom{52}{5} = 2598960',
        },
        {
          label: '(1) Exactly 2 hearts',
          content:
            'Choose 2 hearts from the 13 hearts, and 3 non-hearts from the 39 non-hearts.',
          math: '\\binom{13}{2} \\cdot \\binom{39}{3} = 78 \\cdot 9139 = 712842',
        },
        {
          label: '(2) At least one heart',
          content: 'Complement: subtract hands with no hearts (all 5 drawn from 39 non-hearts).',
          math: '\\binom{52}{5} - \\binom{39}{5} = 2598960 - 575757 = 2023203',
        },
        {
          label: '(3) No face cards',
          content:
            'Remove all 12 face cards (J, Q, K in each of 4 suits), leaving 40 cards. Choose all 5 from those 40.',
          math: '\\binom{40}{5} = 658008',
        },
        {
          label: 'Visual: compare the counts',
          content: 'All three hand counts are in the hundreds-of-thousands range and compare cleanly on one chart.',
          interactive: {
            kind: 'bars',
            title: '5-card hands from 52 cards',
            format: 'int',
            bars: [
              { label: 'Exactly 2 hearts', value: 712842 },
              { label: 'At least 1 heart', value: 2023203 },
              { label: 'No face cards', value: 658008 },
            ],
          },
        },
      ],
      finalAnswer: '712842,\\quad 2023203,\\quad 658008',
      note: 'Separating the deck into a target group and its complement lets us apply the multiplication rule for "exactly k" problems. Complement counting is the standard tool for "at least one" problems.',
    },
    {
      id: '2-7',
      title: 'Task 7 — k-Permutations',
      statement: 'Count ordered selections of k objects from n distinct objects.',
      subproblems: [
        'How many ways can the top 3 finishers (1st, 2nd, 3rd) be determined among 12 runners?',
        'How many 4-digit numbers can be formed from digits 1–9 with all digits distinct?',
        'How many such 4-digit numbers (from 1–9, all distinct) are divisible by 5?',
      ],
      solution: [
        {
          label: 'Model',
          content:
            'Order matters, no repetition, selecting $k$ of $n$ — $k$-permutation: $P(n,k)=\\frac{n!}{(n-k)!}$.',
        },
        {
          label: '(1) Top 3 of 12 runners',
          content: 'Three distinct medals assigned to three distinct runners — order matters.',
          math: 'P(12,3) = \\frac{12!}{9!} = 12 \\cdot 11 \\cdot 10 = 1320',
        },
        {
          label: '(2) 4-digit numbers, digits 1–9, all distinct',
          content: 'Place 4 digits in order from 9 choices without repetition.',
          math: 'P(9,4) = \\frac{9!}{5!} = 9 \\cdot 8 \\cdot 7 \\cdot 6 = 3024',
        },
        {
          label: '(3) Divisible by 5, digits 1–9, all distinct',
          content:
            'A number is divisible by 5 iff its last digit is 0 or 5. Since digits are from 1–9, the last digit must be 5 (only option). Fix last digit = 5, then choose and order 3 of the remaining 8 digits for the first three positions.',
          math: 'P(8,3) = 8 \\cdot 7 \\cdot 6 = 336',
        },
        {
          label: 'Visual: compare the counts',
          content: 'The three results span different magnitudes but are all in the low thousands, so a single chart remains readable.',
          interactive: {
            kind: 'bars',
            title: 'k-Permutation counts',
            format: 'int',
            bars: [
              { label: 'Top 3 of 12 P(12,3)', value: 1320 },
              { label: '4-digit distinct P(9,4)', value: 3024 },
              { label: 'Divisible by 5 P(8,3)', value: 336 },
            ],
          },
        },
      ],
      finalAnswer: 'P(12,3)=1320,\\quad P(9,4)=3024,\\quad P(8,3)=336',
      note: 'Fixing a constrained digit (last digit must be 5) and then counting permutations of the rest is a standard approach for digit-restriction problems.',
    },
    {
      id: '2-8',
      title: 'Task 8 — Sequences with Repetition',
      statement: 'Count 5-digit PINs (each digit 0–9) under various conditions.',
      subproblems: [
        'Digits may repeat freely.',
        'At least one digit is repeated.',
        'All digits are different.',
      ],
      solution: [
        {
          label: 'Model',
          content:
            'Each position independently chooses from 10 digits with repetition → sequence with repetition. "All distinct" uses a $k$-permutation.',
        },
        {
          label: '(1) Unrestricted 5-digit PIN',
          content: '10 choices per position, 5 positions.',
          math: '10^{5} = 100000',
        },
        {
          label: '(2) All digits different (needed for complement)',
          content: 'First digit: 10 choices; second: 9; third: 8; fourth: 7; fifth: 6.',
          math: 'P(10,5) = 10 \\cdot 9 \\cdot 8 \\cdot 7 \\cdot 6 = 30240',
        },
        {
          label: '(3) At least one repeated digit',
          content: 'Complement: total minus all-different.',
          math: '100000 - 30240 = 69760',
        },
        {
          label: 'Visual: compare the counts',
          content: 'The three PIN counts partition the total — all-different and at-least-one-repeat sum exactly to the unrestricted total.',
          interactive: {
            kind: 'bars',
            title: '5-digit PIN counts (digits 0–9)',
            format: 'int',
            bars: [
              { label: 'Total (repeats allowed)', value: 100000 },
              { label: 'At least one repeat', value: 69760 },
              { label: 'All different', value: 30240 },
            ],
          },
        },
      ],
      finalAnswer: '100000,\\quad 69760,\\quad P(10,5)=30240',
      note: 'Repetition-allowed sequences grow as $n^k$, while no-repetition selections grow as $P(n,k)$. Their difference gives the count with at least one repeat.',
    },
    {
      id: '2-9',
      title: 'Task 9 — Digit Restrictions on 5-Digit Numbers',
      statement: 'Count 5-digit positive integers (first digit cannot be 0) under various restrictions.',
      subproblems: [
        'Any 5-digit number.',
        'Even 5-digit numbers.',
        'No repeated digits.',
        'At least one repeated digit.',
      ],
      solution: [
        {
          label: '(1) Any 5-digit number',
          content: 'First digit: 1–9 (9 choices). Remaining 4 digits: 0–9 (10 choices each).',
          math: '9 \\times 10^{4} = 90000',
        },
        {
          label: '(2) Even 5-digit numbers',
          content:
            'Last digit must be even (0,2,4,6,8 → 5 choices). First digit: 1–9 (9 choices). Middle three digits: 10 choices each.',
          math: '9 \\times 10^{3} \\times 5 = 45000',
        },
        {
          label: '(3) No repeated digits',
          content:
            'First digit: 9 choices (1–9). Second digit: 9 choices (0–9 except first). Third: 8. Fourth: 7. Fifth: 6.',
          math: '9 \\times 9 \\times 8 \\times 7 \\times 6 = 27216',
        },
        {
          label: '(4) At least one repeated digit',
          content: 'Total 5-digit numbers minus those with no repeated digits.',
          math: '90000 - 27216 = 62784',
        },
        {
          label: 'Visual: compare the counts',
          content: 'All four counts are in the tens-of-thousands range — a single chart shows how each restriction trims the total.',
          interactive: {
            kind: 'bars',
            title: '5-digit number counts',
            format: 'int',
            bars: [
              { label: 'Any 5-digit', value: 90000 },
              { label: 'Even', value: 45000 },
              { label: 'No repeated digits', value: 27216 },
              { label: 'At least one repeat', value: 62784 },
            ],
          },
        },
      ],
      finalAnswer: '90000,\\quad 45000,\\quad 27216,\\quad 62784',
      note: 'The leading-digit constraint (no 0) means the first position has 9 choices while subsequent positions have 10. For no-repetition, the second position also has 9 choices (the digit 0 becomes available, but the first-position digit is excluded).',
    },
    {
      id: '2-10',
      title: 'Task 10 — Urn Models',
      statement: 'An urn contains 5 red, 4 blue, and 3 green balls (12 total). Balls are drawn.',
      subproblems: [
        'Draw 3 without replacement, order ignored.',
        'Draw 3 without replacement, order ignored; exactly two are red.',
        'Draw 3 without replacement, order recorded.',
        'Draw 3 without replacement, order recorded; exactly two are red.',
      ],
      solution: [
        {
          label: '(1) Unordered draw of 3 from 12',
          content: 'Order irrelevant, no replacement — combination.',
          math: '\\binom{12}{3} = 220',
        },
        {
          label: '(2) Exactly two red, unordered',
          content:
            'Choose 2 red balls from 5 red, and 1 non-red ball from the 7 non-red balls.',
          math: '\\binom{5}{2} \\cdot \\binom{7}{1} = 10 \\cdot 7 = 70',
        },
        {
          label: '(3) Ordered draw of 3 from 12',
          content: 'Order matters, no replacement — 3-permutation.',
          math: 'P(12,3) = 12 \\cdot 11 \\cdot 10 = 1320',
        },
        {
          label: '(4) Exactly two red, ordered',
          content:
            'Choose and order 2 red balls from 5: $P(5,2)=20$ ways. Choose 1 non-red from 7: 7 ways. The non-red ball can occupy any of the 3 positions: $\\binom{3}{1}=3$ ways.',
          math: 'P(5,2) \\times 7 \\times 3 = 20 \\times 7 \\times 3 = 420',
        },
        {
          label: 'Visual: compare the counts',
          content: 'Unordered and ordered draws pair naturally — the ordered counts are exactly $3!$ times larger when comparing total draws.',
          interactive: {
            kind: 'bars',
            title: 'Urn draws (12 balls, draw 3)',
            format: 'int',
            bars: [
              { label: 'Unordered total C(12,3)', value: 220 },
              { label: 'Exactly 2 red (unordered)', value: 70 },
              { label: 'Ordered total P(12,3)', value: 1320 },
              { label: 'Exactly 2 red (ordered)', value: 420 },
            ],
          },
        },
      ],
      finalAnswer: '\\binom{12}{3}=220,\\quad 70,\\quad P(12,3)=1320,\\quad 420',
      note: 'Whether order is recorded fundamentally changes the model: unordered → combination; ordered → permutation. For ordered draws with composition constraints, combine a permutation of the constrained group with a positional choice for the unconstrained element.',
    },
    {
      id: '2-11',
      title: 'Task 11 — Modeling Outcomes',
      statement: 'A bag contains 4 red, 4 blue, and 3 green balls (11 total). Consider several different experiments.',
      subproblems: [
        'Arrange all 11 balls in a row; balls of the same color are indistinguishable.',
        'Arrange all 11 balls in a row; every ball carries a unique label.',
        'Draw 3 balls; record only the color composition (unordered, unlabeled balls).',
        'Draw 3 labeled balls in order from 12 labeled balls (including a 12th hypothetical).',
      ],
      solution: [
        {
          label: '(1) All 11 indistinguishable-within-color arrangements',
          content:
            'Permutation with repeated elements: 11 positions, groups of size 4, 4, 3.',
          math: '\\frac{11!}{4!\\,4!\\,3!} = \\frac{39916800}{24 \\cdot 24 \\cdot 6} = 11550',
        },
        {
          label: '(2) All 11 individually labeled',
          content:
            'Once every ball is distinguishable, this is a full permutation of 11 distinct objects.',
          math: '11! = 39916800',
        },
        {
          label: '(3) Labeling converts identical objects to distinct',
          content:
            'The ratio $\\frac{11!}{11550}=4!\\,4!\\,3!=3456$ is exactly the number of ways to label balls within each color group — confirming that labeling multiplies the count by the product of within-group factorials.',
        },
        {
          label: '(4) Color composition of unordered 3-ball draw (11 balls, no labels)',
          content:
            'Possible color triples $(r,b,g)$ with $r+b+g=3$, $r \\leq 4$, $b \\leq 4$, $g \\leq 3$: list by $r=0,1,2,3$. Weighted count using the combination formula gives $\\binom{11}{3}=165$ equally-likely labeled draws, but distinct color compositions number only 10 unweighted outcome types.',
        },
        {
          label: '(5) Ordered draw of 3 from 12 labeled balls',
          content: 'Order matters, no replacement, 12 distinct balls.',
          math: '12 \\cdot 11 \\cdot 10 = 1320',
        },
        {
          label: 'Visual: compare the counts',
          content: 'The fully-labeled arrangement ($11! = 39{,}916{,}800$) is astronomically larger than the other two results — it is omitted from the chart so the remaining bars remain readable.',
          interactive: {
            kind: 'bars',
            title: 'Arrangement counts (11 balls, 3-draw)',
            format: 'int',
            bars: [
              { label: 'Indistinguishable-within-color', value: 11550 },
              { label: 'Ordered draw of 3 (P(12,3))', value: 1320 },
            ],
          },
        },
      ],
      finalAnswer: '\\frac{11!}{4!\\,4!\\,3!}=11550,\\quad 11!=39916800,\\quad 12 \\cdot 11 \\cdot 10=1320',
      note: 'The choice of model (labeled vs. unlabeled, ordered vs. unordered) must match the physical experiment. Labeling identical objects inflates the count by the product of within-group factorials.',
    },
    {
      id: '2-12',
      title: 'Task 12 — Mixed Problem',
      statement: 'A collection of independent combinatorics sub-problems.',
      subproblems: [
        'Student IDs: 2 letters from {A,B,C,D,E} followed by 3 digits — count IDs (i) with repetition allowed in both parts, (ii) letters distinct, digits repeat, (iii) neither part repeats.',
        'Medals (gold/silver/bronze) among 12 runners: total ways; ways if two specific runners must both medal.',
        'Committee of 4 from 10 people (6 men, 4 women): total; exactly 2 women; at least 1 woman.',
        '7 people around a round table: unrestricted; two specific people must sit together.',
        'Passwords of length 5 over 36 symbols (0–9 and A–Z): with repetition; without repetition.',
      ],
      solution: [
        {
          label: '(1a) Letters and digits both allow repetition',
          content: '5 choices per letter position (repetition ok), 10 choices per digit position.',
          math: '5^{2} \\times 10^{3} = 25 \\times 1000 = 25000',
        },
        {
          label: '(1b) Letters distinct, digits repeat',
          content: 'Choose and order 2 distinct letters from 5; digits still repeat freely.',
          math: 'P(5,2) \\times 10^{3} = 20 \\times 1000 = 20000',
        },
        {
          label: '(1c) Neither letters nor digits repeat',
          content: 'Order 2 of 5 letters; order 3 of 10 digits.',
          math: 'P(5,2) \\times P(10,3) = 20 \\times 720 = 14400',
        },
        {
          label: '(2a) Medals among 12 runners',
          content: 'Three distinct medals assigned to three distinct runners — 3-permutation.',
          math: 'P(12,3) = 12 \\cdot 11 \\cdot 10 = 1320',
        },
        {
          label: '(2b) Two specific runners must both medal',
          content:
            'Assign 2 of the 3 medal positions to the two specific runners: $P(3,2)=6$ ordered assignments. The third medal goes to any of the remaining 10 runners.',
          math: 'P(3,2) \\times 10 = 6 \\times 10 = 60',
        },
        {
          label: '(3a) Committee of 4 from 10',
          math: '\\binom{10}{4} = 210',
          content: 'Choose any 4 of 10 people.',
        },
        {
          label: '(3b) Exactly 2 women',
          content: 'Choose 2 women from 4 and 2 men from 6.',
          math: '\\binom{4}{2} \\cdot \\binom{6}{2} = 6 \\cdot 15 = 90',
        },
        {
          label: '(3c) At least 1 woman',
          content: 'Complement: subtract committees with no women (all 4 from 6 men).',
          math: '\\binom{10}{4} - \\binom{6}{4} = 210 - 15 = 195',
        },
        {
          label: '(4a) 7 people around a round table',
          content: 'Circular permutation — fix one person, arrange the other 6.',
          math: '(7-1)! = 6! = 720',
        },
        {
          label: '(4b) Two specific people must sit together',
          content: 'Glue the pair into one unit → 6 units around a circle, times 2! internal orders.',
          math: '(6-1)! \\times 2! = 5! \\times 2 = 120 \\times 2 = 240',
        },
        {
          label: '(5a) Passwords of length 5, 36 symbols, repetition allowed',
          content: '36 choices per position independently.',
          math: '36^{5} = 60466176',
        },
        {
          label: '(5b) Passwords of length 5, 36 symbols, no repetition',
          content: 'Choose and order 5 of 36 symbols.',
          math: 'P(36,5) = 36 \\cdot 35 \\cdot 34 \\cdot 33 \\cdot 32 = 45239040',
        },
        {
          label: 'Visual: compare the counts',
          content: 'The ID sub-problems share a comparable scale; the committee sub-problems form a second coherent group — both are charted together for a concise overview.',
          interactive: {
            kind: 'bars',
            title: 'ID counts (2 letters + 3 digits)',
            format: 'int',
            bars: [
              { label: 'Both repeat (5²×10³)', value: 25000 },
              { label: 'Letters distinct (P(5,2)×10³)', value: 20000 },
              { label: 'Neither repeats', value: 14400 },
            ],
          },
        },
        {
          label: 'Visual: committee counts',
          content: 'Comparing the three committee outcomes from sub-problem (3) on one chart.',
          interactive: {
            kind: 'bars',
            title: 'Committee counts (10 people, size 4)',
            format: 'int',
            bars: [
              { label: 'Total C(10,4)', value: 210 },
              { label: 'Exactly 2 women', value: 90 },
              { label: 'At least 1 woman', value: 195 },
            ],
          },
        },
      ],
      finalAnswer:
        '25000;\\; 20000;\\; 14400 \\quad|\\quad 1320;\\; 60 \\quad|\\quad 210;\\; 90;\\; 195 \\quad|\\quad 720;\\; 240 \\quad|\\quad 36^{5}=60466176;\\; P(36,5)=45239040',
      note: 'Each sub-problem is solved by first identifying the model (sequence with/without repetition, permutation, combination, circular permutation) and then applying the corresponding formula. Mixed problems test model recognition more than computation.',
    },
  ],
}
