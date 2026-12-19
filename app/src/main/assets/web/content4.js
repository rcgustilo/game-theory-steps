/* Game Theory Steps — Module 13: more classic games (public goods and the commons, Hotelling location,
   contests and wars of attrition, principal–agent). Full lectures written for a high school reader. */

MODULES.push({
  id: "m14", title: "More classic games", icon: "🏖️",
  intro: "Shared resources, where to locate, costly contests, and how to pay people whose effort you cannot see.",
  lessons: [
    { id: "m14l1", title: "Public goods and the tragedy of the commons",
      widget: "nx_publicgoods", widgetOpts: {},
      body: R`
<h3>Things we all share</h3>
<p>A <b>public good</b> is something that everyone can use once it exists, whether or not they helped pay for it: a clean beach, a street light, a free online tutorial, a well-kept barangay basketball court. A <b>common resource</b> is similar, but using it leaves less for others: fish in the sea, groundwater, grass on a shared pasture.</p>
<p>Both create the same problem. Each person enjoys the benefit, but the cost of helping falls on the helper alone. So everyone is tempted to let others do the work. This is called <b>free-riding</b>.</p>

<h3>The public goods game</h3>
<p>Researchers study free-riding with a simple game. Each of $n$ players gets an endowment of $E$ pesos. Each player secretly chooses how much, $c_i$, to put into a shared pot. The pot is multiplied by $r$ (with $1 &lt; r &lt; n$) and shared equally among all $n$ players, whether they contributed or not.</p>
<p>$$u_i = E - c_i + \frac{r}{n}\sum_{j=1}^{n} c_j$$</p>
<ul><li>$E - c_i$ is what you kept.</li>
<li>$\frac{r}{n}\sum c_j$ is your equal share of the multiplied pot.</li>
<li>$\frac{r}{n}$ is called the <b>marginal per-capita return</b> (MPCR): what you get back from each peso you put in.</li></ul>
<p><b>Example.</b> Four players, $E = ₱100$, $r = 2$. So each peso you contribute returns $\frac{2}{4} = ₱0.50$ to you.</p>
<table class="tbl"><tr><th>What happens</th><th>Your payoff</th><th>Each other player</th></tr>
<tr><td>Everyone contributes ₱100</td><td>$0 + 0.5 \times 400 = 200$</td><td>200</td></tr>
<tr><td>Nobody contributes</td><td>100</td><td>100</td></tr>
<tr><td>Others contribute ₱100, you contribute 0</td><td>$100 + 0.5 \times 300 = 250$</td><td>$0 + 150 = 150$</td></tr>
<tr><td>You contribute ₱100, others contribute 0</td><td>$0 + 0.5 \times 100 = 50$</td><td>$100 + 50 = 150$</td></tr></table>
<p>Whatever the others do, each peso you give costs you ₱1 and returns only ₱0.50. So contributing nothing is a <b>dominant strategy</b>. Yet everyone contributing gives each person 200 instead of 100. This is a Prisoner's Dilemma with many players.</p>
<p class="key">Free-riding is dominant when $r &lt; n$ (each peso returns less than a peso to you), but full contribution is best for the group when $r &gt; 1$ (each peso creates more than a peso in total).</p>

<h3>What real people do</h3>
<p>In hundreds of experiments, people start by contributing about 40–60% of their endowment, far more than zero. But when the game is repeated, contributions slowly fall toward 10–20%. Many people are <b>conditional cooperators</b>: they give if others give, and stop when they see free-riders.</p>
<p>Ernst Fehr and Simon Gächter (2000) added one rule: after seeing contributions, players could pay ₱1 to reduce a free-rider's earnings by ₱3. People used this costly punishment, and contributions rose toward the maximum. Groups can protect cooperation, but only if they can see who contributes and can respond.</p>

<h3>The tragedy of the commons</h3>
<p>Garrett Hardin (1968) described a shared pasture where each herder adds animals because the extra animal's benefit is his, while the damage to the grass is shared by all. The pasture is ruined. The same logic applies to overfishing, traffic and groundwater.</p>
<p><b>A fishing example.</b> $n$ boats fish in the same bay. If the total number of fishing trips is $X$, each trip brings in fish worth $a - bX$ (more boats mean fewer fish per trip). Each trip costs $c$.</p>
<ul><li>A boat choosing its own trips $x_i$ maximizes $(a - bX - c)\,x_i$. In equilibrium, $X^{NE} = \frac{n(a - c)}{(n + 1)b}$.</li>
<li>A single owner of the whole bay maximizes $(a - bX - c)\,X$, giving $X^{opt} = \frac{a - c}{2b}$.</li></ul>
<p>With $a = 100$, $b = 1$, $c = 20$ and $n = 4$ boats:</p>
<table class="tbl"><tr><th></th><th>Total trips</th><th>Value per trip</th><th>Profit per trip</th><th>Total profit</th></tr>
<tr><td>Each boat for itself</td><td>$\frac{4 \times 80}{5} = 64$</td><td>36</td><td>16</td><td>1,024</td></tr>
<tr><td>Managed together</td><td>$\frac{80}{2} = 40$</td><td>60</td><td>40</td><td>1,600</td></tr></table>
<p>Competing boats fish 60% more and earn 36% less in total. With more boats, $X^{NE}$ gets closer to $\frac{a - c}{b} = 80$, where all profit disappears.</p>

<h3>Escaping the tragedy</h3>
<p>Elinor Ostrom (Nobel 2009) studied fishing villages, irrigation systems and forests around the world, including in the Philippines, that managed commons well for centuries without either private ownership or heavy government control. Successful communities had common features:</p>
<ul><li>Clear boundaries: everyone knows who may use the resource.</li>
<li>Rules that fit local conditions, made with the users' participation.</li>
<li>Monitoring by the users themselves.</li>
<li>Graduated sanctions: small fines first, larger ones for repeat offenders.</li>
<li>Cheap ways to settle disputes.</li></ul>
<p>In game theory terms, these rules turn a one-shot dilemma into a <b>repeated game with monitoring and punishment</b> (Module 8), where cooperation can be an equilibrium.</p>

<p>Use the simulator below to change the group size and the multiplier and see when free-riding pays.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Public goods and commons create free-riding: private cost, shared benefit.</li>
<li>In the public goods game, contributing nothing is dominant when $r &lt; n$, though full contribution is best for the group when $r &gt; 1$.</li>
<li>Open access to a commons leads to overuse: $X^{NE} = \frac{n(a-c)}{(n+1)b}$ is above the best level $\frac{a-c}{2b}$.</li>
<li>Monitoring, punishment and community rules (Ostrom) can sustain cooperation.</li></ul></div>`,
      formulas: [
        { name: "Public goods payoff", tex: R`u_i = E - c_i + \frac{r}{n}\sum_{j=1}^{n} c_j` },
        { name: "Commons: equilibrium vs. best use", tex: R`X^{NE} = \frac{n(a-c)}{(n+1)b}, \qquad X^{opt} = \frac{a-c}{2b}` }
      ],
      quiz: [
        { q: "In a public goods game with n = 5 players and multiplier r = 3, what does each peso you contribute return to you?", options: ["₱3", "₱0.60", "₱1", "₱5"], a: 1, why: "The MPCR is r/n = 3/5 = 0.60. Since this is less than ₱1, contributing lowers your own payoff." },
        { q: "When is full contribution best for the group as a whole?", options: ["When r > 1", "When r < 1", "When r > n", "Never"], a: 0, why: "Each peso contributed becomes r pesos in total. If r > 1, the group gains from every peso put in." },
        { q: "With a = 100, b = 1, c = 20 and many boats (n very large), total fishing trips approach…", options: ["40", "64", "80", "100"], a: 2, why: "X = n(a − c)/((n + 1)b) approaches (a − c)/b = 80, where profit per trip falls to zero." }
      ] },

    { id: "m14l2", title: "Hotelling: location and the median voter",
      widget: "nx_hotelling", widgetOpts: {},
      body: R`
<h3>Two ice cream sellers on a beach</h3>
<p>A beach is 1 km long. Swimmers are spread evenly along it, and each walks to the nearest ice cream cart. Both carts charge the same price. Where should each cart park?</p>
<p>Harold Hotelling asked this question in 1929. Put cart A at position $x_A$ and cart B at $x_B$, measured from the left end (0) to the right end (1), with $x_A &lt; x_B$. Customers to the left of the midpoint $\frac{x_A + x_B}{2}$ go to A; the rest go to B.</p>
<p>$$s_A = \frac{x_A + x_B}{2}, \qquad s_B = 1 - \frac{x_A + x_B}{2}$$</p>
<p><b>Example.</b> $x_A = 0.2$ and $x_B = 0.6$. The midpoint is 0.4, so A gets 40% of customers and B gets 60%.</p>

<h3>Both move to the middle</h3>
<p>Now A moves right to 0.5. The midpoint becomes $\frac{0.5 + 0.6}{2} = 0.55$, so A's share rises to 55%. Moving toward your rival always steals customers from between you, while you keep all the customers behind you.</p>
<table class="tbl"><tr><th>Step</th><th>A</th><th>B</th><th>A's share</th><th>B's share</th></tr>
<tr><td>Start</td><td>0.2</td><td>0.6</td><td>40%</td><td>60%</td></tr>
<tr><td>A moves right</td><td>0.5</td><td>0.6</td><td>55%</td><td>45%</td></tr>
<tr><td>B moves just left of A</td><td>0.5</td><td>0.49</td><td>49.5% (A is now on the right)</td><td>50.5%</td></tr>
<tr><td>Both at the centre</td><td>0.5</td><td>0.5</td><td>50%</td><td>50%</td></tr></table>
<p>The only Nash equilibrium is <b>both carts in the middle</b>. Neither can gain by moving: moving away from the centre gives the other cart more than half.</p>
<p class="key">This is called the <b>principle of minimum differentiation</b>: competitors end up looking alike. It helps explain why gas stations, fast food chains and phone stores cluster together.</p>
<p>But notice the cost to customers. If the carts parked at 0.25 and 0.75, nobody would walk more than 250 m, and the average walk would be 125 m. With both at the centre, the average walk is 250 m, twice as far. The equilibrium is not efficient for the swimmers.</p>

<h3>The median voter theorem</h3>
<p>Replace carts with political candidates and the beach with a left–right line of opinions. Each voter supports the candidate whose position is closest to their own. The same logic says both candidates move toward the position of the <b>median voter</b>, the voter with exactly half the voters on each side (Duncan Black 1948; Anthony Downs 1957).</p>
<p>The median matters, not the average. If voters' positions are 1, 2, 3, 8 and 9, the average is 4.6 but the median is 3. A candidate at 3 beats any rival: she always has a majority on her side.</p>
<p>The theorem helps explain why candidates in two-party contests often sound similar near election time. It also shows its limits: it assumes one dimension of opinion, everyone votes, and there are only two candidates.</p>

<h3>When the logic changes</h3>
<ul><li><b>Three sellers:</b> there is no pure equilibrium. Whoever is in the middle gets squeezed by the other two, so someone always wants to move.</li>
<li><b>Price competition:</b> if carts also choose prices and customers pay a travel cost that grows with distance, sellers move <b>apart</b> to soften price competition (d'Aspremont, Gabszewicz and Thisse, 1979). Being different lets you charge more.</li>
<li><b>Non-uniform customers:</b> sellers move toward the <b>median customer</b>, not the centre of the beach.</li></ul>

<p>Drag the two carts in the tool below and watch the market shares. Then press "Best response" and see them walk to the middle.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>With fixed prices, two sellers locate at the centre (minimum differentiation).</li>
<li>Market share of A (left of B): $(x_A + x_B)/2$.</li>
<li>Median voter theorem: two candidates converge to the median voter's position.</li>
<li>With price competition, sellers spread apart; with three sellers, no pure equilibrium exists.</li></ul></div>`,
      formulas: [
        { name: "Hotelling market share", tex: R`s_A = \frac{x_A + x_B}{2}\quad (x_A < x_B)` },
        { name: "Median voter", tex: R`x^* = \text{median}(\theta_1, \dots, \theta_n)` }
      ],
      quiz: [
        { q: "Cart A is at 0.3 and cart B at 0.7. What share does A get?", options: ["30%", "50%", "70%", "40%"], a: 1, why: "The midpoint is (0.3 + 0.7)/2 = 0.5, so A serves everyone from 0 to 0.5." },
        { q: "Voters' positions are 2, 4, 5, 9, 10. Which position wins against any other in a two-candidate race?", options: ["6 (the average)", "5 (the median)", "2", "10"], a: 1, why: "The median voter is at 5; a candidate there always has at least three of the five voters on her side or tied." },
        { q: "Why do sellers move apart when they also compete on price?", options: ["Because customers prefer the edges", "Being different softens price competition, so each can charge more", "Because the law requires it", "They never move apart"], a: 1, why: "If two sellers are in the same place, they fight a price war like Bertrand competition. Distance gives each some local customers." }
      ] },

    { id: "m14l3", title: "Wars of attrition and all-pay contests",
      body: R`
<h3>Paying to win, win or lose</h3>
<p>In an ordinary auction, only the winner pays. In many contests, <b>everyone pays</b>, and only one wins:</p>
<ul><li>Companies lobbying for a government contract all spend money; one gets the contract.</li>
<li>Students who study for a scholarship exam all spend time; a few win.</li>
<li>Two firms in a patent race both spend on research; the first to finish gets the patent.</li>
<li>Striking workers and an employer both lose money every day the strike continues.</li></ul>
<p>Game theory has three standard models for these situations.</p>

<h3>1. The all-pay auction</h3>
<p>Two players bid for a prize worth $V$ to each. The higher bid wins the prize, but <b>both</b> players pay their bids.</p>
<p>There is no pure equilibrium. If you bid $b &lt; V$, your rival should bid just above $b$. But then you should bid just above that, and so on; or drop to zero to save money. In the mixed equilibrium, each player bids a random amount <b>equally likely anywhere from 0 to $V$</b> (Hillman and Riley 1989; Baye, Kovenock and de Vries 1996).</p>
<ul><li>Each player's expected payoff is <b>0</b>.</li>
<li>Expected total spending is $\frac{V}{2} + \frac{V}{2} = V$: the whole prize is spent competing for it.</li></ul>
<p class="key">This is called <b>full rent dissipation</b>: the contest wastes the entire value of the prize. If the government awards a ₱10M contract by lobbying, firms may spend close to ₱10M in total trying to win it.</p>

<h3>2. The Tullock contest</h3>
<p>Often more effort raises your <b>chance</b> of winning without making it certain. Gordon Tullock (1980) used this rule: if you spend $x_i$ and your rival spends $x_j$,</p>
<p>$$\Pr(i \text{ wins}) = \frac{x_i}{x_i + x_j}$$</p>
<p><b>Solving it.</b> Your expected payoff is $V \frac{x_i}{x_i + x_j} - x_i$. Setting its derivative to zero gives $V \frac{x_j}{(x_i + x_j)^2} = 1$. In a symmetric equilibrium $x_i = x_j = x$, so $V \frac{x}{4x^2} = 1$, which gives</p>
<p>$$x^* = \frac{V}{4}.$$</p>
<p>With $V = ₱100{,}000$, each player spends ₱25,000, each wins half the time, and each expects $50{,}000 - 25{,}000 = ₱25{,}000$. Total spending is half the prize.</p>
<p>With $n$ players, $x^* = \frac{(n-1)V}{n^2}$, and total spending is $\frac{(n-1)V}{n}$. With 10 players, 90% of the prize is spent. More competitors mean more waste.</p>

<h3>3. The war of attrition</h3>
<p>Two animals fight over food, or two firms keep losing money in a market only one can survive in. Each pays a cost $c$ for every minute (or month) the contest continues. The first to quit loses; the other gets $V$.</p>
<p>In the symmetric mixed equilibrium, each player is always indifferent between quitting now and staying a little longer. Staying for a short time $dt$ costs $c\,dt$ and wins $V$ if the rival quits in that time. If the rival quits at rate $\lambda$, the gain is $\lambda V\,dt$. Indifference gives</p>
<p>$$\lambda = \frac{c}{V}.$$</p>
<p>So each player's quitting time is random with a constant "quit rate" of $c/V$ per unit of time, and the average time a player is willing to stay is $V/c$. Again, expected payoffs are zero: the cost of waiting eats up the prize on average.</p>
<p><b>Example.</b> Two bus companies run on a route that can support only one. Each loses ₱2M a month while both run; the survivor earns a monopoly worth ₱24M. The quit rate is $2/24 = 1/12$ per month, so each company is willing to stay about 12 months on average.</p>

<h3>Lessons for designing contests</h3>
<ul><li>Contests can be useful when the effort itself creates value: research, sports training, studying for exams.</li>
<li>They are wasteful when the effort only redistributes a prize: lobbying, bribery, price wars.</li>
<li>Organizers can reduce waste by limiting the number of competitors, capping spending, or using lotteries and auctions instead.</li></ul>
<div class="derive"><h4>Key points</h4>
<ul><li>In all-pay contests, everyone pays and only one wins.</li>
<li>All-pay auction: bids are uniform on $[0, V]$; total spending equals $V$.</li>
<li>Tullock contest: each spends $V/4$ (two players), $(n-1)V/n^2$ with $n$ players.</li>
<li>War of attrition: quit rate $c/V$; expected payoffs are zero.</li></ul></div>`,
      formulas: [
        { name: "Tullock contest success function", tex: R`\Pr(i \text{ wins}) = \frac{x_i}{x_i + x_j}` },
        { name: "Tullock equilibrium effort", tex: R`x^* = \frac{(n-1)V}{n^2}\quad (= V/4 \text{ for } n = 2)` },
        { name: "War of attrition quit rate", tex: R`\lambda = \frac{c}{V}` }
      ],
      quiz: [
        { q: "In a two-player all-pay auction for a prize worth V, how much is spent in total on average?", options: ["V/4", "V/2", "V", "2V"], a: 2, why: "Each bids uniformly between 0 and V, so each spends V/2 on average: V in total." },
        { q: "In a Tullock contest with 5 players and a prize of ₱100, how much does each spend?", options: ["₱20", "₱16", "₱25", "₱4"], a: 1, why: "x* = (n − 1)V/n² = 4 × 100/25 = 16." },
        { q: "In a war of attrition, the prize doubles while the cost per day stays the same. What happens to the quit rate?", options: ["It doubles", "It halves", "It stays the same", "It becomes zero"], a: 1, why: "λ = c/V, so doubling V halves λ: players are willing to fight twice as long." }
      ] },

    { id: "m14l4", title: "Principal and agent: incentives under hidden effort",
      widget: "nx_agent", widgetOpts: {},
      body: R`
<h3>When you cannot see the effort</h3>
<p>A store owner (the <b>principal</b>) hires a sales agent (the <b>agent</b>). Sales depend on the agent's effort, but also on luck: weather, the economy, a competitor's promo. The owner sees sales, not effort. If the agent gets a fixed salary, why work hard? This is <b>moral hazard</b>: hidden actions after a contract is signed.</p>
<p>Moral hazard is everywhere: employers and workers, landowners and tenants, patients and doctors, insurance companies and drivers, voters and politicians.</p>

<h3>A simple model</h3>
<ul><li>The agent chooses effort $e$. Effort costs the agent $\frac{c}{2}e^2$ (each extra unit is harder).</li>
<li>Output is $y = e + \varepsilon$, where $\varepsilon$ is luck with average 0 and variance $\sigma^2$.</li>
<li>The contract is linear: $w = s + b\,y$, a fixed salary $s$ plus a bonus rate $b$ per unit of output.</li>
<li>The agent dislikes risk. A risk-averse agent values an uncertain wage at less than its average. The loss is the <b>risk premium</b> $\frac{r}{2}b^2\sigma^2$, where $r$ measures how much the agent dislikes risk.</li></ul>

<h3>Step 1: what effort will the agent choose?</h3>
<p>The agent maximizes $s + b\,e - \frac{c}{2}e^2 - \frac{r}{2}b^2\sigma^2$. The derivative with respect to $e$ is $b - c\,e = 0$, so</p>
<p>$$e^* = \frac{b}{c}.$$</p>
<p>This is the <b>incentive compatibility</b> condition: effort responds to the bonus rate. With no bonus ($b = 0$), there is no effort. The fixed salary $s$ does not affect effort at all.</p>

<h3>Step 2: what bonus rate should the owner choose?</h3>
<p>The salary $s$ just moves money between the two, so the owner sets it as low as the agent will accept (the <b>participation constraint</b>). What matters is the total surplus:</p>
<p>$$\text{Surplus}(b) = e - \frac{c}{2}e^2 - \frac{r}{2}b^2\sigma^2, \quad \text{with } e = \frac{b}{c}.$$</p>
<p>Maximizing over $b$ gives the famous result (Holmström and Milgrom 1987):</p>
<p>$$b^* = \frac{1}{1 + r\,c\,\sigma^2}.$$</p>
<p><b>Example.</b> $c = 1$, $r = 2$, $\sigma^2 = 0.25$. Then $b^* = \frac{1}{1 + 2 \times 1 \times 0.25} = \frac{1}{1.5} \approx 0.67$. The agent keeps 67 centavos of every extra peso of sales, and chooses effort $e^* = 0.67$.</p>
<table class="tbl"><tr><th>Situation</th><th>Effect on $b^*$</th><th>Why</th></tr>
<tr><td>Agent does not mind risk ($r = 0$)</td><td>$b^* = 1$: "sell the store"</td><td>The agent can carry all the risk at no cost</td></tr>
<tr><td>Output is very noisy (large $\sigma^2$)</td><td>Low bonus, more fixed salary</td><td>Bonuses mostly reward luck and add risk</td></tr>
<tr><td>Effort is very costly (large $c$)</td><td>Lower bonus</td><td>Effort responds less to the bonus</td></tr></table>
<p class="key">The basic trade-off: strong incentives make people work harder but load risk onto them. The best contract balances the two.</p>

<h3>When incentives backfire</h3>
<ul><li><b>Multitasking</b> (Holmström and Milgrom 1991): if a teacher is paid by test scores, she may teach to the test and neglect creativity or values, which are not measured. When some tasks cannot be measured, weak incentives can be better.</li>
<li><b>Gaming the measure:</b> "When a measure becomes a target, it ceases to be a good measure" (Goodhart's law). Call centres paid per call may hang up early.</li>
<li><b>Crowding out:</b> paying people for something they did for pride or duty can reduce effort. In a famous study, fining parents for picking up children late from day care <b>increased</b> lateness: the fine turned a moral duty into a price (Gneezy and Rustichini 2000).</li></ul>
<p>Oliver Hart and Bengt Holmström received the 2016 Nobel Prize for contract theory.</p>

<p>Use the tool below to change the risk aversion and the noise and see how the best bonus rate moves.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Moral hazard: the principal cannot see the agent's effort, only noisy results.</li>
<li>The agent's effort responds to the bonus rate: $e^* = b/c$.</li>
<li>The best bonus rate is $b^* = 1/(1 + rc\sigma^2)$: lower when the agent fears risk or results are noisy.</li>
<li>Multitasking, gaming and crowding out can make strong incentives harmful.</li></ul></div>`,
      formulas: [
        { name: "Agent's effort (incentive compatibility)", tex: R`e^* = \frac{b}{c}` },
        { name: "Optimal bonus rate", tex: R`b^* = \frac{1}{1 + r\,c\,\sigma^2}` }
      ],
      quiz: [
        { q: "An agent is paid w = 10,000 + 0.3y and has effort cost e²/2 (c = 1). What effort does she choose?", options: ["0", "0.3", "1", "10,000"], a: 1, why: "e* = b/c = 0.3/1 = 0.3. The fixed salary does not affect effort." },
        { q: "With c = 1, r = 4 and σ² = 0.5, what is the best bonus rate?", options: ["1/3", "1/2", "1/4", "1"], a: 0, why: "b* = 1/(1 + 4 × 1 × 0.5) = 1/3." },
        { q: "Why might paying teachers only by test scores be a bad idea?", options: ["Teachers dislike money", "They may neglect important tasks that are not measured", "Test scores cannot be measured", "It always lowers effort"], a: 1, why: "This is the multitasking problem: strong incentives on one measured task pull effort away from unmeasured ones." }
      ] }
  ]
});
