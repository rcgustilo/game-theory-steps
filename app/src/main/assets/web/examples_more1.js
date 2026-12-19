/* Game Theory Steps — second worked example for every lesson, part 1 (modules 1–6).
   Each entry is added after the lesson's first worked example (see course.js). */
var EX2 = window.EX2 || {};
window.EX2 = EX2;

EX2.m1l1 = { t: "Is it a game? Four quick checks", b: R`<p>A situation is a game when (1) there are at least two decision makers, (2) each has choices, and (3) each person's result depends on the others' choices too. Test four cases:</p>
<table class="tbl"><tr><th>Situation</th><th>Players</th><th>Does my result depend on others?</th><th>Game?</th></tr>
<tr><td>Choosing a shirt for yourself</td><td>1</td><td>No</td><td>No, a decision</td></tr>
<tr><td>Two jeepney drivers picking a route to the same terminal</td><td>2</td><td>Yes: fewer passengers if both take the same route</td><td>Yes</td></tr>
<tr><td>Betting on tomorrow's weather</td><td>1 (nature is not a player with goals)</td><td>No</td><td>No, a decision under risk</td></tr>
<tr><td>Bidding for a used laptop on Facebook Marketplace</td><td>All the bidders</td><td>Yes: who wins and the price depend on all bids</td><td>Yes</td></tr></table>
<p>For the jeepney drivers, list the parts of the game: <b>players</b> (the two drivers), <b>strategies</b> (Route A or Route B), and <b>payoffs</b> (daily earnings, for example ₱1,800 each if they split routes and ₱1,200 each if they crowd one route).</p>` };

EX2.m1l2 = { t: "Building a payoff matrix from a story", b: R`<p>Two classmates, Ana and Ben, each decide whether to <b>Study</b> or <b>Party</b> the night before a curved exam. A grade point is worth 1. Studying costs 1 point of fun.</p>
<ul><li>If both study, both get grade 3, minus 1 for effort: payoff 2 each.</li>
<li>If only one studies, the studier gets grade 4 (curve helps), minus 1: payoff 3. The other gets grade 1: payoff 1.</li>
<li>If both party, both get grade 2.5 (the curve lifts both) and no effort: payoff 2.5 each.</li></ul>
<table class="payoff"><tr><th>Ana \ Ben</th><th>Study</th><th>Party</th></tr>
<tr><th>Study</th><td>(2, 2)</td><td>(3, 1)</td></tr>
<tr><th>Party</th><td>(1, 3)</td><td>(2.5, 2.5)</td></tr></table>
<p><b>How to read it:</b> the cell (3, 1) means Ana studies and Ben parties: Ana gets 3 (first number, row player) and Ben gets 1 (second number, column player). Always write the row player's payoff first.</p>
<p>Quick check: four cells for a 2×2 game, eight numbers in total, each one coming from a line of the story.</p>` };

EX2.m1l2b = { t: "Turning money and time into payoffs", b: R`<p>A food cart owner chooses where to park: <b>Campus</b> or <b>Office park</b>. Her payoff is daily profit = sales − costs.</p>
<table class="tbl"><tr><th>Item</th><th>Campus</th><th>Office park</th></tr>
<tr><td>Customers per day (alone)</td><td>120</td><td>90</td></tr>
<tr><td>Profit per customer</td><td>₱25</td><td>₱40</td></tr>
<tr><td>Parking fee</td><td>₱300</td><td>₱500</td></tr></table>
<p>Alone at Campus: $120 \times 25 - 300 = 2700$. Alone at the office park: $90 \times 40 - 500 = 3100$.</p>
<p>If a rival cart parks at the same spot, each gets half the customers: Campus $60 \times 25 - 300 = 1200$; office park $45 \times 40 - 500 = 1300$.</p>
<table class="payoff"><tr><th>You \ Rival</th><th>Campus</th><th>Office</th></tr>
<tr><th>Campus</th><td>(1200, 1200)</td><td>(2700, 3100)</td></tr>
<tr><th>Office</th><td>(3100, 2700)</td><td>(1300, 1300)</td></tr></table>
<p>To keep numbers small, divide by 100: (12, 12), (27, 31), (31, 27), (13, 13). Dividing every payoff by the same positive number never changes anyone's best choice.</p>` };

EX2.m1l3 = { t: "How many levels of “I know that you know”?", b: R`<p>A teacher offers a bonus: each of 30 students writes a whole number from 0 to 100. Whoever is closest to <b>half</b> the class average wins.</p>
<ul><li><b>Level 0:</b> a student who picks at random averages about 50.</li>
<li><b>Level 1:</b> "Others average 50, so I pick half: 25."</li>
<li><b>Level 2:</b> "Others think like level 1 and pick 25, so I pick 12.5, about 13."</li>
<li><b>Level 3:</b> about 6. <b>Level 4:</b> about 3. And so on.</li></ul>
<p>With full common knowledge of rationality, the reasoning never stops, and the only answer that survives is <b>0</b>: half of 0 is 0, so nobody wants to change.</p>
<p>In real classes, winning numbers are often around 10–15, because most people reason only one to three levels. The lesson: knowing what is rational is not the same as knowing what others will do. You must also judge how deeply others think.</p>` };

EX2.m1l4 = { t: "Simultaneous or sequential? Perfect or imperfect information?", b: R`<table class="tbl"><tr><th>Situation</th><th>Timing</th><th>Information</th><th>Zero-sum?</th></tr>
<tr><td>Chess</td><td>Sequential</td><td>Perfect (you see every move)</td><td>Yes (one wins, one loses)</td></tr>
<tr><td>Sealed-bid tender for a government project</td><td>Simultaneous (bids are secret)</td><td>Imperfect, and incomplete (you do not know rivals' costs)</td><td>No</td></tr>
<tr><td>Poker</td><td>Sequential</td><td>Imperfect (cards are hidden)</td><td>Yes, among the players</td></tr>
<tr><td>Two neighbours deciding whether to fix a shared fence</td><td>Simultaneous</td><td>Complete</td><td>No (both can gain)</td></tr>
<tr><td>Salary negotiation with offers and counteroffers</td><td>Sequential</td><td>Incomplete (each hides their limit)</td><td>No (a deal can help both)</td></tr></table>
<p><b>Tip:</b> "simultaneous" does not need the same clock time. It only means no one sees the others' choices before making their own. A sealed bid sent on Monday and one sent on Friday are still simultaneous.</p>` };

EX2.m2l1 = { t: "A dominant strategy in pricing", b: R`<p>Two milk tea shops choose a price, ₱90 or ₱110. Profits per day (in ₱100s):</p>
<table class="payoff"><tr><th>Shop 1 \ Shop 2</th><th>₱90</th><th>₱110</th></tr>
<tr><th>₱90</th><td>(30, 30)</td><td>(45, 20)</td></tr>
<tr><th>₱110</th><td>(20, 45)</td><td>(40, 40)</td></tr></table>
<p><b>Check Shop 1, column by column.</b></p>
<ul><li>If Shop 2 charges ₱90: ₱90 gives 30, ₱110 gives 20. So ₱90 is better.</li>
<li>If Shop 2 charges ₱110: ₱90 gives 45, ₱110 gives 40. So ₱90 is better.</li></ul>
<p>₱90 is better in <b>every</b> column, so it is a <b>strictly dominant strategy</b> for Shop 1. By symmetry, it is also dominant for Shop 2. Both charge ₱90 and earn 30, even though both charging ₱110 would give 40 each.</p>` };

EX2.m2l2 = { t: "Checking the Prisoner's Dilemma conditions", b: R`<p>A game is a Prisoner's Dilemma when the four payoffs satisfy $T &gt; R &gt; P &gt; S$ and $2R &gt; T + S$:</p>
<ul><li>$T$ (temptation): you defect, the other cooperates.</li>
<li>$R$ (reward): both cooperate.</li>
<li>$P$ (punishment): both defect.</li>
<li>$S$ (sucker): you cooperate, the other defects.</li></ul>
<p><b>Two farmers sharing an irrigation canal.</b> Each can take a <b>Fair</b> share of water or take <b>Extra</b>. Harvest values (in ₱1,000s): both fair 8 each; one takes extra 10, the other 3; both take extra 5 each.</p>
<p>So $T = 10$, $R = 8$, $P = 5$, $S = 3$.</p>
<ul><li>$10 &gt; 8 &gt; 5 &gt; 3$. ✔</li>
<li>$2R = 16$ and $T + S = 13$, so $16 &gt; 13$. ✔ (Taking turns exploiting each other is worse than steady cooperation.)</li></ul>
<p>Both conditions hold, so this is a Prisoner's Dilemma: taking extra is dominant, but both end up with 5 instead of 8.</p>` };

EX2.m2l3 = { t: "Elimination in a 3×2 game", b: R`<table class="payoff"><tr><th></th><th>Left</th><th>Right</th></tr>
<tr><th>Top</th><td>(2, 4)</td><td>(5, 1)</td></tr>
<tr><th>Middle</th><td>(3, 2)</td><td>(6, 3)</td></tr>
<tr><th>Bottom</th><td>(1, 5)</td><td>(4, 0)</td></tr></table>
<ol><li><b>Row player.</b> Middle (3, 6) beats Top (2, 5) in both columns, and beats Bottom (1, 4) in both columns. Remove Top and Bottom.</li>
<li><b>Column player</b>, with only Middle left: Left gives 2 and Right gives 3. Remove Left.</li></ol>
<p>Answer: <b>(Middle, Right)</b> with payoffs (6, 3).</p>
<p>Notice: in the full game, the column player had no dominant strategy (Left is better against Top and Bottom, Right is better against Middle). Left only became bad after the column player used the fact that the row player is rational.</p>` };

EX2.m2l4 = { t: "Weak dominance can remove an equilibrium", b: R`<table class="payoff"><tr><th></th><th>Left</th><th>Right</th></tr>
<tr><th>Up</th><td>(3, 3)</td><td>(0, 3)</td></tr>
<tr><th>Down</th><td>(3, 0)</td><td>(1, 1)</td></tr></table>
<p><b>Row:</b> Down gives (3, 1) and Up gives (3, 0). Down is never worse and sometimes better: Down <b>weakly</b> dominates Up. <b>Column:</b> Right gives (3, 1) and Left gives (3, 0): Right weakly dominates Left.</p>
<p>Deleting weakly dominated strategies leaves <b>(Down, Right)</b> with payoffs (1, 1).</p>
<p>But <b>(Up, Left)</b> with (3, 3) is also a Nash equilibrium: if Column plays Left, Up gives 3 and Down gives 3, so Row has no reason to switch; the same holds for Column. Weak dominance threw away the equilibrium that is best for both players.</p>
<p class="tip">Lesson: strict dominance never removes a Nash equilibrium. Weak dominance can.</p>` };

EX2.m3l1 = { t: "Best responses in a 3×3 game", b: R`<table class="payoff"><tr><th></th><th>L</th><th>C</th><th>R</th></tr>
<tr><th>T</th><td>(<u>5</u>, 1)</td><td>(2, <u>4</u>)</td><td>(1, 2)</td></tr>
<tr><th>M</th><td>(3, 2)</td><td>(<u>4</u>, <u>5</u>)</td><td>(2, 3)</td></tr>
<tr><th>B</th><td>(1, <u>6</u>)</td><td>(3, 2)</td><td>(<u>4</u>, 4)</td></tr></table>
<p><b>Method:</b> for each column, underline the row player's highest first number. For each row, underline the column player's highest second number.</p>
<ul><li>Row's best responses: to L → T (5); to C → M (4); to R → B (4).</li>
<li>Column's best responses: to T → C (4); to M → C (5); to B → L (6).</li></ul>
<p>Only the cell (M, C) has both numbers underlined, so it is the Nash equilibrium, with payoffs (4, 5).</p>` };

EX2.m3l2 = { t: "A game with two equilibria", b: R`<p>Two friends choose where to meet without phones: <b>Mall</b> or <b>Park</b>. Ana prefers the mall, Ben prefers the park, but both mostly want to be together.</p>
<table class="payoff"><tr><th>Ana \ Ben</th><th>Mall</th><th>Park</th></tr>
<tr><th>Mall</th><td>(3, 2)</td><td>(0, 0)</td></tr>
<tr><th>Park</th><td>(0, 0)</td><td>(2, 3)</td></tr></table>
<p><b>Test each cell:</b></p>
<ul><li>(Mall, Mall): Ana switching gives 0 &lt; 3; Ben switching gives 0 &lt; 2. Nobody switches: <b>equilibrium</b>.</li>
<li>(Park, Park): Ana switching gives 0 &lt; 2; Ben switching gives 0 &lt; 3. <b>Equilibrium</b>.</li>
<li>(Mall, Park) and (Park, Mall): either friend gains by switching to join the other. Not equilibria.</li></ul>
<p>This is the "Battle of the Sexes". It has two pure equilibria (and one mixed one, Module 4). The game alone cannot say which will happen; habits, a phone message or a fair rule (like taking turns) decide.</p>` };

EX2.m3l3 = { t: "Stag hunt: safe or ambitious?", b: R`<p>Two fishermen can go out together for a big catch (<b>Deep</b>) or fish alone near shore (<b>Shore</b>). Deep needs both boats.</p>
<table class="payoff"><tr><th></th><th>Deep</th><th>Shore</th></tr>
<tr><th>Deep</th><td>(10, 10)</td><td>(0, 6)</td></tr>
<tr><th>Shore</th><td>(6, 0)</td><td>(6, 6)</td></tr></table>
<p>Both (Deep, Deep) and (Shore, Shore) are equilibria. Deep is better for both (<b>payoff dominant</b>), but Shore is safer (<b>risk dominant</b>).</p>
<p><b>How sure must you be?</b> If you think the other goes Deep with probability $p$, Deep gives $10p$ and Shore gives 6. Deep is worth it when $10p &gt; 6$, that is $p &gt; 0.6$. You need more than 60% confidence in your partner. Trust, reputation and communication push people over that line.</p>` };

EX2.m3l4 = { t: "Measuring the price of anarchy", b: R`<p>The <b>price of anarchy</b> compares the best possible total payoff with the total at the worst equilibrium:</p>
<p>$$\text{PoA} = \frac{\text{best total payoff}}{\text{total at the worst equilibrium}}$$</p>
<p>In the irrigation Prisoner's Dilemma (T = 10, R = 8, P = 5, S = 3): the best total is 8 + 8 = 16 (both fair). The only equilibrium is both take extra: 5 + 5 = 10.</p>
<p>$$\text{PoA} = \frac{16}{10} = 1.6$$</p>
<p>Selfish play wastes 6 of the 16 units (37.5%). A PoA of 1 means equilibrium is already efficient; larger numbers mean more waste. Policies like water schedules, fines or cooperatives aim to bring the PoA closer to 1.</p>` };

EX2.m4l1 = { t: "Why a goalkeeper must not be predictable", b: R`<p>A penalty taker scores 90% of the time if the keeper dives the wrong way, and 40% if the keeper guesses right.</p>
<ul><li>If the keeper <b>always</b> dives left, the taker always kicks right and scores 90%.</li>
<li>If the keeper always dives right, the taker kicks left: again 90%.</li>
<li>If the keeper dives 50/50, then whatever the taker does, the scoring chance is $0.5(90) + 0.5(40) = 65\%$.</li></ul>
<p>Mixing cuts the taker's scoring rate from 90% to 65%. Randomizing is not about being confused; it is about <b>denying information</b> to an opponent who would exploit any pattern.</p>` };

EX2.m4l2 = { t: "Expected payoff of a sari-sari store stocking choice", b: R`<p>A store owner stocks extra ice. If the day is hot (probability 0.6) she earns ₱900; if it is cool (0.4) she earns only ₱200 because ice melts.</p>
<p>$$E = 0.6 \times 900 + 0.4 \times 200 = 540 + 80 = ₱620$$</p>
<p>If she does not stock extra, she earns ₱400 either way: $E = 400$.</p>
<p>Since $620 &gt; 400$, stocking is better on average. Expected payoff is the long-run average per day if the same situation happens many times. It does not promise ₱620 on any single day.</p>
<p><b>Inside a game:</b> if a rival opens a stall with probability $q = 0.3$, cutting your profit to ₱250 on the hot days, the expected payoff of stocking becomes $0.6[0.7(900) + 0.3(250)] + 0.4(200) = 0.6(705) + 80 = ₱503$.</p>` };

EX2.m4l3 = { t: "Mixed equilibrium in Battle of the Sexes", b: R`<table class="payoff"><tr><th>Ana \ Ben</th><th>Mall</th><th>Park</th></tr>
<tr><th>Mall</th><td>(3, 2)</td><td>(0, 0)</td></tr>
<tr><th>Park</th><td>(0, 0)</td><td>(2, 3)</td></tr></table>
<p><b>Ben's mix makes Ana indifferent.</b> Let Ben go to the Mall with probability $q$. Ana's Mall: $3q$. Ana's Park: $2(1-q)$. Set equal: $3q = 2 - 2q$, so $q = 2/5 = 0.4$.</p>
<p><b>Ana's mix makes Ben indifferent.</b> Let Ana go to the Mall with probability $p$. Ben's Mall: $2p$. Ben's Park: $3(1-p)$. Set equal: $2p = 3 - 3p$, so $p = 3/5 = 0.6$.</p>
<p>Each person goes to their <b>favourite</b> place more often (Ana mall 60%, Ben park 60%). They meet with probability $0.6 \times 0.4 + 0.4 \times 0.6 = 0.48$, and each expects only $3 \times 0.4 = 1.2$, less than either pure equilibrium. Mixing here is a costly failure to coordinate.</p>` };

EX2.m4l4 = { t: "Rock–Paper–Scissors has only a mixed equilibrium", b: R`<p>Win = 1, lose = −1, tie = 0. Suppose your opponent plays Rock, Paper, Scissors with probabilities $r$, $p$, $s$.</p>
<ul><li>Your Rock earns $0 \cdot r - 1 \cdot p + 1 \cdot s = s - p$.</li>
<li>Your Paper earns $r - s$.</li>
<li>Your Scissors earns $p - r$.</li></ul>
<p>For you to be willing to mix all three, these must be equal: $s - p = r - s = p - r$. Their sum is always 0, so each must equal 0: $r = p = s = 1/3$.</p>
<p>No pure equilibrium exists (every pure choice is beaten by another), yet Nash's theorem guarantees an equilibrium. Here it is: everyone plays each move with probability 1/3, and the expected payoff is 0.</p>` };

EX2.m5l1 = { t: "Constant-sum is the same as zero-sum", b: R`<p>Two TV stations split 100 rating points in the 8 pm slot. Station A shows a <b>Drama</b> or <b>News</b>; Station B shows a <b>Game show</b> or <b>Movie</b>. A's share:</p>
<table class="payoff"><tr><th>A \ B</th><th>Game show</th><th>Movie</th></tr>
<tr><th>Drama</th><td>55</td><td>40</td></tr>
<tr><th>News</th><td>60</td><td>45</td></tr></table>
<p>B's share is 100 minus A's, so the payoffs always add to 100 (constant-sum). Subtract 50 from each player's payoff and the sum becomes 0 without changing any best choice. So we can treat it as zero-sum and write only A's payoffs.</p>
<p>News beats Drama in both columns (60 &gt; 55, 45 &gt; 40). B wants A's number small: Movie gives A less in both rows. Result: (News, Movie), A gets 45 points and B gets 55.</p>` };

EX2.m5l2 = { t: "Maximin for a cautious investor", b: R`<p>An investor (row) faces the market (column, treated as an opponent). Returns in %:</p>
<table class="payoff"><tr><th></th><th>Boom</th><th>Normal</th><th>Slump</th><th>Row minimum</th></tr>
<tr><th>Stocks</th><td>12</td><td>6</td><td>−8</td><td>−8</td></tr>
<tr><th>Bonds</th><td>5</td><td>4</td><td>2</td><td><b>2</b></td></tr>
<tr><th>Mix</th><td>8</td><td>5</td><td>−2</td><td>−2</td></tr></table>
<p>Maximin: take the worst case of each row, then choose the best of these: $\max\{-8, 2, -2\} = 2$. The cautious choice is <b>Bonds</b>, which guarantees at least 2%.</p>
<p>Maximin is right when the other side really is an opponent (zero-sum). Against a market that is not trying to hurt you, it can be too pessimistic; there, expected returns with probabilities (Module 4) may be more sensible.</p>` };

EX2.m5l3 = { t: "A game with no saddle point", b: R`<table class="payoff"><tr><th></th><th>C1</th><th>C2</th><th>Row min</th></tr>
<tr><th>R1</th><td>4</td><td>1</td><td>1</td></tr>
<tr><th>R2</th><td>2</td><td>3</td><td><b>2</b></td></tr>
<tr><th>Column max</th><td>4</td><td><b>3</b></td><td></td></tr></table>
<p>Maximin (row's guarantee) = $\max\{1, 2\} = 2$. Minimax (column's cap) = $\min\{4, 3\} = 3$.</p>
<p>Since $2 \ne 3$, there is <b>no saddle point</b> and no pure solution. The value lies between 2 and 3, and both players must mix (next lesson). Using the 2×2 formula with $a = 4$, $b = 1$, $c = 2$, $d = 3$: $v = \frac{ad - bc}{a - b - c + d} = \frac{12 - 2}{4} = 2.5$, which is indeed between 2 and 3.</p>` };

EX2.m5l4 = { t: "Solving a 2×2 game: a striker and a keeper", b: R`<p>Striker's scoring chance (%): rows are the striker's kick, columns the keeper's dive.</p>
<table class="payoff"><tr><th></th><th>Dive Left</th><th>Dive Right</th></tr>
<tr><th>Kick Left</th><td>$a = 50$</td><td>$b = 90$</td></tr>
<tr><th>Kick Right</th><td>$c = 85$</td><td>$d = 60$</td></tr></table>
<p>No saddle point (row minima 50, 60; column maxima 85, 90). Use the formulas with $a - b - c + d = 50 - 90 - 85 + 60 = -65$:</p>
<ul><li>Striker kicks Left with $p^* = \frac{d - c}{a - b - c + d} = \frac{60 - 85}{-65} = \frac{25}{65} \approx 0.385$.</li>
<li>Keeper dives Left with $q^* = \frac{d - b}{a - b - c + d} = \frac{60 - 90}{-65} = \frac{30}{65} \approx 0.462$.</li>
<li>Value $v = \frac{ad - bc}{a - b - c + d} = \frac{3000 - 7650}{-65} = \frac{4650}{65} \approx 71.5\%$.</li></ul>
<p><b>Check:</b> if the keeper dives Left 46.2%, Kick Left scores $0.462(50) + 0.538(90) \approx 71.5$ and Kick Right scores $0.462(85) + 0.538(60) \approx 71.5$. Equal, as the indifference principle requires.</p>` };

EX2.m6l1 = { t: "Counting strategies in a tree", b: R`<p>A strategy is a <b>complete plan</b>: it says what you would do at every node where you move, even nodes that may never be reached.</p>
<p><b>Example.</b> A seller first sets a price (High or Low). A buyer sees the price and then Buys or Walks away.</p>
<ul><li>The seller has 1 node with 2 actions: $2^1 = 2$ strategies (High, Low).</li>
<li>The buyer has 2 nodes (after High, after Low), each with 2 actions: $2^2 = 4$ strategies.</li></ul>
<table class="tbl"><tr><th>Buyer strategy</th><th>If High</th><th>If Low</th></tr>
<tr><td>1</td><td>Buy</td><td>Buy</td></tr><tr><td>2</td><td>Buy</td><td>Walk</td></tr>
<tr><td>3</td><td>Walk</td><td>Buy</td></tr><tr><td>4</td><td>Walk</td><td>Walk</td></tr></table>
<p>This matches the formula $|S_i| = m^k$ with $m = 2$ actions and $k = 2$ nodes. So the tree becomes a 2×4 payoff matrix if we want to write it in normal form.</p>` };

EX2.m6l2 = { t: "Backward induction in a three-step negotiation", b: R`<p>A buyer and seller share a ₱1,000 surplus. The seller offers first; if the buyer rejects, the buyer makes a counteroffer; if that is rejected, the deal collapses and both get 0. Each delay shrinks the surplus by ₱200 (time is costly).</p>
<ol><li><b>Last offer (buyer, surplus ₱800):</b> the seller gets 0 by rejecting, so she accepts any amount ≥ 0. The buyer offers her ₱0 and keeps ₱800.</li>
<li><b>First offer (seller, surplus ₱1,000):</b> the buyer knows rejecting gives him ₱800. So he accepts any offer of at least ₱800. The seller offers exactly ₱800 and keeps ₱200.</li></ol>
<p>Prediction: deal at once, seller ₱200, buyer ₱800. The power lies with whoever makes the <b>last</b> offer. With more rounds the split moves toward 50/50, the idea behind the Rubinstein model (Module 16).</p>` };

EX2.m6l3 = { t: "An empty threat in a landlord–tenant dispute", b: R`<p>A tenant can <b>Pay</b> rent on time or <b>Delay</b> a month. If he delays, the landlord can <b>Evict</b> or <b>Tolerate</b>. Payoffs (tenant, landlord): Pay → (0, 10); Delay then Tolerate → (3, 8); Delay then Evict → (−5, 2) (eviction costs the landlord legal fees and an empty unit).</p>
<ul><li>The landlord says "Delay and I evict." If believed, the tenant pays: (Pay, Evict) is a Nash equilibrium.</li>
<li>Backward induction: after Delay, Tolerate (8) beats Evict (2). So the threat is empty. The tenant delays: SPE is (Delay, Tolerate) with (3, 8).</li></ul>
<p><b>Making it credible:</b> a lease clause that the landlord must pay a broker ₱7 (payoff units) unless he enforces late-payment rules makes Tolerate worth $8 - 7 = 1 &lt; 2$. Now eviction is credible, the tenant pays, and the landlord gets 10.</p>` };

EX2.m6l4 = { t: "Backward induction in a ₱100 ultimatum game", b: R`<p>The proposer offers $x$ pesos out of ₱100 (in whole pesos). The responder accepts (gets $x$, proposer gets $100 - x$) or rejects (both get 0).</p>
<ul><li><b>Responder:</b> accepting $x \ge 1$ beats 0, so a purely money-driven responder accepts any positive offer (and is indifferent at 0).</li>
<li><b>Proposer:</b> knowing this, offers ₱1 and keeps ₱99.</li></ul>
<p>Subgame perfect prediction: (₱99, ₱1). In experiments, the most common offer is ₱40–₱50, and offers below ₱20 are rejected about half the time.</p>
<p><b>Adding fairness to payoffs:</b> suppose the responder's payoff is $x - 0.5 \times \max(0, (100 - x) - x)$, a penalty for being treated unfairly. Accepting $x$ is better than rejecting (0) when $x - 0.5(100 - 2x) \ge 0$, so $2x \ge 50$, $x \ge 25$. The proposer then offers ₱25. A small change in what people care about changes the prediction a lot.</p>` };
