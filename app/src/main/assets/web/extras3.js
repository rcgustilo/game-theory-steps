/* Game Theory Steps — summaries, worked examples, discussion questions and formula explanations for the
   new modules (13: more classic games; 17: learning and chaos; 18: how real people decide).
   Loaded after formulas_explained.js so it can add to FX. */
var EXTRAS = window.EXTRAS || {};
var EX2 = window.EX2 || {};
window.EX2 = EX2;

/* ---------------- Module 13: more classic games ---------------- */
EXTRAS.m14l1 = {
  plain: "When everyone shares the benefit but each pays their own cost, people are tempted to let others pay; rules, monitoring and punishment can fix this.",
  ex: [{ t: "A coastal clean-up drive", b: R`<p>Ten households each decide whether to spend a Saturday morning (worth ₱300 of their time) on a beach clean-up. Each volunteer adds ₱600 of value to the beach (tourism, health, pride), shared by all ten households.</p>
<p>Each volunteer gets back $\frac{600}{10} = ₱60$ of her own ₱300 cost. So staying home is dominant: $r/n = 2/10 = 0.2 &lt; 1$.</p>
<p>But if all ten volunteer, each household gets $10 \times 60 = ₱600$ of benefit for ₱300 of time: a net gain of ₱300 each, compared with 0 if nobody helps.</p>
<p>Barangays solve this with simple tools from Ostrom's list: a schedule everyone can see (monitoring), recognition for volunteers, and a small fee for those who skip (graduated sanctions). A ₱250 fee for skipping makes volunteering pay: staying home now costs ₱250, while volunteering costs $300 - 60 = ₱240$ net.</p>` }],
  disc: [
    { q: "Name a public good or common resource in your community that is overused or underfunded. Who free-rides, and why?", a: "Examples: a shared water source, a public park, a group chat that nobody moderates. Good answers identify the private cost of helping and the shared benefit." },
    { q: "Which of Ostrom's design principles could your example use?", a: "For instance, clear boundaries (who may use it), user-made rules, monitoring by users, small fines that grow for repeat offenders, and a simple way to settle disputes." }
  ]
};
EX2.m14l1 = { t: "How many boats are too many?", b: R`<p>Use the fishing model with $a = 100$, $b = 1$, $c = 20$. Total trips in equilibrium are $X^{NE} = \frac{n \times 80}{n + 1}$.</p>
<table class="tbl"><tr><th>Boats $n$</th><th>Total trips</th><th>Profit per trip $(80 - X)$</th><th>Total profit</th></tr>
<tr><td>1 (one owner)</td><td>40</td><td>40</td><td>1,600</td></tr>
<tr><td>2</td><td>53.3</td><td>26.7</td><td>1,422</td></tr>
<tr><td>4</td><td>64</td><td>16</td><td>1,024</td></tr>
<tr><td>9</td><td>72</td><td>8</td><td>576</td></tr>
<tr><td>19</td><td>76</td><td>4</td><td>304</td></tr></table>
<p>As more boats compete, total profit falls toward zero, even though the fish and the prices have not changed. The bay's value is competed away. A licence system that limits boats, or a cooperative that sets a total catch of 40 trips, recovers the lost value.</p>` };

EXTRAS.m14l2 = {
  plain: "Sellers and candidates who compete only by location move toward the middle of their customers or voters, which makes them look alike.",
  ex: [{ t: "Two food trucks on a 2 km beach road", b: R`<p>Customers are spread evenly along a 2 km road. Truck A is at 0.4 km and truck B at 1.4 km. The midpoint is $\frac{0.4 + 1.4}{2} = 0.9$ km, so A serves the first 0.9 km (45%) and B the remaining 1.1 km (55%).</p>
<p>A's best move is to drive toward B, stopping just before it. If A moves to 1.3 km, the midpoint becomes 1.35 km: A now serves 67.5%. B answers by moving past A toward the centre. They end up side by side at 1 km, the middle of the road, each with 50%.</p>
<p>Average walking distance for customers rises from 0.25 km (if the trucks stood at 0.5 and 1.5 km) to 0.5 km. Competition made both trucks indifferent, and customers worse off.</p>` }],
  disc: [
    { q: "Find an example of businesses that cluster together in your city. Does the Hotelling model explain it?", a: "Examples: phone shops in one mall, gas stations at the same intersection, food stalls near a school gate. Part of the reason is Hotelling logic; other reasons include customers who like to compare in one place." },
    { q: "Why might two candidates not converge to the median voter in a real election?", a: "There may be more than two candidates, more than one issue, low turnout among moderates, primaries that reward extreme positions, or candidates who care about policy and not only winning." }
  ]
};
EX2.m14l2 = { t: "Finding the median voter", b: R`<p>Seven barangays vote on where to build a health centre along a highway. Their locations (km from the town hall) are 1, 2, 2, 5, 8, 12 and 15, one vote each, and each prefers the site closest to it.</p>
<ul><li>Sorted list: 1, 2, 2, <b>5</b>, 8, 12, 15. The median is the 4th of 7: <b>5 km</b>.</li>
<li>The average is $\frac{45}{7} \approx 6.4$ km.</li></ul>
<p>Test: a site at 5 km against a rival at 6.4 km. The barangays at 1, 2, 2 and 5 are closer to 5, which wins 4–3. Against any other site, 5 km also wins a majority. So majority voting picks 5 km, the median, not the average.</p>
<p>Note that 5 km does not minimise the <b>total</b> travel of all barangays in every case; majority rule ignores how far away the outlying barangays are.</p>` };

EXTRAS.m14l3 = {
  plain: "When everyone pays to compete and only one wins, the competition can eat up most or all of the prize.",
  ex: [{ t: "Two firms lobbying for a ₱20M contract", b: R`<p>Two firms lobby for a government contract worth ₱20M in profit. Each firm's chance of winning is its share of total lobbying: $\frac{x_1}{x_1 + x_2}$ (a Tullock contest).</p>
<p>Equilibrium spending: $x^* = \frac{V}{4} = ₱5$M each. Each wins half the time and expects $10 - 5 = ₱5$M.</p>
<p>Society gets the same contract whoever wins, but ₱10M (half its value) was spent on lobbying. If three firms competed: $x^* = \frac{2 \times 20}{9} \approx ₱4.4$M each, ₱13.3M in total: two thirds of the prize wasted.</p>
<p>A transparent sealed-bid procurement auction moves this competition into lower prices for the government instead of lobbying.</p>` }],
  disc: [
    { q: "Give an example of a contest where the effort is useful, and one where it is mostly wasted.", a: "Useful: athletes training, firms racing to develop a vaccine, students studying for a scholarship. Wasted: lobbying for a permit, bribery, advertising that only shifts customers between brands." },
    { q: "Why do the war of attrition and the all-pay auction both give players zero expected payoff?", a: "In a symmetric mixed equilibrium, each player must be indifferent among all the bids or quitting times they use, including bidding 0 or quitting at once, which earn 0. So the expected payoff of every choice is 0." }
  ]
};
EX2.m14l3 = { t: "Checking the all-pay auction equilibrium", b: R`<p>Prize $V = 100$. Suppose your rival bids a random amount equally likely anywhere from 0 to 100. If you bid $b$ (between 0 and 100), you win when the rival bids less than $b$, which happens with probability $\frac{b}{100}$.</p>
<p>Your expected payoff: $100 \times \frac{b}{100} - b = b - b = 0$, for <b>every</b> bid $b$.</p>
<p>Since every bid gives the same payoff, you are happy to randomize uniformly too, so both players bidding uniformly on [0, 100] is an equilibrium. Each bid costs you on average $\frac{100}{2} = 50$, and the two of you spend 100 in total, the full value of the prize.</p>
<p>Bidding above 100 is never sensible: you would win for sure but pay more than the prize is worth.</p>` };

EXTRAS.m14l4 = {
  plain: "If you cannot see how hard someone works, pay them partly by results, but not too much, because results also depend on luck they cannot control.",
  ex: [{ t: "Setting a sales commission", b: R`<p>A phone store hires a sales agent. Monthly sales (in ₱100,000s) are $y = e + \varepsilon$ with noise variance $\sigma^2 = 0.5$. The agent's effort cost is $\frac{e^2}{2}$ ($c = 1$), and her risk aversion is $r = 1$.</p>
<p>Best commission rate: $b^* = \frac{1}{1 + 1 \times 1 \times 0.5} = \frac{2}{3}$. Effort: $e^* = \frac{2}{3}$.</p>
<p>If sales become more predictable (a loyal customer base, $\sigma^2 = 0.1$): $b^* = \frac{1}{1.1} \approx 0.91$. If they become very noisy (a new product, $\sigma^2 = 2$): $b^* = \frac13$.</p>
<p>So stores selling in stable markets can rely on commissions; in unpredictable markets, more of the pay should be fixed salary, otherwise good agents quit after a few unlucky months.</p>` }],
  disc: [
    { q: "Describe a job where pay depends on results. Is the result mostly effort or mostly luck?", a: "Examples: sales commissions, Grab or delivery drivers paid per trip, farmers sharing a harvest with a landowner. The more luck matters, the weaker the incentive should be." },
    { q: "Give an example of a measure that stopped being useful once people were rewarded for it.", a: "For example, schools judged by pass rates may stop enrolling weak students; hospitals judged by waiting times may delay registering patients. This is Goodhart's law and the multitasking problem." }
  ]
};
EX2.m14l4 = { t: "Comparing three contracts", b: R`<p>Use $c = 1$, $r = 2$, $\sigma^2 = 0.25$, so $b^* = 0.67$. Total surplus is $e - \frac{e^2}{2} - \frac{r}{2}b^2\sigma^2$ with $e = b$.</p>
<table class="tbl"><tr><th>Contract</th><th>Effort $e = b$</th><th>Output value $e$</th><th>Effort cost $e^2/2$</th><th>Risk cost $b^2 \times 0.25$</th><th>Surplus</th></tr>
<tr><td>Fixed salary ($b = 0$)</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td>Best ($b = 0.67$)</td><td>0.67</td><td>0.67</td><td>0.22</td><td>0.11</td><td><b>0.33</b></td></tr>
<tr><td>Full bonus ($b = 1$)</td><td>1</td><td>1</td><td>0.5</td><td>0.25</td><td>0.25</td></tr></table>
<p>The fixed salary creates no value. The full bonus creates the most effort but loads too much risk on the agent. The middle contract creates the most total value, which the owner can share with the agent through the fixed salary.</p>` };

/* ---------------- Module 17: learning and chaos ---------------- */
EXTRAS.a4l1 = {
  plain: "Each player looks at how often the other has played each move so far, assumes that will continue, and picks the best reply.",
  ex: [{ t: "Fictitious play in a coordination game", b: R`<p>Two coworkers choose a messaging app: Viber (V) or Telegram (T). Both get 2 if they match on V, 1 if they match on T, 0 if they differ.</p>
<p>Round 1: one picks V, the other T (they both get 0). Each now believes the other plays V and T with probability 1/2. Expected payoff of V: $0.5 \times 2 = 1$; of T: $0.5 \times 1 = 0.5$. Both switch to V.</p>
<p>Round 2: both play V and get 2. Beliefs: each has seen the other play V in 1 of 2 rounds (or 2 of 2). V remains the best reply.</p>
<p>From then on they always play V. In coordination games, fictitious play quickly locks onto an equilibrium, here the better one. With other starting histories it can lock onto (T, T) instead: history decides which equilibrium is reached.</p>` }],
  disc: [
    { q: "When you face a new opponent repeatedly (in a sport, a game app, or a negotiation), do you behave like a fictitious player? What do you track?", a: "Many people keep a mental count: \"she usually serves to my backhand\". The weakness is that a clever opponent can notice the pattern and exploit your predictable response." },
    { q: "Why is it important that the frequencies converge even if the moves do not?", a: "It means the long-run statistics look like an equilibrium, which is what an outside observer, such as a researcher with data, would see. But individual players may keep switching, so short-run behaviour can look very different." }
  ]
};
EX2.a4l1 = { t: "Shapley's game: why fictitious play cycles", b: R`<p>In Shapley's game, each player chooses R, P or S. The winner of Rock–Paper–Scissors scores 1; losses and ties score 0. Suppose both start with R.</p>
<ul><li>Both played R, so each believes the other plays R. Best reply to R is P. Both play P.</li>
<li>They keep playing P until the count of P exceeds the count of R in the history. Then the best reply becomes S, and so on.</li></ul>
<p>In this game a tie is as bad as a loss, so a player never wants to copy the other's likely move; she always wants the move that beats it. This pulls both players around the cycle R → P → S → R. Each phase must last long enough to outweigh the whole history before it, so each lap is longer than the last, roughly by a constant factor.</p>
<p>The result: the empirical frequencies swing around the mixed equilibrium (1/3, 1/3, 1/3) in ever larger loops and never settle. The lab above shows these growing swings.</p>` };

EXTRAS.a4l2 = {
  plain: "Keep track of how much better each action would have done; play the ones you regret not playing, in proportion to that regret.",
  ex: [{ t: "Regret matching against a predictable opponent", b: R`<p>You play Rock–Paper–Scissors against an opponent who always plays Rock. You start by playing Scissors.</p>
<p>Round 1: you lose (−1). Regrets: Rock $0 - (-1) = 1$, Paper $1 - (-1) = 2$, Scissors 0. Next round: Rock 1/3, Paper 2/3.</p>
<p>Suppose you play Paper and win (+1). Round-2 regrets add $u(a, \text{Rock}) - 1$: Rock $0 - 1 = -1$, Paper 0, Scissors $-1 - 1 = -2$. Totals: Rock 0, Paper 2, Scissors −2. Next round: Paper with probability 1.</p>
<p>From now on you play Paper every time and win. Regret matching quickly found the best response to a fixed opponent, without being told what the opponent does.</p>` }],
  disc: [
    { q: "How is regret matching different from fictitious play?", a: "Fictitious play models the opponent and best-responds to that model. Regret matching ignores the opponent model and tracks how each of its own actions would have done. It mixes rather than jumping to one action, which makes it harder to exploit." },
    { q: "Why might a \"no-regret\" guarantee be valuable for an AI that bids in online ad auctions?", a: "Other bidders may be unpredictable or even adversarial. No-regret learning promises that, in the long run, the AI does at least as well as the best fixed bid in hindsight, whatever the others do." }
  ]
};
EX2.a4l2 = { t: "Average play approaches the minimax mix", b: R`<p>Two regret-matching players play Rock–Paper–Scissors for a long time. Neither can be exploited for long: if one player overused Rock, the other would build up regret for Paper and play it more, which raises regret for Scissors in the first player, and so on.</p>
<p>In simulations, the actual moves keep changing, but after 10,000 rounds each player's frequencies are close to $(\frac13, \frac13, \frac13)$, the minimax strategy of Module 5, and the average payoff is close to the game's value, 0.</p>
<p>This is a general result: in two-player zero-sum games, no-regret learners' time-averaged strategies approach minimax strategies. It is how poker programs compute near-optimal strategies: they let regret-minimizing copies play each other billions of times.</p>` };

EXTRAS.a4l3 = {
  plain: "Try actions, keep a running estimate of how good each is, move the estimate toward what actually happened, and choose better actions more often.",
  ex: [{ t: "A Q-learner choosing a selling price", b: R`<p>A vendor's program starts with $Q(\text{High}) = Q(\text{Low}) = 0$ and learning rate $\alpha = 0.5$. Profits: High earns 8 when the rival also prices High, 2 when the rival prices Low; Low earns 5.</p>
<table class="tbl"><tr><th>Day</th><th>Action</th><th>Rival</th><th>Reward</th><th>Update</th><th>Q(High)</th><th>Q(Low)</th></tr>
<tr><td>1</td><td>High</td><td>Low</td><td>2</td><td>$0 + 0.5(2 - 0)$</td><td>1</td><td>0</td></tr>
<tr><td>2</td><td>Low</td><td>Low</td><td>5</td><td>$0 + 0.5(5 - 0)$</td><td>1</td><td>2.5</td></tr>
<tr><td>3</td><td>High</td><td>High</td><td>8</td><td>$1 + 0.5(8 - 1)$</td><td>4.5</td><td>2.5</td></tr>
<tr><td>4</td><td>High</td><td>High</td><td>8</td><td>$4.5 + 0.5(8 - 4.5)$</td><td>6.25</td><td>2.5</td></tr></table>
<p>Each estimate moves halfway toward the latest reward. If the rival keeps pricing High, Q(High) approaches 8. But the rival is learning too: if it learns that Low beats High against our vendor, rewards change and the estimates must keep moving.</p>` }],
  disc: [
    { q: "What could go wrong if the learning rate α is very high?", a: "The learner overreacts to the latest result and its estimates jump around; with other learners doing the same, the joint behaviour can oscillate or become unstable." },
    { q: "Should pricing algorithms that learn to collude without communicating be illegal? What would a regulator need to prove?", a: "There is no agreed answer. Traditional competition law punishes agreements, and here there is none. Proposals include testing algorithms before use, requiring transparency, or treating the design of collusive algorithms as an offence." }
  ]
};
EX2.a4l3 = { t: "Exploration with logit choice", b: R`<p>After some learning, $Q(\text{High}) = 6$ and $Q(\text{Low}) = 4$. How often does the program choose High for different intensities $\beta$?</p>
<p>$\Pr(\text{High}) = \frac{e^{6\beta}}{e^{6\beta} + e^{4\beta}} = \frac{1}{1 + e^{-2\beta}}$.</p>
<table class="tbl"><tr><th>$\beta$</th><th>$\Pr(\text{High})$</th><th>Behaviour</th></tr>
<tr><td>0</td><td>0.50</td><td>Pure exploration</td></tr>
<tr><td>0.5</td><td>$\frac{1}{1 + e^{-1}} \approx 0.73$</td><td>Mostly High, some testing of Low</td></tr>
<tr><td>1</td><td>$\frac{1}{1 + e^{-2}} \approx 0.88$</td><td>Rarely tests Low</td></tr>
<tr><td>3</td><td>$\frac{1}{1 + e^{-6}} \approx 0.998$</td><td>Almost pure exploitation</td></tr></table>
<p>A common approach is to start with a low $\beta$ (explore widely) and raise it over time (exploit what has been learned).</p>` };

EXTRAS.a4l4 = {
  plain: "If players adjust too quickly, they overshoot the equilibrium again and again, and the result can be regular cycles or unpredictable chaos.",
  ex: [{ t: "Watching the first steps at two speeds", b: R`<p>Cournot gradient learning with $a - c = 90$, $b = 1$ ($q^* = 30$), starting from $q_0 = 10$.</p>
<p><b>Slow speed, $\alpha = 1.5/90$:</b> $q_1 = 10 + \frac{1.5}{90} \times 10 \times (90 - 30) = 10 + 10 = 20$; $q_2 = 20 + \frac{1.5}{90} \times 20 \times 30 = 30$. It reaches the equilibrium and stays.</p>
<p><b>Fast speed, $\alpha = 2.8/90$</b>, starting from 20: the outputs are 38.7, 7.4, 23.0, 38.0, 9.5, 27.7, 33.6, 22.2, … They jump around 30 without ever settling or repeating.</p>
<p>Same market, same firms, same equilibrium. Only the speed of reaction changed, and it changed the whole character of the dynamics.</p>` }],
  disc: [
    { q: "Can you think of a market where firms adjust too fast and prices swing? What could slow them down?", a: "Examples: vegetable prices that swing between gluts and shortages (the cobweb cycle), cryptocurrency trading bots, ride-hailing surge pricing. Remedies include contracts, storage, price-change limits, or slower update rules." },
    { q: "If behaviour is chaotic, is game theory useless for prediction?", a: "No. Exact long-run paths cannot be predicted, but averages, ranges and the shape of the attractor often can. And knowing when stability fails (here, α(a − c) > 2) is itself a useful prediction for policy." }
  ]
};
EX2.a4l4 = { t: "Checking the stability condition", b: R`<p>$f(q) = q + \alpha q(a - c - 3bq)$, so $f'(q) = 1 + \alpha(a - c - 6bq)$. At $q^* = \frac{a - c}{3b}$:</p>
<p>$$f'(q^*) = 1 + \alpha\big((a - c) - 2(a - c)\big) = 1 - \alpha(a - c).$$</p>
<table class="tbl"><tr><th>$\alpha(a - c)$</th><th>$f'(q^*)$</th><th>$|f'| &lt; 1$?</th><th>What errors do</th></tr>
<tr><td>0.5</td><td>0.5</td><td>Yes</td><td>Shrink smoothly (halve each step)</td></tr>
<tr><td>1.5</td><td>−0.5</td><td>Yes</td><td>Shrink while flipping sides</td></tr>
<tr><td>2.0</td><td>−1</td><td>Borderline</td><td>Neither grow nor shrink: a 2-cycle is born</td></tr>
<tr><td>2.4</td><td>−1.4</td><td>No</td><td>Grow, flipping sides: the equilibrium is unstable</td></tr></table>
<p>A negative derivative means the firm overshoots: if output is below 30, it jumps above 30 next period. When the overshoot is larger than the original error, oscillations grow, the start of the road to chaos.</p>` };

/* ---------------- Module 18: how real people decide ---------------- */
EXTRAS.a5l1 = {
  plain: "Most people think one or two steps ahead about what others will do; to win, think one step further than the typical player, not infinitely far.",
  ex: [{ t: "Picking a number in a ₱1,000 office contest", b: R`<p>Your office runs a contest: guess a whole number 0–100; closest to 2/3 of the average wins ₱1,000. Using cognitive hierarchy with $\tau = 1.5$, the predicted average is about 33, so the winning number would be near $\frac23 \times 33 = 22$.</p>
<p>A Nash player who writes 0 almost certainly loses. A level-1 player writes 33, and a level-2 player writes about 22 to 27.</p>
<p>If your office is full of engineers who have seen this game before, expect more level-2 and level-3 thinking: maybe guess 15. The right answer depends on your estimate of others, not only on logic.</p>` }],
  disc: [
    { q: "Think of a game you play (a sport, a board game, a negotiation). How many steps ahead do people usually think?", a: "In penalty kicks or poker, players often reason one or two steps (\"he thinks I will…\"). Deeper reasoning is rare because it is costly and others may not follow it." },
    { q: "Why might level-k thinking help people coordinate in some games?", a: "If level 0 is a focal choice (for example, the first option on a list), level-1 players all best-respond to the same thing and so choose the same action, creating coordination without communication." }
  ]
};
EX2.a5l1 = { t: "Level-k in a seller's pricing game", b: R`<p>Two stalls sell the same item. The cheaper stall gets all customers; prices are ₱100, ₱90, ₱80, … in steps of ₱10, and the cost is ₱50. Nash equilibrium (like Bertrand) predicts prices near cost: ₱60 (one step above cost, since ₱50 earns nothing).</p>
<ul><li><b>Level 0:</b> charges the "normal" price, ₱100.</li>
<li><b>Level 1:</b> undercuts level 0 by one step: ₱90.</li>
<li><b>Level 2:</b> undercuts level 1: ₱80.</li>
<li><b>Level 3:</b> ₱70.</li></ul>
<p>If most sellers are level 1 or 2, real prices stay around ₱80–₱90, far above the Nash price, and profits stay positive. This helps explain why prices in real markets with few sellers often fall more slowly than the Bertrand model predicts.</p>` };

EXTRAS.a5l2 = {
  plain: "People choose better options more often, but not always; an equilibrium with this kind of noise often predicts real behaviour better than Nash.",
  ex: [{ t: "Logit choice between two routes", b: R`<p>A commuter chooses Route 1 (expected 40 minutes, payoff −40) or Route 2 (expected 45 minutes, payoff −45). With logit precision $\lambda$:</p>
<p>$\Pr(\text{Route 1}) = \frac{1}{1 + e^{-\lambda(-40 - (-45))}} = \frac{1}{1 + e^{-5\lambda}}$.</p>
<ul><li>$\lambda = 0.1$: $\frac{1}{1 + e^{-0.5}} \approx 0.62$.</li>
<li>$\lambda = 0.5$: $\frac{1}{1 + e^{-2.5}} \approx 0.92$.</li>
<li>$\lambda = 2$: almost always Route 1.</li></ul>
<p>Only the <b>difference</b> in payoffs matters. If the gap were 1 minute instead of 5, even a precise commuter (λ = 0.5) would pick Route 1 only about 62% of the time. Small differences produce many "mistakes"; big ones produce few.</p>` }],
  disc: [
    { q: "Give an example where you made a \"mistake\" because the options were almost equally good.", a: "For instance choosing a slightly slower checkout line, or a slightly more expensive brand. QRE says such small-stakes errors are common and predictable." },
    { q: "Why can QRE predict that a player's own payoffs change her behaviour, when Nash says they do not in mixed equilibria?", a: "In Nash, each player's mix is set to make the opponent indifferent, so it depends only on the opponent's payoffs. In QRE, each player responds noisily to her own expected payoffs, so raising her payoff from an action makes her choose it more." }
  ]
};
EX2.a5l2 = { t: "One step of finding a QRE", b: R`<p>Use the asymmetric Matching Pennies game (Row: Top-Left 9, Bottom-Right 1; Column wins 1 by mismatching) with $\lambda = 1$.</p>
<p>Guess Column plays Left with $q = 0.31$. Row's expected payoffs: Top $= 9 \times 0.31 = 2.79$; Bottom $= 1 \times 0.69 = 0.69$. Row's logit response: $\Pr(\text{Top}) = \frac{1}{1 + e^{-(2.79 - 0.69)}} = \frac{1}{1 + e^{-2.1}} \approx 0.89$.</p>
<p>Now Column, facing $p = 0.89$: Left gives $1 - 0.89 = 0.11$, Right gives 0.89. $\Pr(\text{Left}) = \frac{1}{1 + e^{-(0.11 - 0.89)}} = \frac{1}{1 + e^{0.78}} \approx 0.31$.</p>
<p>Column's response returns the $q = 0.31$ we started with, so $(p, q) \approx (0.89, 0.31)$ is the QRE for $\lambda = 1$. Each player's noisy response to the other's behaviour reproduces that behaviour: a fixed point.</p>` };

EXTRAS.a5l3 = {
  plain: "How a group adds up its members' rankings can decide the result, and every possible voting rule has some flaw.",
  ex: [{ t: "A spoiler in a plurality vote", b: R`<p>A homeowners' association chooses a new guard agency. 100 households vote.</p>
<table class="tbl"><tr><th>Households</th><th>Ranking</th></tr>
<tr><td>45</td><td>X ≻ Y ≻ Z</td></tr>
<tr><td>40</td><td>Y ≻ X ≻ Z</td></tr>
<tr><td>15</td><td>Z ≻ Y ≻ X</td></tr></table>
<p>Plurality: X 45, Y 40, Z 15. <b>X wins.</b> Head to head, Y beats X by $40 + 15 = 55$ to 45, and Y beats Z by 85 to 15. Y is the Condorcet winner.</p>
<p>Now suppose agency Z withdraws. Its 15 supporters move to Y, and Y wins 55–45. Z was a <b>spoiler</b>: a candidate who cannot win but changes who does. This breaks Arrow's independence condition: the choice between X and Y depended on whether Z was on the ballot.</p>` }],
  disc: [
    { q: "Which voting rule does an organization you belong to use? Can you construct a profile where it picks a candidate who would lose head to head?", a: "Most organizations use plurality. With three candidates and a split majority, plurality can pick a Condorcet loser, as in the club example." },
    { q: "Is strategic voting dishonest, or a rational response to the rules?", a: "Both views exist. Gibbard–Satterthwaite shows that every reasonable rule creates incentives to vote strategically sometimes, so it is a feature of the rule, not only of the voter." }
  ]
};
EX2.a5l3 = { t: "Borda count can be changed by an irrelevant candidate", b: R`<p>Five voters rank A and B: 3 voters prefer A ≻ B, 2 prefer B ≻ A. With only A and B, A wins.</p>
<p>Now add candidate C, and suppose rankings are: 3 voters A ≻ B ≻ C, 2 voters B ≻ C ≻ A. Borda (2, 1, 0): A $= 3 \times 2 = 6$; B $= 3 \times 1 + 2 \times 2 = 7$; C $= 2 \times 1 = 2$. <b>B wins.</b></p>
<p>Nobody changed their mind about A versus B (still 3 to 2 for A), yet adding C, who finishes last, flipped the winner from A to B. This is the failure of independence of irrelevant alternatives that Arrow's theorem says some rule must suffer.</p>` };

EXTRAS.a5l4 = {
  plain: "If everyone estimates the same unknown value and the highest bidder wins, the winner is probably the one who overestimated most, so bid below your estimate.",
  ex: [{ t: "Bidding for a jar of coins", b: R`<p>A jar holds ₱800 in coins. Twenty students each estimate the amount; estimates are right on average but off by up to ±₱300.</p>
<p>The highest estimate is on average $300 \times \frac{19}{21} \approx ₱271$ too high, so about ₱1,071. A student who bids her estimate and wins pays about ₱1,071 for ₱800: a loss of ₱271.</p>
<p>To break even on average, a bidder should bid about ₱271 below her estimate, more if she wants a profit. With only 2 bidders, the correction would be just $300 \times \frac13 = ₱100$.</p>` }],
  disc: [
    { q: "Name a situation where you might suffer the winner's curse outside an auction.", a: "Examples: getting a job offer from the one company that rated you highest (maybe they overrated you), being the only buyer interested in a used car, or winning a bidding war for a rental apartment." },
    { q: "Why does an open English auction reduce the winner's curse compared with a sealed bid?", a: "As others drop out, you learn their estimates were lower than the current price. This information lets you adjust your own estimate before you win." }
  ]
};
EX2.a5l4 = { t: "Why the best offer for the company is zero", b: R`<p>Check the acquiring-a-company puzzle with numbers. Offer $b = ₱60$M.</p>
<ul><li>The owner accepts if $v \le 60$, which happens with probability 0.6.</li>
<li>When accepted, $v$ is equally likely anywhere from 0 to 60, so it averages ₱30M. Under you, the company is worth $1.5 \times 30 = ₱45$M.</li>
<li>Your average gain when accepted: $45 - 60 = -₱15$M. Overall: $0.6 \times (-15) = -₱9$M.</li></ul>
<p>For any offer $b$, the average result is $\frac{b}{100}\,(0.75b - b) = -\frac{b^2}{400}$ (in ₱M), which is negative for every $b &gt; 0$. Offering nothing is best. The owner's "yes" tells you the company is worth less than you paid.</p>` };

/* ---------------- formula explanations for the new modules ---------------- */
(function () {
  var add = {
    "Public goods payoff": { m: "What you keep plus your equal share of the multiplied pot.", s: "$E$ your endowment; $c_i$ your contribution; $r$ the multiplier; $n$ the group size; $\\sum c_j$ the total contributed by everyone.", e: "$E = 100$, $n = 4$, $r = 2$, others give 300 and you give 0: $100 - 0 + \\frac{2}{4}(300) = 250$." },
    "Commons: equilibrium vs. best use": { m: "Users acting alone use a shared resource more than a single owner would.", s: "$X$ total use (for example fishing trips); $a - bX$ value per trip; $c$ cost per trip; $n$ number of users.", e: "$a = 100$, $b = 1$, $c = 20$, $n = 4$: $X^{NE} = 64$, $X^{opt} = 40$." },
    "Hotelling market share": { m: "Customers go to the nearer seller, so the seller on the left serves everyone up to the midpoint between the two.", s: "$x_A, x_B$ the sellers' positions on a line from 0 to 1; $s_A$ seller A's share of customers.", e: "$x_A = 0.2$, $x_B = 0.6$: $s_A = 0.4$." },
    "Median voter": { m: "With two candidates and one issue, the winning position is that of the middle voter.", s: "$\\theta_1, \\dots, \\theta_n$ the voters' favourite positions; median = the middle one when sorted.", e: "Positions 1, 2, 3, 8, 9: the median is 3 (the average, 4.6, does not matter)." },
    "Tullock contest success function": { m: "Your chance of winning equals your share of the total effort.", s: "$x_i$ your effort or spending; $x_j$ your rival's.", e: "You spend 30, your rival 10: you win with probability $30/40 = 0.75$." },
    "Tullock equilibrium effort": { m: "How much each of n equal contestants spends in equilibrium.", s: "$V$ the prize; $n$ the number of contestants; $x^*$ each one's spending.", e: "$V = 100$, $n = 2$: $x^* = 25$; total spending 50." },
    "War of attrition quit rate": { m: "In equilibrium, a player quits at a steady rate that makes the rival indifferent between staying and quitting.", s: "$\\lambda$ the chance of quitting per unit of time; $c$ the cost of staying per unit of time; $V$ the prize.", e: "$c = 2$ per month, $V = 24$: $\\lambda = 1/12$, about 12 months on average." },
    "Agent's effort (incentive compatibility)": { m: "The agent works until the extra bonus from more effort equals its extra cost.", s: "$e^*$ the agent's effort; $b$ the bonus per unit of output; $c$ how costly effort is.", e: "$b = 0.4$, $c = 1$: $e^* = 0.4$." },
    "Optimal bonus rate": { m: "The best bonus rate balances stronger incentives against the risk they put on the agent.", s: "$r$ the agent's dislike of risk; $c$ the effort cost; $\\sigma^2$ the variance (noise) of output.", e: "$r = 2$, $c = 1$, $\\sigma^2 = 0.25$: $b^* = 1/1.5 \\approx 0.67$." },
    "Fictitious play belief": { m: "Your belief about the opponent is simply how often they have played each action so far.", s: "$\\hat p_j^{\\,t}(a)$ the share of rounds in which $j$ played $a$; $t$ rounds so far; $\\mathbf{1}[\\cdot]$ counts rounds where the statement is true.", e: "The opponent played Rock in 6 of 10 rounds: $\\hat p(\\text{Rock}) = 0.6$." },
    "Fictitious play choice": { m: "Next round, play a best response to that belief.", s: "$a_i^{t+1}$ your next action; $BR_i$ your best response.", e: "If the opponent has played Rock 60% of the time, Paper is your best response." },
    "Regret": { m: "How much more you would have earned by playing action $a$ every round, keeping the others' moves the same.", s: "$a_i^t$ what you played; $a_{-i}^t$ what the others played; $u_i$ your payoff; $T$ the number of rounds.", e: "You earned −1 in total; always Scissors would have earned +1: regret for Scissors is 2." },
    "Regret matching": { m: "Choose each action with probability proportional to its positive regret.", s: "$p_i^{T+1}(a)$ the probability of $a$ next round; $\\max\\{R, 0\\}$ ignores negative regrets.", e: "Regrets 0, 1, 2: play the three actions with probabilities 0, 1/3, 2/3." },
    "Q-learning update": { m: "Move your estimate of an action's value a step toward what you just got, including the value of where you ended up.", s: "$Q(s, a)$ the value estimate; $\\alpha$ the learning rate; $r$ the reward; $\\gamma$ the discount; $s'$ the next state.", e: "$Q = 5$, $r = 4$, $\\gamma = 0.9$, best next value 10, $\\alpha = 0.1$: new $Q = 5.8$." },
    "Logit (softmax) choice": { m: "Actions with higher values are chosen more often; $\\beta$ controls how strongly.", s: "$\\beta$ the intensity of choice; $Q(a)$ the value of action $a$.", e: "$Q$ values 5.8 and 5, $\\beta = 2$: the first is chosen with probability about 0.83." },
    "Gradient learning in Cournot": { m: "Each firm changes its output in proportion to its current output and its marginal profit.", s: "$q_t$ output in period $t$; $\\alpha$ the adjustment speed; $a, b$ demand parameters; $c$ unit cost.", e: "$a - c = 90$, $b = 1$, $\\alpha = 1.5/90$, $q_0 = 10$: $q_1 = 20$, $q_2 = 30$." },
    "Stability condition": { m: "The Cournot equilibrium attracts the gradient learners only if they do not adjust too fast.", s: "$\\alpha$ the adjustment speed; $a - c$ the gap between the highest price and cost.", e: "$a - c = 90$: stable for $\\alpha &lt; 2/90 \\approx 0.022$." },
    "Lyapunov exponent": { m: "The average rate at which nearby paths separate; positive means chaos.", s: "$f'(q_t)$ the slope of the update rule along the path; $\\ln|\\cdot|$ the natural log of its size; $T$ the number of steps averaged.", e: "At speed 2.9 the exponent is about +0.50, so a small error grows about $e^{0.5} \\approx 1.65$ times per step." },
    "Level-k guess": { m: "A level-k player multiplies the level-0 average by $p$, k times.", s: "$x_k$ the guess of level $k$; $p$ the target fraction (for example 2/3); 50 the level-0 average.", e: "$p = 2/3$: level 1 guesses 33.3, level 2 guesses 22.2." },
    "Cognitive hierarchy shares": { m: "The share of people who think exactly k steps follows a Poisson distribution.", s: "$\\tau$ the average number of thinking steps; $k!$ means $k \\times (k-1) \\times \\dots \\times 1$.", e: "$\\tau = 1.5$: $f(0) \\approx 0.22$, $f(1) \\approx 0.33$, $f(2) \\approx 0.25$." },
    "Logit quantal response": { m: "Each action is chosen with a probability that rises with its expected payoff.", s: "$U_i(a_i)$ the expected payoff of action $a_i$; $\\lambda$ the precision (0 = random, large = best response).", e: "Payoffs 3 and 2, $\\lambda = 1$: the first is chosen with probability $1/(1 + e^{-1}) \\approx 0.73$." },
    "Borda score": { m: "Each voter gives an option more points the higher she ranks it; add up the points.", s: "$m$ the number of options; $\\text{rank}_i(x)$ where voter $i$ places $x$ (1 = first).", e: "Three options: first place gets 2, second 1, third 0." },
    "Condorcet winner": { m: "An option that beats every other option in a head-to-head majority vote.", s: "$\\#\\{i : x \\succ_i y\\}$ the number of voters who prefer $x$ to $y$; $n$ the number of voters.", e: "B beats A 5–4 and C 7–2 among 9 voters, so B is the Condorcet winner." },
    "Winner's curse (expected highest error)": { m: "How much the highest of n estimates overstates the true value on average.", s: "$e$ the largest possible error (errors spread evenly from $-e$ to $+e$); $n$ the number of bidders.", e: "$e = 30$, $n = 5$: the winner overestimates by $30 \\times 4/6 = 20$ on average." }
  };
  if (window.FX) { for (var k in add) FX[k] = add[k]; }
})();
