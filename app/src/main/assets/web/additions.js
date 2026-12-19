/* Game Theory Steps — extra lecture sections. Each entry is inserted into the lecture just before its
   "Key points" box (see course.js). Used to work the lesson's formula through step by step with numbers. */
var ADDS = window.ADDS || {};
window.ADDS = ADDS;

/* ---------- m2l3: Iterated elimination ---------- */
ADDS.m2l3 = R`
<h3>The formula, step by step</h3>
<p>Iterated elimination can be written as one rule that you apply again and again:</p>
<p>$$S_i^{k+1} = \{\, s_i \in S_i^{k} : s_i \text{ is not strictly dominated in } S^{k} \,\}$$</p>
<ul><li>$S_i^{0}$ is player $i$'s full list of choices at the start.</li>
<li>$S_i^{k}$ is what is left for player $i$ after $k$ rounds of crossing out.</li>
<li>$S^{k}$ is the smaller game made of everyone's remaining choices after round $k$.</li>
<li>The rule says: keep a choice for round $k+1$ only if no other remaining choice beats it in <b>every</b> remaining case.</li>
<li>Stop when a round removes nothing. What is left is the IESDS answer.</li></ul>
<p><b>A 3×3 example.</b> Row chooses U, M or D. Column chooses L, C or R.</p>
<table class="payoff"><tr><th></th><th>L</th><th>C</th><th>R</th></tr>
<tr><th>U</th><td>(4, 3)</td><td>(5, 1)</td><td>(6, 2)</td></tr>
<tr><th>M</th><td>(2, 1)</td><td>(8, 4)</td><td>(3, 6)</td></tr>
<tr><th>D</th><td>(3, 0)</td><td>(9, 6)</td><td>(2, 8)</td></tr></table>
<p><b>Round 0 → 1.</b> Start with $S_1^0 = \{U, M, D\}$ and $S_2^0 = \{L, C, R\}$.</p>
<ul><li>Row: is any row beaten everywhere? M against U: 2 &lt; 4, but 8 &gt; 5. Not dominated. D against U: 9 &gt; 5. Not dominated. So $S_1^1 = \{U, M, D\}$.</li>
<li>Column: compare C and R using Column's payoffs (the second numbers). C gives 1, 4, 6. R gives 2, 6, 8. Since 2 &gt; 1, 6 &gt; 4 and 8 &gt; 6, R strictly dominates C. So $S_2^1 = \{L, R\}$.</li></ul>
<p><b>Round 1 → 2.</b> Now only columns L and R remain.</p>
<ul><li>Row: U gives (4, 6). M gives (2, 3). D gives (3, 2). U beats M (4 &gt; 2 and 6 &gt; 3) and U beats D (4 &gt; 3 and 6 &gt; 2). So $S_1^2 = \{U\}$.</li>
<li>Column: L gives 3, 1, 0 and R gives 2, 6, 8. Neither wins in every row. So $S_2^2 = \{L, R\}$.</li></ul>
<p><b>Round 2 → 3.</b> Only row U remains. Column compares L (3) and R (2). So $S_2^3 = \{L\}$.</p>
<p><b>Round 3 → 4.</b> Nothing more can be removed. The answer is <b>(U, L)</b> with payoffs (4, 3).</p>
<p class="key">Notice that M and D were <b>not</b> dominated at the start. They only became dominated after column C was removed. This is why we must repeat the rule, not apply it only once.</p>
<table class="tbl"><tr><th>Round $k$</th><th>Row's remaining choices $S_1^k$</th><th>Column's remaining choices $S_2^k$</th></tr>
<tr><td>0</td><td>U, M, D</td><td>L, C, R</td></tr>
<tr><td>1</td><td>U, M, D</td><td>L, R</td></tr>
<tr><td>2</td><td>U</td><td>L, R</td></tr>
<tr><td>3</td><td>U</td><td>L</td></tr></table>
`;

/* ---------- m6l2: Backward induction ---------- */
ADDS.m6l2 = R`
<h3>The formula, step by step</h3>
<p>Backward induction can be written as one rule used at every decision point (node) $h$, starting from the end:</p>
<p>$$a^*(h) = \arg\max_{a \in A(h)} \; u_{P(h)}\big(\text{outcome}(h, a)\big)$$</p>
<ul><li>$h$ is a decision node in the tree.</li>
<li>$P(h)$ is the player who moves at that node.</li>
<li>$A(h)$ is the list of actions available there.</li>
<li>$\text{outcome}(h, a)$ is the final result if that player takes action $a$ and everyone after plays the way we already worked out.</li>
<li>$u_{P(h)}$ is the mover's payoff from that result.</li>
<li>$\arg\max$ means "the action that gives the largest value" (not the value itself).</li></ul>
<p>Once a node is solved, we write its <b>value</b> $v(h)$, the payoff pair that results, and treat the node as if it were an end point.</p>
<p><b>Apply it to the entry game.</b> Payoffs are (Entrant, Incumbent): Out → (0, 4); In then Accommodate → (2, 2); In then Fight → (−1, 1).</p>
<ol><li><b>Last node</b> $h_2$ (after In). $P(h_2)$ = Incumbent, $A(h_2)$ = {Accommodate, Fight}. Its payoffs are 2 and 1. So $a^*(h_2)$ = Accommodate and $v(h_2) = (2, 2)$.</li>
<li><b>First node</b> $h_1$ (the root). $P(h_1)$ = Entrant, $A(h_1)$ = {In, Out}. In leads to $v(h_2) = (2, 2)$, so the Entrant gets 2. Out gives 0. So $a^*(h_1)$ = In.</li></ol>
<p>The backward-induction solution is <b>(In, Accommodate)</b> with payoffs (2, 2).</p>
<p><b>A three-stage example.</b> A developer (D) can Build a mall or Wait (Wait → (1, 3, 0) for D, the town council T and a store chain S). If D builds, T chooses Approve or Reject (Reject → (−1, 2, 0)). If T approves, S chooses to Rent space or Skip: Rent → (4, 5, 2), Skip → (−2, 1, 0).</p>
<table class="tbl"><tr><th>Step</th><th>Node and mover</th><th>Compare</th><th>Choice and value</th></tr>
<tr><td>1</td><td>After Approve, S moves</td><td>Rent 2 vs Skip 0</td><td>Rent, $v = (4, 5, 2)$</td></tr>
<tr><td>2</td><td>After Build, T moves</td><td>Approve 5 vs Reject 2</td><td>Approve, $v = (4, 5, 2)$</td></tr>
<tr><td>3</td><td>Root, D moves</td><td>Build 4 vs Wait 1</td><td>Build</td></tr></table>
<p>The prediction is Build, Approve, Rent. Now change one number: if the chain earns −1 from renting (a weak market), then at step 1 it picks Skip ($0 &gt; -1$), so approving gives the council only 1, it Rejects ($2 &gt; 1$), and the developer gets −1 from building and so Waits. <b>One payoff at the end changed every choice before it.</b></p>
`;

/* ---------- m6l3: Credible threats and subgame perfection ---------- */
ADDS.m6l3 = R`
<h3>The formula, step by step</h3>
<p>$$s^* \text{ is a subgame perfect equilibrium} \iff s^*\big|_{\Gamma'} \text{ is a Nash equilibrium of every subgame } \Gamma'$$</p>
<ul><li>$s^*$ is a full plan for every player: what each does at <b>every</b> node, even nodes that are never reached.</li>
<li>A <b>subgame</b> $\Gamma'$ is a piece of the tree that starts at one node and contains everything after it. (It may not cut through an information set; see Module 15.) The whole game also counts as a subgame.</li>
<li>$s^*\big|_{\Gamma'}$ means "the part of the plan that applies inside $\Gamma'$".</li>
<li>$\iff$ means "if and only if": the two statements are always both true or both false.</li></ul>
<p><b>Apply it to the entry game.</b> The game has two subgames: the whole game, and the small subgame after In, where only the Incumbent moves.</p>
<table class="tbl"><tr><th>Candidate plan</th><th>Nash in the whole game?</th><th>Nash in the subgame after In?</th><th>SPE?</th></tr>
<tr><td>(Out, Fight)</td><td>Yes: entering would give −1 &lt; 0</td><td>No: Fight gives 1, but Accommodate gives 2</td><td>No</td></tr>
<tr><td>(In, Accommodate)</td><td>Yes: 2 &gt; 0 for the Entrant</td><td>Yes: 2 &gt; 1</td><td>Yes</td></tr></table>
<p>The test throws out (Out, Fight) because its threat fails inside the subgame that is never reached.</p>
<p><b>How much commitment makes the threat credible?</b> Suppose the Incumbent signs a contract that costs it a penalty $c$ if it ever accommodates. Accommodating now pays $2 - c$. Fighting is credible when</p>
<p>$$1 &gt; 2 - c \quad\Longleftrightarrow\quad c &gt; 1.$$</p>
<p>With $c = 1.5$: Accommodate pays 0.5, Fight pays 1, so the Incumbent would really fight. The Entrant expects −1 from entering and stays out. The Incumbent gets 4 instead of 2.</p>
<p>Is the contract worth it? It raises the Incumbent's payoff from 2 to 4, a gain of 2. So paying up to 2 payoff units to set up such a commitment is worthwhile, and the penalty itself is never paid because entry never happens.</p>
<p class="key">The subgame test is a checklist: list every subgame, and in each one ask, "Would anyone change their plan here?" If yes in even one subgame, the plan is not subgame perfect.</p>
`;

/* ---------- m8l3: Axelrod tournament ---------- */
ADDS.m8l3 = R`
<h3>The formula, step by step</h3>
<p>$$\text{Score}_i = \sum_{j} \sum_{t=1}^{n} u_i\big(a_i^t, a_j^t\big)$$</p>
<ul><li>$i$ is the strategy we are scoring; $j$ runs over every opponent it meets.</li>
<li>$t = 1, \dots, n$ counts the rounds of each match.</li>
<li>$a_i^t$ and $a_j^t$ are the moves (C or D) in round $t$.</li>
<li>$u_i$ is the one-round payoff. Axelrod used $T = 5$ (defect on a cooperator), $R = 3$ (both cooperate), $P = 1$ (both defect) and $S = 0$ (cooperate against a defector).</li>
<li>The inner sum adds up one match. The outer sum adds the matches together.</li></ul>
<p><b>Mini tournament 1: Tit-for-Tat, Always Cooperate, Always Defect, 5 rounds.</b></p>
<table class="tbl"><tr><th>Match</th><th>Moves</th><th>Score of the first</th><th>Score of the second</th></tr>
<tr><td>TFT vs AllD</td><td>TFT: C D D D D; AllD: D D D D D</td><td>0 + 1 + 1 + 1 + 1 = 4</td><td>5 + 1 + 1 + 1 + 1 = 9</td></tr>
<tr><td>TFT vs AllC</td><td>C every round for both</td><td>5 × 3 = 15</td><td>15</td></tr>
<tr><td>AllD vs AllC</td><td>D against C every round</td><td>5 × 5 = 25</td><td>0</td></tr></table>
<p>Totals: TFT = 4 + 15 = <b>19</b>, AllD = 9 + 25 = <b>34</b>, AllC = 15 + 0 = <b>15</b>. Always Defect wins! When there are "suckers" to exploit, nastiness pays.</p>
<p><b>Mini tournament 2: Tit-for-Tat, Grim Trigger, Always Defect, 5 rounds.</b></p>
<table class="tbl"><tr><th>Match</th><th>First</th><th>Second</th></tr>
<tr><td>TFT vs Grim</td><td>15</td><td>15</td></tr>
<tr><td>TFT vs AllD</td><td>4</td><td>9</td></tr>
<tr><td>Grim vs AllD</td><td>4</td><td>9</td></tr></table>
<p>Totals: TFT = 19, Grim = 19, AllD = 18. Now the reciprocators win, because they reward each other and limit their losses to the defector.</p>
<p><b>Longer matches.</b> Repeat tournament 2 with $n = 200$ rounds. TFT vs Grim gives each $200 \times 3 = 600$. TFT vs AllD gives TFT $0 + 199 \times 1 = 199$ and AllD $5 + 199 = 204$. So TFT = 799, Grim = 799 and AllD = 408. The longer the relationship, the bigger the reward for cooperating.</p>
<p class="key">The score formula shows why no strategy is "best" on its own: $\text{Score}_i$ depends on who else is in the tournament ($j$) and how long the matches last ($n$). Tit-for-Tat wins when the field has many strategies that are willing to cooperate.</p>
<p class="tip">To compare tournaments of different sizes, divide by the number of rounds played: the average per round is $\text{Score}_i / (\text{number of opponents} \times n)$. In tournament 2 with $n = 200$, TFT averages $799/400 \approx 2.0$.</p>
`;

/* ---------- a3l2: Stable matching ---------- */
ADDS.a3l2 = R`
<h3>The formula, step by step</h3>
<p>A matching $\mu$ pairs each applicant with a company. It is <b>unstable</b> if there is a <b>blocking pair</b>: an applicant $a$ and a company $c$ such that</p>
<p>$$a \succ_c \mu(c) \quad\text{and}\quad c \succ_a \mu(a)$$</p>
<ul><li>$\mu(a)$ is the company $a$ is matched with; $\mu(c)$ is the applicant $c$ is matched with.</li>
<li>$x \succ_c y$ means "company $c$ prefers $x$ to $y$". The small letter under $\succ$ says whose preference it is.</li>
<li>In words: $a$ and $c$ both like each other more than their current partners, so they would leave and pair up.</li>
<li>A matching is <b>stable</b> when no blocking pair exists.</li></ul>
<p><b>Example.</b> Three applicants (A, B, C) and three companies (X, Y, Z), one job each.</p>
<table class="tbl"><tr><th>Applicant</th><th>Ranking</th><th>Company</th><th>Ranking</th></tr>
<tr><td>A</td><td>X ≻ Y ≻ Z</td><td>X</td><td>B ≻ A ≻ C</td></tr>
<tr><td>B</td><td>X ≻ Z ≻ Y</td><td>Y</td><td>A ≻ C ≻ B</td></tr>
<tr><td>C</td><td>Y ≻ X ≻ Z</td><td>Z</td><td>A ≻ B ≻ C</td></tr></table>
<p><b>Test a matching.</b> Take $\mu$: A–X, B–Y, C–Z. Check the pair (B, X): B prefers X to her partner Y ($X \succ_B Y$), and X prefers B to its partner A ($B \succ_X A$). Both conditions hold, so (B, X) is a blocking pair and this matching is unstable.</p>
<p><b>Run deferred acceptance (applicants propose).</b></p>
<table class="tbl"><tr><th>Round</th><th>Proposals</th><th>What companies hold</th><th>Rejected</th></tr>
<tr><td>1</td><td>A→X, B→X, C→Y</td><td>X holds B (B ≻ A); Y holds C</td><td>A</td></tr>
<tr><td>2</td><td>A→Y</td><td>Y holds A (A ≻ C)</td><td>C</td></tr>
<tr><td>3</td><td>C→X</td><td>X keeps B (B ≻ C)</td><td>C</td></tr>
<tr><td>4</td><td>C→Z</td><td>Z holds C</td><td>none</td></tr></table>
<p>Result: <b>A–Y, B–X, C–Z.</b> Check every possible blocking pair:</p>
<ul><li>B already has her first choice, so she blocks with no one.</li>
<li>A would prefer X, but X prefers its partner B to A. No block.</li>
<li>C would prefer Y or X. Y prefers its partner A to C, and X prefers B to C. No block.</li></ul>
<p>No blocking pair exists, so the matching is stable, exactly as the theorem promises.</p>
`;

/* ---------- a3l4: Games on networks ---------- */
ADDS.a3l4 = R`
<h3>The formula, step by step</h3>
<p>$$u_i = u_i\big(a_i,\ \{a_j\}_{j \in N(i)}\big)$$</p>
<ul><li>$a_i$ is player $i$'s action, such as hours of study or effort.</li>
<li>$N(i)$ is the set of $i$'s <b>neighbours</b>: the people $i$ is directly linked to.</li>
<li>$\{a_j\}_{j \in N(i)}$ is the list of the neighbours' actions. Only neighbours matter, not the whole population.</li></ul>
<p><b>A concrete version.</b> A common model used in research (Ballester, Calvó-Armengol &amp; Zenou 2006) is</p>
<p>$$u_i = a_i - \tfrac12 a_i^2 + \beta\, a_i \sum_{j \in N(i)} a_j$$</p>
<p>The first two terms say effort has a benefit that grows more slowly than its cost. The last term is the network effect. If $\beta &gt; 0$, neighbours' effort makes yours more valuable (<b>complements</b>). If $\beta &lt; 0$, it replaces yours (<b>substitutes</b>).</p>
<p><b>Best response.</b> Set the derivative with respect to $a_i$ to zero: $1 - a_i + \beta \sum_{j \in N(i)} a_j = 0$, so</p>
<p>$$a_i^* = 1 + \beta \sum_{j \in N(i)} a_j.$$</p>
<p><b>Example: three students in a line</b>, 1 — 2 — 3. Student 2 is in the middle. Let the ends play $x$ and the middle play $y$.</p>
<p><b>Complements</b>, $\beta = 0.2$: $x = 1 + 0.2y$ and $y = 1 + 0.2(x + x) = 1 + 0.4x$. Substitute: $x = 1 + 0.2(1 + 0.4x) = 1.2 + 0.08x$, so $0.92x = 1.2$, $x \approx 1.30$ and $y = 1 + 0.4(1.30) \approx 1.52$.</p>
<p><b>Substitutes</b>, $\beta = -0.2$: $x = 1 - 0.2y$ and $y = 1 - 0.4x$. Then $x = 1 - 0.2 + 0.08x$, so $x \approx 0.87$ and $y \approx 0.65$.</p>
<table class="tbl"><tr><th>Case</th><th>End students ($x$)</th><th>Middle student ($y$)</th><th>Without a network ($\beta=0$)</th></tr>
<tr><td>Complements ($\beta = 0.2$)</td><td>1.30</td><td>1.52</td><td>1</td></tr>
<tr><td>Substitutes ($\beta = -0.2$)</td><td>0.87</td><td>0.65</td><td>1</td></tr></table>
<p class="key">With complements, the most connected student works hardest. With substitutes, the most connected student free-rides the most. The same network gives opposite results depending on the sign of $\beta$.</p>
<p class="tip">This model only has a sensible equilibrium when $\beta$ is small enough compared with how connected the network is. (Technically, $|\beta|$ times the largest eigenvalue of the network's link matrix must be below 1. For the line of three, that eigenvalue is $\sqrt2 \approx 1.41$, and $0.2 \times 1.41 = 0.28 &lt; 1$.)</p>
`;
