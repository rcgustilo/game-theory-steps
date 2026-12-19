/* Game Theory Steps — second worked example for every lesson, part 2 (modules 7–12). */
var EX2 = window.EX2 || {};
window.EX2 = EX2;

EX2.m7l1 = { t: "Cournot with different costs", b: R`<p>Demand is $P = 100 - Q$ with $Q = q_1 + q_2$. Firm 1's cost is ₱10 per unit; firm 2's cost is ₱20.</p>
<p><b>Best responses.</b> Firm 1's profit is $(100 - q_1 - q_2 - 10)\,q_1$. Setting the derivative to zero gives $q_1 = \frac{90 - q_2}{2}$. In the same way $q_2 = \frac{80 - q_1}{2}$.</p>
<p><b>Solve.</b> Substitute: $q_1 = \frac{90 - (80 - q_1)/2}{2} = 25 + \frac{q_1}{4}$, so $\frac34 q_1 = 25$ and $q_1 \approx 33.3$. Then $q_2 = \frac{80 - 33.3}{2} \approx 23.3$.</p>
<p>A shortcut formula: $q_i^* = \frac{a - 2c_i + c_j}{3}$. Check: $q_1 = \frac{100 - 20 + 20}{3} = 33.3$ and $q_2 = \frac{100 - 40 + 10}{3} = 23.3$. ✔</p>
<table class="tbl"><tr><th></th><th>Output</th><th>Price</th><th>Profit</th></tr>
<tr><td>Firm 1 (cost 10)</td><td>33.3</td><td rowspan="2">$100 - 56.7 = 43.3$</td><td>$(43.3 - 10)(33.3) \approx 1{,}111$</td></tr>
<tr><td>Firm 2 (cost 20)</td><td>23.3</td><td>$(43.3 - 20)(23.3) \approx 544$</td></tr></table>
<p>The cheaper firm produces more and earns about twice as much. Lowering your own cost is a strategic move: it also pushes your rival to produce less.</p>` };

EX2.m7l2 = { t: "Bertrand with different costs", b: R`<p>Two hardware stores sell the same cement. Store 1's cost is ₱250 a bag; store 2's cost is ₱270. Demand is $D(p) = 1000 - 2p$ bags per week. Buyers go to the cheaper store.</p>
<ul><li>Store 2 will never price below ₱270 (it would lose money on each bag).</li>
<li>Store 1 can price just under ₱270, say ₱269, and take the whole market.</li></ul>
<p>Store 1 sells $1000 - 2(269) = 462$ bags and earns $(269 - 250) \times 462 = ₱8{,}778$ a week. Store 2 sells nothing.</p>
<p>Compare with equal costs (both ₱250): price falls to ₱250 and both earn zero. A cost advantage of ₱20 turns into a profit of about ₱8,800. In Bertrand competition, even a small cost edge is very valuable.</p>
<p class="tip">Real stores escape the "zero profit" trap through differences in location, service or brand, and through limited capacity (one store cannot serve everyone).</p>` };

EX2.m7l3 = { t: "Leader, follower and Cournot side by side", b: R`<p>Use $P = 100 - Q$ and cost ₱10 for both firms, so $a - c = 90$.</p>
<ul><li>The follower's best response is $q_F = \frac{90 - q_L}{2}$.</li>
<li>The leader plugs this into its profit: $(90 - q_L - \frac{90 - q_L}{2})\,q_L = \frac{90 - q_L}{2}\,q_L$, which is largest at $q_L = 45$.</li>
<li>Then $q_F = \frac{90 - 45}{2} = 22.5$.</li></ul>
<table class="tbl"><tr><th></th><th>Cournot (simultaneous)</th><th>Stackelberg (leader moves first)</th></tr>
<tr><td>Outputs</td><td>30 and 30</td><td>Leader 45, follower 22.5</td></tr>
<tr><td>Price</td><td>$100 - 60 = 40$</td><td>$100 - 67.5 = 32.5$</td></tr>
<tr><td>Profits</td><td>900 each</td><td>Leader $22.5 \times 45 = 1{,}012.5$; follower $22.5 \times 22.5 = 506.25$</td></tr></table>
<p>Moving first (and committing) helps the leader, hurts the follower, and lowers the price for buyers. Commitment matters: if the leader could quietly change its output later, the advantage would disappear.</p>` };

EX2.m7l4 = { t: "How patient must cartel members be?", b: R`<p>Same market: $P = 100 - Q$, cost ₱10, two firms.</p>
<ul><li><b>Cartel (R):</b> produce the monopoly total 45, so 22.5 each. Price 55. Profit each $45 \times 22.5 = 1{,}012.5$.</li>
<li><b>Cheat (T):</b> if your partner makes 22.5, your best response is $\frac{90 - 22.5}{2} = 33.75$. Price $100 - 56.25 = 43.75$. Profit $33.75 \times 33.75 \approx 1{,}139$.</li>
<li><b>Punishment (P):</b> go back to Cournot forever: 900 each.</li></ul>
<p>With grim trigger, the cartel holds if</p>
<p>$$\delta \ge \frac{T - R}{T - P} = \frac{1139 - 1012.5}{1139 - 900} = \frac{126.5}{239} \approx 0.53.$$</p>
<p>So the firms must value next period's profit at least 53% as much as today's. Cartels are more stable when firms meet often, prices are easy to watch, and there are few firms. With more firms, each cheater's gain is larger and the required $\delta$ rises, which is one reason competition authorities watch markets with only two or three sellers closely.</p>` };

EX2.m8l1 = { t: "Cooperation is possible when the stage game has two equilibria", b: R`<p>When the one-shot game has a single equilibrium, finite repetition unravels to defection in every round. But if the stage game has <b>two</b> equilibria, the last round can be used as a reward or a punishment. Take this game played twice:</p>
<table class="payoff"><tr><th></th><th>C</th><th>D</th><th>P</th></tr>
<tr><th>C</th><td>(4, 4)</td><td>(0, 5)</td><td>(0, 0)</td></tr>
<tr><th>D</th><td>(5, 0)</td><td>(1, 1)</td><td>(0, 0)</td></tr>
<tr><th>P</th><td>(0, 0)</td><td>(0, 0)</td><td>(3, 3)</td></tr></table>
<p>(D, D) with 1 each and (P, P) with 3 each are both equilibria of one round. (C, C) is not: each would switch to D for 5.</p>
<p><b>Plan:</b> play C in round 1. In round 2, play P if both played C, otherwise play D.</p>
<ul><li>Round 2 is always an equilibrium of the stage game, so no one deviates there.</li>
<li>Round 1: deviating to D gains $5 - 4 = 1$ now but turns round 2 from 3 into 1, a loss of 2. Since $1 &lt; 2$, nobody deviates.</li></ul>
<p>Total: $4 + 3 = 7$ each, instead of $1 + 1 = 2$. The threat to switch to the "bad" equilibrium keeps cooperation alive (Benoît and Krishna, 1985).</p>` };

EX2.m8l2 = { t: "A supplier relationship that might end", b: R`<p>A restaurant and its vegetable supplier deal weekly. Each week there is an 80% chance the relationship continues, so $\delta = 0.8$. Payoffs: $T = 7$ (cheat once), $R = 5$ (both honest), $P = 2$ (both cheat).</p>
<p><b>Grim trigger threshold:</b> $\delta \ge \frac{T - R}{T - P} = \frac{7 - 5}{7 - 2} = 0.4$. Since $0.8 \ge 0.4$, honesty can last.</p>
<p><b>Check with totals.</b> Honest forever: $5 + 5(0.8) + 5(0.8)^2 + \dots = \frac{5}{1 - 0.8} = 25$.</p>
<p>Cheat now, then punished forever: $7 + 2(0.8) + 2(0.8)^2 + \dots = 7 + \frac{0.8 \times 2}{1 - 0.8} = 7 + 8 = 15$.</p>
<p>Since $25 &gt; 15$, cheating does not pay. If the chance of continuing dropped to 30% ($\delta = 0.3$), honesty would give $\frac{5}{0.7} \approx 7.1$ and cheating $7 + \frac{0.6}{0.7} \approx 7.9$: cheating would win. Relationships that feel temporary are harder to keep honest.</p>` };

EX2.m8l3 = { t: "One mistake: Tit-for-Tat versus Pavlov", b: R`<p>Two players use the same strategy. In round 3, player A presses D by mistake.</p>
<table class="tbl"><tr><th>Round</th><th>TFT vs TFT</th><th>Pavlov vs Pavlov</th></tr>
<tr><td>1</td><td>C C</td><td>C C</td></tr>
<tr><td>2</td><td>C C</td><td>C C</td></tr>
<tr><td>3</td><td><b>D</b> C (mistake)</td><td><b>D</b> C (mistake)</td></tr>
<tr><td>4</td><td>C D (B copies A's D)</td><td>D D (A won, stays; B lost, shifts)</td></tr>
<tr><td>5</td><td>D C</td><td>C C (both lost, both shift)</td></tr>
<tr><td>6</td><td>C D</td><td>C C</td></tr>
<tr><td>…</td><td>keeps alternating</td><td>cooperation restored</td></tr></table>
<p>With TFT, the echo never ends on its own: each player averages $(5 + 0)/2 = 2.5$ per round instead of 3. With Pavlov (win-stay, lose-shift, where a "win" is getting 3 or 5), one bad round of (1, 1) repairs everything.</p>` };

EX2.m8l4 = { t: "Which payoffs can the folk theorem support?", b: R`<p>Prisoner's Dilemma with $T = 5$, $R = 3$, $P = 1$, $S = 0$. Each player can always guarantee 1 by defecting, so the <b>minmax</b> payoff is 1.</p>
<p>The folk theorem says that, with patient enough players, any average payoff pair that is (a) <b>feasible</b> (a mix of the outcomes (3, 3), (5, 0), (0, 5), (1, 1)) and (b) gives <b>each player more than 1</b> can be sustained.</p>
<table class="tbl"><tr><th>Payoff pair</th><th>Feasible?</th><th>Each above 1?</th><th>Sustainable?</th></tr>
<tr><td>(3, 3)</td><td>Yes: always (C, C)</td><td>Yes</td><td>Yes</td></tr>
<tr><td>(3.5, 2.25)</td><td>Yes: (D, C) one round in four, (C, C) otherwise: $\frac{5 + 3 + 3 + 3}{4} = 3.5$ and $\frac{0 + 3 + 3 + 3}{4} = 2.25$</td><td>Yes</td><td>Yes</td></tr>
<tr><td>(2, 0.5)</td><td>Yes</td><td>No: player 2 gets less than 1</td><td>No: player 2 would just defect</td></tr>
<tr><td>(4, 2)</td><td>No: on the edge from (5, 0) to (3, 3), $u_1 = 4$ allows at most $u_2 = 1.5$</td><td>—</td><td>No</td></tr></table>
<p>So repeated play can support unequal deals as well as equal ones. The theorem tells us what is possible, not which deal people will pick; that is decided by bargaining, fairness norms or history.</p>` };

EX2.m9l1 = { t: "Updating a belief after one late delivery", b: R`<p>You believe a new supplier is reliable with probability 0.7. A reliable supplier delivers late 10% of the time; an unreliable one 60% of the time. The first delivery is late. How likely is it now that the supplier is reliable?</p>
<p>$$\Pr(\text{reliable} \mid \text{late}) = \frac{\Pr(\text{late} \mid \text{reliable})\Pr(\text{reliable})}{\Pr(\text{late})}$$</p>
<ul><li>Top: $0.1 \times 0.7 = 0.07$.</li>
<li>Bottom: $\Pr(\text{late}) = 0.1 \times 0.7 + 0.6 \times 0.3 = 0.07 + 0.18 = 0.25$.</li></ul>
<p>$$\Pr(\text{reliable} \mid \text{late}) = \frac{0.07}{0.25} = 0.28$$</p>
<p>One late delivery drops your belief from 70% to 28%, because lateness is six times more common among unreliable suppliers. If the next delivery is on time, update again using 0.28 as the new starting belief: $\frac{0.9 \times 0.28}{0.9 \times 0.28 + 0.4 \times 0.72} = \frac{0.252}{0.540} \approx 0.47$.</p>` };

EX2.m9l2 = { t: "Cournot when a rival's cost is secret", b: R`<p>Demand $P = 100 - Q$. Firm 1's cost is 10 and everyone knows it. Firm 2's cost is either 20 (high) or 0 (low), each with probability 1/2; only firm 2 knows which.</p>
<p>A Bayesian Nash equilibrium gives a quantity for firm 1 and a quantity for <b>each type</b> of firm 2:</p>
<ul><li>High type: $q_2^H = \frac{80 - q_1}{2}$. Low type: $q_2^L = \frac{100 - q_1}{2}$.</li>
<li>Firm 1 responds to the <b>expected</b> rival output: $q_1 = \frac{90 - E[q_2]}{2}$, where $E[q_2] = \frac12 q_2^H + \frac12 q_2^L = \frac{90 - q_1}{2}$.</li></ul>
<p>So $q_1 = \frac{90 - (90 - q_1)/2}{2} = 22.5 + \frac{q_1}{4}$, giving $q_1 = 30$. Then $q_2^H = \frac{80 - 30}{2} = 25$ and $q_2^L = \frac{100 - 30}{2} = 35$.</p>
<p>Check: $E[q_2] = \frac{25 + 35}{2} = 30$, and firm 1's best response to 30 is $\frac{90 - 30}{2} = 30$. ✔ Each type of firm 2 best-responds to firm 1, and firm 1 best-responds to its belief about firm 2.</p>` };

EX2.m9l3 = { t: "How much education separates the types?", b: R`<p>Workers are High (productivity 2) or Low (productivity 1), in ₱100,000 per year. Getting $e$ units of education costs a Low worker $e$ and a High worker $e/2$ (it is easier for them). Employers pay 2 to anyone with at least $e^*$ and 1 to everyone else.</p>
<ul><li><b>Low workers must not want to copy:</b> $1 - 0 \ge 2 - e^*$, so $e^* \ge 1$.</li>
<li><b>High workers must want to signal:</b> $2 - \frac{e^*}{2} \ge 1$, so $e^* \le 2$.</li></ul>
<p>Any standard between 1 and 2 separates the types. The cheapest one, $e^* = 1$, costs High workers $0.5$, that is ₱50,000 a year of effort, just to prove who they are, even if the education adds no skill at all.</p>
<p>This is why signals work only when they are <b>more costly for the low type</b>. If education cost everyone the same, Low workers would copy and the signal would carry no information.</p>` };

EX2.m9l4 = { t: "A menu of internet plans as screening", b: R`<p>An internet provider has two kinds of customers, equally common: <b>Light</b> users (value a Basic plan at ₱500 and a Premium plan at ₱600) and <b>Heavy</b> users (Basic ₱600, Premium ₱1,000). It cannot tell who is who. Its cost is about the same for both plans.</p>
<ul><li>Price Basic at ₱500, so Light users still buy it.</li>
<li>Heavy users must prefer Premium: $1000 - p_P \ge 600 - 500 = 100$, so $p_P \le 900$.</li></ul>
<p>Menu: <b>Basic ₱500, Premium ₱900</b>. Revenue per pair of customers: ₱1,400.</p>
<table class="tbl"><tr><th>Option</th><th>Who buys</th><th>Revenue per 2 customers</th></tr>
<tr><td>Premium only at ₱1,000</td><td>Heavy</td><td>₱1,000</td></tr>
<tr><td>Premium only at ₱600</td><td>Both</td><td>₱1,200</td></tr>
<tr><td>Menu ₱500 / ₱900</td><td>Light→Basic, Heavy→Premium</td><td><b>₱1,400</b></td></tr></table>
<p>Heavy users keep ₱100 of value (their "information rent"). Firms sometimes make the basic plan deliberately worse (slower speeds, ads) to make this separation easier.</p>` };

EX2.m10l1 = { t: "One generation of selection", b: R`<p>In a population, strategy A has fitness $f_A = 3 + 2x$ and strategy B has fitness $f_B = 4$, where $x$ is the share playing A. In the discrete replicator rule, the next share is</p>
<p>$$x' = \frac{x\, f_A}{\bar f}, \qquad \bar f = x f_A + (1 - x) f_B.$$</p>
<table class="tbl"><tr><th>Start $x$</th><th>$f_A$</th><th>$\bar f$</th><th>Next $x'$</th><th>Direction</th></tr>
<tr><td>0.3</td><td>3.6</td><td>$0.3(3.6) + 0.7(4) = 3.88$</td><td>$1.08 / 3.88 \approx 0.28$</td><td>A shrinks</td></tr>
<tr><td>0.5</td><td>4.0</td><td>4.0</td><td>0.5</td><td>No change</td></tr>
<tr><td>0.7</td><td>4.4</td><td>$0.7(4.4) + 0.3(4) = 4.28$</td><td>$3.08 / 4.28 \approx 0.72$</td><td>A grows</td></tr></table>
<p>A grows exactly when it does better than average ($f_A &gt; \bar f$), which here means $x &gt; 0.5$. The mixed point 0.5 is a rest point, but it is unstable: a small push either way sends the population to all-A or all-B.</p>` };

EX2.m10l2 = { t: "When fighting is cheap, Hawks take over", b: R`<p>Hawk–Dove payoffs: Hawk vs Hawk $\frac{V - C}{2}$, Hawk vs Dove $V$, Dove vs Hawk 0, Dove vs Dove $\frac{V}{2}$.</p>
<p><b>Case 1: $V = 4$, $C = 10$.</b> Hawk fitness: $x(-3) + (1 - x)(4) = 4 - 7x$. Dove fitness: $2(1 - x) = 2 - 2x$. Equal when $4 - 7x = 2 - 2x$, so $x^* = 0.4 = V/C$. ✔</p>
<p><b>Case 2: $V = 10$, $C = 4$</b> (fights cost less than the prize). Hawk: $3x + 10(1 - x) = 10 - 7x$. Dove: $5(1 - x) = 5 - 5x$. The difference is $5 - 2x &gt; 0$ for every $x$ between 0 and 1. Hawks always do better, so the population becomes all Hawks.</p>
<p>The formula $x^* = V/C$ only applies when $V &lt; C$. When the prize is worth more than the injury, everyone fights, as in Prisoner's Dilemma logic.</p>` };

EX2.m10l3 = { t: "Driving on the left or right", b: R`<p>Drivers meet head-on and both keep Left or both keep Right (payoff 1 each) or mismatch (0).</p>
<p><b>Is "everyone drives Left" an ESS?</b> A mutant who drives Right meets Left drivers and gets 0, less than the 1 that Left drivers get against each other. Since $u(L, L) = 1 &gt; u(R, L) = 0$, Left is an ESS. By the same argument, so is Right.</p>
<p><b>Is the 50/50 mix $\sigma$ an ESS?</b> Against $\sigma$, every strategy earns 0.5, so the first condition ties: $u(L, \sigma) = u(\sigma, \sigma) = 0.5$. Then we need the second condition: $\sigma$ must do better against the mutant than the mutant does against itself. But $u(\sigma, L) = 0.5$ while $u(L, L) = 1$. The mutant does better, so the 50/50 mix is <b>not</b> an ESS.</p>
<p>Societies settle on one side (the Philippines on the right, Japan on the left). Which one is history; that it is one of them is game theory.</p>` };

EX2.m10l4 = { t: "Replicator dynamics in Rock–Paper–Scissors cycle forever", b: R`<p>Win 1, lose −1, tie 0. Shares are $r$, $p$, $s$. Fitness: $f_R = s - p$, $f_P = r - s$, $f_S = p - r$, and average fitness $\bar f = 0$.</p>
<p><b>At $(r, p, s) = (0.5, 0.3, 0.2)$:</b> $f_R = -0.1$, $f_P = 0.3$, $f_S = -0.2$. The replicator equation $\dot x_i = x_i(f_i - \bar f)$ gives</p>
<ul><li>$\dot r = 0.5(-0.1) = -0.05$ (Rock falls)</li>
<li>$\dot p = 0.3(0.3) = 0.09$ (Paper rises)</li>
<li>$\dot s = 0.2(-0.2) = -0.04$ (Scissors falls)</li></ul>
<p>As Paper spreads, Scissors becomes the best reply and rises next, then Rock. The shares chase each other around $(1/3, 1/3, 1/3)$.</p>
<p><b>Why it never settles:</b> the product $r \cdot p \cdot s$ stays constant, because $\frac{d}{dt}\ln(rps) = f_R + f_P + f_S - 3\bar f = 0$. Each orbit is a closed loop. In slightly different versions of RPS, the loops spiral in or out, and with learning instead of selection the motion can even become chaotic (Module 17).</p>` };

EX2.m11l1 = { t: "Three farms buying fertilizer together", b: R`<p>Three rice farms in the same barangay can buy fertilizer in bulk. Savings (in ₱1,000s) by coalition:</p>
<table class="tbl"><tr><th>Coalition $S$</th><th>$v(S)$</th></tr>
<tr><td>Any one farm alone</td><td>0</td></tr>
<tr><td>Any two farms</td><td>6</td></tr>
<tr><td>All three</td><td>12</td></tr></table>
<p>This is the <b>characteristic function</b>: it lists what each group can secure on its own.</p>
<p><b>Superadditivity check:</b> joining never hurts. $v(\{1,2\}) = 6 \ge v(\{1\}) + v(\{2\}) = 0$, and $v(\{1,2,3\}) = 12 \ge v(\{1,2\}) + v(\{3\}) = 6$. ✔ So the grand coalition of all three should form, and the question becomes how to share the 12.</p>` };

EX2.m11l2 = { t: "A core that is full, and one that is empty", b: R`<p><b>The fertilizer farms</b> ($v$ = 0 alone, 6 for pairs, 12 for all). A split $(x_1, x_2, x_3)$ is in the core if it adds to 12 and every pair gets at least 6.</p>
<ul><li>(4, 4, 4): every pair gets 8 ≥ 6. In the core. ✔</li>
<li>(8, 2, 2): farms 2 and 3 get only 4 &lt; 6, so they would leave and save 6 together. Not in the core. ✘</li>
<li>In fact the core is every split with each farm getting at most 6.</li></ul>
<p><b>A majority game.</b> Three people split ₱1, and any two can decide alone: $v$(pair) = 1, $v$(all) = 1. Core conditions: $x_1 + x_2 \ge 1$, $x_1 + x_3 \ge 1$, $x_2 + x_3 \ge 1$. Adding these gives $2(x_1 + x_2 + x_3) \ge 3$, so the total would have to be at least 1.5. But only 1 is available. <b>The core is empty</b>: every split can be overturned by some pair, which is why majority politics is so unstable.</p>` };

EX2.m11l3 = { t: "Sharing the cost of a runway", b: R`<p>Three airlines share a runway. Small planes need a runway costing ₱3M, medium planes ₱5M, large planes ₱9M. One runway of ₱9M serves all three.</p>
<p>Split the runway into segments and share each segment equally among the airlines that use it:</p>
<table class="tbl"><tr><th>Segment</th><th>Cost</th><th>Used by</th><th>Each pays</th></tr>
<tr><td>First part (0 → 3)</td><td>3</td><td>Small, Medium, Large</td><td>1</td></tr>
<tr><td>Middle part (3 → 5)</td><td>2</td><td>Medium, Large</td><td>1</td></tr>
<tr><td>Last part (5 → 9)</td><td>4</td><td>Large</td><td>4</td></tr></table>
<p>Totals: Small ₱1M, Medium ₱2M, Large ₱6M, adding to ₱9M. This simple rule gives exactly the <b>Shapley value</b> of the cost game (Littlechild and Owen, 1973): each airline pays its average extra cost over all orders in which the airlines could arrive.</p>
<p>Check one order, Large first: Large adds 9, then Small and Medium add 0. Over the six orders, Small adds 3 in the 2 orders where it arrives first and 0 otherwise: $\frac{2 \times 3}{6} = 1$. ✔</p>` };

EX2.m11l4 = { t: "A freelancer and a client, with different bargaining power", b: R`<p>A project creates ₱50,000 of value. If talks fail, the freelancer can earn ₱10,000 elsewhere ($d_1$) and the client can get ₱15,000 of value another way ($d_2$). The gain from agreeing is $50{,}000 - 10{,}000 - 15{,}000 = 25{,}000$.</p>
<p><b>Equal power (Nash solution):</b> each gets their outside option plus half the gain. Freelancer $10{,}000 + 12{,}500 = ₱22{,}500$; client $15{,}000 + 12{,}500 = ₱27{,}500$.</p>
<p><b>Unequal power:</b> the generalized Nash solution maximizes $(u_1 - d_1)^{\alpha}(u_2 - d_2)^{1-\alpha}$ and gives player 1 the share $\alpha$ of the gain. If the freelancer has rare skills and $\alpha = 0.6$: freelancer $10{,}000 + 0.6(25{,}000) = ₱25{,}000$, client $15{,}000 + 0.4(25{,}000) = ₱25{,}000$.</p>
<p>Two ways to earn more: improve your outside option (raise $d_1$), or raise your bargaining power (patience, alternatives, information).</p>` };

EX2.m12l1 = { t: "How a reserve price raises revenue", b: R`<p>Two bidders value a painting at ₱8,000 and ₱5,000. In a second-price (or English) auction, the winner pays the second-highest bid: ₱5,000.</p>
<p>Now the seller sets a <b>reserve price</b> of ₱6,000: no sale below it. The ₱5,000 bidder drops out, and the winner pays $\max(\text{second bid}, \text{reserve}) = ₱6{,}000$.</p>
<p>The reserve has a risk: if both values had been below ₱6,000, there would be no sale at all.</p>
<p><b>On average:</b> with two bidders whose values are equally likely anywhere from 0 to 1, expected revenue is $1/3 \approx 0.333$ with no reserve and $5/12 \approx 0.417$ with the best reserve of $1/2$ (Myerson, 1981). A well-chosen reserve raises expected revenue by 25% here, even though it sometimes leaves the item unsold.</p>` };

EX2.m12l2 = { t: "eBay-style proxy bidding is a second-price auction", b: R`<p>On many online auction sites you enter your maximum, and the site bids for you just enough to stay ahead. The winner pays about the second-highest maximum (plus a small step). That is a second-price auction.</p>
<p>You value a camera at ₱10,000. Compare three maximum bids against two possible highest rival maximums $B$:</p>
<table class="tbl"><tr><th>Your max</th><th>If $B$ = ₱9,000</th><th>If $B$ = ₱11,000</th></tr>
<tr><td>₱8,000 (shade)</td><td>Lose: 0 (missed a ₱1,000 gain)</td><td>Lose: 0</td></tr>
<tr><td>₱10,000 (truth)</td><td>Win, pay 9,000: <b>+1,000</b></td><td>Lose: 0</td></tr>
<tr><td>₱12,000 (overbid)</td><td>Win, pay 9,000: +1,000</td><td>Win, pay 11,000: <b>−1,000</b></td></tr></table>
<p>Bidding your true value is never worse than any other bid, and sometimes strictly better. Last-second "sniping" exists mainly because some bidders do not follow this logic and raise their bids when they see competition.</p>` };

EX2.m12l3 = { t: "Checking revenue equivalence with numbers", b: R`<p>Two bidders, values equally likely anywhere from ₱0 to ₱100.</p>
<ul><li><b>Second-price:</b> both bid their values; the seller gets the lower value. The expected lower of two such values is $\frac{100}{3} \approx ₱33.3$.</li>
<li><b>First-price:</b> each bids half its value, $b(v) = \frac{v}{2}$ (from $b = \frac{n-1}{n}v$ with $n = 2$). The seller gets half the higher value. The expected higher value is $\frac{200}{3} \approx 66.7$, so revenue is $\approx ₱33.3$.</li></ul>
<p>Same expected revenue, as the revenue equivalence theorem predicts. But the <b>spread</b> differs: first-price revenue ranges only from 0 to 50, while second-price ranges from 0 to 100. A seller who dislikes risk may prefer the first-price format; bidders who are afraid of losing tend to bid more than $v/2$, which also favours first-price in practice.</p>` };

EX2.m12l4 = { t: "Truthful allocation of two parking slots (VCG)", b: R`<p>Three office workers want one of two reserved parking slots. Their values per month: Ana ₱900, Ben ₱600, Carlo ₱400. The VCG mechanism (Vickrey–Clarke–Groves):</p>
<ol><li>Ask everyone their value, and give the slots to the highest two: Ana and Ben.</li>
<li>Each winner pays the harm they cause to the others: the others' best total without them, minus the others' total with them.</li></ol>
<ul><li>Ana: without her, the slots go to Ben and Carlo: $600 + 400 = 1000$. With her, others get only Ben's 600. Ana pays $1000 - 600 = ₱400$.</li>
<li>Ben: without him, others get $900 + 400 = 1300$; with him, others get 900. Ben pays ₱400.</li>
<li>Carlo pays nothing.</li></ul>
<p>Both winners pay ₱400, the highest losing value. Nobody can gain by lying about their value, exactly as in a second-price auction, which is the one-item case of VCG.</p>` };
