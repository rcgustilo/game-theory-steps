/* Game Theory Steps — full lectures, part 3 (Level 2: modules 7–9). */
var LECTURES = window.LECTURES || {};
window.LECTURES = LECTURES;

/* ============================== MODULE 7: COMPETITION MODELS ============================== */

LECTURES.m7l1 = R`
<h3>Two firms, one market</h3>
<p>Imagine only two companies sell rice in a town. Each decides <b>how many sacks</b> to bring to the market this week. They decide at the same time. The more rice there is in total, the lower the price people will pay. This model was invented by the French mathematician Antoine Cournot in 1838, so it is called <b>Cournot competition</b>.</p>
<p>This is a game, but the choices are not "A or B". Each firm can choose <b>any number</b>. So instead of a matrix, we use formulas and graphs.</p>

<h3>Setting up the model</h3>
<p>The <b>price</b> depends on the total amount sold:</p>
$$P = a - (q_1+q_2)$$
<table class="tbl"><tr><th>Symbol</th><th>Meaning</th><th>Example</th></tr>
<tr><td>$q_1, q_2$</td><td>How much firm 1 and firm 2 produce</td><td>30 sacks each</td></tr>
<tr><td>$a$</td><td>The highest price anyone would pay (when almost nothing is sold)</td><td>₱100</td></tr>
<tr><td>$P$</td><td>The market price</td><td>100 − 60 = ₱40</td></tr>
<tr><td>$c$</td><td>The cost of making one unit</td><td>₱10</td></tr></table>
<p>This says: every extra sack in the market lowers the price by ₱1. If nobody sells, the price would be $a$.</p>
<p>Each firm's <b>profit</b> is (price − cost per unit) × units sold. Writing $\pi_i$ ("pi i") for firm $i$'s profit and $q_j$ for the other firm's amount:</p>
$$\pi_i = \big(a - q_i - q_j - c\big)\,q_i$$
<div class="derive"><h4>Profit with numbers</h4>
<p>With $a = 100$, $c = 10$: if firm 1 makes 30 and firm 2 makes 30, the price is 100 − 60 = 40. Firm 1's profit = (40 − 10) × 30 = ₱900.</p>
<p>If firm 1 makes 40 while firm 2 still makes 30: price = 100 − 70 = 30. Profit = (30 − 10) × 40 = ₱800. Making more lowered the price so much that profit fell.</p>
<p>If firm 1 makes 20: price = 100 − 50 = 50. Profit = (50 − 10) × 20 = ₱800. Too little also earns less.</p>
<p>So there is a <b>best amount</b> somewhere in the middle. Let us find it exactly.</p></div>

<h3>Step 1: the best response</h3>
<p>Firm $i$ wants to choose $q_i$ to make profit as large as possible, given what the other firm makes. Expand the profit:</p>
$$\pi_i = (a - c - q_j)\,q_i - q_i^2$$
<p>This is a <b>quadratic</b> in $q_i$, shaped like an upside-down "U" (a parabola that opens downward, because of the $-q_i^2$). The highest point of a parabola $y = -x^2 + Bx$ is at $x = B/2$ (this is the vertex formula $x = -b/2a$ from algebra). Here $B = a - c - q_j$, so:</p>
$$q_i = BR_i(q_j) = \frac{a-c-q_j}{2}$$
<p>This is firm $i$'s <b>best response</b>, also called its <b>reaction function</b>: for every amount the other firm makes, it tells the best amount to make.</p>
<p class="tip">If you know calculus: set the derivative to zero, $\partial \pi_i / \partial q_i = a - c - q_j - 2q_i = 0$, and you get the same answer.</p>
<div class="derive"><h4>Best response with numbers (a = 100, c = 10)</h4>
<p>$BR(q_j) = (90 - q_j)/2$.</p>
<ul><li>If the rival makes 0: best is 90/2 = 45 (acting like a monopoly).</li>
<li>If the rival makes 30: best is 60/2 = 30.</li>
<li>If the rival makes 50: best is 40/2 = 20.</li></ul>
<p>The more the rival produces, the less you should produce. That makes sense: the rival's rice already pushes the price down.</p></div>

<h3>Step 2: the Nash equilibrium</h3>
<p>In equilibrium, <b>both</b> firms are on their best response at the same time. The firms are identical, so they produce the same amount, $q_1 = q_2 = q^*$. Put this into the best response:</p>
$$q^* = \frac{a-c-q^*}{2}$$
<p>Multiply both sides by 2: $2q^* = a - c - q^*$. Add $q^*$: $3q^* = a - c$. So:</p>
$$q_1^* = q_2^* = \frac{a-c}{3}$$
<p>Then the price and each firm's profit are:</p>
$$P^* = a - 2\cdot\frac{a-c}{3} = \frac{a+2c}{3}$$
$$\pi_i^* = (P^* - c)\,q^* = \frac{(a-c)^2}{9}$$
<div class="derive"><h4>With numbers (a = 100, c = 10)</h4>
<p>$q^* = 90 / 3 = 30$ each. Total = 60.</p>
<p>$P^* = (100 + 20) / 3 = 40$.</p>
<p>$\pi^* = (40 - 10) \times 30 = 900$. Check with the formula: $90^2 / 9 = 8100 / 9 = 900$ ✓.</p>
<p>Check it is an equilibrium: if firm 2 makes 30, firm 1's best response is (90 − 30)/2 = 30. It is already doing that ✓.</p></div>

<h3>The picture: two reaction lines</h3>
<p>If you draw each firm's best response as a line on a graph ($q_1$ on one axis, $q_2$ on the other), the two lines cross at exactly one point. <b>That crossing point is the Nash equilibrium</b>, because there each firm's amount is the best response to the other's.</p>
<p>Move the sliders: the reaction lines shift and the equilibrium (the dot) moves with them.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Cournot: firms choose quantities; price falls as total quantity rises, $P = a - (q_1+q_2)$.</li>
<li>Best response: $q_i = (a-c-q_j)/2$ (from the top of the profit parabola).</li>
<li>Equilibrium: $q^* = (a-c)/3$, $P^* = (a+2c)/3$, $\pi^* = (a-c)^2/9$.</li>
<li>The equilibrium is where the two reaction lines cross.</li></ul></div>`;

LECTURES.m7l2 = R`
<h3>Competing on price instead of quantity</h3>
<p>In Cournot, firms chose how much to make. Now firms choose their <b>prices</b>. This model is named after Joseph Bertrand, who in 1883 said Cournot should have used prices.</p>
<p>Assume:</p>
<ul><li>Both firms sell an <b>identical</b> product (customers see no difference).</li>
<li>Customers buy from whoever is <b>cheaper</b>. If prices are equal, customers split half and half.</li>
<li>Each unit costs $c$ to make, and each firm can serve the whole market.</li></ul>

<h3>The undercutting race</h3>
<div class="derive"><h4>An example with numbers</h4>
<p>Two stores sell the same brand of bottled water. Each bottle costs them ₱10. There are 100 customers.</p>
<table class="tbl small"><tr><th>Prices (Store 1, Store 2)</th><th>What happens</th><th>Store 1 profit</th></tr>
<tr><td>(₱20, ₱20)</td><td>Split: 50 customers each</td><td>(20 − 10) × 50 = ₱500</td></tr>
<tr><td>(₱19, ₱20)</td><td>Store 1 is cheaper: all 100 customers</td><td>(19 − 10) × 100 = ₱900</td></tr>
<tr><td>(₱19, ₱18)</td><td>Store 2 undercuts back</td><td>₱0</td></tr>
<tr><td>… keep going …</td><td></td><td></td></tr>
<tr><td>(₱10, ₱10)</td><td>Split at cost</td><td>(10 − 10) × 50 = ₱0</td></tr></table>
<p>At any price above ₱10, a store can cut its price by a little and steal all the customers, nearly doubling its profit. So no price above cost is stable. Prices fall all the way to cost.</p></div>
<p>The Nash equilibrium is:</p>
$$p_1^* = p_2^* = c,\qquad \pi_1^* = \pi_2^* = 0$$
<p>Here $p_1^*, p_2^*$ are the equilibrium prices and $\pi$ is profit.</p>
<div class="derive"><h4>Why is (c, c) a Nash equilibrium?</h4>
<p>Suppose both charge ₱10 and earn 0. Can Store 1 do better by changing alone?</p>
<ul><li>Raise the price to ₱12: all customers go to Store 2. Profit still 0. No gain.</li>
<li>Lower the price to ₱9: Store 1 gets everyone but loses ₱1 per bottle. Profit negative. Worse.</li></ul>
<p>No profitable change, so it is a Nash equilibrium ✓.</p></div>

<h3>The Bertrand paradox</h3>
<p>This result is surprising. Economists usually say you need <b>many</b> firms for prices to fall to cost (this is called "perfect competition"). Bertrand shows that <b>just two firms</b> can be enough. That is why it is called the <b>Bertrand paradox</b>.</p>
<p>Compare the two models with the same costs: Cournot firms earn profit (₱900 each in the last lesson), but Bertrand firms earn nothing. The difference comes from what they compete on. Cutting price steals the <b>whole</b> market at once, which makes competition fierce.</p>

<h3>How real firms escape the paradox</h3>
<p>In real life, two gas stations on the same corner usually do earn some profit. Why?</p>
<ul><li><b>Product differentiation:</b> products are not exactly the same. Location, quality, brand, service or loyalty points mean some customers stay even if you charge a bit more. Then each firm keeps some customers, and prices stay above cost.</li>
<li><b>Capacity limits:</b> a hotel with 50 rooms cannot serve everyone. If it undercuts, it cannot take all the customers, so undercutting pays less.</li>
<li><b>Repeated interaction:</b> firms compete every day. If one cuts prices, the other can punish it tomorrow. This can keep prices high without any agreement (Module 8).</li></ul>
<div class="derive"><h4>Quick example: differentiation</h4>
<p>Two milk tea shops. Shop A is next to the school, Shop B is near the mall. A student near the school would pay up to ₱15 more to avoid walking to the mall. Now if Shop A charges ₱5 more than Shop B, it still keeps the nearby students. Undercutting by ₱1 no longer steals everyone, so the price war stops before reaching cost.</p></div>
<div class="derive"><h4>Key points</h4>
<ul><li>Bertrand: firms choose prices; customers buy from the cheapest.</li>
<li>With identical products, undercutting pushes the price down to cost: $p^*=c$, profit 0.</li>
<li>Bertrand paradox: two firms are enough for the competitive price.</li>
<li>Differentiation, capacity limits and repeated play let real firms earn profit.</li></ul></div>`;

LECTURES.m7l3 = R`
<h3>What if one firm moves first?</h3>
<p>In Cournot, both firms chose quantities at the same time. Now suppose firm 1, the <b>leader</b>, chooses first, and firm 2, the <b>follower</b>, sees that choice and then responds. This model is named after Heinrich von Stackelberg (1934).</p>
<p>Example: a big company announces it is building a huge factory. Smaller rivals see this and adjust their plans.</p>
<p>Since it is a sequential game, we use <b>backward induction</b> (Module 6): first figure out what the follower will do, then let the leader choose with that in mind.</p>

<h3>Step 1: the follower (last mover)</h3>
<p>The follower sees $q_1$ and simply plays its best response, the same formula as in Cournot:</p>
$$q_2 = \frac{a-c-q_1}{2}$$

<h3>Step 2: the leader (first mover)</h3>
<p>The leader knows exactly how the follower will react. So it puts the follower's formula into its own profit:</p>
$$\begin{aligned}\pi_1 &= (a - c - q_1 - q_2)\,q_1 \\ &= \Big(a - c - q_1 - \frac{a-c-q_1}{2}\Big)\,q_1\end{aligned}$$
<p>Simplify the bracket: $(a-c-q_1) - \frac{a-c-q_1}{2} = \frac{a-c-q_1}{2}$. So:</p>
$$\pi_1 = \frac{(a-c-q_1)\,q_1}{2} = \frac{(a-c)\,q_1 - q_1^2}{2}$$
<p>Again an upside-down parabola. Its highest point is at $q_1 = (a-c)/2$ (vertex formula). Then the follower responds with $q_2 = (a-c-q_1)/2 = (a-c)/4$:</p>
$$q_L = \frac{a-c}{2},\qquad q_F = \frac{a-c}{4}$$
<p>Profits:</p>
$$\pi_L = \frac{(a-c)^2}{8},\qquad \pi_F = \frac{(a-c)^2}{16}$$
<div class="derive"><h4>With numbers (a = 100, c = 10, so a − c = 90)</h4>
<p>Leader: $q_L = 90/2 = 45$. Follower: $q_F = 90/4 = 22.5$. Total = 67.5.</p>
<p>Price: $P = 100 - 67.5 = 32.5$. Margin per unit: 32.5 − 10 = 22.5.</p>
<p>Leader's profit: 22.5 × 45 = 1,012.5. Formula: 8100/8 = 1,012.5 ✓.</p>
<p>Follower's profit: 22.5 × 22.5 = 506.25. Formula: 8100/16 = 506.25 ✓.</p></div>

<h3>Comparing with Cournot</h3>
<table class="tbl"><tr><th></th><th>Cournot (same time)</th><th>Stackelberg (leader first)</th></tr>
<tr><td>Firm 1 output</td><td>30</td><td>45 (leader)</td></tr>
<tr><td>Firm 2 output</td><td>30</td><td>22.5 (follower)</td></tr>
<tr><td>Total output</td><td>60</td><td>67.5</td></tr>
<tr><td>Price</td><td>₱40</td><td>₱32.50</td></tr>
<tr><td>Firm 1 profit</td><td>900</td><td>1,012.5</td></tr>
<tr><td>Firm 2 profit</td><td>900</td><td>506.25</td></tr></table>
<p>Three lessons:</p>
<ul><li><b>Moving first pays.</b> The leader earns more than in Cournot (1,012.5 vs. 900). This is the <b>first-mover advantage</b>.</li>
<li><b>Why?</b> By committing to a large amount first, the leader forces the follower to shrink (the follower's best response falls when the leader produces more). The leader grabs a bigger share of the market.</li>
<li><b>Consumers gain too:</b> total output is higher and the price is lower.</li></ul>
<p class="tip">The key is <b>commitment</b>. The leader's choice must be final and visible, like a factory already built. If the leader could secretly change its amount later, the follower would not believe it, and we would be back to Cournot.</p>

<h3>Is moving first always good?</h3>
<p>No. In <b>quantity</b> games like this one, moving first is an advantage. But in some games, moving <b>second</b> is better, because you get to see the other's choice. For example, in rock-paper-scissors, the second mover always wins! In price competition with differentiated products, the follower can often slightly undercut the leader's announced price.</p>
<p>The chart compares all four market structures. Change $a$ and $c$ and notice the ratios stay the same.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Stackelberg: the leader chooses first; the follower sees it and responds.</li>
<li>Solve by backward induction: put the follower's best response into the leader's profit.</li>
<li>$q_L=(a-c)/2$, $q_F=(a-c)/4$, $\pi_L=(a-c)^2/8$, $\pi_F=(a-c)^2/16$.</li>
<li>The leader earns more than in Cournot because it commits to a large output first.</li></ul></div>`;

LECTURES.m7l4 = R`
<h3>What if the firms team up?</h3>
<p>In Cournot, each firm earns $(a-c)^2/9$. Could they do better by <b>agreeing</b> to produce less, so the price goes up? A group of firms that agree to limit production or fix prices is called a <b>cartel</b>. (In most countries, including the Philippines, this is illegal.) A famous example is OPEC, the group of oil-producing countries that sets production limits.</p>

<h3>The cartel's best plan</h3>
<p>If the two firms act like a single company (a monopoly), they choose total output $Q$ to maximize total profit $(a - Q - c)\,Q$. The top of this parabola is at $Q = (a-c)/2$. Split equally, each firm makes half:</p>
$$q_i^{c} = \frac{a-c}{4},\qquad \pi_i^{c} = \frac{(a-c)^2}{8}$$
<p>The small "c" means "cartel". Since 1/8 is bigger than 1/9, <b>both earn more than in Cournot</b>.</p>
<div class="derive"><h4>With numbers (a − c = 90)</h4>
<p>Total output = 45, so each firm makes 22.5. Price = 100 − 45 = 55. Margin = 55 − 10 = 45.</p>
<p>Each firm's profit = 45 × 22.5 = 1,012.5. That beats Cournot's 900.</p></div>

<h3>The problem: everyone wants to cheat</h3>
<p>Suppose firm 2 keeps its promise and makes 22.5. What is firm 1's best response? Use the Cournot best-response formula:</p>
$$q_1 = \frac{a-c-\frac{a-c}{4}}{2} = \frac{3(a-c)}{8}$$
<div class="derive"><h4>With numbers</h4>
<p>$q_1 = (90 - 22.5)/2 = 33.75$. Total = 33.75 + 22.5 = 56.25. Price = 100 − 56.25 = 43.75. Margin = 33.75.</p>
<p>Cheater's profit: 33.75 × 33.75 ≈ <b>1,139</b>. That is more than 1,012.5 from keeping the promise!</p>
<p>The honest firm's profit: 33.75 × 22.5 ≈ <b>759</b>. It gets hurt.</p>
<p>In general, the cheater earns $\pi_1^{dev} = \frac{9(a-c)^2}{64}$. Since $\frac{9}{64} &gt; \frac{8}{64} = \frac{1}{8}$, cheating pays. ("dev" stands for "deviate", meaning breaking the agreement.)</p></div>

<h3>The cartel is a Prisoner's Dilemma</h3>
<p>Put all the cases in one matrix. Each number is profit divided by $(a-c)^2$, so it works for any $a$ and $c$:</p>
<table class="payoff"><tr><th>(×(a−c)²)</th><th>Collude</th><th>Cheat</th></tr>
<tr><th>Collude</th><td>(0.125, 0.125)</td><td>(0.094, 0.141)</td></tr>
<tr><th>Cheat</th><td>(0.141, 0.094)</td><td>(0.111, 0.111)</td></tr></table>
<div class="derive"><h4>Where each number comes from</h4>
<ul><li>Both collude: 1/8 = 0.125 each.</li>
<li>One cheats: cheater 9/64 ≈ 0.141; honest firm 6/64 ≈ 0.094.</li>
<li>Both cheat: both play their Cournot best response, giving 1/9 ≈ 0.111 each.</li></ul>
<p>Check the Prisoner's Dilemma conditions from Module 2: T = 0.141, R = 0.125, P = 0.111, S = 0.094. Is T &gt; R &gt; P &gt; S? Yes ✓. Is 2R &gt; T + S? 0.250 &gt; 0.235 ✓.</p></div>
<p>So cheating is a <b>dominant strategy</b>. In a one-time game, both firms cheat, and the cartel falls apart. This is why real cartels often break down: members secretly produce more than their quota.</p>

<h3>So how do cartels survive at all?</h3>
<p>Firms meet again and again. If one cheats this month, the others can punish it next month by flooding the market. Fear of punishment can make cheating not worth it. That is the topic of the next module, <b>repeated games</b>.</p>
<p class="tip">Good news for consumers: the same Prisoner's Dilemma that hurts the firms helps buyers, because cheating means more output and lower prices. Competition laws try to keep firms in the "cheat" cell.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A cartel produces the monopoly amount: each makes $(a-c)/4$ and earns $(a-c)^2/8$, more than in Cournot.</li>
<li>If the rival keeps the agreement, cheating gives $9(a-c)^2/64$, even more.</li>
<li>The cartel game is a Prisoner's Dilemma, so one-shot cartels collapse.</li>
<li>Repeated interaction (Module 8) can keep cartels together.</li></ul></div>`;

/* ============================== MODULE 8: REPEATED GAMES ============================== */

LECTURES.m8l1 = R`
<h3>Playing the same game again and again</h3>
<p>In real life, we often play the same game many times with the same people: neighbouring stores compete every day, classmates work on many projects together, countries negotiate every year. This is called a <b>repeated game</b>. Each single round is called the <b>stage game</b>.</p>
<p>The big question: <b>can repetition solve the Prisoner's Dilemma?</b> Maybe if I know you can punish me tomorrow, I will not cheat today.</p>

<h3>When the number of rounds is known</h3>
<p>Suppose the Prisoner's Dilemma is played exactly $T$ times (say 10), and both players know this. Let us use backward induction.</p>
<div class="derive"><h4>The unravelling argument</h4>
<p><b>Round 10 (the last):</b> there is no future. Nothing you do now can be rewarded or punished later. So round 10 is just a one-time Prisoner's Dilemma, and both defect.</p>
<p><b>Round 9:</b> both players already know that round 10 will be "both defect", <b>no matter what happens</b> in round 9. So cooperating in round 9 cannot earn any reward in round 10. Round 9 is also like a one-time game. Both defect.</p>
<p><b>Round 8:</b> rounds 9 and 10 are already fixed as "defect". Same logic. Both defect.</p>
<p>…and so on, all the way back to round 1.</p></div>
<p>Cooperation <b>unravels</b> from the end, like pulling a loose thread from a sweater. The subgame perfect equilibrium is:</p>
$$\text{SPE: defect in every round } t = 1,\dots,T$$
<p>Here $t$ is the round number, running from 1 to $T$. This holds for any known number of rounds: 10, 100 or 1,000.</p>

<h3>What real people do</h3>
<p>In experiments, people play quite differently. They often <b>cooperate for many rounds</b>, and only start defecting near the end. This is called the <b>end-game effect</b>. People who cooperate early usually earn much more than the theory predicts.</p>

<h3>When can cooperation survive in theory?</h3>
<p>The unravelling depends on everyone knowing exactly when the game ends and being sure everyone is perfectly rational. Change any of these, and cooperation can return:</p>
<ul><li><b>Uncertain end:</b> if nobody knows which round is the last, there is no "last round" to start the unravelling. This is the topic of the next lesson.</li>
<li><b>Possible "nice" players:</b> if there is a small chance that your partner is a person who always cooperates when treated well, it can pay even a selfish player to act nice early on, to build a <b>reputation</b>. (This was shown by Kreps, Milgrom, Roberts and Wilson in 1982, and you will see it in Level 3.)</li>
<li><b>More than one stage equilibrium:</b> if the stage game has two Nash equilibria, one good and one bad, players can promise "if you cooperate early, we will play the good equilibrium at the end; if you cheat, we play the bad one". The last rounds can then reward or punish.</li></ul>
<div class="derive"><h4>Example: a reward at the end</h4>
<p>Two vendors sell in the same market for a known 10-day fiesta. Each day is a pricing game. On the last day, besides prices, they also choose whether to share a stall (a coordination game with a good and a bad equilibrium). They agree: "If nobody undercuts during days 1–9, we share the stall on day 10 (good for both). If someone undercuts, no sharing (bad for both)." Now undercutting early has a real cost on day 10, so cooperation in days 1–9 can be stable.</p></div>
<div class="derive"><h4>Key points</h4>
<ul><li>A repeated game plays the same stage game many times.</li>
<li>With a known, fixed number of Prisoner's Dilemma rounds, backward induction says defect every round.</li>
<li>Real people cooperate for a long time and defect near the end.</li>
<li>Cooperation can survive with an uncertain end, possible nice types, or multiple stage equilibria.</li></ul></div>`;

LECTURES.m8l2 = R`
<h3>A game with no known end</h3>
<p>Suppose that after each round, the game continues to another round with probability $\delta$ (the Greek letter delta). For example, if $\delta = 0.9$, there is a 90% chance of playing again and a 10% chance the game stops. Nobody knows which round is the last, so there is no last round to start the unravelling.</p>
<p>The same math works if players simply care less about the future than about today. Then $\delta$ is called the <b>discount factor</b>: ₱1 tomorrow is worth only ₱$\delta$ to you today. A $\delta$ close to 1 means you are <b>patient</b> (you care a lot about the future). A $\delta$ close to 0 means you are <b>impatient</b>.</p>

<h3>The value of a stream of payoffs</h3>
<p>If you get payoff $x$ every round, the total value today (called the <b>present value</b>, PV) is:</p>
$$PV = x + \delta x + \delta^2 x + \delta^3 x + \dots = \frac{x}{1-\delta}$$
<div class="derive"><h4>Where the formula comes from</h4>
<p>Call the total $S$. So $S = x + \delta x + \delta^2 x + \dots$</p>
<p>Notice that everything after the first $x$ is just $\delta$ times the whole sum again: $\delta x + \delta^2 x + \dots = \delta(x + \delta x + \dots) = \delta S$.</p>
<p>So $S = x + \delta S$. Subtract $\delta S$ from both sides: $S - \delta S = x$, so $S(1-\delta) = x$, and $S = \dfrac{x}{1-\delta}$.</p>
<p><b>Example:</b> $x = 3$, $\delta = 0.9$: $PV = 3 / (1 - 0.9) = 3 / 0.1 = 30$. Getting 3 forever is worth 30 today, as if you got 10 rounds' worth.</p>
<p>With $\delta = 0.5$: $PV = 3 / 0.5 = 6$. An impatient player values the same stream much less.</p></div>

<h3>The grim trigger strategy</h3>
<p>Here is a simple plan for keeping cooperation going:</p>
<p class="tip"><b>Grim trigger:</b> cooperate in the first round. Keep cooperating as long as everyone has always cooperated. If anyone ever defects, defect forever after.</p>
<p>It is called "grim" because the punishment never ends. One mistake, and cooperation is gone for good.</p>

<h3>When does the grim trigger work?</h3>
<p>Use the Prisoner's Dilemma payoffs from Module 2: T (temptation), R (reward), P (punishment), S (sucker). If both use the grim trigger, should a player stick to it or cheat?</p>
<div class="derive"><h4>Compare two paths</h4>
<p><b>Keep cooperating:</b> get R every round forever. Value = $\dfrac{R}{1-\delta}$.</p>
<p><b>Cheat now:</b> get T this round (the other still cooperated). After that, the other defects forever, so the best you can do is defect too and get P every round from tomorrow on. Value = $T + \delta P + \delta^2 P + \dots = T + \dfrac{\delta P}{1-\delta}$.</p>
<p>Cooperation is stable if keeping it is at least as good:</p>
$$\frac{R}{1-\delta} \ \ge\ T + \frac{\delta P}{1-\delta}$$
<p><b>Solve for δ.</b> Multiply both sides by $(1-\delta)$: $R \ge T(1-\delta) + \delta P$.</p>
<p>Expand: $R \ge T - \delta T + \delta P$. Move terms: $\delta T - \delta P \ge T - R$, so $\delta(T-P) \ge T - R$. Divide by $(T-P)$:</p>
$$\delta \ \ge\ \frac{T-R}{T-P}$$</div>
<p><b>Meaning:</b> cooperation works when players are patient enough. The top, $T - R$, is the <b>gain from cheating</b> once. The bottom, $T - P$, measures how much you lose by being punished. If the gain from cheating is small compared with the punishment, even fairly impatient players will cooperate.</p>
<div class="derive"><h4>Examples</h4>
<p>$T=5,\ R=3,\ P=1$: $\delta \ge (5-3)/(5-1) = 2/4 = 0.5$. Players must value the future at least half as much as today.</p>
<p>$T=7,\ R=4,\ P=1$: $\delta \ge (7-4)/(7-1) = 3/6 = 0.5$.</p>
<p>$T=9,\ R=3,\ P=1$ (a bigger temptation): $\delta \ge 6/8 = 0.75$. Bigger temptation → need more patience.</p>
<p>Coffee shops ($T=9,\ R=8,\ P=6$): $\delta \ge 1/3 \approx 0.33$. Easy to sustain, because cheating gains only 1.</p></div>

<h3>What this teaches</h3>
<ul><li><b>The shadow of the future:</b> people cooperate when they expect to deal with each other again and care about it. Shops in the same market for years, neighbours, long-term business partners.</li>
<li><b>Short-term relationships are fragile:</b> a tourist trap that never sees customers again has little reason to be honest. That is why reviews and ratings matter: they make the future count.</li>
<li><b>Frequent interaction helps:</b> meeting more often makes $\delta$ effectively higher, because tomorrow comes sooner.</li></ul>
<p>In the chart, cooperation is sustainable where the blue line (cooperate) is above the orange line (deviate).</p>
<div class="derive"><h4>Key points</h4>
<ul><li>$\delta$ is the chance the game continues (or how much you value the future).</li>
<li>A payoff $x$ every round is worth $x/(1-\delta)$ today.</li>
<li>Grim trigger: cooperate until someone defects, then defect forever.</li>
<li>Cooperation is stable when $\delta \ge (T-R)/(T-P)$: patient players, small temptations.</li></ul></div>`;

LECTURES.m8l3 = R`
<h3>A famous computer contest</h3>
<p>In 1980, the political scientist Robert Axelrod asked a question: <b>what is the best strategy for a repeated Prisoner's Dilemma?</b> He invited experts in game theory, economics, psychology and computer science to send in computer programs. Each program played every other program for 200 rounds. The program with the highest total score would win.</p>
<p>Some programs were very clever and complicated. The winner was the <b>simplest</b> of all.</p>

<h3>The strategies</h3>
<table class="tbl"><tr><th>Strategy</th><th>Rule</th></tr>
<tr><td>Always Cooperate</td><td>Always C</td></tr>
<tr><td>Always Defect</td><td>Always D</td></tr>
<tr><td><b>Tit-for-Tat</b></td><td>C first, then copy the opponent's last move</td></tr>
<tr><td>Grim Trigger</td><td>C until the opponent defects once, then D forever</td></tr>
<tr><td>Pavlov (Win-Stay, Lose-Shift)</td><td>Repeat your last move if it paid well (R or T); otherwise switch</td></tr>
<tr><td>Random</td><td>C or D with 50% each</td></tr></table>
<p>The winner was <b>Tit-for-Tat (TFT)</b>, submitted by Anatol Rapoport. "Tit for tat" means "you do something to me, I do the same to you".</p>

<h3>Tit-for-Tat in action</h3>
<div class="derive"><h4>TFT against different opponents (payoffs T=5, R=3, P=1, S=0)</h4>
<p><b>TFT vs. Always Cooperate:</b></p>
<table class="tbl small"><tr><th>Round</th><th>1</th><th>2</th><th>3</th><th>4</th></tr>
<tr><td>TFT</td><td>C</td><td>C</td><td>C</td><td>C</td></tr>
<tr><td>Always C</td><td>C</td><td>C</td><td>C</td><td>C</td></tr>
<tr><td>TFT gets</td><td>3</td><td>3</td><td>3</td><td>3</td></tr></table>
<p><b>TFT vs. Always Defect:</b></p>
<table class="tbl small"><tr><th>Round</th><th>1</th><th>2</th><th>3</th><th>4</th></tr>
<tr><td>TFT</td><td>C</td><td>D</td><td>D</td><td>D</td></tr>
<tr><td>Always D</td><td>D</td><td>D</td><td>D</td><td>D</td></tr>
<tr><td>TFT gets</td><td>0</td><td>1</td><td>1</td><td>1</td></tr></table>
<p>TFT loses only once (round 1), then protects itself.</p>
<p><b>TFT vs. TFT:</b> both cooperate every round, 3 each, forever.</p></div>
<p>An interesting fact: TFT <b>never beats</b> its opponent in any single match. At best it ties. Against Always Defect, it loses by a little. Yet it won the whole tournament, because it earned high scores with cooperators and lost only a little to defectors. Always Defect "wins" each match but gets low scores, because nobody cooperates with it.</p>

<h3>Axelrod's four lessons</h3>
<table class="tbl"><tr><th>Property</th><th>Meaning</th><th>Why it helps</th></tr>
<tr><td><b>Nice</b></td><td>Never be the first to defect</td><td>You never start a fight, so you enjoy cooperation with other nice players</td></tr>
<tr><td><b>Retaliatory</b></td><td>Punish defection right away</td><td>Others cannot take advantage of you</td></tr>
<tr><td><b>Forgiving</b></td><td>Go back to cooperating once the other does</td><td>Fights do not last forever</td></tr>
<tr><td><b>Clear</b></td><td>Be simple and easy to understand</td><td>Others quickly learn that cooperating with you pays</td></tr></table>
<p>Axelrod also warned against being <b>envious</b>: do not try to beat your partner. Try to do well yourself. In a non-zero-sum game, both can do well.</p>

<h3>The problem of mistakes (noise)</h3>
<p>In real life, mistakes happen. A message gets lost, or a friendly action is misunderstood. This is called <b>noise</b>.</p>
<div class="derive"><h4>Two TFT players and one mistake</h4>
<table class="tbl small"><tr><th>Round</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr>
<tr><td>Player A (TFT)</td><td>C</td><td><b>D</b> (mistake)</td><td>C</td><td>D</td><td>C</td></tr>
<tr><td>Player B (TFT)</td><td>C</td><td>C</td><td>D</td><td>C</td><td>D</td></tr></table>
<p>One accidental defection starts an endless cycle of revenge: each player keeps copying the other's last punishment. They never get back to steady cooperation.</p></div>
<p>With noise, more forgiving strategies do better:</p>
<ul><li><b>Generous Tit-for-Tat:</b> like TFT, but sometimes forgives a defection (for example, 10% of the time) to break revenge cycles.</li>
<li><b>Pavlov (Win-Stay, Lose-Shift):</b> after one mistake, both players switch to defect, both get a bad payoff, both switch back to cooperating. It repairs itself in two rounds.</li>
<li><b>Grim Trigger</b> does very badly with noise: one mistake, and cooperation is lost forever.</li></ul>
<p>Run your own round-robin tournament below. Add <b>noise</b> (mistakes) and see how TFT suffers from long revenge cycles while forgiving strategies recover.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Axelrod's tournament: Tit-for-Tat (cooperate first, then copy) won.</li>
<li>TFT never beats an opponent in one match, but earns the most overall.</li>
<li>Good strategies are nice, retaliatory, forgiving and clear, not envious.</li>
<li>With mistakes, more forgiving strategies (Generous TFT, Pavlov) do better.</li></ul></div>`;

LECTURES.m8l4 = R`
<h3>Almost anything can happen</h3>
<p>In Lesson 2 we saw that patient players can keep cooperation going. The <b>folk theorem</b> says something even bigger: when players are patient enough, <b>almost any outcome</b> can be kept going as an equilibrium of a repeated game. Cooperation, partial cooperation, even taking turns: all are possible.</p>
<p>It is called a "folk" theorem because many game theorists knew it in the 1950s before anyone published it. Nobody knows exactly who proved it first.</p>

<h3>Step 1: the minmax payoff (the worst punishment)</h3>
<p>First we need to know how hard the others can punish a player. The <b>minmax payoff</b> of player $i$ is the lowest payoff the others can force on $i$, assuming $i$ always responds as well as possible:</p>
$$\underline{v}_i = \min_{s_{-i}} \max_{s_i} u_i(s_i,s_{-i})$$
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$\max_{s_i}$ (inside)</td><td>Player $i$ picks the best response to whatever the others do</td></tr>
<tr><td>$\min_{s_{-i}}$ (outside)</td><td>The others pick the action that makes $i$'s best response as bad as possible</td></tr>
<tr><td>$\underline{v}_i$</td><td>"v lower i": the worst the others can push $i$ down to</td></tr></table>
<div class="derive"><h4>Minmax in the Prisoner's Dilemma (T=5, R=3, P=1, S=0)</h4>
<p>If the other player cooperates, your best response is to defect and get 5. If the other defects, your best response is to defect and get 1. The other player can push you down the most by defecting. So your minmax payoff is <b>1</b> (= P).</p>
<p>No equilibrium can ever give you less than 1, because you can always guarantee 1 by defecting.</p></div>

<h3>Step 2: feasible payoffs</h3>
<p>A payoff is <b>feasible</b> if the players can actually get it, either from one cell of the matrix or by mixing cells over time (taking turns, for example).</p>
<div class="derive"><h4>Example: taking turns</h4>
<p>In the Prisoner's Dilemma, if players alternate between (C, D) and (D, C), each gets 0 one round and 5 the next, an average of 2.5 per round. So (2.5, 2.5) is feasible, even though no single cell gives it.</p></div>

<h3>Step 3: the folk theorem</h3>
$$\begin{aligned}&\text{If } v_i > \underline{v}_i \text{ for all } i \text{ and } v \text{ is feasible,} \\ &\text{then } \exists\, \bar\delta<1:\ \delta \ge \bar\delta \Rightarrow v \text{ is an SPE payoff}\end{aligned}$$
<p>Reading it in plain words:</p>
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$v = (v_1, v_2, \dots)$</td><td>A list of average payoffs, one for each player</td></tr>
<tr><td>$v_i &gt; \underline{v}_i$ for all $i$</td><td>Every player gets more than their worst punishment</td></tr>
<tr><td>$v$ is feasible</td><td>The payoffs can actually be achieved</td></tr>
<tr><td>$\exists\, \bar\delta &lt; 1$</td><td>"There is some patience level $\bar\delta$ less than 1…"</td></tr>
<tr><td>$\delta \ge \bar\delta \Rightarrow$ SPE</td><td>"…such that if players are at least this patient, $v$ can be achieved in a subgame perfect equilibrium"</td></tr></table>
<p>In short: <b>any achievable payoff that gives everyone more than their punishment level can be an equilibrium, if players are patient enough.</b></p>
<div class="derive"><h4>Why it works</h4>
<p>The strategy is like the grim trigger: "Play the agreed pattern. If anyone breaks it, punish them by pushing them down to their minmax payoff." Since the agreed payoff is better than the punishment, a patient player will not risk breaking the agreement. The gain from cheating today is small compared with losing the agreed payoff in all future rounds.</p>
<p>In the Prisoner's Dilemma with $T=5, R=3, P=1, S=0$: (3, 3), (2.5, 2.5) and even (2, 4) are all possible equilibrium averages, because each gives both players more than 1. But (0.5, 4) is not, because 0.5 is below player 1's minmax of 1.</p></div>

<h3>What does this mean?</h3>
<p>The folk theorem has good news and bad news:</p>
<ul><li><b>Good news:</b> repetition makes cooperation <b>possible</b>. Long-term relationships can sustain trust without any contract.</li>
<li><b>Bad news:</b> it does not make cooperation <b>certain</b>. There are many equilibria, including bad ones (like defecting forever). Theory alone cannot say which will happen.</li></ul>
<p>What decides which equilibrium happens? <b>Norms</b> (what is considered normal), <b>communication</b>, <b>trust</b>, <b>history</b> and <b>institutions</b> such as industry associations or regional tourism boards. This is why social and cultural factors matter so much in real cooperation.</p>

<h3>Applications</h3>
<ul><li><b>Tacit collusion:</b> hotels in a small city keep prices high without any written agreement, each knowing a price war would follow any undercutting.</li>
<li><b>Supplier relationships:</b> a long-term supplier delivers good quality because it wants future orders.</li>
<li><b>International agreements:</b> countries keep trade or climate promises because they deal with each other every year.</li>
<li><b>Tourism coopetition:</b> neighbouring destinations that meet every season can sustain joint marketing, even though each is tempted to free-ride on the other's promotion.</li></ul>
<div class="derive"><h4>Key points</h4>
<ul><li>Minmax payoff = the worst the others can force on a player: $\underline v_i=\min_{s_{-i}}\max_{s_i}u_i$.</li>
<li>Folk theorem: any feasible payoff above everyone's minmax can be an equilibrium if players are patient enough.</li>
<li>Repetition makes cooperation possible but not certain.</li>
<li>Norms, communication and institutions decide which equilibrium happens.</li></ul></div>`;

/* ============================== MODULE 9: INCOMPLETE INFORMATION ============================== */

LECTURES.m9l1 = R`
<h3>When you do not know everything</h3>
<p>So far, every player knew all the payoffs. In real life, people often have <b>private information</b> that others do not know:</p>
<ul><li>A seller knows whether her used phone has problems; the buyer does not.</li>
<li>A company knows its own costs; its rival does not.</li>
<li>A job applicant knows how hard-working he is; the employer does not.</li>
<li>In poker, you know your cards but not the others'.</li></ul>
<p>These are games of <b>incomplete information</b>. How can we analyse a game when players do not know what game they are playing?</p>

<h3>Harsanyi's idea: types and Nature</h3>
<p>The economist John Harsanyi (Nobel 1994, shared with Nash and Selten) had a clever idea. Imagine that before the game starts, an imaginary player called <b>Nature</b> secretly decides what kind of player each person is. This "kind" is called the player's <b>type</b>.</p>
$$\theta_i \in \Theta_i,\qquad \Pr(\theta) \text{ is common knowledge}$$
<table class="tbl"><tr><th>Symbol</th><th>Meaning</th><th>Example</th></tr>
<tr><td>$\theta_i$</td><td>"theta i": player $i$'s type, their private information</td><td>The company is "tough" or "weak"</td></tr>
<tr><td>$\Theta_i$</td><td>Capital theta: the list of all possible types</td><td>{tough, weak}</td></tr>
<tr><td>$\Pr(\theta)$</td><td>The probability of each type</td><td>30% tough, 70% weak</td></tr>
<tr><td>common knowledge</td><td>Everyone knows these probabilities (but not the actual type)</td><td></td></tr></table>
<p>Each player knows <b>their own</b> type, but only has <b>beliefs</b> (probabilities) about the others' types. Harsanyi's trick turns "I do not know the game" into "I know the game, but I am uncertain about one move by Nature". And we know how to handle uncertainty: with probability.</p>

<h3>Updating beliefs: Bayes' rule</h3>
<p>When you see something new, your beliefs should change. If a rival company suddenly advertises a lot, you might think it is more likely to be strong. <b>Bayes' rule</b> tells us exactly how much to update:</p>
$$\Pr(\theta \mid m) = \frac{\Pr(m \mid \theta)\,\Pr(\theta)}{\sum_{\theta'} \Pr(m\mid\theta')\Pr(\theta')}$$
<table class="tbl"><tr><th>Piece</th><th>Read it as</th><th>Meaning</th></tr>
<tr><td>$\Pr(\theta \mid m)$</td><td>"probability of type θ given m"</td><td>Your <b>new</b> belief after seeing message or action $m$</td></tr>
<tr><td>$\Pr(\theta)$</td><td>"probability of θ"</td><td>Your <b>old</b> belief, before seeing anything (called the <b>prior</b>)</td></tr>
<tr><td>$\Pr(m \mid \theta)$</td><td>"probability of m given θ"</td><td>How likely type θ is to do $m$</td></tr>
<tr><td>Bottom part</td><td>sum over all types</td><td>The total probability of seeing $m$ at all, from any type</td></tr></table>
<p>In words: <i>new belief = (chance this type does it × old belief) ÷ (total chance anyone does it).</i></p>

<div class="derive"><h4>Worked example: aggressive ads</h4>
<p>30% of incumbent companies are "tough" (and 70% "weak"). Tough companies advertise aggressively 90% of the time. Weak ones do it only 20% of the time. You see aggressive ads. How likely is it that this company is tough?</p>
<p><b>Easiest way: imagine 100 companies.</b></p>
<table class="tbl small"><tr><th></th><th>Number</th><th>Advertise aggressively</th></tr>
<tr><td>Tough</td><td>30</td><td>90% of 30 = 27</td></tr>
<tr><td>Weak</td><td>70</td><td>20% of 70 = 14</td></tr>
<tr><td><b>Total</b></td><td>100</td><td><b>41</b></td></tr></table>
<p>Of the 41 companies with aggressive ads, 27 are tough. So the probability is 27 ÷ 41 ≈ <b>0.66</b>.</p>
<p><b>With the formula:</b></p>
$$\begin{aligned}\Pr(\text{tough}\mid \text{ads}) &= \frac{0.9 \times 0.3}{0.9\times0.3 + 0.2\times0.7} \\ &= \frac{0.27}{0.41} \approx 0.66\end{aligned}$$
<p>Your belief jumped from 30% to 66%. The ads are strong evidence, but not proof: 14 of the 41 advertisers are weak companies.</p></div>

<div class="derive"><h4>A second example: a medical test</h4>
<p>1% of people have a disease. A test catches it 90% of the time but also wrongly says "positive" for 5% of healthy people. You test positive. What is the chance you have the disease?</p>
<p>Imagine 1,000 people: 10 are sick, and 9 of them test positive. 990 are healthy, and 5% of them, about 49.5, test positive. Total positives ≈ 58.5. Chance of being sick ≈ 9 ÷ 58.5 ≈ <b>15%</b>.</p>
<p>Only 15%, not 90%! Because the disease is rare, most positive tests are false alarms. This surprises most people, which is why Bayes' rule is so important.</p></div>
<p class="tip">Tip: the "imagine 100 (or 1,000) people" method gives the same answer as Bayes' formula and is much easier to understand. Use it whenever you get confused.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Incomplete information: some players have private information (their type).</li>
<li>Harsanyi: Nature draws each type from probabilities that everyone knows.</li>
<li>Bayes' rule updates beliefs: new = (chance type does it × old) ÷ (total chance).</li>
<li>Imagining 100 people is an easy way to apply Bayes' rule.</li></ul></div>`;

LECTURES.m9l2 = R`
<h3>Equilibrium when you are unsure</h3>
<p>How do we extend Nash equilibrium to games where players do not know each other's types? The answer is the <b>Bayesian Nash equilibrium</b> (BNE), named after Thomas Bayes, the inventor of Bayes' rule.</p>
<p>Two changes from ordinary Nash equilibrium:</p>
<ol><li>A strategy must say what to do for <b>every possible type</b>. A tough company and a weak company may act differently, so a company's strategy is a plan like "if I am tough, fight; if I am weak, accommodate".</li>
<li>Since you do not know the other's type, you maximize your <b>expected</b> payoff, averaging over the types the other might be, using your beliefs.</li></ol>

<h3>The formula</h3>
$$\begin{aligned}s_i^*(\theta_i) \in \arg\max_{a_i} \sum_{\theta_{-i}} &\Pr(\theta_{-i}\mid\theta_i) \\ \times\; &u_i\big(a_i, s_{-i}^*(\theta_{-i});\theta_i,\theta_{-i}\big)\end{aligned}$$
<p>This is the longest formula so far, so let us read it slowly:</p>
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$s_i^*(\theta_i)$</td><td>What player $i$ does when her type is $\theta_i$ (her equilibrium plan)</td></tr>
<tr><td>$\arg\max_{a_i}$</td><td>Choose the action $a_i$ that gives the highest value of what follows</td></tr>
<tr><td>$\sum_{\theta_{-i}}$</td><td>Add up over all possible types of the other players</td></tr>
<tr><td>$\Pr(\theta_{-i}\mid\theta_i)$</td><td>How likely the others are to be those types (her belief)</td></tr>
<tr><td>$s_{-i}^*(\theta_{-i})$</td><td>What the others do, if they are those types</td></tr>
<tr><td>$u_i(\dots)$</td><td>Her payoff in that case</td></tr></table>
<p>In words: <i>each type of each player picks the action with the highest expected payoff, given what she believes about the others' types and how each of those types will act.</i> And this must be true for all players at once.</p>

<h3>Worked example: should a new company enter?</h3>
<p>An entrant is thinking of entering a market. It does not know whether the incumbent is:</p>
<ul><li><b>Strong:</b> has low costs and always fights. Entering against a Strong incumbent earns −1.</li>
<li><b>Weak:</b> has high costs and accommodates. Entering against a Weak incumbent earns +2.</li></ul>
<p>Staying out earns 0. The entrant believes the incumbent is Strong with probability $\mu$ (the Greek letter mu).</p>
<div class="derive"><h4>Step 1: expected payoff of entering</h4>
$$E[\text{Enter}] = \mu(-1) + (1-\mu)(2) = 2 - 3\mu$$
<p>How: with probability $\mu$ the incumbent is Strong (payoff −1); with probability $1-\mu$ it is Weak (payoff 2). Multiply and add: $-\mu + 2 - 2\mu = 2 - 3\mu$.</p></div>
<div class="derive"><h4>Step 2: compare with staying out</h4>
<p>Enter if $2 - 3\mu \ge 0$. Add $3\mu$ to both sides: $2 \ge 3\mu$. Divide by 3: $\mu \le 2/3$.</p>
<p>So: <b>enter if the chance of a Strong incumbent is at most 2/3 (about 67%)</b>.</p>
<table class="tbl small"><tr><th>Belief μ</th><th>E[Enter] = 2 − 3μ</th><th>Decision</th></tr>
<tr><td>0.2</td><td>2 − 0.6 = 1.4</td><td>Enter</td></tr>
<tr><td>0.5</td><td>2 − 1.5 = 0.5</td><td>Enter</td></tr>
<tr><td>2/3</td><td>0</td><td>Indifferent</td></tr>
<tr><td>0.8</td><td>2 − 2.4 = −0.4</td><td>Stay out</td></tr></table></div>
<div class="derive"><h4>Step 3: the full Bayesian Nash equilibrium</h4>
<p>The incumbent's strategy depends on its type: Strong → fight; Weak → accommodate. Each type is playing its best response (fighting is cheap for Strong, costly for Weak).</p>
<p>The entrant's strategy: enter if $\mu \le 2/3$, otherwise stay out. This is its best response to the incumbent's type-dependent plan.</p>
<p>Everyone's plan is a best response, so this is a Bayesian Nash equilibrium.</p></div>

<h3>Why beliefs are so important</h3>
<p>The same entrant, facing the same incumbent, makes a different choice depending only on its <b>belief</b>. This explains why companies care so much about how they look to rivals. A weak incumbent would love the entrant to think it is strong (to make $\mu$ big). In the next lessons, you will see how players try to <b>signal</b> their type, and how others try to <b>see through</b> fake signals.</p>
<p>Move the slider to see where entry stops paying.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>In a Bayesian game, a strategy gives an action for every possible type.</li>
<li>Players maximize expected payoff, using beliefs about others' types.</li>
<li>Entry example: $E[\text{Enter}] = 2-3\mu$, so enter if $\mu \le 2/3$.</li>
<li>Beliefs drive decisions, so players care about what others believe about them.</li></ul></div>`;

LECTURES.m9l3 = R`
<h3>Why do employers pay more for degrees?</h3>
<p>Imagine a company is hiring. It cannot see how talented and hard-working each applicant really is. Some applicants are <b>High ability</b> and some are <b>Low ability</b>, but they all claim to be High. Words are cheap, so the company does not believe them.</p>
<p>The economist Michael Spence (Nobel 2001) noticed something clever. Even if school taught nothing useful, a degree could still matter, because finishing a hard degree is <b>easier for talented people</b>. So getting the degree <b>shows</b> you are talented. An action that reveals hidden information is called a <b>signal</b>.</p>

<h3>What makes a signal believable?</h3>
<p class="tip">A signal works only if it is <b>cheaper for the good type than for the bad type</b>. If everyone could send it equally easily, everyone would, and it would tell you nothing.</p>
<p>Examples: saying "I am hard-working" costs nothing for anyone, so it is not a signal. Graduating with honours in engineering is much harder for a less able student, so it is a signal. A company offering a 5-year warranty signals good quality, because a low-quality product would cost the company a lot in repairs.</p>

<h3>The model</h3>
<table class="tbl"><tr><th>Symbol</th><th>Meaning</th><th>Example</th></tr>
<tr><td>$w_H$</td><td>Wage paid to someone believed to be High ability</td><td>₱40,000 per month</td></tr>
<tr><td>$w_L$</td><td>Wage paid to someone believed to be Low ability</td><td>₱30,000</td></tr>
<tr><td>$e$</td><td>Education level (for example, years or units completed)</td><td>a number like 5</td></tr>
<tr><td>$c_H$</td><td>Cost per unit of education for a High type</td><td>1 (in ₱ thousand)</td></tr>
<tr><td>$c_L$</td><td>Cost per unit for a Low type (bigger: harder for them)</td><td>2</td></tr></table>
<p>Getting education level $e$ costs $c_H \times e$ for a High type and $c_L \times e$ for a Low type, with $c_L &gt; c_H$.</p>

<h3>The separating equilibrium</h3>
<p>We want an outcome where <b>only High types</b> get education level $e^*$, and the company pays $w_H$ to anyone with $e^*$ and $w_L$ to anyone without. This is called a <b>separating equilibrium</b>, because the two types act differently, so the signal separates them.</p>
<p>Two conditions must hold:</p>
<div class="derive"><h4>Condition 1: Low types do not want to copy</h4>
<p>If a Low type gets $e^*$, she earns $w_H$ but pays $c_L e^*$. If she does not, she earns $w_L$. She must prefer not to copy:</p>
$$w_H - c_L e^* \le w_L \quad\Rightarrow\quad e^* \ge \frac{w_H - w_L}{c_L}$$
<p>The signal must be <b>hard enough</b> that faking it costs Low types more than the extra wage.</p></div>
<div class="derive"><h4>Condition 2: High types do want to signal</h4>
<p>A High type must prefer to get $e^*$ and earn $w_H$ rather than skip it and earn $w_L$:</p>
$$w_H - c_H e^* \ge w_L \quad\Rightarrow\quad e^* \le \frac{w_H - w_L}{c_H}$$
<p>The signal must be <b>easy enough</b> that it is still worth it for High types.</p></div>
<p>Put the two together:</p>
$$\frac{w_H - w_L}{c_L} \ \le\ e^* \ \le\ \frac{w_H - w_L}{c_H}$$
<div class="derive"><h4>Example with numbers</h4>
<p>$w_H - w_L = 10$ (the wage gap, in ₱ thousand), $c_L = 2$, $c_H = 1$.</p>
<p>Lower limit: 10 / 2 = 5. Upper limit: 10 / 1 = 10. So $5 \le e^* \le 10$.</p>
<p><b>Check with $e^* = 6$:</b> a Low type who copies gets 10 extra wage but pays 2 × 6 = 12. Loses 2, so she will not copy ✓. A High type gets 10 extra and pays 1 × 6 = 6. Gains 4, so she signals ✓.</p>
<p><b>Check with $e^* = 4$ (too easy):</b> Low type pays 2 × 4 = 8 for 10 extra. Gains 2, so she copies. The signal fails ✗.</p>
<p><b>Check with $e^* = 12$ (too hard):</b> High type pays 12 for 10 extra. Loses 2, so she will not signal ✗.</p></div>

<h3>Is signalling good or wasteful?</h3>
<p>Signalling solves an information problem: employers can tell types apart and pay accordingly. But if education only sorts people without making them more productive, the cost of education is partly <b>wasted</b>. Society would be better off finding a cheaper way to show ability. Notice that the cheapest separating level is $e^* = 5$, the lower limit. Anything above that is extra cost with no extra sorting.</p>
<p>In practice, education does both: it builds real skills (called <b>human capital</b>) and signals ability. For engineering education: certifications, board exam ratings and honours partly work as signals. The design question is whether they also build real skill or only sort students.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A signal is a costly action that reveals hidden information.</li>
<li>It works only if it is cheaper for the good type than the bad type ($c_H &lt; c_L$).</li>
<li>Separating equilibrium: $(w_H-w_L)/c_L \le e^* \le (w_H-w_L)/c_H$.</li>
<li>Signalling helps sorting but can waste resources if it builds no real skill.</li></ul></div>`;

LECTURES.m9l4 = R`
<h3>When the uninformed side moves first</h3>
<p>In signalling, the person <b>with</b> the private information acts first (the worker gets a degree). In <b>screening</b>, the person <b>without</b> the information acts first. They design a set of options, called a <b>menu</b>, so that different types choose differently and reveal themselves.</p>
<p>Example: a bus company does not know who is in a hurry. So it offers two tickets: a cheap ordinary bus and an expensive express bus. People in a hurry pick the express. The company has learned who is in a hurry without asking.</p>

<h3>The market for lemons: adverse selection</h3>
<p>The economist George Akerlof (Nobel 2001) showed how hidden information can <b>destroy a market</b>. In American slang, a bad used car is called a "lemon".</p>
<div class="derive"><h4>Example with numbers</h4>
<p>Half of the used cars for sale are good and half are lemons. Buyers cannot tell which is which. Sellers know.</p>
<table class="tbl small"><tr><th>Car</th><th>Worth to the seller</th><th>Worth to a buyer</th></tr>
<tr><td>Good</td><td>₱400,000</td><td>₱500,000</td></tr>
<tr><td>Lemon</td><td>₱150,000</td><td>₱200,000</td></tr></table>
<p><b>Step 1:</b> buyers do not know the quality, so they pay at most the average value: 0.5 × 500,000 + 0.5 × 200,000 = ₱350,000.</p>
<p><b>Step 2:</b> owners of good cars will not sell for ₱350,000, because their cars are worth ₱400,000 to them. So they leave the market.</p>
<p><b>Step 3:</b> buyers figure out that only lemons are left. Now they will pay at most ₱200,000.</p>
<p><b>Result:</b> only lemons are sold. Good cars disappear from the market, even though buyers would happily pay more than sellers want for them (500,000 &gt; 400,000). A valuable trade never happens.</p></div>
<p>This is called <b>adverse selection</b>: hidden information means the <b>wrong</b> people (or products) end up in the market. It happens in used cars, insurance (people who know they are risky are the most eager to buy), loans and job markets.</p>

<h3>Screening: designing a menu</h3>
<p>The uninformed side can fight adverse selection by offering a well-designed menu:</p>
<table class="tbl"><tr><th>Setting</th><th>Hidden information</th><th>Screening device</th></tr>
<tr><td>Insurance</td><td>Customer's risk</td><td>Menu: high deductible / low premium vs. low deductible / high premium</td></tr>
<tr><td>Airlines</td><td>Traveller's urgency</td><td>Cheap non-refundable vs. flexible fares</td></tr>
<tr><td>Hiring</td><td>Worker's ability</td><td>Probation period, performance pay</td></tr>
<tr><td>Hotels / tourism</td><td>Guest's willingness to pay</td><td>Advance-purchase rates vs. flexible rates</td></tr></table>
<div class="derive"><h4>Insurance example explained</h4>
<p>A <b>deductible</b> is the amount you pay yourself before insurance pays. The insurer offers:</p>
<ul><li><b>Plan A:</b> low monthly price, but you pay the first ₱20,000 of any claim.</li>
<li><b>Plan B:</b> higher monthly price, but you pay only the first ₱2,000.</li></ul>
<p>Careful, low-risk drivers rarely crash, so they pick cheap Plan A. Risky drivers expect to crash, so they pay more for Plan B. The menu sorts customers by risk, without the insurer needing to know who is risky.</p></div>

<h3>Two rules for a good menu</h3>
<p>For the menu to work, it must satisfy two conditions:</p>
$$u(\text{option}_\theta;\theta) \ge u(\text{option}_{\theta'};\theta)$$$$u(\text{option}_\theta;\theta)\ge \bar u_\theta$$
<table class="tbl"><tr><th>Condition</th><th>Formula part</th><th>Meaning</th></tr>
<tr><td><b>Incentive compatibility</b></td><td>$u(\text{option}_\theta;\theta) \ge u(\text{option}_{\theta'};\theta)$</td><td>Each type likes the option made for <b>its own</b> type at least as much as the option made for another type $\theta'$. Nobody wants to pretend.</td></tr>
<tr><td><b>Participation</b></td><td>$u(\text{option}_\theta;\theta)\ge \bar u_\theta$</td><td>Each type likes its option at least as much as walking away ($\bar u_\theta$ is what type θ gets from not buying). Otherwise they leave.</td></tr></table>
<div class="derive"><h4>Checking an airline menu</h4>
<p>Business travellers value a flexible ticket at ₱9,000 and a non-refundable one at ₱5,000. Leisure travellers value them at ₱5,000 and ₱4,500. The airline offers flexible at ₱8,000 and non-refundable at ₱4,000.</p>
<p><b>Business traveller:</b> flexible gives 9,000 − 8,000 = 1,000; non-refundable gives 5,000 − 4,000 = 1,000. Equal, so she picks flexible (incentive compatibility holds, just barely). Participation: 1,000 ≥ 0 ✓.</p>
<p><b>Leisure traveller:</b> non-refundable gives 4,500 − 4,000 = 500; flexible gives 5,000 − 8,000 = −3,000. She picks non-refundable ✓. Participation: 500 ≥ 0 ✓.</p>
<p>Each type picks its own ticket. The menu works.</p></div>
<div class="derive"><h4>Key points</h4>
<ul><li>Screening: the uninformed side offers a menu so types reveal themselves by choosing.</li>
<li>Adverse selection (market for lemons): hidden quality can drive good products out of a market.</li>
<li>Incentive compatibility: each type prefers its own option.</li>
<li>Participation: each type prefers its option to walking away.</li></ul></div>`;
