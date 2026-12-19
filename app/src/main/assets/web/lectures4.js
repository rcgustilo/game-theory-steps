/* Game Theory Steps — full lectures, part 4 (Level 2: modules 10–12). */
var LECTURES = window.LECTURES || {};
window.LECTURES = LECTURES;

/* ============================== MODULE 10: EVOLUTIONARY GAMES ============================== */

LECTURES.m10l1 = R`
<h3>Game theory without thinking</h3>
<p>So far, players were rational: they thought carefully and chose the best strategy. But animals do not do math, and people often just copy what seems to work. Can game theory still say something?</p>
<p>Yes. <b>Evolutionary game theory</b>, started by the biologists John Maynard Smith and George Price in 1973, studies large <b>populations</b>. Individuals are randomly paired to play a game. Each one simply follows a fixed behaviour (its strategy). Strategies that earn more <b>spread</b>; strategies that earn less <b>shrink</b>. Over time, the population changes, like natural selection.</p>

<h3>Fitness</h3>
<p>In biology, an animal's payoff is called its <b>fitness</b>: roughly, how many offspring it leaves. Higher fitness means more copies of that behaviour in the next generation. In human settings, "fitness" can mean profit, grades or success. Successful behaviour spreads because others <b>imitate</b> it.</p>
<p>Spreading does not require anyone to be rational:</p>
<ul><li>Animals with successful behaviour have more offspring.</li>
<li>Firms copy the business practices of profitable rivals.</li>
<li>Students copy the study habits of classmates who get good grades.</li>
<li>Farmers adopt the crop that worked well for their neighbours.</li></ul>

<h3>Calculating fitness</h3>
<p>Suppose there are two strategies, A and B. Let $x$ be the <b>share</b> (fraction) of the population playing A. Then $1-x$ play B. For example, $x = 0.3$ means 30% play A and 70% play B.</p>
<p>When an A-player is randomly paired, she meets another A with probability $x$ and a B with probability $1-x$. So her expected fitness is:</p>
$$f_A(x) = x\,u(A,A) + (1-x)\,u(A,B)$$
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$f_A(x)$</td><td>The average fitness of an A-player when the share of A is $x$</td></tr>
<tr><td>$u(A,A)$</td><td>What A gets when meeting another A</td></tr>
<tr><td>$u(A,B)$</td><td>What A gets when meeting a B</td></tr></table>
<p>Similarly for B: $f_B(x) = x\,u(B,A) + (1-x)\,u(B,B)$.</p>
<p>The average fitness of the whole population is:</p>
$$\bar f = x f_A + (1-x) f_B$$
<p>($\bar f$ is read "f bar". The bar means "average".)</p>
<div class="derive"><h4>Worked example</h4>
<p>Use the Stag Hunt payoffs: $u(\text{S},\text{S}) = 4$, $u(\text{S},\text{H}) = 0$, $u(\text{H},\text{S}) = 3$, $u(\text{H},\text{H}) = 3$. Let A = Stag hunters, with share $x = 0.5$.</p>
<p>$f_{\text{Stag}} = 0.5 \times 4 + 0.5 \times 0 = 2$</p>
<p>$f_{\text{Hare}} = 0.5 \times 3 + 0.5 \times 3 = 3$</p>
<p>$\bar f = 0.5 \times 2 + 0.5 \times 3 = 2.5$</p>
<p>Hare hunters do better than average (3 &gt; 2.5), so their share will <b>grow</b>. Stag hunters do worse, so they will shrink.</p>
<p>Now try $x = 0.9$ (90% Stag hunters): $f_{\text{Stag}} = 0.9 \times 4 = 3.6$, $f_{\text{Hare}} = 3$. Now Stag hunters do better and will grow!</p>
<p>So the outcome depends on where the population starts. If enough people already cooperate (more than 75%, as in Module 3), cooperation spreads. Otherwise it dies out.</p></div>

<h3>The big idea</h3>
<p class="tip">Strategies with <b>above-average</b> fitness spread. Strategies with <b>below-average</b> fitness shrink. The population keeps changing until no strategy does better than any other.</p>
<p>Surprisingly, these stopping points are often the same as the Nash equilibria of rational game theory. Evolution can reach equilibrium without anyone thinking.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Evolutionary game theory studies populations where successful strategies spread.</li>
<li>Fitness of A with share $x$: $f_A = x\,u(A,A) + (1-x)\,u(A,B)$.</li>
<li>Average fitness: $\bar f = x f_A + (1-x) f_B$.</li>
<li>No rationality is needed: imitation and selection do the work.</li></ul></div>`;

LECTURES.m10l2 = R`
<h3>Fight or back down?</h3>
<p>Two animals find the same piece of food. Each can behave as a <b>Hawk</b> (fight for it) or a <b>Dove</b> (make threatening displays, but back down if the other fights). This is the <b>Hawk–Dove game</b>, one of the most famous models in evolutionary biology.</p>
<table class="tbl"><tr><th>Symbol</th><th>Meaning</th></tr>
<tr><td>$V$</td><td>The <b>value</b> of the resource (the food, territory or customers)</td></tr>
<tr><td>$C$</td><td>The <b>cost</b> of losing a fight (an injury)</td></tr></table>

<h3>The payoffs, explained</h3>
<table class="payoff"><tr><th></th><th>Hawk</th><th>Dove</th></tr>
<tr><th>Hawk</th><td>((V−C)/2, (V−C)/2)</td><td>(V, 0)</td></tr>
<tr><th>Dove</th><td>(0, V)</td><td>(V/2, V/2)</td></tr></table>
<div class="derive"><h4>Where each payoff comes from</h4>
<ul><li><b>Hawk meets Dove:</b> the Dove backs down. Hawk gets the whole resource $V$; Dove gets 0.</li>
<li><b>Dove meets Dove:</b> they share (or each wins half the time): $V/2$ each.</li>
<li><b>Hawk meets Hawk:</b> they fight. Each wins half the time (getting $V$) and loses half the time (paying $C$). Average: $\frac12 V - \frac12 C = \frac{V-C}{2}$.</li></ul>
<p><b>With numbers</b> ($V = 4$, $C = 10$):</p>
<table class="payoff"><tr><th></th><th>Hawk</th><th>Dove</th></tr>
<tr><th>Hawk</th><td>(−3, −3)</td><td>(4, 0)</td></tr>
<tr><th>Dove</th><td>(0, 4)</td><td>(2, 2)</td></tr></table>
<p>This has the same shape as the game of Chicken from Module 3.</p></div>

<h3>What happens in a population?</h3>
<p>Suppose fighting is costly: $C &gt; V$.</p>
<ul><li><b>A population of all Doves:</b> everyone shares peacefully, getting 2. But a single Hawk appears. Against Doves, it gets 4 every time! Hawks spread. So all-Dove is <b>not stable</b>.</li>
<li><b>A population of all Hawks:</b> everyone fights, getting −3. A single Dove appears. It never fights, so it gets 0, which is better than −3. Doves spread. So all-Hawk is <b>not stable</b> either.</li></ul>
<p>The population settles at a <b>mix</b> of Hawks and Doves.</p>

<h3>Finding the stable mix</h3>
<p>The mix is stable when Hawks and Doves earn the <b>same</b> fitness, so neither spreads. Let $x$ be the share of Hawks.</p>
<div class="derive"><h4>Solve f_Hawk = f_Dove</h4>
<p>$f_{\text{Hawk}} = x \cdot \frac{V-C}{2} + (1-x) \cdot V$</p>
<p>$f_{\text{Dove}} = x \cdot 0 + (1-x) \cdot \frac{V}{2}$</p>
<p>Set them equal:</p>
$$x\,\frac{V-C}{2} + (1-x)\,V = (1-x)\,\frac{V}{2}$$
<p>Multiply everything by 2: $x(V - C) + 2(1-x)V = (1-x)V$.</p>
<p>Move the right side over: $x(V-C) + (1-x)V = 0$.</p>
<p>Expand: $xV - xC + V - xV = 0$, so $V - xC = 0$, giving:</p>
$$x^* = \frac{V}{C}$$</div>
<div class="derive"><h4>Examples</h4>
<p>$V = 4$, $C = 10$: $x^* = 4/10 = 0.4$, so <b>40% Hawks</b> and 60% Doves.</p>
<p>Check: $f_{\text{Hawk}} = 0.4(-3) + 0.6(4) = -1.2 + 2.4 = 1.2$. $f_{\text{Dove}} = 0.6 \times 2 = 1.2$. Equal ✓.</p>
<p>$V = 6$, $C = 12$: $x^* = 0.5$, half Hawks.</p>
<p><b>If $C \le V$</b> (fighting is cheap): Hawks always do at least as well, and the population becomes <b>all Hawks</b>. The formula would give $V/C \ge 1$, meaning 100%.</p></div>

<h3>What this teaches</h3>
<ul><li><b>The more costly fighting is, the fewer fighters.</b> Bigger $C$ → smaller share of Hawks. This explains why many animals settle disputes with displays rather than real fights.</li>
<li><b>Aggression limits itself.</b> When Hawks are common, they keep running into each other and getting hurt, so being a Dove pays.</li>
<li><b>Business example:</b> tour operators in one market can price aggressively (Hawk) or accommodatingly (Dove). If price wars are very costly, most will avoid them, but a few aggressive operators will always exist.</li></ul>
<div class="derive"><h4>Key points</h4>
<ul><li>Hawk–Dove: Hawks fight, Doves back down; $V$ = value, $C$ = cost of losing a fight.</li>
<li>If $C &gt; V$, neither all-Hawk nor all-Dove is stable.</li>
<li>The stable share of Hawks is $x^* = V/C$, where both types earn the same.</li>
<li>If $C \le V$, everyone becomes a Hawk.</li></ul></div>`;

LECTURES.m10l3 = R`
<h3>Can a strategy survive invaders?</h3>
<p>Imagine a whole population plays one strategy. Then a few <b>mutants</b> appear (in biology, mutation; in business, a few firms trying something new). Will the mutants spread, or die out?</p>
<p>A strategy is <b>evolutionarily stable</b> if a population playing it <b>cannot be invaded</b> by any small group of mutants. This idea, called an <b>evolutionarily stable strategy (ESS)</b>, was introduced by Maynard Smith and Price.</p>

<h3>The conditions</h3>
<p>A strategy $s^*$ is an ESS if, for every other strategy $s$, <b>one</b> of these is true:</p>
$$\text{(1)}\quad u(s^*,s^*) > u(s,s^*)$$
$$\text{(2)}\quad u(s^*,s^*) = u(s,s^*)$$$$\text{and}\quad u(s^*,s) > u(s,s)$$
<p>Here $u(a, b)$ means "the payoff of someone playing $a$ who meets someone playing $b$".</p>
<div class="derive"><h4>Why these conditions?</h4>
<p>When the mutants are few, almost everyone meets the normal strategy $s^*$. So what matters most is how each type does <b>against $s^*$</b>.</p>
<p><b>Condition 1:</b> normal players do strictly better against normal players than mutants do. Then mutants earn less and die out.</p>
<p><b>Condition 2:</b> if mutants do <b>equally well</b> against normal players (a tie), then we look at the rare times mutants meet <b>each other</b>, or meet a normal player. If normal players do better against mutants than mutants do against each other, the mutants still lose out.</p></div>

<h3>Example 1: the Prisoner's Dilemma</h3>
<div class="derive"><h4>Check each strategy (T=5, R=3, P=1, S=0)</h4>
<p><b>Is Defect an ESS?</b> A population of Defectors gets $u(D,D) = 1$. A Cooperator mutant gets $u(C,D) = 0$. Since 1 &gt; 0, condition 1 holds. ✓ Defect is an ESS.</p>
<p><b>Is Cooperate an ESS?</b> A population of Cooperators gets $u(C,C) = 3$. A Defector mutant gets $u(D,C) = 5$. Since 3 &lt; 5, the mutant does better and spreads. ✗ Cooperate is not an ESS.</p>
<p>Evolution, like rational play, leads to defection in the one-shot Prisoner's Dilemma.</p></div>

<h3>Example 2: the Stag Hunt</h3>
<div class="derive"><h4>Two ESSs</h4>
<p><b>Stag:</b> $u(S,S) = 4 &gt; u(H,S) = 3$. ✓ ESS.</p>
<p><b>Hare:</b> $u(H,H) = 3 &gt; u(S,H) = 0$. ✓ ESS.</p>
<p>Both are evolutionarily stable. Which one a population ends up in depends on where it starts, as we saw in Lesson 1.</p></div>

<h3>Example 3: Hawk–Dove</h3>
<p>With $C &gt; V$, neither pure Hawk nor pure Dove is an ESS (we saw that each can be invaded). The ESS is the <b>mixed</b> strategy: play Hawk with probability $V/C$. It can be thought of either as each individual randomizing, or as a population with a $V/C$ share of Hawks.</p>
<table class="tbl"><tr><th>Game</th><th>ESS</th></tr>
<tr><td>Prisoner's Dilemma</td><td>Defect</td></tr>
<tr><td>Stag Hunt</td><td>Both Stag and Hare (two ESSs)</td></tr>
<tr><td>Hawk–Dove (C &gt; V)</td><td>Mixed: Hawk with probability V/C</td></tr></table>

<h3>ESS and Nash equilibrium</h3>
<p>Look at condition 1 and 2 again. Both say $u(s^*,s^*) \ge u(s,s^*)$: no other strategy does better against $s^*$. That is exactly the condition for $(s^*, s^*)$ to be a Nash equilibrium! So:</p>
<p class="tip"><b>Every ESS is a Nash equilibrium, but not every Nash equilibrium is an ESS.</b> ESS is a stricter test, a <b>refinement</b>.</p>
<div class="derive"><h4>A Nash equilibrium that is not an ESS</h4>
<p>Consider a game where every outcome pays 1. Every strategy profile is a Nash equilibrium (no one can do better). But no strategy is an ESS, because mutants always do exactly as well and are never pushed out. They can drift in freely.</p></div>
<div class="derive"><h4>Key points</h4>
<ul><li>An ESS cannot be invaded by a small group of mutants.</li>
<li>Condition: $u(s^*,s^*)&gt;u(s,s^*)$, or a tie there and $u(s^*,s)&gt;u(s,s)$.</li>
<li>Prisoner's Dilemma: Defect is the ESS. Stag Hunt: two ESSs. Hawk–Dove: a mixed ESS.</li>
<li>Every ESS is a Nash equilibrium; ESS is a stricter test.</li></ul></div>`;

LECTURES.m10l4 = R`
<h3>Watching a population change over time</h3>
<p>An ESS tells us which states are stable. But how does a population actually move over time? The <b>replicator equation</b> describes this movement. "Replicator" means "something that copies itself": successful strategies make more copies of themselves.</p>

<h3>The equation</h3>
$$\dot x_i = x_i\,\big(f_i(x) - \bar f(x)\big)$$
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$x_i$</td><td>The share of the population playing strategy $i$</td></tr>
<tr><td>$\dot x_i$</td><td>"x i dot": how fast that share is changing. Positive = growing; negative = shrinking</td></tr>
<tr><td>$f_i(x)$</td><td>The fitness of strategy $i$</td></tr>
<tr><td>$\bar f(x)$</td><td>The average fitness of the whole population</td></tr>
<tr><td>$f_i - \bar f$</td><td>How much better (or worse) strategy $i$ does than average</td></tr></table>
<p>In words: <i>a strategy's share grows in proportion to how much it beats the average.</i> If it does better than average, it grows. If worse, it shrinks. The $x_i$ at the front means a strategy that is very rare changes slowly at first, because there are few of its players to copy.</p>

<h3>The two-strategy version</h3>
<p>With just two strategies, A (share $x$) and B (share $1-x$), the equation simplifies to:</p>
$$\dot x = x(1-x)\,\big(f_A(x) - f_B(x)\big)$$
<div class="derive"><h4>Where it comes from</h4>
<p>Average fitness: $\bar f = x f_A + (1-x) f_B$. So</p>
<p>$f_A - \bar f = f_A - x f_A - (1-x) f_B = (1-x) f_A - (1-x) f_B = (1-x)(f_A - f_B)$.</p>
<p>Multiply by $x$: $\dot x = x(1-x)(f_A - f_B)$ ✓.</p></div>
<p>This version is easy to read: the share of A grows when A does better than B ($f_A &gt; f_B$), and shrinks when A does worse.</p>

<h3>Rest points</h3>
<p>The population stops changing ($\dot x = 0$) when any of the three parts is zero:</p>
<ul><li>$x = 0$: nobody plays A (nobody to copy).</li>
<li>$x = 1$: everybody plays A (nobody left to switch).</li>
<li>$f_A = f_B$: both strategies do equally well.</li></ul>
<p>Some rest points are <b>stable</b> (if pushed a little, the population comes back), and some are <b>unstable</b> (a small push sends it away). The stable rest points match the ESSs.</p>

<h3>Example: Hawk–Dove (V = 4, C = 10)</h3>
<div class="derive"><h4>Check which way the population moves</h4>
<p>From Lesson 2: $f_{\text{Hawk}} = x(-3) + (1-x)(4)$ and $f_{\text{Dove}} = (1-x)(2)$.</p>
<table class="tbl small"><tr><th>Hawk share x</th><th>f_Hawk</th><th>f_Dove</th><th>ẋ = x(1−x)(f_H − f_D)</th><th>Direction</th></tr>
<tr><td>0.2</td><td>−0.6 + 3.2 = 2.6</td><td>1.6</td><td>0.2 × 0.8 × 1.0 = +0.16</td><td>Hawks grow ↑</td></tr>
<tr><td>0.4</td><td>1.2</td><td>1.2</td><td>0</td><td>Stops (rest point)</td></tr>
<tr><td>0.6</td><td>−1.8 + 1.6 = −0.2</td><td>0.8</td><td>0.6 × 0.4 × (−1.0) = −0.24</td><td>Hawks shrink ↓</td></tr></table>
<p>Below 40%, Hawks grow. Above 40%, they shrink. From any starting point (except exactly 0 or 1), the population moves to <b>40% Hawks</b>. That is the ESS $V/C$. It is a stable rest point.</p></div>

<h3>Example: Stag Hunt</h3>
<div class="derive"><h4>Two stable points</h4>
<p>From Lesson 1: $f_{\text{Stag}} = 4x$ and $f_{\text{Hare}} = 3$. They are equal at $x = 0.75$.</p>
<ul><li>If $x &gt; 0.75$: Stag does better, so $x$ grows to 1 (everyone hunts stag).</li>
<li>If $x &lt; 0.75$: Hare does better, so $x$ falls to 0 (everyone hunts hare).</li></ul>
<p>$x = 0.75$ is an <b>unstable</b> rest point, like a ball balanced on top of a hill. $x = 0$ and $x = 1$ are stable, matching the two ESSs. History decides which one a society reaches. This is called <b>path dependence</b>.</p></div>

<h3>Simulating step by step</h3>
<p>Computers simulate the equation by taking small steps: new share = old share + (small time step) × $\dot x$. For example, starting at $x = 0.2$ with a step of 0.5: new $x$ = 0.2 + 0.5 × 0.16 = 0.28. Repeat many times, and the share gets closer and closer to 0.4.</p>
<p>The simulation below runs Hawk–Dove dynamics from several starting shares. Whatever the start, the Hawk share converges to $V/C$. Try $C&lt;V$ as well.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Replicator equation: $\dot x_i = x_i(f_i - \bar f)$. Above-average strategies grow.</li>
<li>Two strategies: $\dot x = x(1-x)(f_A - f_B)$.</li>
<li>Rest points: $x=0$, $x=1$, or where $f_A = f_B$; the stable ones match the ESSs.</li>
<li>Hawk–Dove always converges to $V/C$; the Stag Hunt depends on where it starts.</li></ul></div>`;

/* ============================== MODULE 11: COOPERATIVE GAMES ============================== */

LECTURES.m11l1 = R`
<h3>A different kind of game</h3>
<p>Until now, players acted alone and could not make enforceable promises. In <b>cooperative games</b>, players can form groups, called <b>coalitions</b>, and sign <b>binding agreements</b> (contracts that are enforced). The questions change:</p>
<ul><li>Which groups will form?</li>
<li>How much can each group earn together?</li>
<li>How should a group <b>divide</b> what it earns?</li></ul>
<p>Examples: companies forming a joint venture, towns sharing the cost of a road, a group of friends sharing a taxi, or tourism businesses creating package tours.</p>

<h3>The characteristic function</h3>
<p>A cooperative game is described by listing how much <b>each possible group</b> can earn on its own. This list is called the <b>characteristic function</b>, written $v(S)$:</p>
$$v: 2^N \to \mathbb{R},\qquad v(\varnothing)=0$$
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$S$</td><td>A coalition: any group of players</td></tr>
<tr><td>$v(S)$</td><td>The total value that group $S$ can earn by working together</td></tr>
<tr><td>$2^N$</td><td>The set of all possible groups. With $n$ players there are $2^n$ groups (counting the empty group)</td></tr>
<tr><td>$\mathbb{R}$</td><td>The real numbers: $v$ gives a number for each group</td></tr>
<tr><td>$v(\varnothing) = 0$</td><td>The empty group (nobody) earns nothing</td></tr></table>
<div class="derive"><h4>Why 2^n groups?</h4>
<p>For each player, there are 2 options: in the group or not. With 3 players: 2 × 2 × 2 = 8 groups. They are: {} (empty), {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}.</p></div>

<h3>Example: three tourism businesses</h3>
<p>A hotel (player 1), a tour operator (player 2) and a restaurant (player 3) can create joint packages. Values are in ₱ thousands per week:</p>
<table class="tbl"><tr><th>Coalition S</th><th>{1}</th><th>{2}</th><th>{3}</th><th>{1,2}</th><th>{1,3}</th><th>{2,3}</th><th>{1,2,3}</th></tr>
<tr><td>v(S)</td><td>0</td><td>0</td><td>0</td><td>60</td><td>50</td><td>40</td><td>90</td></tr></table>
<div class="derive"><h4>Reading the table</h4>
<ul><li>$v(\{1\}) = 0$: the hotel alone earns no <b>extra</b> package income. (We measure only the extra value from cooperating.)</li>
<li>$v(\{1,2\}) = 60$: hotel + tour operator together can sell "room + tour" packages worth 60.</li>
<li>$v(\{1,2,3\}) = 90$: all three together create full packages worth 90. This group of everyone is called the <b>grand coalition</b>.</li></ul></div>

<h3>Superadditivity: is bigger always better?</h3>
<p>A game is <b>superadditive</b> if two separate groups never lose by joining together:</p>
$$v(S\cup T) \ge v(S)+v(T)$$<p>for any two groups $S$ and $T$ with no members in common.</p>
<p>$S \cup T$ (read "S union T") means the combined group.</p>
<div class="derive"><h4>Check the example</h4>
<p>$v(\{1,2\}) = 60 \ge v(\{1\}) + v(\{2\}) = 0$ ✓</p>
<p>$v(\{1,2,3\}) = 90 \ge v(\{1,2\}) + v(\{3\}) = 60$ ✓</p>
<p>$v(\{1,2,3\}) = 90 \ge v(\{1,3\}) + v(\{2\}) = 50$ ✓</p>
<p>$v(\{1,2,3\}) = 90 \ge v(\{2,3\}) + v(\{1\}) = 40$ ✓</p>
<p>The game is superadditive. So the grand coalition {1,2,3} forms, creating the most value: 90.</p></div>

<h3>The real question: how to divide 90?</h3>
<p>Everyone agrees to work together. But how should the 90 be shared? Equally, 30 each? The hotel seems more important (it is in the two most valuable pairs). Should it get more? If one business feels cheated, it might leave and form a smaller group with someone else.</p>
<p>The next two lessons give two answers:</p>
<ul><li><b>The core</b> (Lesson 2): the divisions that are <b>stable</b>, where no group wants to leave.</li>
<li><b>The Shapley value</b> (Lesson 3): one division that is <b>fair</b>, based on what each player contributes.</li></ul>
<div class="derive"><h4>Key points</h4>
<ul><li>Cooperative games allow coalitions and binding agreements.</li>
<li>The characteristic function $v(S)$ gives the value each group can earn.</li>
<li>With $n$ players there are $2^n$ possible groups.</li>
<li>Superadditive: joining never hurts, so the grand coalition forms; the question is how to divide.</li></ul></div>`;

LECTURES.m11l2 = R`
<h3>A division nobody wants to escape</h3>
<p>Suppose the three businesses agree on how to split the 90. If some group of them could earn <b>more</b> by leaving and working alone, they would leave, and the agreement would collapse. A stable division must give <b>every group at least what it could earn on its own</b>.</p>
<p>The set of all such stable divisions is called the <b>core</b>.</p>

<h3>The conditions</h3>
<p>An allocation $x = (x_1, \dots, x_n)$ (a list of how much each player gets) is in the core if:</p>
$$\sum_{i\in N} x_i = v(N)$$
$$\sum_{i\in S} x_i \ge v(S)\quad \text{for every group } S$$
<table class="tbl"><tr><th>Condition</th><th>Meaning</th></tr>
<tr><td>$\sum_{i\in N} x_i = v(N)$</td><td><b>Efficiency:</b> the shares add up to exactly the total. Nothing is wasted, and you cannot give away more than you have</td></tr>
<tr><td>$\sum_{i\in S} x_i \ge v(S)$</td><td><b>Stability:</b> every group gets, in total, at least what it could earn by leaving. No group wants to break away</td></tr></table>

<h3>The core of our example</h3>
<p>Using the values from Lesson 1, the conditions are:</p>
$$x_1+x_2+x_3=90$$
$$x_1+x_2\ge 60,\quad x_1+x_3\ge 50,\quad x_2+x_3\ge 40$$
$$x_1 \ge 0,\quad x_2 \ge 0,\quad x_3 \ge 0$$
<div class="derive"><h4>Test 1: equal split (30, 30, 30)</h4>
<p>Total: 30 + 30 + 30 = 90 ✓</p>
<p>{1,2}: 30 + 30 = 60 ≥ 60 ✓ (just enough)</p>
<p>{1,3}: 30 + 30 = 60 ≥ 50 ✓</p>
<p>{2,3}: 30 + 30 = 60 ≥ 40 ✓</p>
<p>All conditions hold. <b>(30, 30, 30) is in the core.</b></p></div>
<div class="derive"><h4>Test 2: (70, 10, 10)</h4>
<p>Total: 90 ✓. {1,2}: 80 ≥ 60 ✓. {1,3}: 80 ≥ 50 ✓.</p>
<p>{2,3}: 10 + 10 = <b>20 &lt; 40</b> ✗</p>
<p>The tour operator and restaurant get only 20 together, but they could earn 40 by teaming up without the hotel. They would leave. <b>Not in the core.</b></p></div>
<div class="derive"><h4>Test 3: (40, 40, 10)</h4>
<p>Total: 90 ✓. {1,2}: 80 ≥ 60 ✓. {1,3}: 50 ≥ 50 ✓. {2,3}: 50 ≥ 40 ✓. <b>In the core.</b></p></div>

<h3>A useful trick: limits for each player</h3>
<p>Since the total is 90, the condition $x_2 + x_3 \ge 40$ is the same as $x_1 \le 90 - 40 = 50$. Similarly:</p>
<ul><li>$x_1 \le 50$ (from $x_2 + x_3 \ge 40$)</li>
<li>$x_2 \le 40$ (from $x_1 + x_3 \ge 50$)</li>
<li>$x_3 \le 30$ (from $x_1 + x_2 \ge 60$)</li></ul>
<p>Each player can get <b>at most</b> what they add to the others. If you ask for more, the others will leave you out. For example, the restaurant cannot get more than 30, because the hotel and tour operator can earn 60 without it, and the total with it is only 90.</p>

<h3>The core can be big, small or empty</h3>
<p>In our example, the core contains many divisions, so the core alone does not tell us which one to choose. In other games, the core is <b>empty</b>: no division is stable at all.</p>
<div class="derive"><h4>Example of an empty core</h4>
<p>Three friends can share a prize of 90, but <b>any two</b> of them can also claim the whole 90 without the third: $v(\{i,j\}) = 90$ for every pair, and $v(\{1,2,3\}) = 90$.</p>
<p>Stability needs $x_1 + x_2 \ge 90$, $x_1 + x_3 \ge 90$ and $x_2 + x_3 \ge 90$. Add all three: $2(x_1+x_2+x_3) \ge 270$, so the total must be at least 135. But the total is only 90. Impossible! The core is empty: whatever division they agree on, some pair can do better by cutting out the third person.</p></div>
<p>Because the core can be large or empty, we often need a single fair rule. That is the Shapley value, next.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>The core = divisions where shares add up to the total and no group can do better by leaving.</li>
<li>Check every group: its members' total must be at least $v(S)$.</li>
<li>Each player can get at most what they add to the rest: $x_i \le v(N) - v(N\setminus\{i\})$.</li>
<li>The core can contain many divisions or none.</li></ul></div>`;

LECTURES.m11l3 = R`
<h3>A fair way to share</h3>
<p>The mathematician Lloyd Shapley (Nobel 2012) asked: what is a <b>fair</b> share for each player? His answer: pay each player <b>what they add</b> to the group, on average.</p>

<h3>The idea: marginal contributions</h3>
<p>Imagine the players join the group one at a time, in some order. When a player joins, the group's value goes up. That increase is the player's <b>marginal contribution</b>: what they added by joining.</p>
<p>But the order matters! Joining an empty group adds little; joining a group that needs you adds a lot. So Shapley says: consider <b>every possible order</b>, and give each player their <b>average</b> marginal contribution.</p>

<h3>Worked example: the three tourism businesses</h3>
<p>Recall: $v(\{1\}) = v(\{2\}) = v(\{3\}) = 0$, $v(\{1,2\}) = 60$, $v(\{1,3\}) = 50$, $v(\{2,3\}) = 40$, $v(\{1,2,3\}) = 90$.</p>
<p>Three players can line up in 3 × 2 × 1 = 6 different orders.</p>
<div class="derive"><h4>Every order, step by step</h4>
<table class="tbl small"><tr><th>Order</th><th>Player 1 adds</th><th>Player 2 adds</th><th>Player 3 adds</th></tr>
<tr><td>1, 2, 3</td><td>0 − 0 = 0</td><td>60 − 0 = 60</td><td>90 − 60 = 30</td></tr>
<tr><td>1, 3, 2</td><td>0</td><td>90 − 50 = 40</td><td>50 − 0 = 50</td></tr>
<tr><td>2, 1, 3</td><td>60 − 0 = 60</td><td>0</td><td>90 − 60 = 30</td></tr>
<tr><td>2, 3, 1</td><td>90 − 40 = 50</td><td>0</td><td>40 − 0 = 40</td></tr>
<tr><td>3, 1, 2</td><td>50 − 0 = 50</td><td>90 − 50 = 40</td><td>0</td></tr>
<tr><td>3, 2, 1</td><td>90 − 40 = 50</td><td>40 − 0 = 40</td><td>0</td></tr>
<tr><td><b>Total</b></td><td>210</td><td>180</td><td>150</td></tr>
<tr><td><b>Average (÷ 6)</b></td><td><b>35</b></td><td><b>30</b></td><td><b>25</b></td></tr></table>
<p>How to read a row: in order "1, 2, 3", player 1 joins first, alone: value goes from 0 to 0, adds 0. Player 2 joins: value goes from $v(\{1\})=0$ to $v(\{1,2\})=60$, adds 60. Player 3 joins last: from 60 to 90, adds 30.</p>
<p><b>Shapley value: hotel 35, tour operator 30, restaurant 25.</b> Check: 35 + 30 + 25 = 90 ✓.</p></div>
<p>The hotel gets the most because it adds the most on average: it is part of the two most valuable pairs.</p>
<div class="derive"><h4>Is it in the core?</h4>
<p>{1,2}: 35 + 30 = 65 ≥ 60 ✓. {1,3}: 35 + 25 = 60 ≥ 50 ✓. {2,3}: 30 + 25 = 55 ≥ 40 ✓. Yes, it is both fair and stable here. (This is not always true: in some games, the Shapley value is not in the core.)</p></div>

<h3>The formula</h3>
<p>Listing every order gets long with many players (10 players have 3,628,800 orders!). The formula does the same calculation by grouping orders together:</p>
$$\phi_i(v) = \sum_{S\subseteq N\setminus\{i\}} \frac{|S|!\,(n-|S|-1)!}{n!}\,\big[v(S\cup\{i\}) - v(S)\big]$$
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$\phi_i(v)$</td><td>"phi i": player $i$'s Shapley value</td></tr>
<tr><td>$S\subseteq N\setminus\{i\}$</td><td>Every group $S$ that does <b>not</b> include $i$ (the group already there when $i$ joins)</td></tr>
<tr><td>$v(S\cup\{i\}) - v(S)$</td><td>What $i$ adds when joining group $S$</td></tr>
<tr><td>$\lvert S\rvert$</td><td>The number of players in $S$</td></tr>
<tr><td>$k!$ ("k factorial")</td><td>$k \times (k-1) \times \dots \times 1$. Example: $3! = 6$, and $0! = 1$</td></tr>
<tr><td>The fraction</td><td>The share of all orders in which exactly group $S$ is already there when $i$ arrives</td></tr></table>
<div class="derive"><h4>Using the formula for player 1 (n = 3, n! = 6)</h4>
<table class="tbl small"><tr><th>Group S already there</th><th>Weight</th><th>What 1 adds</th><th>Weight × adds</th></tr>
<tr><td>{} (nobody)</td><td>0!·2!/6 = 2/6</td><td>0 − 0 = 0</td><td>0</td></tr>
<tr><td>{2}</td><td>1!·1!/6 = 1/6</td><td>60 − 0 = 60</td><td>10</td></tr>
<tr><td>{3}</td><td>1!·1!/6 = 1/6</td><td>50 − 0 = 50</td><td>8.33</td></tr>
<tr><td>{2,3}</td><td>2!·0!/6 = 2/6</td><td>90 − 40 = 50</td><td>16.67</td></tr>
<tr><td colspan="3"><b>Total</b></td><td><b>35</b> ✓</td></tr></table>
<p>Same answer as listing all 6 orders.</p></div>

<h3>Why the Shapley value is special</h3>
<p>Shapley proved it is the <b>only</b> sharing rule with these four fair properties:</p>
<ul><li><b>Efficiency:</b> the shares add up to the total, $v(N)$.</li>
<li><b>Symmetry:</b> two players who contribute exactly the same get the same share.</li>
<li><b>Null player:</b> a player who adds nothing to any group gets nothing.</li>
<li><b>Additivity:</b> if two games are combined, each player's share is the sum of their shares in the two games.</li></ul>
<p>It is used to split costs among airlines sharing an airport, to divide profits in partnerships, and even in machine learning, to measure how much each input feature contributes to a prediction (called "SHAP values").</p>
<p>Edit the coalition values below. The calculator shows the Shapley value, checks whether it is in the core, and draws the shares.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Shapley value = each player's average marginal contribution over all joining orders.</li>
<li>Example: hotel 35, tour operator 30, restaurant 25.</li>
<li>The formula weights each group by how often it appears before player $i$ joins.</li>
<li>It is the only rule with efficiency, symmetry, null player and additivity.</li></ul></div>`;

LECTURES.m11l4 = R`
<h3>Splitting a surplus between two people</h3>
<p>Two parties negotiate: a buyer and a seller, a worker and an employer, two companies forming a partnership. If they agree, they create extra value (a <b>surplus</b>). If they fail, each gets their <b>outside option</b>, what they get by walking away. How will they split the surplus?</p>
<p>In 1950, John Nash (the same Nash) gave an answer, called the <b>Nash bargaining solution</b>.</p>

<h3>The disagreement point</h3>
<p>The <b>disagreement point</b> $d = (d_1, d_2)$ is what each party gets if talks fail. For example, a worker's $d_1$ could be the salary from her current job, and the company's $d_2$ could be the profit from hiring someone else.</p>
<p>Nobody will accept a deal worse than their disagreement payoff. So only the <b>gains above</b> the disagreement point matter: $u_1 - d_1$ and $u_2 - d_2$.</p>

<h3>Nash's rule: maximize the product of gains</h3>
$$\max_{u_1,u_2}\ (u_1-d_1)(u_2-d_2)$$<p>such that $(u_1,u_2)$ is a possible agreement.</p>
<p>In words: <i>choose the agreement that makes the <b>product</b> (multiplication) of the two players' gains as big as possible.</i></p>
<p>Why the product? Nash showed it is the only rule satisfying a few reasonable conditions: it should not waste value, it should treat equal players equally, it should not depend on the units of payoffs, and removing unchosen options should not change the answer. Multiplying also makes sure neither side gets nothing: if one gain is 0, the whole product is 0.</p>

<h3>Splitting a pie</h3>
<p>Suppose the deal creates a pie of size $P$, split as $u_1 + u_2 = P$. Then:</p>
$$u_1^* = d_1 + \frac{P-d_1-d_2}{2}$$
$$u_2^* = d_2 + \frac{P-d_1-d_2}{2}$$
<div class="derive"><h4>Where it comes from</h4>
<p>Since $u_2 = P - u_1$, the product is $(u_1 - d_1)(P - u_1 - d_2)$. Let $g = u_1 - d_1$ be player 1's gain and $S = P - d_1 - d_2$ be the total net surplus. Then player 2's gain is $S - g$, and the product is $g(S - g) = Sg - g^2$.</p>
<p>This is an upside-down parabola in $g$. Its highest point is at $g = S/2$ (vertex formula). So each player gains half the net surplus.</p></div>
<p class="tip"><b>Rule of thumb:</b> each party gets their outside option, <b>plus half of the extra value</b> that the deal creates.</p>

<h3>Examples</h3>
<div class="derive"><h4>Example 1: P = 100, d₁ = 20, d₂ = 0</h4>
<p>Net surplus = 100 − 20 − 0 = 80. Half = 40.</p>
<p>$u_1^* = 20 + 40 = 60$. $u_2^* = 0 + 40 = 40$.</p>
<p>Check the product: (60 − 20)(40 − 0) = 40 × 40 = 1,600. Try a different split, (70, 30): (50)(30) = 1,500, smaller. (50, 50): (30)(50) = 1,500, smaller. So (60, 40) is the best ✓.</p></div>
<div class="derive"><h4>Example 2: P = 100, d₁ = 30, d₂ = 10</h4>
<p>Net surplus = 100 − 30 − 10 = 60. Half = 30.</p>
<p>$u_1^* = 30 + 30 = 60$. $u_2^* = 10 + 30 = 40$.</p></div>
<div class="derive"><h4>Example 3: a job offer</h4>
<p>A company values a new engineer at ₱80,000 per month. The engineer's current job pays ₱50,000 (her $d_1$). If she says no, the company gets nothing extra ($d_2 = 0$). Pie: ₱80,000.</p>
<p>Net surplus = 80,000 − 50,000 − 0 = 30,000. Half = 15,000.</p>
<p>Salary = 50,000 + 15,000 = <b>₱65,000</b>. If she gets a better outside offer of ₱60,000, the salary rises to 60,000 + 10,000 = ₱70,000.</p></div>

<h3>Bargaining power comes from your outside option</h3>
<p>Notice: improving your disagreement payoff by ₱1 raises your share by ₱0.50. The party who can walk away more easily has more <b>bargaining power</b>. This is why job seekers look for competing offers, and why destinations with many alternative partners negotiate better deals.</p>

<h3>Unequal bargaining skill</h3>
<p>Sometimes one side is simply a stronger negotiator (more patient, more experienced). The <b>generalized</b> Nash solution adds a power parameter $\beta$ (beta), between 0 and 1:</p>
$$\max\ (u_1-d_1)^{\beta}\,(u_2-d_2)^{1-\beta}$$
<p>The result is that player 1 gets the share $\beta$ of the net surplus, and player 2 gets $1-\beta$. With $\beta = 0.5$, we are back to the equal split. In Example 1 with $\beta = 0.75$: $u_1 = 20 + 0.75 \times 80 = 80$ and $u_2 = 0 + 0.25 \times 80 = 20$.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>The disagreement point $d$ is what each side gets if talks fail.</li>
<li>Nash bargaining maximizes the product of gains $(u_1-d_1)(u_2-d_2)$.</li>
<li>Splitting a pie: each gets their outside option plus half the net surplus.</li>
<li>A better outside option means more bargaining power.</li></ul></div>`;

/* ============================== MODULE 12: AUCTIONS & MECHANISM DESIGN ============================== */

LECTURES.m12l1 = R`
<h3>Why auctions?</h3>
<p>When a seller does not know how much buyers are willing to pay, an auction lets the buyers compete, so the price reveals itself. Auctions are everywhere:</p>
<ul><li><b>Government:</b> contracts for roads and buildings (procurement), radio frequencies for mobile networks (spectrum).</li>
<li><b>Online:</b> every time you search on Google or open social media, an auction decides which ads you see, in less than a second.</li>
<li><b>Markets:</b> fish, flowers, cars, art, real estate, and items on online selling sites.</li></ul>
<p>Each bidder has a <b>value</b> $v$: the most the item is worth to them. A bidder who wins and pays price $p$ gets a payoff of $v - p$. A bidder who loses gets 0.</p>

<h3>The four classic auction types</h3>
<table class="tbl"><tr><th>Format</th><th>How it works</th><th>Winner pays</th></tr>
<tr><td><b>English</b> (ascending)</td><td>An auctioneer raises the price step by step. Bidders drop out. The last one remaining wins</td><td>About the second-highest value</td></tr>
<tr><td><b>Dutch</b> (descending)</td><td>The price starts very high and falls. The first bidder to shout "mine!" wins</td><td>Their own bid</td></tr>
<tr><td><b>First-price sealed bid</b></td><td>Everyone writes a bid in a sealed envelope. Highest bid wins</td><td>Their own bid</td></tr>
<tr><td><b>Second-price sealed bid</b> (Vickrey)</td><td>Sealed envelopes. Highest bid wins</td><td>The <b>second-highest</b> bid</td></tr></table>

<div class="derive"><h4>The same bids in each format</h4>
<p>Three bidders value a painting at ₱10,000 (Ana), ₱8,000 (Ben) and ₱5,000 (Cora).</p>
<ul><li><b>English:</b> the price rises. Cora drops out at ₱5,000. Ben drops out at ₱8,000. Ana wins at about <b>₱8,000</b> (just above Ben's value). Payoff: 10,000 − 8,000 = 2,000.</li>
<li><b>Second-price sealed:</b> if everyone bids their value, Ana wins and pays the second-highest bid, <b>₱8,000</b>. Same result as English!</li>
<li><b>First-price sealed:</b> if Ana bids her value ₱10,000, she pays 10,000 and gets 0 profit. So she will bid less, maybe ₱8,500. (Lesson 3 explains how much less.)</li>
<li><b>Dutch:</b> the price falls from very high. Ana must decide at what price to shout. It is exactly like choosing a sealed bid, since she pays her own "bid".</li></ul></div>

<h3>Pairs that work the same way</h3>
<ul><li><b>Dutch = first-price sealed bid.</b> In both, you choose a price at which you would buy, without seeing others' choices, and you pay that price. A Dutch auction gives no useful information before you act (once someone shouts, it is over). So they are <b>strategically equivalent</b>: the same game.</li>
<li><b>English ≈ second-price sealed bid.</b> In both, the winner pays about the second-highest value. When each bidder's value is private (not affected by others' opinions), the best strategy is the same: stay in, or bid, up to your true value.</li></ul>
<p>The Dutch auction gets its name from the famous flower auctions in the Netherlands, where tulips are sold with a falling-price clock. The second-price auction is named after William Vickrey, who won the 1996 Nobel Prize partly for studying it.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A bidder's payoff is value minus price if they win, 0 if they lose.</li>
<li>Four formats: English, Dutch, first-price sealed, second-price sealed (Vickrey).</li>
<li>Dutch is strategically the same as first-price; English is like second-price.</li>
<li>In English and second-price auctions, the winner pays about the second-highest value.</li></ul></div>`;

LECTURES.m12l2 = R`
<h3>A rule that makes honesty the best policy</h3>
<p>In most negotiations, it pays to hide what something is really worth to you. The <b>second-price auction</b> is remarkable: in it, <b>telling the truth</b> (bidding exactly your value) is always your best choice, whatever the others do.</p>
<p>Formally, bidding your true value $b_i = v_i$ is a <b>weakly dominant strategy</b> (Module 2): it is never worse, and sometimes better, than any other bid.</p>

<h3>The key insight</h3>
<p class="tip">In a second-price auction, your bid decides only <b>whether</b> you win. It never decides <b>how much</b> you pay. The price is set by someone else's bid.</p>
<p>So the only question your bid answers is: "Do I want to win at the price set by the highest rival bid?" And you want to win exactly when that price is below your value. Bidding your value achieves that perfectly.</p>

<h3>Proof by checking every case</h3>
<p>Let $v$ be your value and $r$ the highest bid among your rivals (you do not know $r$ when you bid).</p>
<table class="tbl"><tr><th>Case</th><th>Bid truthfully (b = v)</th><th>Overbid (b &gt; v)</th><th>Underbid (b &lt; v)</th></tr>
<tr><td>r &lt; v (you value it more)</td><td>Win, pay r. Gain v − r &gt; 0</td><td>Win, pay r: same as truthful</td><td>If b &lt; r: you lose a profitable item ✗</td></tr>
<tr><td>r &gt; v (rival values it more)</td><td>Lose. Gain 0</td><td>If b &gt; r: win and pay r &gt; v, a loss ✗</td><td>Lose: same as truthful</td></tr></table>
<p>In every case, changing your bid away from your value either changes <b>nothing</b> or makes you <b>worse off</b>. It never helps. So deviating can only hurt.</p>
<div class="derive"><h4>Examples with numbers (your value v = ₱100)</h4>
<p><b>Rival bids r = 80:</b></p>
<ul><li>Truthful (bid 100): win, pay 80. Payoff 20.</li>
<li>Overbid (bid 130): win, pay 80. Payoff 20. Same.</li>
<li>Underbid (bid 70): lose. Payoff 0. Worse by 20!</li></ul>
<p><b>Rival bids r = 120:</b></p>
<ul><li>Truthful (bid 100): lose. Payoff 0.</li>
<li>Overbid (bid 130): win, pay 120. Payoff 100 − 120 = −20. Worse!</li>
<li>Underbid (bid 70): lose. Payoff 0. Same.</li></ul></div>

<h3>Your payoff when bidding truthfully</h3>
$$u_i = \begin{cases} v_i - r & \text{if } v_i > r \\ 0 & \text{otherwise}\end{cases}$$
<p>Read the curly bracket as "it depends": if your value is above the highest rival bid, you win and gain the difference $v_i - r$. Otherwise you lose and get 0. You never lose money, and you never miss a profitable win.</p>

<h3>Why this matters</h3>
<p>A set of rules where telling the truth is optimal is called <b>incentive-compatible</b> (or "strategy-proof"). This is very useful:</p>
<ul><li><b>Bidders</b> do not need to guess what others will bid or hire experts to plan strategies. Just bid your value.</li>
<li><b>The seller</b> learns the bidders' true values, and the item goes to the person who values it most. This is efficient.</li></ul>
<p>Versions of this idea are used in online ad auctions and in some government auctions.</p>
<p class="tip">Weak dominance (Module 2) warned that weakly dominant strategies can sometimes mislead. Here it is the right answer, and it is one of the most important results in auction theory.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>In a second-price auction, bidding your true value is weakly dominant.</li>
<li>Your bid decides only whether you win, not what you pay.</li>
<li>Overbidding can make you win at a loss; underbidding can make you lose a profitable item.</li>
<li>Rules where honesty is optimal are called incentive-compatible.</li></ul></div>`;

LECTURES.m12l3 = R`
<h3>Why bidders shade in a first-price auction</h3>
<p>In a first-price auction, the winner pays <b>their own bid</b>. If you bid exactly your value, you pay your full value when you win, and your profit is 0. That is no better than losing!</p>
<p>So bidders <b>shade</b> their bids: they bid <b>less</b> than their value. But by how much? There is a trade-off:</p>
<ul><li>Bid lower → you pay less when you win (bigger profit per win)…</li>
<li>…but you win less often (a rival may outbid you).</li></ul>

<h3>The equilibrium bid</h3>
<p>Suppose there are $n$ bidders, and each bidder's value is a random number between 0 and 1, with every number equally likely (this is called "uniform on [0, 1]"). Values are private and independent. Then the equilibrium bid is:</p>
$$b(v) = \frac{n-1}{n}\,v$$
<div class="derive"><h4>Examples</h4>
<table class="tbl small"><tr><th>Bidders n</th><th>Shading factor (n−1)/n</th><th>Bid if value v = 0.8</th></tr>
<tr><td>2</td><td>1/2 = 0.50</td><td>0.40</td></tr>
<tr><td>3</td><td>2/3 ≈ 0.67</td><td>0.53</td></tr>
<tr><td>4</td><td>3/4 = 0.75</td><td>0.60</td></tr>
<tr><td>10</td><td>9/10 = 0.90</td><td>0.72</td></tr></table>
<p>With more bidders, competition is stronger, so you shade less and bid closer to your value.</p></div>
<div class="derive"><h4>Where the formula comes from (2 bidders)</h4>
<p>Suppose your rival bids half of her value. Her value is uniform from 0 to 1, so her bid is uniform from 0 to 0.5.</p>
<p>If you bid $b$, you win when her bid is below $b$. The chance of that is $b / 0.5 = 2b$ (for $b$ up to 0.5).</p>
<p>Your expected payoff = (profit if you win) × (chance of winning) = $(v - b) \times 2b = 2vb - 2b^2$.</p>
<p>This is an upside-down parabola in $b$. Its highest point is at $b = 2v / 4 = v/2$ (vertex formula).</p>
<p>So your best response is to bid half your value, the same as you assumed for your rival. That confirms $b(v) = v/2 = \frac{2-1}{2}v$ is an equilibrium ✓.</p></div>

<h3>Surprise: revenue equivalence</h3>
<p>Which auction earns the seller more money: first-price or second-price? In first-price, the winner pays her own (shaded) bid. In second-price, she pays the second-highest (unshaded) bid. You might expect a difference. But on average, the seller's revenue is <b>exactly the same</b>:</p>
$$E[\text{Revenue}] = \frac{n-1}{n+1}$$
<div class="derive"><h4>Checking with 2 bidders</h4>
<p>Formula: $(2-1)/(2+1) = 1/3$.</p>
<p><b>Second-price:</b> the seller gets the lower of the two values. When two numbers are drawn at random between 0 and 1, the average of the smaller one is 1/3. ✓</p>
<p><b>First-price:</b> the winner bids half of the higher value. The average of the larger of two random numbers is 2/3. Half of 2/3 is 1/3. ✓</p>
<p>Both give 1/3!</p>
<p><b>With 3 bidders:</b> $(3-1)/(3+1) = 2/4 = 0.5$.</p></div>
<p>This is the <b>revenue equivalence theorem</b> (Vickrey 1961; Myerson 1981): under standard conditions, <b>any</b> auction that always gives the item to the bidder with the highest value earns the seller the same expected revenue. The extra shading in first-price auctions exactly balances the higher price paid.</p>
<p class="tip">"Standard conditions" means: bidders' values are private and independent, bidders do not mind risk, and the highest-value bidder always wins. When these do not hold (for example, risk-averse bidders who fear losing), first-price auctions can earn more.</p>

<p>Simulate it below: with more bidders, shading falls and revenue rises toward 1.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>In first-price auctions, bidders shade below their value to make a profit.</li>
<li>With $n$ uniform bidders: $b(v) = \frac{n-1}{n}v$. More bidders → less shading.</li>
<li>Revenue equivalence: first- and second-price auctions earn the same on average, $\frac{n-1}{n+1}$.</li>
<li>This holds under standard conditions (private values, risk-neutral bidders).</li></ul></div>`;

LECTURES.m12l4 = R`
<h3>Game theory in reverse</h3>
<p>Ordinary game theory starts with the <b>rules</b> and predicts what players will do. <b>Mechanism design</b> starts with a <b>goal</b> and asks: what rules should we create so that players, each acting in their own interest, reach that goal?</p>
<p>That is why it is called <b>"reverse game theory"</b>. Leonid Hurwicz, Eric Maskin and Roger Myerson won the 2007 Nobel Prize for developing it.</p>
<p>A <b>mechanism</b> is a set of rules: what players can say or do, and what outcome results. An auction is a mechanism. So is a voting system, a grading rule or a school admission process.</p>

<h3>The challenge: hidden information</h3>
<p>The designer usually does not know players' private information (their types, Module 9). A school does not know which students most want which course. A government does not know how much each town values a new bridge. If the designer simply asks, people may lie to get a better result.</p>
<p>So a good mechanism must make players <b>want</b> to behave in a way that achieves the goal, even though they are acting selfishly.</p>

<h3>The revelation principle</h3>
<p>This is the most important idea in mechanism design. It says:</p>
<p class="tip">Anything that can be achieved by <b>any</b> mechanism can also be achieved by a <b>direct</b> mechanism, where each player simply reports their type, and <b>telling the truth is optimal</b>.</p>
<p>The condition for truth-telling to be optimal is:</p>
$$u_i(f(\theta_i,\theta_{-i});\theta_i)\ \ge\ u_i(f(\hat\theta_i,\theta_{-i});\theta_i)$$
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$\theta_i$</td><td>Player $i$'s true type</td></tr>
<tr><td>$\hat\theta_i$</td><td>"theta hat": what player $i$ reports (possibly a lie)</td></tr>
<tr><td>$f(\dots)$</td><td>The outcome the mechanism produces from everyone's reports</td></tr>
<tr><td>$u_i(\dots;\theta_i)$</td><td>Player $i$'s payoff, given her true type</td></tr></table>
<p>In words: <i>reporting your true type gives you at least as much as any lie.</i> This is the same "incentive compatibility" idea from screening (Module 9) and the second-price auction (Lesson 2).</p>
<div class="derive"><h4>Why the revelation principle is true (the idea)</h4>
<p>Take any mechanism, and suppose in equilibrium each type behaves in some way. Now build a new mechanism: "Tell me your type, and I will act for you exactly as you would have acted in the old mechanism." Lying would only make the new mechanism act as if you were a different type, which you already chose not to do in the old mechanism. So telling the truth is optimal.</p>
<p>The practical value: designers only need to search among truth-telling mechanisms, which is much simpler.</p></div>

<h3>Applications</h3>
<table class="tbl"><tr><th>Application</th><th>Design goal</th></tr>
<tr><td>School / university admission (deferred acceptance)</td><td>Stable matching, truthful preferences</td></tr>
<tr><td>Kidney exchange</td><td>Maximize transplants</td></tr>
<tr><td>Grading and peer assessment</td><td>Honest effort and fair evaluation</td></tr>
<tr><td>Tourism levies / joint marketing funds</td><td>Contributions without free-riding</td></tr></table>
<div class="derive"><h4>Example: peer grading in a group project</h4>
<p><b>Goal:</b> students should report honestly how much each teammate contributed.</p>
<p><b>Bad rule:</b> "Rate everyone, including yourself; your grade depends on your average rating." Everyone gives themselves top marks and may lower others' marks. Lying pays.</p>
<p><b>Better rule:</b> "Rate only your teammates, not yourself. Your own rating of others does not affect your own grade." Now you gain nothing by lying, so honest reporting is at least as good as lying. Some designs go further and give a small bonus to raters whose ratings agree with the group, which rewards careful, honest rating.</p></div>
<div class="derive"><h4>Example: a joint tourism marketing fund</h4>
<p><b>Goal:</b> towns in a region should fund a shared advertising campaign. Each town benefits, but each is tempted to let the others pay (free-riding, a Prisoner's Dilemma).</p>
<p><b>Mechanism idea:</b> the campaign happens only if total pledges reach a target; if it fails, pledges are returned. Then each town's pledge can actually decide whether the campaign happens, which encourages contributing. Adding a small levy on hotel stays spreads the cost across all who benefit.</p></div>
<div class="derive"><h4>Key points</h4>
<ul><li>Mechanism design chooses rules so that self-interested behaviour reaches a goal.</li>
<li>The main difficulty is hidden information: people may lie.</li>
<li>Revelation principle: we can focus on mechanisms where truthful reporting is optimal.</li>
<li>Used in auctions, school admissions, kidney exchange, grading and public funding.</li></ul></div>`;
