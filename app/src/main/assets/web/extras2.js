/* Game Theory Steps — plain-language summaries, worked examples and discussion questions.
   Part 2: Level 2 (modules 7–12), Level 3 (modules 13–15) and the capstone (module 16). */

EXTRAS.m7l1 = {
  plain: "Two firms choose how much to produce; more output lowers the price for both, so each holds back a little but not as much as a monopoly would.",
  ex: [{ t: "Two pandesal bakeries", b: R`<p>Two bakeries sell pandesal in the same barangay. The price per pack falls as more packs are sold: $P = 60 - Q$ pesos, where $Q = q_1 + q_2$ is the total in tens of packs per morning. Each pack costs ₱15 to make, so $a = 60$, $c = 15$ and $a - c = 45$.</p>
<table class="tbl"><tr><th>Step</th><th>Working</th><th>Meaning</th></tr>
<tr><td>Reaction function</td><td>$q_1 = (45 - q_2)/2$</td><td>Bakery 1 makes half of what bakery 2 leaves on the table</td></tr>
<tr><td>Equilibrium output</td><td>$q^* = 45/3 = 15$</td><td>15 tens = 150 packs each</td></tr>
<tr><td>Price</td><td>$60 - 30 = 30$</td><td>₱30 per pack</td></tr>
<tr><td>Profit each</td><td>$(30 - 15) \times 15 = 225$</td><td>₱225 per ten-pack unit, i.e. ₱2,250 per morning</td></tr></table>
<p>A monopoly would make 22.5 tens in total and charge ₱37.50. Competition gives buyers more bread at a lower price.</p>` }],
  disc: [
    { q: "Why does each bakery not simply produce as much as it can?", a: "Every extra pack lowers the price of all its packs. Each bakery stops where the gain from one more pack equals the loss from the lower price, and that point depends on how much the rival produces." },
    { q: "What would happen to the equilibrium if a third bakery opened?", a: "Each bakery would produce less, total output would rise, and the price would fall further. With n identical firms each produces (a − c)/(n + 1), so the price moves toward cost as n grows." }
  ]
};

EXTRAS.m7l2 = {
  plain: "When identical products compete on price, undercutting continues until price equals cost, even with only two sellers.",
  ex: [{ t: "Two gas stations", b: R`<p>Two stations face each other and sell the same fuel. Each litre costs them ₱55. Drivers buy from the cheaper station.</p>
<table class="tbl"><tr><th>Prices (A, B)</th><th>What A does next</th></tr>
<tr><td>₱65, ₱65</td><td>Cut to ₱64.90: take all customers</td></tr>
<tr><td>₱64.90, ₱64.80</td><td>Cut again</td></tr>
<tr><td>…</td><td>…</td></tr>
<tr><td>₱55, ₱55</td><td>No profitable cut left: equilibrium</td></tr></table>
<p>Real stations escape this trap by being different: location, a convenience store, loyalty points, or by not being able to serve everyone (capacity limits).</p>` }],
  disc: [
    { q: "Real stations across the street often charge the same price above cost. What might explain it?", a: "Customers are not perfectly price-sensitive (brand loyalty, convenience), prices are visible so undercutting is matched immediately (repeated game, Module 8), or one station cannot serve all the cars." },
    { q: "Why do Cournot and Bertrand give such different answers?", a: "In Cournot firms commit to quantities, so a rival cannot steal all customers. In Bertrand a tiny price cut steals the whole market, which pushes prices all the way to cost." }
  ]
};

EXTRAS.m7l3 = {
  plain: "If one firm commits to its output first, it produces more and earns more; the follower adapts.",
  ex: [{ t: "The bakeries again, with a leader", b: R`<p>Same market: $P = 60 - Q$, cost ₱15, so $a - c = 45$. Bakery 1 bakes first and bakery 2 sees how much.</p>
<table class="tbl"><tr><th></th><th>Leader</th><th>Follower</th><th>Cournot (each)</th></tr>
<tr><td>Output (tens)</td><td>45/2 = 22.5</td><td>45/4 = 11.25</td><td>15</td></tr>
<tr><td>Price</td><td colspan="2">60 − 33.75 = ₱26.25</td><td>₱30</td></tr>
<tr><td>Profit</td><td>(26.25 − 15) × 22.5 ≈ 253</td><td>(26.25 − 15) × 11.25 ≈ 127</td><td>225</td></tr></table>
<p>The leader earns more than in Cournot (253 vs 225); the follower earns less (127). Committing first is valuable when the commitment is real, for example ovens already bought and dough already made.</p>` }],
  disc: [
    { q: "Is moving first always an advantage?", a: "No. Here it helps because committing to a big output pushes the rival back. In games where information matters, such as Rock–Paper–Scissors or price competition, moving second and seeing the rival's choice can be better." },
    { q: "How can a firm make its “leadership” believable?", a: "By investing in capacity that cannot be undone, signing supply contracts, or publicly announcing production. A promise that can be cheaply reversed is not a real commitment." }
  ]
};

EXTRAS.m7l4 = {
  plain: "Firms earn more by acting together as a monopoly, but each is tempted to cheat on the deal.",
  ex: [{ t: "A bakery cartel and the temptation to cheat", b: R`<p>Same market ($a - c = 45$). The table compares three situations for one bakery:</p>
<table class="tbl"><tr><th>Situation</th><th>Its output</th><th>Price</th><th>Its profit</th></tr>
<tr><td>Cartel: both make 45/4 = 11.25</td><td>11.25</td><td>60 − 22.5 = 37.5</td><td>22.5 × 11.25 ≈ 253 (R)</td></tr>
<tr><td>Cheat: best reply to 11.25 is (45 − 11.25)/2</td><td>16.875</td><td>60 − 28.125 = 31.875</td><td>16.875 × 16.875 ≈ 285 (T)</td></tr>
<tr><td>Cournot competition</td><td>15</td><td>30</td><td>225 (P)</td></tr></table>
<p>Cheating gains 285 − 253 = 32 once. If cheating triggers permanent competition, the cartel survives when $\delta \ge (T - R)/(T - P) = 32/60 \approx 0.53$ (exactly 9/17): the firms must value next period at least 53% as much as today.</p>` }],
  disc: [
    { q: "Why are cartels illegal in most countries even though they are unstable?", a: "Because when they do hold, through repeated interaction, monitoring and punishments, consumers pay more and get less. Instability does not stop them reliably." },
    { q: "Which conditions make a cartel easier to sustain?", a: "Few firms, frequent interaction, prices that are easy to observe, stable demand and patient firms (high δ). Each makes cheating easier to detect or punishment more painful." }
  ]
};

EXTRAS.m8l1 = {
  plain: "If everyone knows exactly when a repeated game ends, cooperation can unravel from the last round backwards.",
  ex: [{ t: "The last month of a contract", b: R`<p>A contractor works for a client for exactly 12 months. Each month the contractor chooses careful or sloppy work, and the client chooses to pay on time or late.</p>
<ul><li>Month 12: there is no future to protect, so both act selfishly (sloppy work, late payment).</li>
<li>Month 11: month 12 is already decided, so there is nothing to gain from good behaviour now. Selfish again.</li>
<li>…all the way back to month 1.</li></ul>
<p>In real life, cooperation often lasts until near the end and then breaks down. This is called the <b>end-game effect</b>: employees who have resigned, outgoing officials, the last week of a group project. Uncertainty about the end, or reputations that carry over to the next job, keep cooperation alive.</p>` }],
  disc: [
    { q: "Why do experiments show people cooperating in finitely repeated Prisoner's Dilemmas anyway?", a: "Some people value cooperation itself, and others know this, so cooperating early can pay until close to the end. A small doubt about others' rationality is enough (Module 14 explains this with reputation)." },
    { q: "How can an organization reduce the end-game effect?", a: "Do not announce a fixed end, pay bonuses at the end, give references that matter for the next job, or keep relationships going after the contract." }
  ]
};

EXTRAS.m8l2 = {
  plain: "If the relationship is likely to continue, the threat of losing future cooperation can stop people from cheating today.",
  ex: [{ t: "Two karinderyas agree not to undercut", b: R`<p>Each week the two eateries either keep prices (cooperate) or undercut. Weekly profit in thousand pesos: both keep R = 3; undercut while the other keeps T = 5; both undercut P = 1. With grim trigger, one cheat starts a permanent price war.</p>
<table class="tbl"><tr><th>δ (chance of another week)</th><th>Keep prices forever: $3/(1-\delta)$</th><th>Cheat once: $5 + \delta \cdot 1/(1-\delta)$</th><th>Better</th></tr>
<tr><td>0.6</td><td>3/0.4 = 7.5</td><td>5 + 0.6/0.4 = 6.5</td><td>Keep prices</td></tr>
<tr><td>0.4</td><td>3/0.6 = 5.0</td><td>5 + 0.4/0.6 ≈ 5.67</td><td>Cheat</td></tr></table>
<p>The threshold is $\delta \ge (5 - 3)/(5 - 1) = 0.5$. Relationships that are likely to last make honesty pay.</p>` }],
  disc: [
    { q: "What does δ mean in everyday terms?", a: "How much you care about next time compared with now. It is higher when you expect to meet again (neighbours, regular customers) and lower when the relationship may end soon or you need money urgently." },
    { q: "Grim trigger never forgives. Why might a softer strategy be better in practice?", a: "Mistakes and misunderstandings happen. A strategy that punishes for a while and then forgives, like Tit-for-Tat, can restore cooperation after an accident instead of locking both sides into a permanent war." }
  ]
};

EXTRAS.m8l3 = {
  plain: "In Axelrod's tournaments, simple strategies that start nice, punish cheating and forgive did best overall.",
  ex: [{ t: "Tit-for-Tat against Always Defect, 5 rounds", b: R`<p>Payoffs: T = 5, R = 3, P = 1, S = 0.</p>
<table class="tbl"><tr><th>Round</th><th>TFT plays</th><th>AllD plays</th><th>TFT gets</th><th>AllD gets</th></tr>
<tr><td>1</td><td>Cooperate</td><td>Defect</td><td>0</td><td>5</td></tr>
<tr><td>2–5</td><td>Defect (copies)</td><td>Defect</td><td>1 each</td><td>1 each</td></tr>
<tr><td>Total</td><td></td><td></td><td>4</td><td>9</td></tr></table>
<p>Head to head, TFT loses (4 vs 9). But TFT against another TFT earns 15, while AllD against AllD earns only 5. Across a whole tournament, TFT wins by doing well with cooperators and limiting its losses against cheaters, without ever beating anyone individually.</p>` }],
  disc: [
    { q: "What are the four properties Axelrod found in successful strategies?", a: "Nice (never defect first), retaliatory (punish defection), forgiving (return to cooperation), and clear (easy for others to understand). TFT has all four." },
    { q: "Can you think of a “Tit-for-Tat” behaviour in your workplace or community?", a: "Returning favours and withdrawing help from people who never return them, while welcoming them back when they change. Good answers show both retaliation and forgiveness." }
  ]
};

EXTRAS.m8l4 = {
  plain: "With patient players, almost any outcome that beats everyone's worst-case punishment can be sustained by threats.",
  ex: [{ t: "Which deals can two partners sustain?", b: R`<p>Prisoner's Dilemma with T = 5, R = 3, P = 1, S = 0. Each player can always guarantee at least 1 by defecting, so the minmax payoff is 1 each.</p>
<table class="tbl"><tr><th>Average payoffs</th><th>How to get them</th><th>Sustainable with patient players?</th></tr>
<tr><td>(3, 3)</td><td>Always cooperate</td><td>Yes: both above 1</td></tr>
<tr><td>(2.5, 2.5)</td><td>Alternate (C, D) and (D, C)</td><td>Yes</td></tr>
<tr><td>(4, 1.5)</td><td>Mix of cells favouring player 1</td><td>Yes: 1.5 &gt; 1</td></tr>
<tr><td>(0.5, 4)</td><td>Player 1 often exploited</td><td>No: 0.5 &lt; 1, player 1 would rather defect</td></tr></table>
<p>The folk theorem's lesson is double-edged: cooperation is possible, but so are many unequal arrangements. The theory alone does not say which one people will reach.</p>` }],
  disc: [
    { q: "Why is the folk theorem sometimes called both good news and bad news?", a: "Good: repeated interaction can support cooperation without contracts. Bad: it supports so many outcomes, including unfair ones, that it predicts very little on its own." },
    { q: "What decides which of the many sustainable outcomes a community ends up with?", a: "History, norms, bargaining power, communication and focal points. Social institutions pick among equilibria that game theory says are all possible." }
  ]
};

EXTRAS.m9l1 = {
  plain: "When others have private information, think of it as a hidden “type” and update your belief about it using evidence and Bayes' rule.",
  ex: [{ t: "Is this supplier reliable?", b: R`<p>Before working with a supplier, you believe there is a 70% chance it is reliable. Reliable suppliers deliver on time 90% of the time; unreliable ones 40%.</p>
<table class="tbl"><tr><th></th><th>Reliable (0.7)</th><th>Unreliable (0.3)</th><th>Total</th></tr>
<tr><td>On time</td><td>0.7 × 0.9 = 0.63</td><td>0.3 × 0.4 = 0.12</td><td>0.75</td></tr>
<tr><td>Late</td><td>0.7 × 0.1 = 0.07</td><td>0.3 × 0.6 = 0.18</td><td>0.25</td></tr></table>
<p>Each cell is “chance of the type × chance of what we saw, given that type”. After an on-time delivery, the belief becomes $0.63 / 0.75 = 0.84$. After a late one it drops to $0.07/0.25 = 0.28$. One late delivery hurts the supplier's reputation much more than one on-time delivery helps it.</p>` }],
  disc: [
    { q: "Why does a late delivery change your belief so much more than an on-time one?", a: "Because on-time deliveries are common for both types (90% and 40%), while late ones are much more typical of unreliable suppliers (60% vs 10%). Evidence that differs a lot between types is more informative." },
    { q: "Give an example where you update a belief about someone's “type” in everyday life.", a: "Judging a new classmate's reliability from how they handle the first group task, or a store's honesty from the first purchase. Good answers mention a prior belief and how evidence changed it." }
  ]
};

EXTRAS.m9l2 = {
  plain: "In a Bayesian Nash equilibrium, every type of every player picks the best action on average over what they believe about the others.",
  ex: [{ t: "Bidding half your value in a first-price auction", b: R`<p>Two bidders; each one's value is equally likely to be anywhere between 0 and 1 (think ₱0 to ₱1,000), and only they know it. Suppose the rival bids half of her value. If you bid $b$, you win when her bid $v_2/2$ is below $b$, that is when $v_2 &lt; 2b$, which has probability $2b$.</p>
$$\text{expected profit} = (v - b) \times 2b$$
<p>This is largest when its slope is zero: $2v - 4b = 0$, so $b = v/2$. Bidding half your value is a best response to a rival who bids half her value: a Bayesian Nash equilibrium. Someone who values the item at ₱800 bids ₱400.</p>` }],
  disc: [
    { q: "Why must a strategy in a Bayesian game say what every type would do, not just your actual type?", a: "Because the other players do not know your type. To find their best response, they must think about what each of your possible types would do, so equilibrium is a plan for every type." },
    { q: "Why do bidders shade their bids below their values in first-price auctions?", a: "Bidding your full value means winning gives zero profit. Bidding lower risks losing but leaves profit when you win; the equilibrium balances the two." }
  ]
};

EXTRAS.m9l3 = {
  plain: "A signal works when it is cheap enough for the good type to send but too expensive for the bad type to copy.",
  ex: [{ t: "Warranties as a signal of quality", b: R`<p>Buyers pay ₱1,500 more for an appliance they believe is high quality. A warranty costs a <b>good</b> maker ₱200 per year of coverage (few breakdowns) and a <b>poor</b> maker ₱1,000 per year (many breakdowns).</p>
<table class="tbl"><tr><th>Condition</th><th>Working</th><th>Warranty length</th></tr>
<tr><td>Poor maker will not copy</td><td>1,000 × years ≥ 1,500</td><td>at least 1.5 years</td></tr>
<tr><td>Good maker still finds it worth it</td><td>200 × years ≤ 1,500</td><td>at most 7.5 years</td></tr></table>
<p>Any warranty between 1.5 and 7.5 years separates the types; the cheapest for the good maker is 1.5 years. This is why long warranties reassure buyers: they are believable precisely because they would be ruinous for a bad product.</p>` }],
  disc: [
    { q: "Name a signal you have sent or seen, and explain why the bad type cannot easily copy it.", a: "A university degree (hard to finish without ability and effort), a money-back guarantee (costly for poor products), a long track record of reviews. Good answers point to a cost that differs between types." },
    { q: "Can signalling be wasteful for society?", a: "Yes. If education only signals ability and does not raise it, the years spent are a cost that only sorts people. That is part of the debate about credential inflation." }
  ]
};

EXTRAS.m9l4 = {
  plain: "When one side knows more, good products can be driven out of the market; menus of options can make people reveal themselves.",
  ex: [{ t: "A market for used cars", b: R`<p>Half the used cars of a model are good, half are lemons. Sellers know which they have; buyers do not.</p>
<table class="tbl"><tr><th>Car</th><th>Worth to the seller</th><th>Worth to a buyer</th></tr>
<tr><td>Good</td><td>₱400,000</td><td>₱500,000</td></tr>
<tr><td>Lemon</td><td>₱150,000</td><td>₱200,000</td></tr></table>
<p>A buyer who cannot tell them apart will pay at most the average, $0.5(500{,}000) + 0.5(200{,}000) = ₱350{,}000$. But good-car owners want at least ₱400,000, so they leave the market. Buyers then know only lemons remain, and the price falls to about ₱200,000. Trade in good cars disappears, even though every buyer values a good car more than its seller does.</p>
<p>Fixes include inspections, warranties (signalling) and dealer reputations.</p>` }],
  disc: [
    { q: "How does an insurance company use screening?", a: "It offers a menu: a low-premium plan with a high deductible and a high-premium plan with a low deductible. Low-risk customers pick the first, high-risk customers the second, revealing their type through their choice." },
    { q: "Where else might adverse selection appear?", a: "Health insurance (the sickest buy the most coverage), loans (the riskiest borrowers accept high interest), online second-hand markets, hiring. Each has hidden quality on one side." }
  ]
};

EXTRAS.m10l1 = {
  plain: "In a large population, strategies that earn more than average spread, as if by natural selection or imitation.",
  ex: [{ t: "A tipping point between two habits", b: R`<p>Shop owners either give fixed prices (A) or haggle (B). Payoffs when two owners' habits meet (for example, when they share suppliers): A with A = 3, A with B = 1, B with A = 2, B with B = 2.</p>
<table class="tbl"><tr><th>Share of A, x</th><th>Fitness of A: $3x + 1(1-x)$</th><th>Fitness of B: $2x + 2(1-x)$</th><th>What spreads</th></tr>
<tr><td>0.4</td><td>1.8</td><td>2.0</td><td>B</td></tr>
<tr><td>0.5</td><td>2.0</td><td>2.0</td><td>Neither (tipping point)</td></tr>
<tr><td>0.7</td><td>2.4</td><td>2.0</td><td>A</td></tr></table>
<p>Average fitness at x = 0.4 is $0.4(1.8) + 0.6(2.0) = 1.92$. Below 50% A dies out; above it, A takes over. Which habit wins depends on where the population starts.</p>` }],
  disc: [
    { q: "Do the players in evolutionary game theory need to be rational?", a: "No. Strategies spread because they do well, through imitation, word of mouth or survival, not because anyone calculates. This makes the theory useful for animals, cultures and businesses." },
    { q: "What could push a population over a tipping point?", a: "A campaign, a new law, a big firm adopting a practice, or a group of early adopters. Once past the tipping point, the better-coordinated habit spreads by itself." }
  ]
};

EXTRAS.m10l2 = {
  plain: "When fighting is costly, populations settle on a mix of aggressive and peaceful behaviour.",
  ex: [{ t: "Checking the stable mix of Hawks", b: R`<p>Resource value V = 4, cost of losing a fight C = 10. Payoffs: Hawk vs Hawk $(4 - 10)/2 = -3$; Hawk vs Dove 4; Dove vs Hawk 0; Dove vs Dove 2.</p>
<table class="tbl"><tr><th>Share of Hawks</th><th>Hawk fitness</th><th>Dove fitness</th></tr>
<tr><td>0.2</td><td>0.2(−3) + 0.8(4) = 2.6</td><td>0.2(0) + 0.8(2) = 1.6</td></tr>
<tr><td>0.4 = V/C</td><td>0.4(−3) + 0.6(4) = 1.2</td><td>0.4(0) + 0.6(2) = 1.2</td></tr>
<tr><td>0.6</td><td>0.6(−3) + 0.4(4) = −0.2</td><td>0.6(0) + 0.4(2) = 0.8</td></tr></table>
<p>Few Hawks: Hawks do better and grow. Many Hawks: Doves do better. The population settles at 40% Hawks, where both earn the same.</p>` }],
  disc: [
    { q: "What happens to the Hawk share if fights become more costly (C rises)?", a: "It falls, because V/C gets smaller. Raising the cost of conflict, for example with stronger penalties, reduces aggression in the long run." },
    { q: "Where do you see Hawk–Dove situations among people or businesses?", a: "Merging into traffic, aggressive versus cooperative bargaining, price wars between firms. Mixes of both behaviours persist because each does well when the other is common." }
  ]
};

EXTRAS.m10l3 = {
  plain: "An evolutionarily stable strategy cannot be invaded: a few newcomers using anything else do worse.",
  ex: [{ t: "Is “always defect” stable?", b: R`<p>In a Prisoner's Dilemma population (T = 5, R = 3, P = 1, S = 0), suppose everyone defects and a few cooperators appear.</p>
<ul><li>A defector meeting the usual defectors earns $u(D, D) = 1$.</li>
<li>A mutant cooperator meeting defectors earns $u(C, D) = 0 &lt; 1$.</li></ul>
<p>The first ESS condition holds strictly, so cooperators die out: defection is an ESS. Now Rock–Paper–Scissors: everyone playing Rock is invaded by Paper (which beats it), so no pure strategy is an ESS there.</p>` }],
  disc: [
    { q: "How is an ESS different from a Nash equilibrium?", a: "Every ESS is a Nash equilibrium, but it adds a stability test: if a mutant does exactly as well against the residents, the resident must do better against the mutant. Some Nash equilibria fail this." },
    { q: "Why might cooperation still survive in real populations, even though defection is an ESS in the one-shot game?", a: "Because real interactions are repeated, people meet relatives and neighbours more often, and reputations exist. These change the game, making strategies like Tit-for-Tat stable." }
  ]
};

EXTRAS.m10l4 = {
  plain: "The replicator equation says how fast each strategy's share changes: it grows in proportion to how much it beats the average.",
  ex: [{ t: "One step of the replicator equation", b: R`<p>Back to the fixed-price (A) versus haggling (B) example with $x = 0.4$: $f_A = 1.8$ and $f_B = 2.0$.</p>
$$\dot x = x(1-x)(f_A - f_B) = 0.4 \times 0.6 \times (-0.2) = -0.048$$
<p>The share of A is falling at about 0.048 per unit of time. As x falls, A does even worse, so the decline speeds up until A disappears. Starting at $x = 0.6$ instead, $f_A = 2.2 &gt; 2.0$ and $\dot x = 0.6 \times 0.4 \times 0.2 = +0.048$: A grows.</p>
<p>The factor $x(1 - x)$ means change is slow when a strategy is very rare or very common, and fastest in between.</p>` }],
  disc: [
    { q: "Why does the replicator equation never create a strategy that is not already present?", a: "Because the growth rate is multiplied by the current share x. If x = 0 it stays 0. New strategies need mutation or innovation, which is outside this equation." },
    { q: "Learning algorithms can behave like the replicator equation. What does that suggest?", a: "That ideas from evolution (stability, cycles, invasion) can describe how computer agents or people learn by trial and error. The companion app Strategic Chaos Steps explores this." }
  ]
};

EXTRAS.m11l1 = {
  plain: "In cooperative games, we list how much each possible group could earn on its own, then ask how to share.",
  ex: [{ t: "Carpooling to Makati", b: R`<p>Ana, Ben and Cara commute to the same area. The table shows the monthly <b>savings</b> (₱) each group gets by sharing rides instead of travelling alone.</p>
<table class="tbl"><tr><th>Group S</th><th>Savings v(S)</th><th>Why</th></tr>
<tr><td>Anyone alone</td><td>0</td><td>No sharing</td></tr>
<tr><td>Ana + Ben</td><td>200</td><td>Ana's route passes Ben's house</td></tr>
<tr><td>Ana + Cara</td><td>200</td><td>Ana's route passes Cara's house</td></tr>
<tr><td>Ben + Cara</td><td>100</td><td>Their homes are farther apart</td></tr>
<tr><td>All three</td><td>350</td><td>One car for everyone</td></tr></table>
<p>The game is superadditive: for example, all three (350) is more than Ana + Ben (200) plus Cara alone (0). The next two lessons ask how to split the ₱350.</p>` }],
  disc: [
    { q: "Why does Ana seem more valuable than Ben or Cara in the carpool?", a: "Every pair that includes Ana saves 200, while Ben and Cara together save only 100. Her route connects the others, so any fair split should give her more." },
    { q: "When is a cooperative (coalitional) model more suitable than a non-cooperative one?", a: "When people can make binding agreements, like contracts or business partnerships, and the main question is how to share the gains rather than how each acts alone." }
  ]
};

EXTRAS.m11l2 = {
  plain: "The core is the set of ways to share the total so that no group would be better off leaving.",
  ex: [{ t: "Is a split in the carpool core?", b: R`<p>Total savings ₱350. A split $(x_A, x_B, x_C)$ is in the core if every group gets at least what it could save alone.</p>
<table class="tbl"><tr><th>Split</th><th>Ana + Ben ≥ 200?</th><th>Ana + Cara ≥ 200?</th><th>Ben + Cara ≥ 100?</th><th>In the core?</th></tr>
<tr><td>(150, 100, 100)</td><td>250 ✓</td><td>250 ✓</td><td>200 ✓</td><td>Yes</td></tr>
<tr><td>(250, 50, 50)</td><td>300 ✓</td><td>300 ✓</td><td>100 ✓</td><td>Yes (just)</td></tr>
<tr><td>(30, 160, 160)</td><td>190 ✗</td><td>190 ✗</td><td>320 ✓</td><td>No: Ana and Ben would leave and carpool as a pair</td></tr></table>
<p>Working through the conditions shows Ana's share must be between ₱50 and ₱250. The core is often large, so it narrows the choices but does not pick one split.</p>` }],
  disc: [
    { q: "What does it mean if the core of a game is empty?", a: "That every possible split leaves some group better off on its own, so any grand agreement is unstable. Groups will keep breaking up and re-forming." },
    { q: "Why might people accept a split that is in the core but feels unfair?", a: "Because nobody can do better by leaving. Stability and fairness are different; the next lesson's Shapley value is one answer to the fairness question." }
  ]
};

EXTRAS.m11l3 = {
  plain: "The Shapley value pays each person their average extra contribution, averaged over every order in which the group could form.",
  ex: [{ t: "The Shapley value of the carpool", b: R`<p>List all 6 orders in which the three could join, and how much each adds when they arrive:</p>
<table class="tbl"><tr><th>Order</th><th>Ana adds</th><th>Ben adds</th><th>Cara adds</th></tr>
<tr><td>Ana, Ben, Cara</td><td>0</td><td>200</td><td>150</td></tr>
<tr><td>Ana, Cara, Ben</td><td>0</td><td>150</td><td>200</td></tr>
<tr><td>Ben, Ana, Cara</td><td>200</td><td>0</td><td>150</td></tr>
<tr><td>Ben, Cara, Ana</td><td>250</td><td>0</td><td>100</td></tr>
<tr><td>Cara, Ana, Ben</td><td>200</td><td>150</td><td>0</td></tr>
<tr><td>Cara, Ben, Ana</td><td>250</td><td>100</td><td>0</td></tr>
<tr><td><b>Average</b></td><td><b>150</b></td><td><b>100</b></td><td><b>100</b></td></tr></table>
<p>How a cell is computed: in the order “Ben, Cara, Ana”, Ana joins a group (Ben + Cara) worth 100 and makes it 350, so she adds 250. The Shapley split is (₱150, ₱100, ₱100), it adds up to 350, and it is in the core.</p>` }],
  disc: [
    { q: "Why average over all orders instead of using one order?", a: "Because joining early or late is an accident of timing. Averaging removes that luck, so each person is paid for what they really bring." },
    { q: "Where could the Shapley value be used at work or school?", a: "Sharing credit or bonuses in a team, splitting the cost of a shared service between departments, dividing a group project grade fairly, or measuring which input features matter most in machine learning (SHAP values)." }
  ]
};

EXTRAS.m11l4 = {
  plain: "Nash bargaining splits the gains from a deal fairly: each side gets what they could get by walking away, plus a share of the extra.",
  ex: [{ t: "Selling a used motorcycle", b: R`<p>A seller has another buyer offering ₱40,000. You value the motorcycle at ₱60,000 and have no other option.</p>
<table class="tbl"><tr><th>Item</th><th>Value</th></tr>
<tr><td>Seller walks away with</td><td>₱40,000</td></tr>
<tr><td>Buyer walks away with</td><td>₱0 surplus</td></tr>
<tr><td>Gain from trading (the pie)</td><td>₱60,000 − ₱40,000 = ₱20,000</td></tr>
<tr><td>Equal power: each gets half the gain</td><td>₱10,000</td></tr>
<tr><td>Agreed price</td><td>₱40,000 + ₱10,000 = ₱50,000</td></tr></table>
<p>If the seller bargains better (β = 0.75), the seller gets 75% of the gain: price ₱55,000. Improving your walk-away option is the surest way to improve your deal.</p>` }],
  disc: [
    { q: "Why does a better outside option strengthen your bargaining position?", a: "Because the deal must give you at least what you get by walking away. Raising that floor moves the whole split in your favour." },
    { q: "What else, besides outside options, can affect bargaining power?", a: "Patience (who can wait longer, see Module 15), information, deadlines, reputation, and how costly delay is to each side." }
  ]
};

EXTRAS.m12l1 = {
  plain: "There are four classic auction formats; they look different but are closely related.",
  ex: [{ t: "One item, three bidders", b: R`<p>A painting is worth ₱500, ₱450 and ₱300 to three bidders.</p>
<table class="tbl"><tr><th>Format</th><th>What happens</th><th>Winner pays about</th></tr>
<tr><td>English (rising price)</td><td>The ₱300 bidder drops out first, then the ₱450 bidder</td><td>₱450</td></tr>
<tr><td>Second-price sealed</td><td>Everyone bids their value; the highest wins</td><td>₱450 (second-highest bid)</td></tr>
<tr><td>Dutch (falling price)</td><td>The ₱500 bidder stops the clock a bit below ₱500</td><td>Their own, shaded bid</td></tr>
<tr><td>First-price sealed</td><td>Same logic as Dutch</td><td>Their own, shaded bid</td></tr></table>
<p>English and second-price auctions give the same result; so do Dutch and first-price. Module 12, lesson 3 shows that on average all four raise the same revenue under standard assumptions.</p>` }],
  disc: [
    { q: "Which format would you choose to sell a house quickly, and why?", a: "A Dutch or first-price sealed auction ends quickly; an English auction may reveal more about values and build excitement. Good answers weigh speed, transparency and the risk of bidders colluding." },
    { q: "Where have you seen auctions in daily life?", a: "Online marketplaces, government procurement (reverse auctions where the lowest bid wins), ad spaces on search engines, fish markets, spectrum licences for mobile networks." }
  ]
};

EXTRAS.m12l2 = {
  plain: "In a second-price auction, bidding exactly what the item is worth to you is always safe.",
  ex: [{ t: "Why overbidding and underbidding can only hurt", b: R`<p>The item is worth ₱800 to you. The highest other bid is r (you do not know it).</p>
<table class="tbl"><tr><th>Your bid</th><th>Case</th><th>Result</th><th>Compared with bidding 800</th></tr>
<tr><td>900 (over)</td><td>r = 850</td><td>You win, pay 850: lose ₱50</td><td>Worse: bidding 800 would lose the auction and lose nothing</td></tr>
<tr><td>900 (over)</td><td>r = 600</td><td>Win, pay 600: gain 200</td><td>Same</td></tr>
<tr><td>700 (under)</td><td>r = 750</td><td>You lose: gain 0</td><td>Worse: bidding 800 would win and gain 50</td></tr>
<tr><td>700 (under)</td><td>r = 600</td><td>Win, pay 600: gain 200</td><td>Same</td></tr></table>
<p>Truthful bidding is never worse and sometimes better: weakly dominant.</p>` }],
  disc: [
    { q: "Why does your bid not affect the price you pay in a second-price auction?", a: "The price is set by the second-highest bid, which belongs to someone else. Your bid only decides whether you win." },
    { q: "Can you think of a reason a bidder might still not bid truthfully?", a: "If the seller might cheat by inventing a fake second bid, if bidders collude, or if winning has value beyond the item (bragging rights). The theory assumes honest rules." }
  ]
};

EXTRAS.m12l3 = {
  plain: "In a first-price auction, bid below your value; with more rivals, bid closer to your value.",
  ex: [{ t: "How much to shade your bid", b: R`<p>Values are spread evenly between ₱0 and ₱1,000. Your value is ₱900.</p>
<table class="tbl"><tr><th>Bidders n</th><th>Bid $= \tfrac{n-1}{n} \times 900$</th><th>Seller's expected revenue $\tfrac{n-1}{n+1} \times 1000$</th></tr>
<tr><td>2</td><td>₱450</td><td>₱333</td></tr>
<tr><td>3</td><td>₱600</td><td>₱500</td></tr>
<tr><td>5</td><td>₱720</td><td>₱667</td></tr>
<tr><td>10</td><td>₱810</td><td>₱818</td></tr></table>
<p>More competition pushes bids toward values and raises revenue. The revenue column is the same for a second-price auction: revenue equivalence.</p>` }],
  disc: [
    { q: "Why does adding bidders matter more to a seller than choosing the auction format?", a: "Under standard assumptions every format gives the same average revenue, but more bidders always raise it. Attracting participants is the seller's best lever." },
    { q: "When might revenue equivalence fail?", a: "When bidders dislike risk (first-price then raises more), when values are linked (English auctions reveal information), or when bidders differ a lot. Real auction design deals with these cases." }
  ]
};

EXTRAS.m12l4 = {
  plain: "Mechanism design chooses the rules of a game so that people acting in their own interest produce the outcome you want.",
  ex: [{ t: "“I cut, you choose”", b: R`<p>Two siblings must share a cake fairly, and each wants more. The rule: one sibling cuts, the other chooses first.</p>
<ul><li>The cutter knows the chooser will take the bigger piece, so the cutter's best move is to cut as evenly as possible.</li>
<li>The chooser always gets at least half (in their own opinion).</li></ul>
<p>Nobody needs to be honest or kind: the rule makes fairness the selfish choice. That is mechanism design in one sentence. The same thinking designs auctions, school admissions (Module 15) and tax systems.</p>` }],
  disc: [
    { q: "Design a rule for dividing household chores fairly between two people.", a: "One possibility: one person splits the chores into two lists, the other picks a list. Like cake cutting, the splitter has an incentive to make the lists equally burdensome." },
    { q: "Why is mechanism design called “reverse game theory”?", a: "Ordinary game theory starts with the rules and predicts the outcome. Mechanism design starts with the desired outcome and works backwards to the rules." }
  ]
};

EXTRAS.a1l1 = {
  plain: "A shared signal, like a traffic light, can coordinate players on outcomes that are better than any Nash equilibrium without a signal.",
  ex: [{ t: "A simple 50/50 traffic light", b: R`<p>The light shows “1 goes, 2 yields” or “1 yields, 2 goes” with probability 1/2 each, never both go and never both yield.</p>
<table class="tbl"><tr><th>Driver 1 is told</th><th>So driver 2 is</th><th>Obey gives</th><th>Disobey gives</th></tr>
<tr><td>Go</td><td>yielding</td><td>7</td><td>6 (yield too)</td></tr>
<tr><td>Yield</td><td>going</td><td>2</td><td>0 (crash)</td></tr></table>
<p>Obeying is always best, so this is a correlated equilibrium. Each driver averages $(7 + 2)/2 = 4.5$. The lesson's light, which sometimes tells both to yield, does even better (5 each), because “both yield” is a good outcome that neither pure equilibrium uses.</p>` }],
  disc: [
    { q: "Why must each driver see only their own instruction?", a: "If driver 1 also saw driver 2's instruction, “both yield” would tell driver 1 the coast is clear, and driver 1 would go. Hiding information is what makes the better recommendation stable." },
    { q: "Give a real “correlation device” that helps people coordinate.", a: "Traffic lights, queue numbers at a bank, a teacher assigning presentation order, odd–even number coding for cars. Each tells people what to do in a way they are happy to follow." }
  ]
};

EXTRAS.a1l2 = {
  plain: "Some equilibria only work if nobody ever makes a mistake; requiring them to survive tiny mistakes removes the silly ones.",
  ex: [{ t: "The entry game with trembles", b: R`<p>In the entry game (Module 6), (Out, Fight) is a Nash equilibrium: fighting is never tested because the entrant stays out.</p>
<p>Now suppose the entrant enters by mistake with probability 0.01. Then the incumbent's choice matters: Fight gives it a lower payoff than Accommodate whenever entry happens. So Fight is not a best response once mistakes are possible, and (Out, Fight) is not trembling-hand perfect. Only (In, Accommodate) survives, the same answer subgame perfection gives.</p>` }],
  disc: [
    { q: "Why is “what if someone makes a mistake?” a reasonable test for a prediction?", a: "Real people and machines do make small errors. A prediction that collapses the first time someone slips is not a reliable description of behaviour." },
    { q: "Name a rule or policy at your workplace or school that only works if nobody ever makes a mistake.", a: "For example, a penalty that is so severe nobody would really enforce it, or a system where one missed email breaks the process. Good answers point to plans that look stable on paper but fail after one slip." }
  ]
};

EXTRAS.a1l3 = {
  plain: "An equilibrium always exists in finite games because of a mathematical fact: a continuous map of a closed, solid shape to itself must leave some point fixed.",
  ex: [{ t: "Finding a fixed point by repeating", b: R`<p>Take $f(x) = x/2 + 1$ on the interval from 0 to 4. Start anywhere and apply $f$ again and again:</p>
<table class="tbl"><tr><th>Step</th><th>x</th></tr>
<tr><td>0</td><td>0</td></tr><tr><td>1</td><td>1</td></tr><tr><td>2</td><td>1.5</td></tr><tr><td>3</td><td>1.75</td></tr><tr><td>4</td><td>1.875</td></tr></table>
<p>The values approach 2, the fixed point: $f(2) = 2/2 + 1 = 2$. But repeating does not always work. In Matching Pennies, repeatedly switching to the best response goes round in circles forever, even though the fixed point (1/2, 1/2) exists. Existence and finding are different questions.</p>` }],
  disc: [
    { q: "Why is it useful to know an equilibrium exists, even if we cannot compute it?", a: "It tells us the search is not pointless and that predictions based on equilibrium are at least possible. Much of economics and engineering relies on such existence results." },
    { q: "Can you think of an everyday “fixed point”?", a: "Stirring a cup of coffee: some point of the liquid ends up where it started (Brouwer). Or a crumpled map of a city placed on the city: one point is exactly above the place it shows." }
  ]
};

EXTRAS.a1l4 = {
  plain: "To find mixed equilibria by computer, guess which actions are used, then solve the “make the other indifferent” equations.",
  ex: [{ t: "Rock–Paper–Scissors by support enumeration", b: R`<p>Guess that the column player uses all three actions with probabilities $(y_R, y_P, y_S)$. Against this mix the row player's payoffs (win +1, lose −1) are:</p>
<table class="tbl"><tr><th>Row plays</th><th>Expected payoff</th></tr>
<tr><td>Rock</td><td>$y_S - y_P$</td></tr>
<tr><td>Paper</td><td>$y_R - y_S$</td></tr>
<tr><td>Scissors</td><td>$y_P - y_R$</td></tr></table>
<p>Indifference means all three are equal. They add up to 0, so each must be 0: $y_R = y_P = y_S = 1/3$. All probabilities are between 0 and 1, so the check passes. The same works for the row player: the unique equilibrium is 1/3 each.</p>` }],
  disc: [
    { q: "Why does the number of support pairs grow so fast?", a: "A player with k actions has 2^k − 1 possible non-empty supports. With 10 actions each, that is about a million pairs to try." },
    { q: "If computers find large games hard, how might real players reach an equilibrium?", a: "Often they do not, or only roughly, through experience and learning. That is why studying learning dynamics (Strategic Chaos Steps) is important." }
  ]
};

EXTRAS.a2l1 = {
  plain: "When you cannot see everything that happened, you must make one choice that covers all the situations you might be in.",
  ex: [{ t: "Deriving the poker numbers", b: R`<p><b>Player 2's indifference.</b> If player 1 bets with High always and with Low with probability $b$, then after a bet the chance the card is High is $\frac{0.5}{0.5 + 0.5b} = \frac{1}{1+b}$.</p>
<ul><li>Fold: player 2 gets −1.</li>
<li>Call: player 2 gets −2 if High and +2 if Low: $\frac{-2 + 2b}{1+b}$.</li>
<li>Equal when $-2 + 2b = -(1 + b)$, so $3b = 1$ and $b = 1/3$.</li></ul>
<p><b>Player 1's indifference with Low.</b> If player 2 calls with probability $c$: folding gives −1; bluffing gives $c(-2) + (1-c)(+1) = 1 - 3c$. Equal when $1 - 3c = -1$, so $c = 2/3$.</p>
<p><b>Value.</b> With High, player 1 gets $\tfrac23(2) + \tfrac13(1) = \tfrac53$; with Low, −1 either way. Average: $\tfrac12 \cdot \tfrac53 + \tfrac12 \cdot (-1) = \tfrac13$.</p>` }],
  disc: [
    { q: "Why does player 1 not bluff every time with a Low card?", a: "Then a bet would usually mean Low, and player 2 would always call, punishing the bluffs. Bluffing works only if it is rare enough that calling is risky." },
    { q: "Where do people “bluff” outside of card games?", a: "Negotiations (“I have another offer”), job interviews, business announcements, sports. In each, sometimes acting strong when weak keeps the other side guessing." }
  ]
};

EXTRAS.a2l2 = {
  plain: "A perfect Bayesian equilibrium requires sensible beliefs and best choices given those beliefs, even in situations that should never happen.",
  ex: [{ t: "Beliefs in a warranty signalling game", b: R`<p>Use the warranty example from Module 9: good makers offer a 2-year warranty, poor makers offer none.</p>
<table class="tbl"><tr><th>Part of the PBE</th><th>In this example</th></tr>
<tr><td>Strategies</td><td>Good: 2-year warranty. Poor: no warranty</td></tr>
<tr><td>Beliefs on the path (Bayes' rule)</td><td>Warranty → good for sure; no warranty → poor for sure</td></tr>
<tr><td>Belief off the path</td><td>A 5-year warranty (nobody offers it): must still be specified, e.g. “good”</td></tr>
<tr><td>Best responses</td><td>Buyers pay the premium only with a warranty; neither maker wants to switch</td></tr></table>
<p>This is a <b>separating</b> equilibrium. If both makers offered no warranty, buyers would keep the prior belief: a <b>pooling</b> equilibrium.</p>` }],
  disc: [
    { q: "Why do we need beliefs about situations that never happen in equilibrium?", a: "Because those beliefs decide whether anyone would want to go there. An unreasonable belief about an off-path move can keep a strange equilibrium alive, as with the empty threat R in the lesson." },
    { q: "Give an everyday example of updating beliefs about someone from their action.", a: "A job applicant who brings a portfolio, a restaurant with a long queue, a friend who replies quickly. Each action changes what we believe about their type." }
  ]
};

EXTRAS.a2l3 = {
  plain: "A small doubt about whether you are “tough”, plus a long future, makes it worth acting tough now to protect your reputation.",
  ex: [{ t: "Is fighting today worth it?", b: R`<p>A normal (soft) chain faces an entrant in town 1, and two more towns follow. Payoffs per town: entrant stays out → chain 5; entrant enters and chain accommodates → chain 2; chain fights → chain 0.</p>
<table class="tbl"><tr><th>Plan</th><th>Town 1</th><th>Later towns</th><th>Total</th></tr>
<tr><td>Accommodate now (reputation lost, both later entrants enter)</td><td>2</td><td>2 + 2</td><td>6</td></tr>
<tr><td>Fight now (keeps the next entrant out; the last one enters)</td><td>0</td><td>5 + 2</td><td>7</td></tr></table>
<p>Fighting costs 2 today but gains 3 tomorrow. With more towns left, fighting is worth even more. Near the end, the gain disappears, and the soft chain starts accommodating.</p>` }],
  disc: [
    { q: "Why does reputation matter more at the start of a relationship than at the end?", a: "Because there is more future to protect. Near the end, the benefits of being seen as tough or honest are small, so behaviour slips." },
    { q: "How do teachers or parents use reputation?", a: "By enforcing the first broken rule firmly, even when it is costly, so that later rules are believed. A reputation for following through saves effort later." }
  ]
};

EXTRAS.a2l4 = {
  plain: "Free advice is believed only when interests are aligned; whoever designs the evidence can shape decisions even when everyone reasons correctly.",
  ex: [{ t: "A school designing its grades", b: R`<p>40% of a school's graduates are strong. Employers hire a graduate if the chance they are strong is at least 60%. The school wants as many graduates hired as possible.</p>
<table class="tbl"><tr><th>Grading policy</th><th>Who is hired</th><th>Share hired</th></tr>
<tr><td>No grades</td><td>Belief 0.4 &lt; 0.6: nobody</td><td>0%</td></tr>
<tr><td>Perfectly honest grades</td><td>Only the strong</td><td>40%</td></tr>
<tr><td>Best design: an “A” to every strong graduate and to 4/9 of the others</td><td>Every “A” graduate</td><td>$0.4/0.6 \approx 67\%$</td></tr></table>
<p>Check: share of “A” grades is $0.4 + 0.6 \times 4/9 = 0.667$; among them the strong are $0.4/0.667 = 0.6$, exactly enough. The 4/9 comes from the formula $x = \frac{\mu_0(1-t)}{t(1-\mu_0)} = \frac{0.4 \times 0.4}{0.6 \times 0.6}$.</p>` }],
  disc: [
    { q: "Is the school in the example being dishonest?", a: "Not exactly: employers know the policy and reason correctly about it. But it shows how much power lies in designing the information. That is why grade inflation and rating standards are debated." },
    { q: "When would you trust advice from a salesperson?", a: "When their reward is tied to your satisfaction (returns, repeat business, reviews), when they recommend something cheaper than they could, or when you can check the advice. Otherwise treat it as cheap talk." }
  ]
};

EXTRAS.a3l1 = {
  plain: "When delay is costly, rational negotiators agree immediately, and the more patient side gets the bigger share.",
  ex: [{ t: "Two agents splitting a ₱10,000 commission", b: R`<p>Agent 1 offers first. Agent 1 is patient ($\delta_1 = 0.9$); agent 2 needs money soon ($\delta_2 = 0.8$).</p>
$$x_1 = \frac{1 - 0.8}{1 - 0.9 \times 0.8} = \frac{0.2}{0.28} \approx 0.714$$
<table class="tbl"><tr><th>Who</th><th>Share</th><th>Pesos</th></tr>
<tr><td>Agent 1 (patient, offers first)</td><td>0.714</td><td>₱7,143</td></tr>
<tr><td>Agent 2 (impatient)</td><td>0.286</td><td>₱2,857</td></tr></table>
<p>With equal patience (0.9 each), the split would be about ₱5,263 / ₱4,737. Agent 2's impatience costs over ₱1,800.</p>` }],
  disc: [
    { q: "Why do rational players agree at once in the Rubinstein model?", a: "Every delay shrinks the value of the deal for both. Since both can calculate the eventual split, waiting only destroys value, so the first offer is the right one and is accepted." },
    { q: "Why do real negotiations sometimes drag on for weeks?", a: "Private information (each side does not know the other's patience or outside options), the need to signal toughness, commitments to constituents, or emotions. Delay is how people learn about each other." }
  ]
};

EXTRAS.a3l2 = {
  plain: "The deferred-acceptance algorithm always finds a stable matching, where no pair would rather break away together.",
  ex: [{ t: "Who proposes matters", b: R`<p>Two applicants and two companies: Dan prefers P to Q, Eva prefers Q to P; company P prefers Eva, company Q prefers Dan.</p>
<table class="tbl"><tr><th>Who proposes</th><th>Round 1</th><th>Result</th><th>Who is happy</th></tr>
<tr><td>Applicants</td><td>Dan → P, Eva → Q, nobody rejected</td><td>Dan–P, Eva–Q</td><td>Both applicants get their first choice</td></tr>
<tr><td>Companies</td><td>P → Eva, Q → Dan, nobody rejected</td><td>Eva–P, Dan–Q</td><td>Both companies get their first choice</td></tr></table>
<p>Both results are stable: in each, someone in every possible blocking pair is already happy. The proposing side gets its best stable outcome. Try it in the tool below.</p>` }],
  disc: [
    { q: "If you were designing a school admission system, which side would you let propose, and why?", a: "Usually the students: they then get their best stable school, and listing true preferences is safe for them. Real systems in Boston and New York made this choice." },
    { q: "Why might an unstable matching break down in practice?", a: "Blocking pairs have a reason to make side deals: a student and a school that both prefer each other will try to bypass the system. That is what happened to early medical residency markets before the match was introduced." }
  ]
};

EXTRAS.a3l3 = {
  plain: "In traffic everyone chooses the fastest route for themselves; the result can be slow for all, and a new road can even make it worse.",
  ex: [{ t: "When the shortcut helps and when it hurts", b: R`<p>Same network as the lesson: narrow roads take (drivers ÷ 100) minutes, highways 45 minutes.</p>
<table class="tbl"><tr><th>Drivers</th><th>Without shortcut</th><th>With shortcut</th><th>Effect</th></tr>
<tr><td>2,000</td><td>1000/100 + 45 = 55</td><td>2 × 2000/100 = 40</td><td>Helps (−15 min)</td></tr>
<tr><td>3,000</td><td>15 + 45 = 60</td><td>2 × 30 = 60</td><td>No change</td></tr>
<tr><td>4,000</td><td>20 + 45 = 65</td><td>2 × 40 = 80</td><td>Hurts (+15 min)</td></tr>
<tr><td>6,000</td><td>30 + 45 = 75</td><td>90</td><td>Hurts (+15 min)</td></tr></table>
<p>“Without”: drivers split half and half. “With”: everyone takes the shortcut up to 4,500 drivers; above that, some keep the old routes and every route takes 90 minutes.</p>` }],
  disc: [
    { q: "Why does each driver use the shortcut even though it makes everyone slower?", a: "For each individual driver, the shortcut is faster given what everyone else does. No single driver can fix the jam by switching back: it is a Prisoner's Dilemma on wheels." },
    { q: "What could a city do instead of building more roads?", a: "Congestion pricing (charging for crowded roads), better public transport, or closing the shortcut. Each changes the game so that selfish choices are closer to the best for everyone." }
  ]
};

EXTRAS.a3l4 = {
  plain: "In network games you care about your neighbours' actions; the network's shape decides which equilibria exist and who matters most.",
  ex: [{ t: "A study group as complements", b: R`<p>Four friends sit in a line: A – B – C – D. Each chooses study hours. Studying is more fun and useful when your neighbours also study: each hour your neighbours study raises the value of your own hour.</p>
<table class="tbl"><tr><th>Friend</th><th>Neighbours</th><th>Effect of one more neighbour studying</th></tr>
<tr><td>A, D (ends)</td><td>1</td><td>Small push</td></tr>
<tr><td>B, C (middle)</td><td>2</td><td>Bigger push</td></tr></table>
<p>In equilibrium, B and C study more than A and D because they have more neighbours pushing them. If a teacher can motivate only one student, motivating B or C spreads to more people: they are the key players.</p>` }],
  disc: [
    { q: "Why might vaccination be a game of substitutes on a network?", a: "If your neighbours are vaccinated, your risk of infection falls, so your own benefit from vaccination is smaller. This creates free-riding, as with the Wi-Fi example." },
    { q: "How would you find the “key player” in your class or office?", a: "Look for the person connected to many others, or the one whose absence would break the group into separate parts. Changing that person's behaviour changes the most people." }
  ]
};

EXTRAS.m13l1 = {
  plain: "Neighbouring destinations compete for visitors but can also gain by cooperating; game theory tells you when cooperation lasts.",
  ex: [{ t: "Joint marketing as a Prisoner's Dilemma", b: R`<p>Two destinations each earn B = 10 (thousand pesos per month) without a joint campaign. A joint campaign adds g = 8 to each if both pay the cost k = 2; if only one pays, the campaign is weaker (g/2 = 4 each), and the free-rider also steals s = 3 from the payer.</p>
<table class="tbl"><tr><th>Payoff</th><th>Formula</th><th>Value</th></tr>
<tr><td>R: both contribute</td><td>B + g − k</td><td>16</td></tr>
<tr><td>T: you free-ride</td><td>B + g/2 + s</td><td>17</td></tr>
<tr><td>S: you are free-ridden</td><td>B + g/2 − k − s</td><td>9</td></tr>
<tr><td>P: neither</td><td>B</td><td>10</td></tr></table>
<p>17 &gt; 16 &gt; 10 &gt; 9: a Prisoner's Dilemma, so one-off cooperation fails. But destinations meet every month: with grim trigger, cooperation lasts if $\delta \ge (17 - 16)/(17 - 10) = 1/7 \approx 0.14$. Almost any ongoing relationship is enough.</p>` }],
  disc: [
    { q: "What could a regional tourism office do to make cooperation easier?", a: "Make contributions visible, fund part of the campaign, punish free-riders by excluding them from shared promotion, or bundle tours so that destinations depend on each other." },
    { q: "Think of two businesses near you that both compete and cooperate. How?", a: "Restaurants on a food street compete for diners but together attract crowds; malls and nearby shops; universities that compete for students but share research. Good answers name both sides." }
  ]
};

EXTRAS.m13l2 = {
  plain: "Group projects and grading create strategic incentives; good rules make effort and honesty pay.",
  ex: [{ t: "Free-riding in a four-person group project", b: R`<p>Each student chooses effort. Every unit of effort raises the project's grade by $r = 2$ points, shared by all $n = 4$ members, and costs the student $c = 1$ point of time and stress.</p>
<table class="tbl"><tr><th>Quantity</th><th>Working</th><th>Value</th></tr>
<tr><td>What one unit of your effort returns to you</td><td>$r/n = 2/4$</td><td>0.5</td></tr>
<tr><td>What it costs you</td><td>$c$</td><td>1</td></tr>
<tr><td>What it returns to the whole group</td><td>$r$</td><td>2</td></tr></table>
<p>Since 0.5 &lt; 1, each student is tempted to slack off, even though effort is good for the group (2 &gt; 1). Fixes: peer evaluation that affects individual grades, smaller groups (raising r/n), or graded individual parts.</p>` }],
  disc: [
    { q: "How does peer evaluation change the game?", a: "It adds a personal reward for effort, so your own payoff from working rises above 0.5 per unit. If it rises above the cost of 1, effort becomes the selfish choice." },
    { q: "What could go wrong with peer evaluation, strategically?", a: "Students may give everyone high marks to avoid conflict, or form alliances. Good designs ask for relative rankings, anonymous ratings, or justifications." }
  ]
};

EXTRAS.m13l3 = {
  plain: "A good game-theory model follows a recipe: players, strategies, payoffs from data, equilibrium, and what changes when conditions change.",
  ex: [{ t: "Applying the recipe to two water-refilling stations", b: R`<table class="tbl"><tr><th>Step</th><th>Example</th></tr>
<tr><td>1. Players</td><td>Two refilling stations in one subdivision</td></tr>
<tr><td>2. Strategies</td><td>Price per gallon: ₱25 or ₱30</td></tr>
<tr><td>3. Payoffs</td><td>Profit = (price − ₱12 cost) × gallons; gallons from a week of sales records and a short survey of households</td></tr>
<tr><td>4. Solve</td><td>Find best responses and the Nash equilibrium (Module 3)</td></tr>
<tr><td>5. Comparative statics</td><td>What happens if the cost of water rises to ₱15? If a third station opens?</td></tr>
<tr><td>6. Check against reality</td><td>Do actual prices match the prediction? If not, which assumption is wrong?</td></tr>
<tr><td>7. Recommend</td><td>e.g. compete on delivery service instead of price</td></tr></table>` }],
  disc: [
    { q: "Which step of the recipe do beginners most often skip, and why does it matter?", a: "Step 3, justifying the payoffs with data. Without it, the model's numbers are arbitrary and its conclusions cannot be trusted." },
    { q: "Pick a situation from your own life and write the players, strategies and payoffs.", a: "Any clear answer works: for example, neighbours deciding whether to join a barangay clean-up (players: households; strategies: join or not; payoffs: cleanliness benefit minus time cost)." }
  ]
};

EXTRAS.m13l4 = {
  plain: "The final review: match each kind of situation to the right tool.",
  ex: [{ t: "Which tool would you use?", b: R`<table class="tbl"><tr><th>Situation</th><th>Tool</th><th>Module</th></tr>
<tr><td>Two airlines setting fares on the same route at the same time</td><td>Nash equilibrium, Bertrand</td><td>3, 7</td></tr>
<tr><td>A goalkeeper facing penalties</td><td>Mixed strategies</td><td>4</td></tr>
<tr><td>A company deciding whether to enter a market after seeing the incumbent's investment</td><td>Backward induction, credible threats</td><td>6</td></tr>
<tr><td>Neighbours keeping a shared street clean for years</td><td>Repeated games, grim trigger</td><td>8</td></tr>
<tr><td>Hiring when you cannot see ability</td><td>Signalling, screening</td><td>9</td></tr>
<tr><td>Sharing the savings of a carpool</td><td>Core, Shapley value</td><td>11</td></tr>
<tr><td>Assigning interns to departments</td><td>Stable matching</td><td>15</td></tr>
<tr><td>Deciding whether a new road will help traffic</td><td>Congestion games, Braess's paradox</td><td>15</td></tr></table>` }],
  disc: [
    { q: "Which module changed how you see everyday situations the most?", a: "There is no single right answer. Many learners pick the Prisoner's Dilemma (Module 2), credible threats (Module 6) or signalling (Module 9), because they appear everywhere once you notice them." },
    { q: "What would you like to model next with game theory?", a: "Choose something you care about at work, in your community or in the news, and follow the recipe of the previous lesson. Writing it down is the best way to keep what you learned." }
  ]
};
