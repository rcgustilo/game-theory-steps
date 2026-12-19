/* Game Theory Steps — second worked example for every lesson, part 3 (Level 3 and the capstone). */
var EX2 = window.EX2 || {};
window.EX2 = EX2;

EX2.a1l1 = { t: "A coin flip makes Battle of the Sexes fair", b: R`<table class="payoff"><tr><th>Ana \ Ben</th><th>Mall</th><th>Park</th></tr>
<tr><th>Mall</th><td>(3, 2)</td><td>(0, 0)</td></tr>
<tr><th>Park</th><td>(0, 0)</td><td>(2, 3)</td></tr></table>
<p>Without communication, the mixed equilibrium gives each friend only 1.2 (Module 4). Now they agree: "Flip a coin. Heads, we meet at the Mall; tails, at the Park."</p>
<ul><li>If heads, Ana expects Ben at the Mall: going there gives 3, the Park gives 0. She obeys. Ben gets 2 at the Mall, 0 at the Park: he obeys.</li>
<li>If tails, the same reasoning holds for the Park.</li></ul>
<p>Expected payoffs: Ana $\frac12(3) + \frac12(2) = 2.5$; Ben $\frac12(2) + \frac12(3) = 2.5$. This is a correlated equilibrium using a <b>public</b> signal. It is fair, and both get more than double the mixed-equilibrium payoff. Taking turns ("your choice this week, mine next week") works the same way.</p>` };

EX2.a1l2 = { t: "Voting for your least favourite: an equilibrium that trembles remove", b: R`<p>Three voters choose between candidates A and B by majority. All three prefer A (payoff 1 if A wins, 0 if B wins).</p>
<p>Odd fact: "everyone votes for B" is a Nash equilibrium. B wins 3–0. If one voter switches to A, B still wins 2–1, so no single voter can change the result, and nobody gains by switching.</p>
<p><b>Add trembles.</b> Suppose each voter, by mistake, votes the other way with a small probability $\varepsilon = 0.01$. Now your vote matters whenever the other two split 1–1, which happens with a small but positive probability. In that case voting A gives 1 and voting B gives 0. Voting A is never worse and sometimes better, so it is a strict best response once mistakes are possible.</p>
<p>So "all vote B" is <b>not</b> trembling-hand perfect, while "all vote A" is. The refinement throws away the absurd equilibrium that used a weakly dominated strategy (voting against your own preference).</p>` };

EX2.a1l3 = { t: "Counting equilibria in the Stag Hunt: an odd number", b: R`<table class="payoff"><tr><th></th><th>Stag</th><th>Hare</th></tr>
<tr><th>Stag</th><td>(10, 10)</td><td>(0, 6)</td></tr>
<tr><th>Hare</th><td>(6, 0)</td><td>(6, 6)</td></tr></table>
<p>Let $q$ be the chance the other hunts Stag. Stag gives $10q$; Hare gives 6. So the best response is Hare if $q &lt; 0.6$, Stag if $q &gt; 0.6$, and either if $q = 0.6$.</p>
<p>Draw both players' best-response curves on the unit square. They cross at three points:</p>
<ul><li>(0, 0): both hunt Hare.</li>
<li>(1, 1): both hunt Stag.</li>
<li>(0.6, 0.6): the mixed equilibrium, where each hunts Stag 60% of the time.</li></ul>
<p>Three equilibria, an odd number, as Wilson's theorem predicts for typical games. Each crossing is a fixed point of the best-response map $\sigma^* \in BR(\sigma^*)$.</p>` };

EX2.a1l4 = { t: "Finding which strategies are used in a 2×3 zero-sum game", b: R`<p>Row's payoffs (Column wants them small):</p>
<table class="payoff"><tr><th></th><th>L</th><th>C</th><th>R</th></tr>
<tr><th>T</th><td>4</td><td>1</td><td>3</td></tr>
<tr><th>B</th><td>0</td><td>3</td><td>0</td></tr></table>
<p>If Row plays T with probability $p$, each column gives Row: L: $4p$; C: $p + 3(1 - p) = 3 - 2p$; R: $3p$.</p>
<p>Column picks the smallest line, so Row looks for the $p$ that makes the <b>lowest</b> line as high as possible. For small $p$, R ($3p$) is lowest; for large $p$, C ($3 - 2p$) is lowest. They cross where $3p = 3 - 2p$, so $p^* = 0.6$ and the value is $v = 1.8$. At $p = 0.6$, L gives $2.4 &gt; 1.8$, so Column never uses L.</p>
<p>The <b>support</b> (the strategies used) is {T, B} for Row and {C, R} for Column. Now make Row indifferent with Column's mix $q$ on C: T gives $q + 3(1 - q) = 3 - 2q$, B gives $3q$. Equal when $q = 0.6$. Check: $3 - 1.2 = 1.8$. ✔</p>
<p>Computer methods (support enumeration, Lemke–Howson, linear programming) automate exactly this: guess which strategies are used, solve the indifference equations, then check that unused strategies are not better.</p>` };

EX2.a2l1 = { t: "Matching Pennies drawn as a tree", b: R`<p>A simultaneous game can be drawn as a tree with an <b>information set</b>. Player 1 picks Heads or Tails. Player 2 then moves, but cannot see player 1's choice. Draw a dashed line around player 2's two nodes: they are one information set.</p>
<ul><li>Without the dashed line, player 2 would see the choice and could plan separately for each node: $2^2 = 4$ strategies (always match, always mismatch, always H, always T). Player 2 would win every time.</li>
<li>With the dashed line, player 2 must choose the <b>same</b> action at both nodes, because she cannot tell them apart: only 2 strategies, H or T.</li></ul>
<p>So strategies are counted per information set, not per node: $|S_i| = m^{(\text{number of information sets})}$. The tree with the dashed line is exactly the simultaneous Matching Pennies game, with its mixed equilibrium of 50/50.</p>` };

EX2.a2l2 = { t: "A pooling equilibrium and its off-path belief", b: R`<p>A job applicant is Strong (probability 0.6) or Weak (0.4). Both can wear a Suit or come Casual. The employer hires when the chance of Strong is at least 0.5. Being hired is worth 10 to either type; a suit costs 1.</p>
<p><b>Candidate equilibrium:</b> both types wear a Suit (they "pool").</p>
<ul><li><b>On the path:</b> seeing a Suit tells the employer nothing new, so by Bayes' rule the belief stays at the prior: $\Pr(\text{Strong} \mid \text{Suit}) = 0.6 \ge 0.5$. Hire. Each type gets $10 - 1 = 9$.</li>
<li><b>Off the path:</b> nobody comes Casual, so Bayes' rule says nothing. PBE lets us choose a belief, but it must support the plan. Suppose the employer believes a Casual applicant is Strong with probability 0.3. Then Casual is not hired and gets 0.</li>
<li><b>Check:</b> Suit (9) beats Casual (0) for both types, so neither deviates. ✔</li></ul>
<p>If instead the off-path belief were 0.8, a Casual applicant would be hired and save the suit (10 &gt; 9), and the pooling plan would break. In a PBE, beliefs off the path are free, but they still have to be written down and checked.</p>` };

EX2.a2l3 = { t: "How often should a weak incumbent fight?", b: R`<p>An incumbent is Tough (always fights entry) with probability 0.2, or Weak. A new entrant gets +1 if the incumbent accommodates and −1 if it fights. So an entrant enters only if the chance of a fight is below 0.5.</p>
<p>Today the chance of a fight comes mostly from the Tough type. A Weak incumbent would like future entrants to think it might be Tough. Suppose a Weak incumbent fights the first entrant with probability $\beta$. After seeing a fight, the next entrant updates:</p>
<p>$$\Pr(\text{Tough} \mid \text{fight}) = \frac{0.2}{0.2 + 0.8\beta}$$</p>
<p>To push this belief up to 0.5 (enough to scare the next entrant): $0.2 = 0.5(0.2 + 0.8\beta)$, so $0.2 = 0.1 + 0.4\beta$ and $\beta = 0.25$.</p>
<p>So a Weak incumbent that fights one time in four looks Tough enough after a fight to keep the next entrant out. Bluffing at the right frequency builds a reputation, the idea behind the Kreps–Wilson–Milgrom–Roberts models.</p>` };

EX2.a2l4 = { t: "How much can a biased advisor tell you?", b: R`<p>A sales manager (receiver) chooses a stock level equal to her best guess of demand $\theta$, a number equally likely anywhere from 0 to 1. A sales rep (sender) knows $\theta$ but wants the stock to be higher by a bias $b = 0.1$. Talk is free and cannot be checked.</p>
<p>Crawford and Sobel (1982) showed that the rep can only send a few <b>vague</b> messages. The largest number of messages $N$ satisfies $2N(N-1)b &lt; 1$:</p>
<ul><li>$N = 2$: $2 \times 2 \times 1 \times 0.1 = 0.4 &lt; 1$. ✔</li>
<li>$N = 3$: $2 \times 3 \times 2 \times 0.1 = 1.2 &gt; 1$. ✘</li></ul>
<p>So only two messages work: "Low" if $\theta &lt; 0.3$ and "High" if $\theta \ge 0.3$. (The boundary is $\frac12 - 2b = 0.3$.) The manager then stocks 0.15 after "Low" and 0.65 after "High".</p>
<p>The bigger the bias, the fewer messages are believable. With $b \ge 0.25$, even two messages fail ($2 \times 2 \times 1 \times 0.25 = 1$), and talk becomes useless.</p>` };

EX2.a3l1 = { t: "Patience is bargaining power", b: R`<p>A buyer and a seller split a ₱100,000 surplus by alternating offers. Each delay is costly: the buyer's discount factor is $\delta_B = 0.9$, the seller's $\delta_S = 0.8$ (the seller is less patient).</p>
<p>In the Rubinstein model, the first proposer's share is $x^* = \frac{1 - \delta_{\text{other}}}{1 - \delta_B\,\delta_S}$, and the deal happens immediately.</p>
<ul><li><b>Buyer offers first:</b> $x^* = \frac{1 - 0.8}{1 - 0.72} = \frac{0.2}{0.28} \approx 0.714$. Buyer ₱71,400; seller ₱28,600.</li>
<li><b>Seller offers first:</b> $x^* = \frac{1 - 0.9}{0.28} \approx 0.357$. Seller ₱35,700; buyer ₱64,300.</li></ul>
<p>Even when the seller moves first, the more patient buyer gets most of the surplus. A seller with rent to pay, or a buyer who has other options and can wait, changes the outcome as much as any argument at the table.</p>` };

EX2.a3l2 = { t: "Why lying helps in the Boston mechanism but not in deferred acceptance", b: R`<p>Three students and three schools with one seat each. Every school ranks the students S1 ≻ S2 ≻ S3. True preferences: S1: X ≻ Y ≻ Z; S2: X ≻ Y ≻ Z; S3: Y ≻ X ≻ Z.</p>
<p><b>Boston (immediate acceptance), truthful lists.</b> Round 1: X receives S1 and S2 and admits S1 for good; Y admits S3 for good. Round 2: S2 applies to Y, which is already full. Round 3: S2 goes to Z. <b>S2 ends at her last choice.</b></p>
<p><b>Boston, S2 lies</b> and lists Y first. Round 1: Y receives S2 and S3 and admits S2 (higher priority). S2 gets Y, her second choice. Lying paid off, so parents are pushed to guess and game the system.</p>
<p><b>Deferred acceptance, truthful lists.</b> Round 1: X holds S1 (rejects S2); Y holds S3. Round 2: S2 applies to Y, which prefers S2 and drops S3. Round 3: S3 tries X, which keeps S1. Round 4: S3 goes to Z. Result: S1–X, S2–Y, S3–Z. S2 gets Y <b>without lying</b>, because holding offers is only temporary.</p>
<p>This is why Boston replaced its old mechanism with deferred acceptance in 2005.</p>` };

EX2.a3l3 = { t: "Equilibrium traffic, the social optimum and the potential", b: R`<p>200 drivers go from home to work. Route A takes $20 + 0.1\,n_A$ minutes, where $n_A$ is the number of cars on it. Route B always takes 30 minutes.</p>
<p><b>Equilibrium:</b> drivers switch until times are equal: $20 + 0.1\,n_A = 30$, so $n_A = 100$. Everyone takes 30 minutes; total time $= 200 \times 30 = 6{,}000$.</p>
<p><b>Social optimum:</b> minimize total time $n_A(20 + 0.1 n_A) + 30(200 - n_A)$. The derivative is $20 + 0.2\,n_A - 30 = 0$, so $n_A = 50$. Total time $= 50 \times 25 + 150 \times 30 = 5{,}750$.</p>
<p>Price of anarchy $= 6000 / 5750 \approx 1.04$. Each driver on A ignores the delay he adds for the others.</p>
<p><b>The potential.</b> This is a potential game with $\Phi = \sum_{k=1}^{n_A}(20 + 0.1k) + 30\,n_B$. When one driver switches routes, $\Phi$ changes by exactly the change in his own travel time. So the equilibrium is where $\Phi$ is smallest, and simple "switch if it helps you" behaviour always settles down.</p>` };

EX2.a3l4 = { t: "Finding the key player", b: R`<p>Use the line of three students from the lecture with complements, $\beta = 0.2$: efforts were about 1.30 (ends) and 1.52 (middle), a total of about 4.13.</p>
<p><b>Remove the middle student.</b> The two ends are now isolated, so each plays $a = 1$. Total effort: 2.</p>
<p><b>Remove an end student.</b> The remaining two form a pair: $x = 1 + 0.2x$, so $x = 1.25$ each. Total effort: 2.5.</p>
<table class="tbl"><tr><th>Who leaves</th><th>Total effort after</th><th>Loss</th></tr>
<tr><td>Middle student</td><td>2.0</td><td>2.13</td></tr>
<tr><td>An end student</td><td>2.5</td><td>1.63</td></tr></table>
<p>The middle student is the <b>key player</b>: losing her costs the group the most. To support a study group, a teacher who can help only one student should help the most connected one.</p>` };

EX2.m13l1 = { t: "Co-funding a new flight route: a stag hunt between destinations", b: R`<p>Two island destinations can each pay ₱20M toward promoting a new international flight route. The airline launches the route only if both pay. If it launches, each destination gains ₱50M in tourist spending. A destination that does not pay can instead spend its ₱20M on local promotion that brings back ₱30M.</p>
<p>Net gains (in ₱M): fund and the route launches: $50 - 20 = 30$. Fund alone: the money is wasted, $-20$. Go local: $30 - 20 = 10$.</p>
<table class="payoff"><tr><th></th><th>Fund route</th><th>Go local</th></tr>
<tr><th>Fund route</th><td>(30, 30)</td><td>(−20, 10)</td></tr>
<tr><th>Go local</th><td>(10, −20)</td><td>(10, 10)</td></tr></table>
<p>Both (Fund, Fund) and (Local, Local) are equilibria: it is a stag hunt, not a Prisoner's Dilemma. Funding is worth it if you believe the other funds with probability $q$ where $30q - 20(1 - q) &gt; 10$, so $50q &gt; 30$ and $q &gt; 0.6$. Each destination needs more than 60% confidence in the other. A signed agreement, or a national tourism agency that coordinates the funding, can supply that confidence.</p>` };

EX2.m13l2 = { t: "How much peer evaluation stops free-riding?", b: R`<p>Four students share one group grade. Working hard costs a student 3 points of effort. Each hard worker adds 8 points to the group score, and the group score is shared, so each member gets $8/4 = 2$ from any one person's work.</p>
<p>Your own work gives you 2 but costs 3, so free-riding is dominant, even though each hard worker adds 8 to the group in total (a Prisoner's Dilemma with four players).</p>
<p><b>Add peer evaluation.</b> A share of the grade now depends on teammates' ratings, which give an extra bonus $B$ to students who worked. Working pays when</p>
<p>$$2 + B \ge 3 \quad\Longleftrightarrow\quad B \ge 1.$$</p>
<p>So the peer bonus must be worth at least 1 point to each hard worker. If teammates rate honestly and the bonus is 1.5, working becomes dominant and the group earns 32 instead of 0. The danger is that peers may rate each other generously anyway; tying ratings to evidence (logs, drafts) keeps them honest.</p>` };

EX2.m13l3 = { t: "A sensitivity check for your model", b: R`<p>Reviewers often ask: "Does your result depend on the exact numbers?" Answer with a <b>threshold analysis</b>. Suppose your model of two water-refilling stations is a Prisoner's Dilemma with $R = 8$, $P = 5$, $S = 2$, and an uncertain temptation $T$.</p>
<ul><li>Defecting is dominant when $T &gt; R$, so when $T &gt; 8$.</li>
<li>If $T &lt; 8$, the game becomes a stag hunt (cooperation is also an equilibrium).</li>
<li>With repetition, cooperation is sustainable when $\delta \ge \frac{T - 8}{T - 5}$.</li></ul>
<table class="tbl"><tr><th>$T$</th><th>One-shot prediction</th><th>Needed $\delta$ for cooperation</th></tr>
<tr><td>7</td><td>Two equilibria (stag hunt)</td><td>Not needed</td></tr>
<tr><td>9</td><td>Both defect</td><td>$1/4 = 0.25$</td></tr>
<tr><td>11</td><td>Both defect</td><td>$3/6 = 0.50$</td></tr>
<tr><td>14</td><td>Both defect</td><td>$6/9 \approx 0.67$</td></tr></table>
<p>Reporting a table like this shows readers which conclusions are robust and which depend on a parameter you estimated. In a paper, place it right after your main result.</p>` };

EX2.m13l4 = { t: "Pick the tool: new situations", b: R`<table class="tbl"><tr><th>Situation</th><th>Tool</th><th>Module</th></tr>
<tr><td>Residents deciding whether to join a coastal clean-up</td><td>Public goods game</td><td>13</td></tr>
<tr><td>Two food trucks choosing where to park along a beach</td><td>Hotelling location model</td><td>13</td></tr>
<tr><td>A company paying a sales agent whose effort it cannot see</td><td>Principal–agent (moral hazard)</td><td>13</td></tr>
<tr><td>Two trading bots that keep adjusting prices and never settle</td><td>Learning dynamics, cycles and chaos</td><td>17</td></tr>
<tr><td>Predicting what real students write in a guessing game</td><td>Level-k thinking</td><td>18</td></tr>
<tr><td>Choosing a voting rule for a club election</td><td>Social choice (Condorcet, Borda, Arrow)</td><td>18</td></tr>
<tr><td>Bidding for an oil field whose value is the same for all bidders</td><td>Common values and the winner's curse</td><td>18</td></tr></table>
<p>The habit to build: before calculating anything, name the type of game. The right tool follows from the type.</p>` };
