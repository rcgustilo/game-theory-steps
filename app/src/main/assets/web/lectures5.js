/* Game Theory Steps — full lectures, part 5 (Level 3: modules a1–a3; Level 4: capstone m13). */
var LECTURES = window.LECTURES || {};
window.LECTURES = LECTURES;

/* ============================== A1: BEYOND NASH ============================== */

LECTURES.a1l1 = R`
<h3>The problem at a crossroads</h3>
<p>Two drivers reach a crossing at the same moment. Each can <b>Yield</b> (wait) or <b>Go</b>. If both go, they crash. If both yield, they lose a moment but are safe.</p>
<table class="payoff"><tr><th></th><th>Yield</th><th>Go</th></tr>
<tr><th>Yield</th><td>(6, 6)</td><td>(2, 7)</td></tr>
<tr><th>Go</th><td>(7, 2)</td><td>(0, 0)</td></tr></table>
<p class="muted small">Payoffs are a satisfaction score from 0 (crash) to 7 (you pass first without waiting). This is the classic example of Robert Aumann (1974), Nobel 2005.</p>

<h3>What Nash equilibrium offers</h3>
<div class="derive"><h4>The three Nash equilibria</h4>
<p><b>Two pure equilibria:</b> (Go, Yield) and (Yield, Go). In each, one driver always goes first. Stable, but <b>unfair</b>: one driver always gets 7 and the other always 2. And without a rule, how do they know which one?</p>
<p><b>One mixed equilibrium:</b> each driver yields with some probability $y$ that makes the other indifferent (Module 4):</p>
<ul><li>My payoff from Yield: $6y + 2(1-y) = 2 + 4y$</li>
<li>My payoff from Go: $7y + 0(1-y) = 7y$</li></ul>
<p>Set equal: $2 + 4y = 7y$, so $3y = 2$, and $y = 2/3$.</p>
<p>Each driver's expected payoff: $7 \times \tfrac23 = \tfrac{14}{3} \approx 4.67$. They both go with probability $\tfrac13 \times \tfrac13 = \tfrac19$, so they <b>crash about 11% of the time</b>. Fair, but dangerous.</p></div>

<h3>Adding a traffic light</h3>
<p>Now a device (a traffic light) randomly picks one of three situations, each with probability 1/3. It tells each driver <b>only their own instruction</b>, not the other's:</p>
<table class="tbl"><tr><th>Situation (prob. 1/3 each)</th><th>Driver 1 is told</th><th>Driver 2 is told</th></tr>
<tr><td>A</td><td>Yield</td><td>Yield</td></tr>
<tr><td>B</td><td>Yield</td><td>Go</td></tr>
<tr><td>C</td><td>Go</td><td>Yield</td></tr></table>
<p>The question: if the other driver always obeys, is it best for me to obey too?</p>
<div class="derive"><h4>Check: driver 1 is told "Go"</h4>
<p>Driver 1 is told Go only in situation C. In C, driver 2 is told Yield. So driver 1 knows the other will yield.</p>
<p>Obey (Go): 7. Disobey (Yield): 6. Since 7 &gt; 6, <b>obey</b>.</p></div>
<div class="derive"><h4>Check: driver 1 is told "Yield"</h4>
<p>Driver 1 is told Yield in situations A and B, which are equally likely. So driver 1 thinks: "half the time the other yields (A), half the time the other goes (B)."</p>
<p>Obey (Yield): $\tfrac12 \times 6 + \tfrac12 \times 2 = 4$.</p>
<p>Disobey (Go): $\tfrac12 \times 7 + \tfrac12 \times 0 = 3.5$.</p>
<p>Since 4 &gt; 3.5, <b>obey</b>.</p>
<p>By symmetry, the same is true for driver 2.</p></div>
<p>Nobody wants to disobey, so following the light is an equilibrium. It is called a <b>correlated equilibrium</b>, because the drivers' actions are linked ("correlated") through the shared signal.</p>
<div class="derive"><h4>How good is it?</h4>
<p>Each driver's expected payoff: $\frac{6 + 2 + 7}{3} = \frac{15}{3} = 5$ (driver 1 gets 6 in A, 2 in B, 7 in C).</p>
<table class="tbl small"><tr><th>Arrangement</th><th>Each driver expects</th><th>Crash risk</th><th>Fair?</th></tr>
<tr><td>Pure equilibrium (Go, Yield)</td><td>7 and 2</td><td>0</td><td>No</td></tr>
<tr><td>Mixed equilibrium</td><td>4.67</td><td>1/9</td><td>Yes</td></tr>
<tr><td>Traffic light (correlated)</td><td><b>5</b></td><td><b>0</b></td><td>Yes</td></tr></table>
<p>The traffic light beats the mixed equilibrium on every measure: higher payoff, no crashes, and still fair.</p></div>

<h3>The general idea</h3>
<p class="key">A correlated equilibrium is a recommendation system that every player is happy to follow, as long as the others follow it too. Every Nash equilibrium is a correlated equilibrium, but there are often better ones.</p>
<p>The formal condition: for every player and every recommendation they might receive, following it gives at least as much expected payoff (given what the recommendation tells them about the others) as any other action. That is exactly what we checked above.</p>
<p>Where correlated equilibria appear:</p>
<ul><li><b>Traffic lights and road rules.</b></li>
<li><b>Taking turns</b> (a coin toss decides who goes first).</li>
<li><b>Schedules</b> that tell competing stores which days to hold sales.</li>
<li><b>Learning:</b> simple "no-regret" learning rules, the kind used in online algorithms, lead play toward the set of correlated equilibria (Hart &amp; Mas-Colell 2000).</li></ul>
<div class="derive"><h4>Key points</h4>
<ul><li>A correlated equilibrium uses a shared random signal to tell each player what to do.</li>
<li>It is an equilibrium if each player prefers to obey, given what the signal tells them.</li>
<li>The traffic light gives each driver 5 with no crashes, better than the mixed equilibrium's 4.67.</li>
<li>Every Nash equilibrium is a correlated equilibrium, but correlated ones can be better.</li></ul></div>`;

LECTURES.a1l2 = R`
<h3>Some equilibria do not make sense</h3>
<p>A Nash equilibrium only asks: "can anyone gain by switching alone?" Sometimes this test is too weak, and it accepts outcomes that feel silly. Making the test stricter to remove silly equilibria is called a <b>refinement</b>. You already met one: subgame perfection (Module 6) removed empty threats. This lesson shows another.</p>

<h3>A silly equilibrium</h3>
<table class="payoff"><tr><th></th><th>Left</th><th>Right</th></tr>
<tr><th>Up</th><td>(1, 1)</td><td>(0, 0)</td></tr>
<tr><th>Down</th><td>(0, 0)</td><td>(0, 0)</td></tr></table>
<div class="derive"><h4>Both are Nash equilibria</h4>
<p><b>(Up, Left):</b> row switching to Down gets 0 &lt; 1; column switching to Right gets 0 &lt; 1. Equilibrium ✓.</p>
<p><b>(Down, Right):</b> row switching to Up gets $u(\text{Up}, \text{Right}) = 0$, the same as now. Column switching to Left gets $u(\text{Down}, \text{Left}) = 0$, the same. Nobody <b>gains</b> by switching, so it is also an equilibrium ✓.</p></div>
<p>But (Down, Right) feels wrong. Up is never worse than Down and sometimes better (it weakly dominates Down, Module 2). Why would anyone choose Down?</p>

<h3>The trembling-hand test</h3>
<p>Reinhard Selten (Nobel 1994) suggested: imagine every player's hand <b>trembles</b>. Even when they mean to play one strategy, they sometimes press the wrong button by mistake, with a tiny probability $\varepsilon$ (epsilon, a very small number like 0.001).</p>
<p>An equilibrium is <b>trembling-hand perfect</b> if it stays an equilibrium when we allow these tiny mistakes.</p>
<div class="derive"><h4>Testing (Down, Right)</h4>
<p>The row player means to play Down, but plays Up by mistake with probability $\varepsilon$. Now compare the column player's options:</p>
<ul><li>Left: $\varepsilon \times 1 + (1-\varepsilon) \times 0 = \varepsilon$</li>
<li>Right: $\varepsilon \times 0 + (1-\varepsilon) \times 0 = 0$</li></ul>
<p>Since $\varepsilon &gt; 0$, Left is strictly better. Right is no longer a best response. <b>(Down, Right) fails the test.</b></p></div>
<div class="derive"><h4>Testing (Up, Left)</h4>
<p>The row player means Up but plays Down with probability $\varepsilon$. Column: Left gives $(1-\varepsilon) \times 1 = 1 - \varepsilon$; Right gives 0. Left is still best.</p>
<p>The column player means Left but plays Right with probability $\varepsilon$. Row: Up gives $1 - \varepsilon$; Down gives 0. Up is still best.</p>
<p><b>(Up, Left) passes the test.</b></p></div>
<p>The idea: a good equilibrium should not depend on the other player being <b>perfectly</b> precise. If a tiny chance of a mistake breaks it, it was fragile from the start.</p>

<h3>The family of refinements</h3>
<table class="tbl"><tr><th>Refinement</th><th>What it rules out</th><th>Where you met it</th></tr>
<tr><td>Subgame perfection</td><td>Empty threats in game trees</td><td>Module 6</td></tr>
<tr><td>Trembling-hand perfection</td><td>Equilibria that use weakly dominated strategies or break after a small mistake</td><td>This lesson</td></tr>
<tr><td>Perfect Bayesian equilibrium</td><td>Unreasonable beliefs after surprises</td><td>Module 15</td></tr></table>
<p class="tip">Rule of thumb: in two-player games, the trembling-hand perfect equilibria are exactly the Nash equilibria in which neither player uses a weakly dominated strategy.</p>
<p>So a quick check: if an equilibrium uses a strategy that is never better and sometimes worse than another, throw it out.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Refinements remove Nash equilibria that do not make sense.</li>
<li>Trembling-hand test: allow every player a tiny chance $\varepsilon$ of a mistake.</li>
<li>An equilibrium that survives these mistakes is trembling-hand perfect.</li>
<li>In two-player games, this removes equilibria that use weakly dominated strategies.</li></ul></div>`;

LECTURES.a1l3 = R`
<h3>Why should an equilibrium always exist?</h3>
<p>Nash's theorem (Module 4) promises that every finite game has at least one equilibrium, possibly mixed. This lesson explains the idea behind the proof, without heavy math.</p>

<h3>Fixed points</h3>
<p>A <b>fixed point</b> of a function $f$ is a value $x^*$ that the function leaves unchanged:</p>
$$f(x^*) = x^*$$
<div class="derive"><h4>Examples</h4>
<p>$f(x) = x^2$: is 1 a fixed point? $f(1) = 1$ ✓. So is 0: $f(0) = 0$ ✓. But 2 is not: $f(2) = 4 \ne 2$.</p>
<p>$f(x) = \tfrac12 x + 0.3$: solve $\tfrac12 x + 0.3 = x$. So $0.3 = \tfrac12 x$, and $x^* = 0.6$. Check: $f(0.6) = 0.3 + 0.3 = 0.6$ ✓.</p></div>

<h3>A picture that guarantees a fixed point</h3>
<p>Take any <b>continuous</b> function (one you can draw without lifting your pencil) that takes numbers from 0 to 1 and gives back numbers from 0 to 1. Draw it inside a square, along with the diagonal line $y = x$.</p>
<ul><li>At the left edge, $f(0) \ge 0$, so the graph starts <b>on or above</b> the diagonal.</li>
<li>At the right edge, $f(1) \le 1$, so the graph ends <b>on or below</b> the diagonal.</li></ul>
<p>To get from above to below without lifting your pencil, the graph <b>must cross the diagonal</b> somewhere. At the crossing, $f(x^*) = x^*$: a fixed point.</p>
<p>This is the one-dimensional case of <b>Brouwer's fixed-point theorem</b>. A fun version: if you stir a cup of coffee and let it settle, at least one point of the coffee ends up exactly where it started.</p>

<h3>From fixed points to Nash equilibrium</h3>
<p>Think of the <b>best-response map</b>: "given what everyone is playing, everyone switches to a best response." A Nash equilibrium is a profile where everyone is <b>already</b> playing a best response, so the map sends it back to itself.</p>
<p class="key">A Nash equilibrium is a fixed point of the best-response map.</p>
<p>John Nash (1950, 1951) used the fixed-point theorems of Kakutani and Brouwer to show that such a point must exist on the space of mixed strategies. That space works because it is <b>closed</b> (includes its edges), <b>bounded</b> (probabilities stay between 0 and 1) and <b>convex</b> (has no holes: any average of two mixes is also a mix). This is why we need mixing: with only pure strategies, the space is just a few separate points, with "holes" between them, and a fixed point may not exist.</p>

<h3>Seeing it in Matching Pennies</h3>
<div class="derive"><h4>Two best-response curves on one square</h4>
<p>Let $p$ = the row player's probability of Heads, and $q$ = the column player's.</p>
<p><b>Row player (wants to match):</b> if $q &gt; 1/2$, play Heads ($p = 1$). If $q &lt; 1/2$, play Tails ($p = 0$). If $q = 1/2$, any $p$ is fine.</p>
<p><b>Column player (wants to mismatch):</b> if $p &gt; 1/2$, play Tails ($q = 0$). If $p &lt; 1/2$, play Heads ($q = 1$). If $p = 1/2$, any $q$ is fine.</p>
<p>Drawn on one square, the row player's curve is a "Z" shape and the column player's is a "reverse Z". They must cross, and they cross at exactly $(p, q) = (1/2, 1/2)$: the mixed equilibrium.</p></div>

<h3>When existence fails</h3>
<p>The conditions matter. In the game "each of two players names a number below 1, and the higher number wins ₱100", there is <b>no best response</b>: for any number below 1, there is a higher one (0.9, 0.99, 0.999, …). So there is no equilibrium. Strategy sets that are infinite with no largest choice break the theorem.</p>

<h3>A bonus fact: odd numbers</h3>
<p class="tip">Robert Wilson (1971) proved that almost every finite game has an <b>odd</b> number of equilibria. Battle of the Sexes has three: two pure and one mixed. If you find an even number, you have probably missed one.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A fixed point is a value a function leaves unchanged: $f(x^*) = x^*$.</li>
<li>A continuous function from [0,1] to [0,1] must cross the diagonal, so it has a fixed point (Brouwer).</li>
<li>A Nash equilibrium is a fixed point of the best-response map; mixing makes the space "hole-free".</li>
<li>Almost every finite game has an odd number of equilibria.</li></ul></div>`;

LECTURES.a1l4 = R`
<h3>Solving bigger games</h3>
<p>For a 2×2 game, you can find equilibria by hand (underlining for pure ones, indifference for mixed ones). But what about a game where each player has 10 or 100 actions? We need a step-by-step method that a computer can follow. Such a step-by-step method is called an <b>algorithm</b>.</p>

<h3>The support of a strategy</h3>
<p>The <b>support</b> of a mixed strategy is the set of actions played with probability greater than zero.</p>
<div class="derive"><h4>Examples</h4>
<ul><li>Rock 1/2, Paper 1/2, Scissors 0 → support = {Rock, Paper}.</li>
<li>Always Heads → support = {Heads}.</li>
<li>Rock 1/3, Paper 1/3, Scissors 1/3 → support = {Rock, Paper, Scissors}.</li></ul></div>
<p>Key fact (from the indifference principle, Module 4): in an equilibrium, <b>every action in a player's support gives the same expected payoff</b>, and no action outside the support gives more. If one action in the support gave more, the player would drop the others.</p>

<h3>Support enumeration: the recipe</h3>
<ol><li><b>Guess the supports</b> of both players, for example "row uses Top and Bottom, column uses Left and Right".</li>
<li><b>Write indifference equations:</b> every action in a player's support must give that player the same expected payoff. Solve them for the <b>opponent's</b> probabilities.</li>
<li><b>Check:</b> all probabilities must be between 0 and 1, and no action <i>outside</i> the support may pay more.</li>
<li><b>Repeat</b> for every possible pair of supports. "Enumeration" means "listing them all".</li></ol>

<h3>Worked example: Battle of the Sexes</h3>
<table class="payoff"><tr><th></th><th>Opera</th><th>Football</th></tr>
<tr><th>Opera</th><td>(2, 1)</td><td>(0, 0)</td></tr>
<tr><th>Football</th><td>(0, 0)</td><td>(1, 2)</td></tr></table>
<p>Each player has 3 possible supports: {Opera}, {Football}, or {both}. That gives 3 × 3 = 9 pairs to try.</p>
<div class="derive"><h4>Trying each pair</h4>
<table class="tbl small"><tr><th>Row support</th><th>Column support</th><th>Check</th><th>Equilibrium?</th></tr>
<tr><td>{Opera}</td><td>{Opera}</td><td>Each is a best response to the other (2 &gt; 0, 1 &gt; 0)</td><td>✓</td></tr>
<tr><td>{Football}</td><td>{Football}</td><td>Each is a best response (1 &gt; 0, 2 &gt; 0)</td><td>✓</td></tr>
<tr><td>{Opera}</td><td>{Football}</td><td>Row would switch to Football (1 &gt; 0)</td><td>✗</td></tr>
<tr><td>{Football}</td><td>{Opera}</td><td>Row would switch to Opera (2 &gt; 0)</td><td>✗</td></tr>
<tr><td>{both}</td><td>{both}</td><td>See below</td><td>✓</td></tr>
<tr><td>One pure, one mixed</td><td></td><td>A player only mixes if indifferent, which a pure opponent never allows here</td><td>✗</td></tr></table></div>
<div class="derive"><h4>Both mix</h4>
<p>Row plays Opera with $p$, column with $q$.</p>
<p><b>Column indifferent</b> (so column is willing to mix): Opera gives $1 \cdot p$; Football gives $2(1-p)$. So $p = 2 - 2p$, $3p = 2$, $p = 2/3$.</p>
<p><b>Row indifferent:</b> Opera gives $2q$; Football gives $1 - q$. So $3q = 1$, $q = 1/3$.</p>
<p>Both probabilities are between 0 and 1 ✓. Equilibrium.</p></div>
<p>Total: <b>three equilibria</b>, an odd number, just as the previous lesson predicted.</p>

<h3>How hard is it for big games?</h3>
<p>With $k$ actions, a player has $2^k - 1$ possible supports (every non-empty group of actions). With 10 actions, that is 1,023 for each player, and over a million pairs! The number grows <b>exponentially</b>: doubling the actions roughly squares the work.</p>
<p>Smarter algorithms exist, such as <b>Lemke–Howson</b> (1964), which follows a path from one corner of the problem to an equilibrium. But computer scientists proved that finding a Nash equilibrium is <b>PPAD-complete</b> (Daskalakis, Goldberg &amp; Papadimitriou 2006; Chen &amp; Deng 2006). In simple terms, it is believed that no algorithm can solve every large game quickly.</p>
<p>This raises a deep question: if computers cannot always find equilibria, how can real players? Maybe they do not. That is why researchers study whether <b>learning</b> players actually reach equilibrium, the subject of the companion app <b>Strategic Chaos Steps</b>.</p>
<p class="tip">Free tools: <b>Gambit</b> (a program for solving games) and the Python library <b>Nashpy</b> both implement support enumeration and Lemke–Howson.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>The support is the set of actions a player uses with positive probability.</li>
<li>In equilibrium, every action in the support gives the same payoff; none outside gives more.</li>
<li>Support enumeration: guess supports, solve indifference equations, check, repeat.</li>
<li>For large games, finding equilibria is very hard (PPAD-complete).</li></ul></div>`;

/* ============================== A2: DYNAMIC GAMES WITH PRIVATE INFORMATION ============================== */

LECTURES.a2l1 = R`
<h3>When you cannot see an earlier move</h3>
<p>In Module 6, every player saw all earlier moves. Often that is false. In card games, you do not see the other player's hand. In business, you do not see a rival's costs. In a game tree, we show this with an <b>information set</b>.</p>
<p class="key">An <b>information set</b> is a group of decision nodes that a player <b>cannot tell apart</b>. They are joined by a dashed line. The player must choose the <b>same action</b> at every node in the set, because they do not know which one they are at.</p>

<h3>Example: a tiny poker game</h3>
<ol><li>Each player puts ₱1 in the pot (so the pot has ₱2).</li>
<li>Player 1 draws a card: <b>High</b> or <b>Low</b>, each with probability 1/2. Player 1 looks at it. Player 2 does not.</li>
<li>Player 1 either <b>Folds</b> (gives up, losing the ₱1) or <b>Bets</b> (adds ₱1 more).</li>
<li>If player 1 bets, player 2 either <b>Folds</b> (player 1 takes the pot) or <b>Calls</b> (adds ₱1, then the card is shown: High wins, Low loses).</li></ol>
<table class="tbl"><tr><th>What happens</th><th>Player 1 gains</th><th>Why</th></tr>
<tr><td>1 folds</td><td>−1</td><td>Loses the ₱1 put in</td></tr>
<tr><td>1 bets, 2 folds</td><td>+1</td><td>Takes player 2's ₱1</td></tr>
<tr><td>1 bets with High, 2 calls</td><td>+2</td><td>Wins player 2's ₱1 + ₱1</td></tr>
<tr><td>1 bets with Low, 2 calls</td><td>−2</td><td>Loses own ₱1 + ₱1</td></tr></table>
<p>Player 2's gain is always the negative of player 1's (it is a zero-sum game).</p>
<p>After a bet, player 2 has two possible nodes: "1 bet with High" and "1 bet with Low". Player 2 cannot tell them apart, so they form <b>one information set</b>. Player 2 cannot plan "call against Low, fold against High"; one choice must cover both.</p>

<h3>Bluffing</h3>
<p>With High, player 1 should always bet (betting gives at least +1, folding gives −1). With Low, betting is a <b>bluff</b>: pretending to have a good card.</p>
<ul><li>If player 1 <b>never</b> bluffed, a bet would always mean High, so player 2 would always fold. But then bluffing would win +1 every time. So player 1 should bluff sometimes.</li>
<li>If player 1 <b>always</b> bluffed, player 2 would always call (half the bets would be Low). Then bluffing would often lose −2.</li></ul>
<p>The equilibrium is in between. Both players mix.</p>
<div class="derive"><h4>Step 1: how often should player 1 bluff? (make player 2 indifferent)</h4>
<p>Let $b$ = the probability player 1 bets with Low. Out of every 2 hands, about 1 is High (always bet) and 1 is Low (bet with probability $b$). So when player 2 sees a bet, the chance it is High is $\frac{1}{1+b}$ and the chance it is Low is $\frac{b}{1+b}$.</p>
<p>Player 2's payoff from <b>calling</b>: $-2 \cdot \frac{1}{1+b} + 2 \cdot \frac{b}{1+b} = \frac{2b - 2}{1+b}$.</p>
<p>Player 2's payoff from <b>folding</b>: $-1$.</p>
<p>Set equal: $\frac{2b-2}{1+b} = -1$, so $2b - 2 = -1 - b$, so $3b = 1$, giving $b = 1/3$.</p>
<p>Player 1 bluffs with Low <b>1/3 of the time</b>.</p></div>
<div class="derive"><h4>Step 2: how often should player 2 call? (make player 1 indifferent with Low)</h4>
<p>Let $c$ = the probability player 2 calls. With Low, player 1's payoff from <b>betting</b>: $c(-2) + (1-c)(+1) = 1 - 3c$. From <b>folding</b>: $-1$.</p>
<p>Set equal: $1 - 3c = -1$, so $3c = 2$, giving $c = 2/3$.</p>
<p>Player 2 calls <b>2/3 of the time</b>.</p></div>
<div class="derive"><h4>Step 3: the value of the game</h4>
<p>With High (prob. 1/2), player 1 bets and gets $\tfrac23(2) + \tfrac13(1) = \tfrac53$.</p>
<p>With Low (prob. 1/2), player 1 is indifferent, so gets $-1$.</p>
<p>Average: $\tfrac12 \times \tfrac53 + \tfrac12 \times (-1) = \tfrac56 - \tfrac36 = \tfrac13$.</p>
<p>Player 1 wins <b>₱1/3 per hand</b> on average, because she has information player 2 lacks.</p></div>
<p class="key">A <b>strategy</b> in a game with information sets says what to do at every information set, not at every node. That is what makes bluffing possible.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>An information set groups nodes a player cannot tell apart; the same action must be used at all of them.</li>
<li>Strategies are plans for every information set.</li>
<li>Tiny poker: player 1 bluffs 1/3 of the time with Low; player 2 calls 2/3 of the time.</li>
<li>Bluffing at the right rate keeps the opponent indifferent, so they cannot exploit it.</li></ul></div>`;

LECTURES.a2l2 = R`
<h3>The problem with subgame perfection here</h3>
<p>Subgame perfection (Module 6) removed empty threats by checking that players act optimally in every subgame. But a subgame must start at a <b>single node</b> that the player knows they are at. When there are information sets, there may be <b>no subgame</b> to check, and silly equilibria can survive. We need a new tool: <b>beliefs</b>.</p>

<h3>An example</h3>
<p>Player 1 chooses <b>Out</b> (both get 2) or enters in one of two ways, <b>a</b> or <b>b</b>. Player 2 sees that player 1 entered, but <b>not how</b>, and chooses <b>L</b> or <b>R</b>.</p>
<table class="tbl"><tr><th>Player 1 chose</th><th>Player 2: L</th><th>Player 2: R</th></tr>
<tr><td>a</td><td>(3, 1)</td><td>(0, 0)</td></tr>
<tr><td>b</td><td>(0, 2)</td><td>(1, 1)</td></tr>
<tr><td>Out</td><td colspan="2">(2, 2), player 2 does not move</td></tr></table>
<p>Player 2's two nodes (after a, after b) form one information set. The only subgame is the whole game, so subgame perfection adds nothing beyond Nash.</p>
<div class="derive"><h4>A Nash equilibrium with an empty threat: (Out, R)</h4>
<p>If player 2 plays R, entering with a gives player 1 a payoff of 0, and with b gives 1. Out gives 2, which is best. So player 1 stays Out.</p>
<p>Player 2's choice never happens (player 1 stays out), so R costs player 2 nothing. Nobody gains by switching alone. It is a Nash equilibrium.</p>
<p>But would player 2 <b>really</b> play R if player 1 entered? Compare:</p>
<ul><li>If player 1 chose a: L gives 1, R gives 0. L is better.</li>
<li>If player 1 chose b: L gives 2, R gives 1. L is better.</li></ul>
<p>Whatever player 2 believes about how player 1 entered, L is better. The threat of R is not believable.</p></div>

<h3>Perfect Bayesian equilibrium</h3>
<p>A <b>perfect Bayesian equilibrium</b> (PBE) has three parts:</p>
<ol><li><b>Beliefs:</b> at every information set, the player has a probability for each node. Here, let $\mu$ (mu) = the probability player 2 thinks player 1 chose a (so $1-\mu$ for b).</li>
<li><b>Sequential rationality:</b> at every information set, the player's action is best given those beliefs, <b>even at sets that are never reached</b>.</li>
<li><b>Consistency:</b> wherever possible, beliefs come from the strategies by Bayes' rule (Module 9).</li></ol>
<div class="derive"><h4>Finding the PBE</h4>
<p><b>Player 2, with belief μ:</b></p>
<ul><li>L gives $\mu \times 1 + (1-\mu) \times 2 = 2 - \mu$</li>
<li>R gives $\mu \times 0 + (1-\mu) \times 1 = 1 - \mu$</li></ul>
<p>Since $2 - \mu &gt; 1 - \mu$ for every $\mu$, <b>L is always better</b>. So player 2 plays L, whatever the belief. (Out, R) fails sequential rationality.</p>
<p><b>Player 1,</b> knowing player 2 plays L: a gives 3, b gives 0, Out gives 2. Best is <b>a</b>.</p>
<p><b>Consistency:</b> player 1 chooses a for sure, so Bayes' rule gives $\mu = 1$.</p>
<p><b>PBE: player 1 plays a, player 2 plays L, with belief μ = 1.</b> Payoffs (3, 1).</p></div>

<h3>PBE in signalling games</h3>
<p>PBE is the standard tool for signalling games, like the education game in Module 9. Two kinds of equilibrium appear:</p>
<table class="tbl"><tr><th>Type</th><th>What happens</th><th>Beliefs after the action</th></tr>
<tr><td><b>Separating</b></td><td>Different types choose different actions (High types study, Low types do not)</td><td>Certain: seeing the action reveals the type</td></tr>
<tr><td><b>Pooling</b></td><td>All types choose the same action</td><td>Equal to the prior (nothing new is learned)</td></tr></table>
<div class="derive"><h4>Example: pooling beliefs</h4>
<p>If 30% of workers are High ability and <b>everyone</b> gets the same degree, an employer who sees the degree learns nothing. Belief that the worker is High: still 30%, the same as the prior.</p></div>
<p class="tip">The hardest part of PBE is beliefs at information sets that are never reached ("off the equilibrium path"). Bayes' rule cannot be used there (you cannot divide by a probability of zero), so the model must say what players would believe after a surprise. More advanced refinements, like the "intuitive criterion", put limits on such beliefs.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>With information sets, subgame perfection may not remove empty threats.</li>
<li>PBE = beliefs + best actions given beliefs everywhere + beliefs from Bayes' rule where possible.</li>
<li>In the example, L is best for every belief, so the PBE is (a, L) with $\mu = 1$.</li>
<li>Separating equilibria reveal types; pooling equilibria leave beliefs at the prior.</li></ul></div>`;

LECTURES.a2l3 = R`
<h3>The chain-store paradox</h3>
<p>The economist Reinhard Selten (1978) described this puzzle. A supermarket chain has branches in 20 towns. In each town, one after another, a local entrant decides whether to open a rival store. If one enters, the chain decides whether to fight a price war.</p>
<table class="tbl"><tr><th>In each town</th><th>Entrant</th><th>Chain</th></tr>
<tr><td>Entrant stays out</td><td>0</td><td>5</td></tr>
<tr><td>Entrant enters, chain accommodates</td><td>2</td><td>2</td></tr>
<tr><td>Entrant enters, chain fights a price war</td><td>−1</td><td>0</td></tr></table>

<h3>What backward induction says</h3>
<div class="derive"><h4>Unravelling from the last town</h4>
<p><b>Town 20 (last):</b> if the entrant enters, fighting gives the chain 0, accommodating gives 2. No future towns to scare, so the chain accommodates. Knowing this, the entrant enters (2 &gt; 0).</p>
<p><b>Town 19:</b> whatever happens here, town 20 will be "enter and accommodate". So fighting in town 19 cannot scare anyone in town 20. It is just like a one-time game: the chain accommodates, the entrant enters.</p>
<p>…and so on back to town 1.</p></div>
<p>Prediction: <b>every entrant enters, and the chain never fights.</b> But real companies often fight early entrants very hard to scare others away. Who is right? That is the paradox.</p>

<h3>The answer: a little doubt</h3>
<p>In 1982, two groups of economists (Kreps &amp; Wilson, and Milgrom &amp; Roberts) solved the paradox. They added a small chance, say 10%, that the chain is a <b>"tough" type</b> who always fights, perhaps because its owner is stubborn or proud. Entrants do not know which type they face.</p>
<p>Now a normal chain has a reason to <b>pretend</b> to be tough:</p>
<ul><li>Fighting costs it 2 today (0 instead of 2).</li>
<li>But if it scares off even one future entrant, it gains 5 − 2 = 3 in that town.</li>
<li>With many towns left, the future gains are worth much more than today's cost.</li></ul>
<p>Entrants watch what happens and update their beliefs with Bayes' rule (Module 9). Each time the chain fights, entrants become more convinced it might be tough.</p>
<div class="derive"><h4>When does an entrant stay out?</h4>
<p>Let $f$ be the probability that the chain will fight. The entrant's expected payoff from entering:</p>
$$2(1-f) + (-1)f = 2 - 3f$$
<p>Staying out gives 0. So the entrant stays out when $2 - 3f &lt; 0$, that is, when $f &gt; 2/3$.</p>
<p><b>Example:</b> if entrants think there is a 70% chance of a fight, the expected payoff is $2 - 2.1 = -0.1 &lt; 0$. They stay out.</p></div>
<p>A chain that has fought every time so far keeps $f$ high and keeps entrants out. Near the end of the game, though, the future is too short to protect, so a normal chain stops pretending and accommodates. This matches real behaviour much better than pure backward induction.</p>

<h3>The big idea: reputation</h3>
<p class="key">Reputation is a <b>belief</b> other players hold about your type. A small doubt plus a long future can make even a "soft" player behave tough.</p>
<p>You see reputation effects everywhere:</p>
<ul><li><b>Price wars:</b> firms fight the first entrant to warn others.</li>
<li><b>Central banks:</b> they fight inflation strongly to keep their reputation, so people trust that prices will stay stable.</li>
<li><b>Teachers:</b> enforcing the first late deadline strictly makes students believe later deadlines.</li>
<li><b>Parents:</b> following through on rules early teaches children the rules are real.</li>
<li><b>Sellers online:</b> good ratings make buyers trust them, so they protect those ratings.</li></ul>
<div class="derive"><h4>Key points</h4>
<ul><li>Chain-store paradox: backward induction says never fight, but real firms do.</li>
<li>With a small chance of a "tough" type, a normal player pretends to be tough to build a reputation.</li>
<li>An entrant stays out when the chance of a fight is above 2/3 (here, $2-3f &lt; 0$).</li>
<li>Reputation is a belief about your type, and protecting it can be worth short-term losses.</li></ul></div>`;

LECTURES.a2l4 = R`
<h3>Sharing information on purpose</h3>
<p>In signalling (Module 9), actions accidentally revealed information. Now we look at people who <b>choose</b> what information to share, to influence a decision. Two models are worth knowing.</p>

<h3>1. Cheap talk</h3>
<p>An <b>expert</b> knows the facts and sends a <b>message</b> to a <b>decision maker</b>, who then acts. The message costs nothing to send (so it is "cheap"), and nobody can check it. This model was developed by Crawford and Sobel (1982).</p>
<p>When does the decision maker believe the message?</p>
<ul><li><b>Same interests:</b> a doctor advising a patient about medicine. The doctor wants what the patient wants, so honest advice is believed. The message is fully informative.</li>
<li><b>Biased expert:</b> a real-estate agent who earns more when you buy a bigger house. If the agent says "this big house is perfect for you", you discount it. Only rough categories ("cheap / mid-range / expensive") can be communicated believably.</li>
<li><b>Very biased expert:</b> nothing useful can be said at all. Every message is ignored.</li></ul>
<p class="key">The bigger the expert's bias, the coarser (rougher) the information that can be shared.</p>
<div class="derive"><h4>Why fine detail breaks down</h4>
<p>Suppose a biased agent could say "your ideal budget is exactly ₱3.2 million". Because the agent wants you to spend a bit more, they would be tempted to say ₱3.4 million instead. You know this, so you would not believe exact numbers. But if the categories are wide enough ("₱2–4 million"), shifting to the next category would push you too far even for the agent, so honest category messages can survive.</p></div>

<h3>2. Bayesian persuasion</h3>
<p>Now the sender cannot lie, but can <b>design how evidence is produced</b>, deciding in advance how thorough an investigation will be. This was studied by Kamenica and Gentzkow (2011).</p>
<p><b>Example:</b> a prosecutor wants a conviction. A judge convicts only if the probability of guilt is at least 0.5. Before any evidence, 30% of suspects are guilty.</p>
<div class="derive"><h4>Three possible investigation designs</h4>
<p><b>No investigation:</b> the judge's belief stays at 0.3 &lt; 0.5. Nobody is convicted. Conviction rate: 0%.</p>
<p><b>Perfect investigation</b> (always reveals the truth): the guilty 30% are convicted. Conviction rate: 30%.</p>
<p><b>The prosecutor's best design:</b> always report "guilty" for guilty suspects, and also report "guilty" for an innocent suspect with probability 3/7.</p></div>
<div class="derive"><h4>Checking the best design (imagine 100 suspects)</h4>
<p>30 are guilty: all 30 get a "guilty" report.</p>
<p>70 are innocent: 3/7 of 70 = 30 get a "guilty" report.</p>
<p>Total "guilty" reports: 30 + 30 = 60. Of these, 30 are truly guilty, so the judge's belief after a "guilty" report is 30/60 = 0.5. Just enough to convict!</p>
<p>With formulas: share of guilty reports = $0.3 + 0.7 \times \tfrac37 = 0.6$; belief = $0.3 / 0.6 = 0.5$.</p>
<p>So <b>60% of suspects are convicted</b>, double the perfect-investigation rate, and the judge is following Bayes' rule correctly the whole time.</p></div>
<p class="key">The general rule: if the decision maker acts when belief $\ge t$ and the prior $\mu_0 &lt; t$, the sender can make the action happen with probability $\mu_0 / t$. The widget below lets you try any prior and threshold.</p>
<div class="derive"><h4>Using the rule</h4>
<p>Prosecutor example: $\mu_0 = 0.3$, $t = 0.5$. Maximum conviction rate = $0.3 / 0.5 = 0.6$ = 60% ✓.</p>
<p>Another example: a company wants a product approved. 40% of products are safe ($\mu_0 = 0.4$), and the regulator approves if the chance of safety is at least 80% ($t = 0.8$). Maximum approval rate: $0.4 / 0.8 = 50\%$.</p></div>
<p class="warn">Persuasion explains a lot of real design choices: how strict school exams are, how much a company tests a product before publishing results, how rating agencies grade. It also shows why rules about how evidence is produced matter, not just the evidence itself.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Cheap talk: free, uncheckable messages; more bias means coarser information.</li>
<li>Bayesian persuasion: the sender designs the evidence process in advance.</li>
<li>Best persuasion pushes the receiver's belief exactly to the threshold.</li>
<li>Maximum chance of the action = prior ÷ threshold, $\mu_0/t$.</li></ul></div>`;

/* ============================== A3: BARGAINING, MATCHING AND NETWORKS ============================== */

LECTURES.a3l1 = R`
<h3>How people actually haggle</h3>
<p>Nash bargaining (Module 11) picks a fair split, but says nothing about <b>how</b> people negotiate. In 1982, Ariel Rubinstein modelled the back-and-forth itself.</p>
<p>Two players split a cake worth 1 (think of it as 100%).</p>
<ol><li>Player 1 makes an offer: "I keep $x_1$, you get $1 - x_1$."</li>
<li>Player 2 accepts (done) or rejects and makes a counter-offer in the next round.</li>
<li>They keep taking turns until someone accepts.</li></ol>
<p><b>Waiting is costly.</b> A share received one round later is worth only $\delta$ times as much today. $\delta$ (delta) is the player's <b>patience</b> or discount factor, a number between 0 and 1. With $\delta = 0.9$, ₱100 next round feels like ₱90 today. The cake "melts" a little every round.</p>

<h3>A short version first: three rounds</h3>
<p>Both players have $\delta = 0.9$. If no deal is made after round 3, both get nothing. Solve by backward induction (Module 6).</p>
<table class="tbl"><tr><th>Round</th><th>Who offers</th><th>What the offer must give the other</th><th>Offerer keeps</th></tr>
<tr><td>3 (last)</td><td>Player 1</td><td>Nothing: player 2 has no future, so accepts anything</td><td>1</td></tr>
<tr><td>2</td><td>Player 2</td><td>Player 1 can wait and get 1 in round 3, worth $0.9 \times 1 = 0.9$ today</td><td>0.1</td></tr>
<tr><td>1</td><td>Player 1</td><td>Player 2 can wait and get 0.1 in round 2, worth $0.9 \times 0.1 = 0.09$</td><td>0.91</td></tr></table>
<p>So player 1 offers 0.09 in round 1, player 2 accepts immediately, and the game ends. Each offer gives the other player <b>exactly</b> what they could get by waiting, so they have no reason to refuse.</p>

<h3>With no fixed end</h3>
<p>Rubinstein showed that when the bargaining can go on forever, there is still exactly one subgame-perfect outcome: an <b>immediate agreement</b> where player 1 gets</p>
$$x_1 = \frac{1-\delta_2}{1-\delta_1\delta_2},\qquad x_2 = 1 - x_1$$
<p>Here $\delta_1$ is player 1's patience and $\delta_2$ is player 2's.</p>
<div class="derive"><h4>Where it comes from (equal patience δ)</h4>
<p>Because the game looks the same every time it is your turn to offer, the first offerer always keeps the same share, call it $x$.</p>
<p>When player 1 offers, player 2 must get what player 2 could get by rejecting: next round, player 2 would be the offerer and keep $x$, worth $\delta x$ today. So player 1 keeps $1 - \delta x$.</p>
<p>But player 1 keeps $x$. So $x = 1 - \delta x$, which gives $x(1 + \delta) = 1$, and $x = \dfrac{1}{1+\delta}$.</p>
<p>With different patience, the same logic gives the general formula above.</p></div>
<div class="derive"><h4>With numbers</h4>
<p>$\delta_1 = \delta_2 = 0.9$: $x_1 = \dfrac{1 - 0.9}{1 - 0.81} = \dfrac{0.1}{0.19} \approx 0.526$. Player 1 gets about 53%, player 2 about 47%.</p>
<p>$\delta_1 = 0.9$, $\delta_2 = 0.95$ (player 2 more patient): $x_1 = \dfrac{0.05}{1 - 0.855} = \dfrac{0.05}{0.145} \approx 0.345$. Player 1's share falls to about 34%.</p>
<p>$\delta_1 = \delta_2 = 0.99$ (both very patient): $x_1 = 1/1.99 \approx 0.503$. Almost 50–50.</p></div>
<p class="key">Two lessons for real negotiations: <b>patience is power</b> (the more patient side gets more), and <b>delay is waste</b> (rational players agree at once). Real strikes and long negotiations usually mean someone has private information (Module 15).</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Rubinstein bargaining: alternating offers; waiting shrinks the value by $\delta$ each round.</li>
<li>Each offer gives the other exactly what they would get by waiting.</li>
<li>$x_1 = (1-\delta_2)/(1-\delta_1\delta_2)$; with equal patience, $x_1 = 1/(1+\delta)$.</li>
<li>More patience means a bigger share; agreement happens immediately.</li></ul></div>`;

LECTURES.a3l2 = R`
<h3>Markets without prices</h3>
<p>Some markets cannot use prices: matching students to schools, new doctors to hospitals, or applicants to internships. You cannot simply buy a place at a public school. Each side has <b>preferences</b> (a ranking) over the other side, and we need a fair way to pair them up.</p>

<h3>Stable matching</h3>
<p>A matching is <b>stable</b> if there is no <b>blocking pair</b>: an applicant and a company who <b>both</b> prefer each other to the partners they were given.</p>
<p>Why does stability matter? If a blocking pair exists, those two have a reason to ignore the system and make a side deal. Unstable systems tend to fall apart as people go around them.</p>

<h3>The deferred-acceptance algorithm</h3>
<p>In 1962, David Gale and Lloyd Shapley found a simple method that <b>always</b> produces a stable matching:</p>
<ol><li>Every unmatched applicant applies to their favourite company that has not yet rejected them.</li>
<li>Each company keeps its best applicant so far <b>on hold</b> ("deferred acceptance": not final yet) and rejects the others.</li>
<li>Repeat until nobody is rejected. Then the holds become final.</li></ol>

<h3>Worked example</h3>
<p>Applicants Ana, Ben and Cara; companies X, Y and Z, one slot each. "X &gt; Y &gt; Z" means "likes X best, then Y, then Z".</p>
<table class="tbl"><tr><th>Applicant</th><th>Preferences</th><th>Company</th><th>Preferences</th></tr>
<tr><td>Ana</td><td>X &gt; Y &gt; Z</td><td>X</td><td>Ben &gt; Ana &gt; Cara</td></tr>
<tr><td>Ben</td><td>X &gt; Z &gt; Y</td><td>Y</td><td>Ana &gt; Cara &gt; Ben</td></tr>
<tr><td>Cara</td><td>Y &gt; X &gt; Z</td><td>Z</td><td>Cara &gt; Ben &gt; Ana</td></tr></table>
<div class="derive"><h4>Round by round</h4>
<p><b>Round 1:</b> Ana applies to X, Ben applies to X, Cara applies to Y. X has two applicants; it prefers Ben, so it holds Ben and rejects Ana. Y holds Cara.</p>
<p><b>Round 2:</b> Ana (rejected) applies to her next choice, Y. Y now has Cara and Ana; it prefers Ana, so it holds Ana and rejects Cara.</p>
<p><b>Round 3:</b> Cara (rejected) applies to her next choice, X. X has Ben and Cara; it prefers Ben, so it rejects Cara.</p>
<p><b>Round 4:</b> Cara applies to Z. Z holds Cara. Nobody is rejected. Done.</p>
<p><b>Result: Ana–Y, Ben–X, Cara–Z.</b></p></div>
<div class="derive"><h4>Checking for blocking pairs</h4>
<p><b>Ana</b> would prefer X. Does X prefer Ana to Ben? No (X likes Ben best). Not blocking.</p>
<p><b>Ben</b> got X, his first choice. He would not leave.</p>
<p><b>Cara</b> would prefer Y or X. Y prefers Ana (whom it has) to Cara. X prefers Ben to Cara. Not blocking.</p>
<p>No blocking pairs. <b>Stable.</b></p></div>

<h3>Important facts</h3>
<ul><li><b>The proposing side does best:</b> the side that applies (here, applicants) gets the <b>best</b> stable matching possible for them.</li>
<li><b>Honesty is safe for proposers:</b> for the proposing side, truthfully listing preferences is a <b>dominant strategy</b>. There is no point in "strategic" ranking. This is very important in school choice: parents should simply list schools in their true order.</li>
<li><b>Used in real life:</b> the US medical residency match, school choice in Boston and New York, and university admissions in several countries use this algorithm.</li></ul>
<p class="key">Alvin Roth and Lloyd Shapley won the 2012 Nobel Prize for this work: Shapley for the theory, and Roth for designing real matching markets.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A matching is stable if no applicant and company both prefer each other to their assigned partners.</li>
<li>Deferred acceptance: apply, hold the best, reject the rest, repeat.</li>
<li>It always finds a stable matching, best for the proposing side.</li>
<li>For the proposing side, listing true preferences is a dominant strategy.</li></ul></div>`;

LECTURES.a3l3 = R`
<h3>Choosing a route</h3>
<p>Every morning, 4,000 drivers travel from Town to City. There are two routes:</p>
<ul><li><b>Top:</b> a narrow road, then a highway.</li>
<li><b>Bottom:</b> a highway, then a narrow road.</li></ul>
<p>The <b>highway</b> always takes 45 minutes, however many cars use it. A <b>narrow road</b> gets slower with traffic: it takes $T/100$ minutes when $T$ drivers use it. So 1,000 drivers take 10 minutes; 4,000 drivers take 40 minutes.</p>
<p>This is a game: your travel time depends on how many others choose your route. It is called a <b>congestion game</b>.</p>

<h3>The equilibrium</h3>
<div class="derive"><h4>Drivers split evenly</h4>
<p>If more drivers took Top, Top's narrow road would get slower than Bottom's, and some would switch. Drivers keep switching until both routes take the same time. By symmetry, they split evenly: 2,000 each.</p>
<p>Travel time on each route: $\dfrac{2000}{100} + 45 = 20 + 45 = 65$ minutes.</p>
<p>Check: could one driver save time by switching to the other route? The other route would then have 2,001 drivers: 20.01 + 45 = 65.01 minutes. Slightly worse. So nobody switches. Nash equilibrium ✓.</p></div>

<h3>Braess's paradox: a new road makes things worse</h3>
<p>Now the city builds a free, instant <b>shortcut</b> (0 minutes) joining the end of the first narrow road to the start of the second narrow road. A driver can take: narrow road → shortcut → narrow road, skipping both highways.</p>
<div class="derive"><h4>What happens</h4>
<p><b>Step 1:</b> start from the old split (2,000 each). A Top driver thinks: "Narrow road (20) + shortcut (0) + narrow road (20) = 40 minutes, instead of 65!" Everyone wants to use the shortcut.</p>
<p><b>Step 2:</b> if <b>all</b> 4,000 drivers use narrow → shortcut → narrow, each narrow road carries 4,000 cars: $40 + 0 + 40 = 80$ minutes.</p>
<p><b>Step 3:</b> is it worth switching back? The old Top route would be: narrow road (still 40, everyone uses it) + highway 45 = 85 minutes. Worse than 80. The old Bottom route: highway 45 + narrow road 40 = 85. Also worse. So nobody switches back.</p>
<p><b>New equilibrium: everyone takes 80 minutes,</b> 15 minutes longer than before the shortcut was built!</p></div>
<p>This is <b>Braess's paradox</b> (Dietrich Braess, 1968): adding capacity to a network can make the selfish equilibrium worse for everyone. Each driver, acting sensibly, uses the shortcut, but together they overload the narrow roads. It is another example of the price of anarchy (Module 3): here, 80/65 ≈ 1.23.</p>
<p>It has really happened: when Seoul removed a highway in 2003 to restore the Cheonggyecheon stream, traffic in the area improved. Similar effects were seen in Stuttgart and New York.</p>

<h3>Why route games always have a pure equilibrium</h3>
<p>Matching Pennies has no pure equilibrium. Do route games ever lack one? No. Robert Rosenthal (1973) showed every congestion game is a <b>potential game</b>.</p>
<p class="key">A <b>potential game</b> has a single number $\Phi$ (capital phi, the "potential") such that whenever <b>any</b> player switches strategy, $\Phi$ changes by exactly the amount that player's payoff changes.</p>
<div class="derive"><h4>Why this guarantees an equilibrium</h4>
<p>Think of $\Phi$ as a score for the whole system. Every time a driver switches to a faster route, the driver gains, so the score improves by the same amount. The score cannot improve forever, because there are only finitely many ways to assign drivers to routes. So the switching must stop.</p>
<p>When it stops, nobody can gain by switching: that is a Nash equilibrium.</p>
<p>For a congestion game, Rosenthal's potential adds up, for each road, the travel times the 1st, 2nd, 3rd, … car on it would face. You do not need to compute it; the important point is that it exists.</p></div>
<p>This is also why simple trial-and-error learning ("if another route is faster, switch") tends to settle down in traffic and similar games, instead of cycling forever.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>In congestion games, your cost depends on how many others make the same choice.</li>
<li>Without the shortcut: 2,000 drivers per route, 65 minutes each.</li>
<li>Braess's paradox: a free shortcut makes everyone take 80 minutes.</li>
<li>Congestion games are potential games, so they always have a pure Nash equilibrium.</li></ul></div>`;

LECTURES.a3l4 = R`
<h3>Playing with your neighbours</h3>
<p>So far, every player could interact with every other player. Often, you interact only with your <b>neighbours</b>: friends, nearby shops, connected computers, people in your barangay. A <b>network game</b> describes who is connected to whom. Each player's payoff depends on their own action and their <b>neighbours'</b> actions.</p>
<p>A network is drawn as dots (players, called <b>nodes</b>) connected by lines (relationships, called <b>links</b>).</p>

<h3>Example: sharing Wi-Fi</h3>
<p>Four households live in a "star" shape: the middle house (M) is next to three others (A, B and C), which are not next to each other. A household can use its own router or a <b>neighbour's</b> shared one.</p>
<ul><li>A router costs ₱1,000 per month.</li>
<li>Having internet is worth ₱2,000 per month to each household.</li></ul>
<table class="tbl"><tr><th>Equilibrium</th><th>Who buys</th><th>Total cost</th><th>Total net value</th></tr>
<tr><td>Hub buys</td><td>M only</td><td>₱1,000</td><td>4 × 2,000 − 1,000 = ₱7,000</td></tr>
<tr><td>Edges buy</td><td>A, B and C</td><td>₱3,000</td><td>4 × 2,000 − 3,000 = ₱5,000</td></tr></table>
<div class="derive"><h4>Checking "Hub buys"</h4>
<p><b>A, B, C:</b> each already gets internet from M. Buying a router would cost ₱1,000 and add nothing. So they do not buy ✓.</p>
<p><b>M:</b> none of M's neighbours has a router. Without buying, M gets nothing. Buying gives 2,000 − 1,000 = ₱1,000 &gt; 0. So M buys ✓.</p>
<p>Nobody wants to change. Nash equilibrium.</p></div>
<div class="derive"><h4>Checking "Edges buy"</h4>
<p><b>M:</b> all three neighbours have routers, so M uses theirs for free. Buying would waste ₱1,000. M does not buy ✓.</p>
<p><b>A (and likewise B, C):</b> A's only neighbour is M, who has no router. Without buying, A gets nothing. Buying gives ₱1,000 net. A buys ✓.</p>
<p>Also a Nash equilibrium, but it wastes ₱2,000 compared with "Hub buys".</p></div>
<p>The network shape creates <b>several equilibria</b> with very different efficiency, and the well-connected player (the hub, M) matters most. When the hub contributes, everyone benefits cheaply.</p>

<h3>Two kinds of network effects</h3>
<table class="tbl"><tr><th>Type</th><th>Meaning</th><th>Example</th></tr>
<tr><td><b>Substitutes</b></td><td>My neighbour's effort makes mine <b>less</b> needed</td><td>Wi-Fi sharing, guarding a shared fence, vaccinations (if neighbours are vaccinated, I am safer)</td></tr>
<tr><td><b>Complements</b></td><td>My neighbour's effort makes mine <b>more</b> valuable</td><td>Studying with friends, adopting the same messaging app, joining a protest</td></tr></table>
<div class="derive"><h4>A complements example</h4>
<p>Studying is more useful when your friends study too, because you can explain things to each other. Suppose each hour you study is worth 1 point to you, plus 0.5 points for each friend who also studies, and studying costs 1.2 points per hour.</p>
<ul><li>With 0 studying friends: 1 − 1.2 = −0.2. Not worth it.</li>
<li>With 1 studying friend: 1 + 0.5 − 1.2 = 0.3. Worth it!</li></ul>
<p>So in a friend group, "nobody studies" and "everybody studies" can both be equilibria. One motivated friend can tip the whole group.</p></div>

<h3>Key players</h3>
<p class="key">The network decides who has influence. With complements, a <b>key player</b> (often the most central person) can lift or drop the whole group's effort (Ballester, Calvó-Armengol &amp; Zenou 2006). Targeting that person is how campaigns, teachers and marketers get the most from limited effort.</p>
<ul><li><b>Public health:</b> vaccinating highly connected people first slows disease the most.</li>
<li><b>Education:</b> helping a central student in a study group raises the whole group's performance.</li>
<li><b>Marketing:</b> giving free samples to well-connected people spreads a product fastest.</li></ul>
<div class="derive"><h4>Key points</h4>
<ul><li>In network games, payoffs depend on your neighbours' actions.</li>
<li>Network shape can create several equilibria with different efficiency.</li>
<li>Substitutes: neighbours' effort replaces yours. Complements: it boosts yours.</li>
<li>Central "key players" have the most influence on the group.</li></ul></div>`;

/* ============================== M13: CAPSTONE ============================== */

LECTURES.m13l1 = R`
<h3>Competing and cooperating at the same time</h3>
<p>Two neighbouring tourism destinations, say two beach towns, <b>compete</b> for the same visitors. But they could also <b>cooperate</b>: market the region together, share a road or airport, or create tour packages that visit both. Doing both at once is called <b>coopetition</b> (competition + cooperation), a word made popular by Brandenburger and Nalebuff in 1996.</p>
<p>Other examples: rival phone makers sharing a common charging standard, competing airlines sharing an airport lounge, and universities competing for students while running joint research.</p>

<h3>A simple model</h3>
<p>Each destination chooses:</p>
<ul><li><b>Cooperate:</b> contribute $k$ to a joint regional campaign.</li>
<li><b>Compete:</b> spend on its own ads instead, which can steal visitors from a rival.</li></ul>
<table class="tbl"><tr><th>Symbol</th><th>Meaning</th></tr>
<tr><td>$B$</td><td>Base payoff each destination earns anyway</td></tr>
<tr><td>$g$</td><td>Regional gain from the joint campaign if both join (each gets $g$); if only one joins, the campaign is weaker and each gets $g/2$</td></tr>
<tr><td>$k$</td><td>The cost of contributing to the joint campaign</td></tr>
<tr><td>$s$</td><td>Visitors stolen from a cooperating rival by a destination that competes</td></tr></table>
<p>Row player's payoffs (the game is symmetric, so the column player's are the mirror image):</p>
<table class="payoff"><tr><th></th><th>Cooperate</th><th>Compete</th></tr>
<tr><th>Cooperate</th><td>B + g − k</td><td>B + g/2 − k − s</td></tr>
<tr><th>Compete</th><td>B + g/2 + s</td><td>B</td></tr></table>
<div class="derive"><h4>Reading each cell</h4>
<ul><li><b>Both cooperate:</b> base + full regional gain − contribution cost.</li>
<li><b>I cooperate, rival competes:</b> base + half gain − my contribution − visitors the rival steals from me.</li>
<li><b>I compete, rival cooperates:</b> base + half gain (I benefit from the rival's campaign without paying) + visitors I steal.</li>
<li><b>Both compete:</b> just the base. The ads cancel out.</li></ul></div>

<h3>When is cooperation self-enforcing?</h3>
<p>Mutual cooperation is stable when cooperating is the best reply to a cooperating rival:</p>
$$g - k \ \ge\ \tfrac{g}{2} + s \iff \tfrac{g}{2} \ge k + s$$
<div class="derive"><h4>Where it comes from</h4>
<p>If the rival cooperates: Cooperate gives $B + g - k$; Compete gives $B + g/2 + s$. Cooperate is at least as good when $g - k \ge g/2 + s$. Subtract $g/2$ from both sides and add $k$: $g/2 \ge k + s$.</p>
<p>In words: <b>half the regional gain must be at least as big as the contribution cost plus the stealing gain.</b></p></div>
<div class="derive"><h4>Example 1: cooperation pays (g = 10, k = 2, s = 2, B = 20)</h4>
<p>Check: $g/2 = 5 \ge k + s = 4$ ✓.</p>
<table class="payoff"><tr><th></th><th>Cooperate</th><th>Compete</th></tr>
<tr><th>Cooperate</th><td>28</td><td>21</td></tr>
<tr><th>Compete</th><td>27</td><td>20</td></tr></table>
<p>Cooperate is better against both choices (28 &gt; 27 and 21 &gt; 20). It is even dominant. Both cooperate.</p></div>
<div class="derive"><h4>Example 2: a Prisoner's Dilemma (g = 6, k = 2, s = 2, B = 20)</h4>
<p>Check: $g/2 = 3 &lt; k + s = 4$ ✗.</p>
<table class="payoff"><tr><th></th><th>Cooperate</th><th>Compete</th></tr>
<tr><th>Cooperate</th><td>24</td><td>19</td></tr>
<tr><th>Compete</th><td>25</td><td>20</td></tr></table>
<p>T = 25, R = 24, P = 20, S = 19. Since 25 &gt; 24 &gt; 20 &gt; 19 and 2(24) = 48 &gt; 25 + 19 = 44, it is a Prisoner's Dilemma. Both compete and get 20, though cooperating would give 24.</p>
<p>From Module 8, repeated play rescues cooperation if $\delta \ge \frac{T-R}{T-P} = \frac{1}{5} = 0.2$. Destinations that expect to deal with each other for many seasons can sustain cooperation easily.</p></div>

<h3>What helps cooperation</h3>
<ul><li><b>Make the joint gain bigger</b> (raise $g$): bigger regional campaigns, attractions that need both towns.</li>
<li><b>Lower the cost</b> (reduce $k$): government co-funding.</li>
<li><b>Reduce stealing</b> (reduce $s$): agreements not to run attack ads, or differentiation so each town attracts different visitors.</li>
<li><b>Repeated interaction and institutions</b>: a regional tourism board that meets every season, contracts, or a shared levy (Module 12).</li></ul>
<p>Use the sliders to see which kind of game your parameters create.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Coopetition = competing and cooperating at the same time.</li>
<li>Cooperation is self-enforcing when $g/2 \ge k + s$.</li>
<li>Otherwise the game is a Prisoner's Dilemma.</li>
<li>Repetition, contracts and regional institutions can sustain cooperation.</li></ul></div>`;

LECTURES.m13l2 = R`
<h3>Classrooms are full of games</h3>
<p>Students, teachers and schools make choices that affect each other. Game theory helps explain common classroom problems and design better rules.</p>

<h3>Group projects as a public-goods game</h3>
<p>A <b>public good</b> is something that benefits everyone in a group, whether or not they helped pay for it, like a clean street or a group project grade. In a group of $n$ students, each student $i$ chooses effort $e_i$. Effort costs the student $c$ per unit. The project's quality grows with the total effort, and everyone gets the same grade.</p>
$$u_i = \frac{r}{n}\sum_{j=1}^{n} e_j - c\,e_i$$
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$\sum_{j=1}^{n} e_j$</td><td>The total effort of the whole group</td></tr>
<tr><td>$r$</td><td>How much each unit of effort adds to the project, in total</td></tr>
<tr><td>$\frac{r}{n}$</td><td>Each student's share of that benefit (everyone shares the grade)</td></tr>
<tr><td>$c\,e_i$</td><td>The student's own cost of effort</td></tr></table>
<div class="derive"><h4>The free-rider problem, with numbers (n = 5, r = 3, c = 1)</h4>
<p>If you put in 1 more unit of effort:</p>
<ul><li>The project gains $r = 3$ points in total, shared by 5 students. <b>You</b> get $3/5 = 0.6$.</li>
<li>It costs <b>you</b> 1.</li></ul>
<p>Net for you: 0.6 − 1 = −0.4. Effort does not pay for you personally, so a self-interested student puts in <b>no effort</b>. This is called <b>free-riding</b>.</p>
<p>But for the <b>group</b>, each unit of effort creates 3 and costs 1: a gain of 2. If all 5 students put in 1 unit, each gets $\frac{3}{5} \times 5 - 1 = 2$. If nobody works, each gets 0. It is a Prisoner's Dilemma for 5 players.</p></div>
<p class="tip">The rule: free-riding happens when $r/n &lt; c$ (your share of the benefit is less than your cost), even though the group gains when $r &gt; c$.</p>
<p>Remedies change the payoffs:</p>
<ul><li><b>Individual accountability:</b> part of each grade depends on your own section, so your effort benefits you directly.</li>
<li><b>Peer evaluation:</b> teammates rate each other, so free-riding has a cost.</li>
<li><b>Smaller groups:</b> with $n = 2$, your share is $r/2 = 1.5 &gt; 1$, so effort pays.</li></ul>

<h3>Other classroom games</h3>
<table class="tbl"><tr><th>Situation</th><th>Game</th><th>Design lever</th></tr>
<tr><td>Group projects</td><td>Public goods / PD</td><td>Peer assessment, individual components</td></tr>
<tr><td>Teacher–student effort</td><td>Principal–agent</td><td>Formative feedback, clear rubrics</td></tr>
<tr><td>Grading on a curve</td><td>Zero-sum among students</td><td>Criterion-referenced grading encourages helping</td></tr>
<tr><td>Exams and cheating</td><td>Inspection game (mixed)</td><td>Random proctoring, honour codes</td></tr>
<tr><td>Certifications</td><td>Signalling</td><td>Make signals reflect real skill</td></tr></table>
<div class="derive"><h4>Explaining each one</h4>
<ul><li><b>Principal–agent:</b> the teacher (principal) wants students (agents) to learn, but cannot see their effort, only results. Clear rubrics and frequent feedback connect effort to results, so students know effort pays.</li>
<li><b>Grading on a curve:</b> if only the top 10% get an A, one student's gain is another's loss. It becomes a constant-sum game (Module 5), and helping classmates hurts you. Grading against fixed standards (criterion-referenced) turns it back into a non-zero-sum game where everyone can succeed.</li>
<li><b>Cheating as an inspection game:</b> like Matching Pennies (Module 4). If proctors always watch, nobody cheats, so watching seems wasteful; if they never watch, many cheat. The equilibrium is random checking.</li>
<li><b>Certifications as signals:</b> from Module 9, a certificate is valuable if it is harder to get without real skill. Good exams make the signal match real ability.</li></ul></div>
<div class="derive"><h4>Key points</h4>
<ul><li>Group projects are public-goods games: $u_i = \frac{r}{n}\sum e_j - c\,e_i$.</li>
<li>Free-riding happens when $r/n &lt; c$, even if the group gains.</li>
<li>Individual accountability, peer evaluation and smaller groups fix the incentives.</li>
<li>Curved grading creates zero-sum competition; criterion-referenced grading encourages helping.</li></ul></div>`;

LECTURES.m13l3 = R`
<h3>From real problem to research paper</h3>
<p>Game theory becomes powerful when you use it to study a real situation. Here is a clear recipe for building a game-theory model, for a thesis, a research paper or a policy report.</p>

<h3>The eight steps</h3>
<ol><li><b>Define the players</b> and explain why they act strategically. Example: two destinations, a destination management organisation (DMO) and hotels.</li>
<li><b>Specify strategies.</b> They can be discrete (Cooperate/Compete) or continuous (a price, an amount of effort).</li>
<li><b>Write payoff functions</b> with clear parameters. Ground them in data where possible: visitor arrivals, costs, survey answers. AHP (Analytic Hierarchy Process) can supply importance weights from expert judgments. For every number, state whether it comes from data, a formula or an assumption, as in Module 1, lesson 3 ("Where do payoff numbers come from?"), and test how the results change when the assumptions change.</li>
<li><b>Choose timing and information:</b> simultaneous or sequential, one-shot or repeated, complete or incomplete information.</li>
<li><b>Pick the solution concept:</b> Nash equilibrium, subgame perfect equilibrium, Bayesian Nash equilibrium, ESS, core or Shapley value. (Use the review table in the next lesson.)</li>
<li><b>Solve</b> the model, then do <b>comparative statics</b>: how does the equilibrium change when each parameter changes?</li>
<li><b>Validate:</b> calibrate with real data, run simulations or sensitivity analysis, compare with case evidence.</li>
<li><b>Policy implications:</b> what rule, contract or institution moves players toward the efficient outcome?</li></ol>

<h3>Comparative statics: the heart of the contribution</h3>
<p>Finding the equilibrium is only the start. Readers want to know: <b>what happens if something changes?</b> If costs rise, does output fall? If a subsidy is added, does cooperation become stable? Studying how the equilibrium responds to a parameter is called <b>comparative statics</b> ("comparing equilibria").</p>
<div class="derive"><h4>Simple example: Cournot (Module 7)</h4>
<p>Equilibrium output: $q^* = \dfrac{a-c}{3}$.</p>
<p>How does $q^*$ change when the cost $c$ rises by 1? It falls by $\tfrac13$. We write this as:</p>
$$\frac{\partial q^*}{\partial c} = -\frac13$$
<p>The symbol $\partial$ ("partial") means "how much one thing changes when only one other thing changes, keeping everything else fixed". Read $\partial q^* / \partial c$ as "the change in equilibrium output per unit change in cost".</p>
<p>With numbers: $a = 100$, $c = 10$ gives $q^* = 30$. Raise $c$ to 13: $q^* = 87/3 = 29$. A cost increase of 3 lowered output by 1, which is $-1/3$ per unit ✓.</p></div>
<p>When you cannot solve for the equilibrium as a simple formula, there is a general rule (from the "implicit function theorem" in calculus):</p>
$$\frac{\partial s^*}{\partial \theta} = -\frac{\partial^2 u/\partial s\,\partial\theta}{\partial^2 u/\partial s^2}$$
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$s^*$</td><td>The player's best choice</td></tr>
<tr><td>$\theta$</td><td>A parameter (like cost, price or a subsidy)</td></tr>
<tr><td>$\partial^2 u/\partial s\,\partial\theta$ (top)</td><td>How a change in $\theta$ changes the benefit of increasing $s$</td></tr>
<tr><td>$\partial^2 u/\partial s^2$ (bottom)</td><td>How quickly the benefit of more $s$ falls off (negative at a maximum)</td></tr></table>
<div class="derive"><h4>Checking the rule (optional, uses calculus)</h4>
<p>A monopoly with profit $u = (a - s - \theta)\,s$, where $s$ is output and $\theta$ is unit cost.</p>
<p>$\partial u / \partial s = a - 2s - \theta$. Then $\partial^2 u/\partial s^2 = -2$ and $\partial^2 u / \partial s\,\partial\theta = -1$.</p>
<p>Rule: $\partial s^* / \partial \theta = -\frac{-1}{-2} = -\frac12$.</p>
<p>Direct check: the best output is $s^* = (a - \theta)/2$, which falls by $\tfrac12$ per unit of cost ✓.</p>
<p><b>Simple reading:</b> the sign of the answer is the same as the sign of the top part (because the bottom is negative at a maximum). If raising $\theta$ makes more $s$ less attractive (top negative), then $s^*$ falls.</p></div>

<h3>A worked outline: the coopetition paper</h3>
<table class="tbl small"><tr><th>Step</th><th>Coopetition example (lesson 1)</th></tr>
<tr><td>Players</td><td>Two neighbouring destinations</td></tr>
<tr><td>Strategies</td><td>Cooperate / Compete</td></tr>
<tr><td>Payoffs</td><td>$B, g, k, s$ estimated from arrivals data, budgets and a visitor survey</td></tr>
<tr><td>Timing</td><td>Simultaneous, repeated every season</td></tr>
<tr><td>Solution concept</td><td>Nash equilibrium; folk theorem for the repeated game</td></tr>
<tr><td>Comparative statics</td><td>Cooperation needs $g/2 \ge k+s$; the needed patience $\delta$ rises with $s$</td></tr>
<tr><td>Validation</td><td>Calibrate with real destinations; sensitivity tests on $g$ and $s$</td></tr>
<tr><td>Policy</td><td>Co-funding to lower $k$; a regional board to raise $\delta$</td></tr></table>
<div class="derive"><h4>Key points</h4>
<ul><li>Eight steps: players, strategies, payoffs, timing and information, solution concept, solve, validate, policy.</li>
<li>Say where every payoff number comes from and test the assumptions.</li>
<li>Comparative statics shows how the equilibrium responds to parameters, e.g. $\partial q^*/\partial c = -1/3$.</li>
<li>Policy implications explain what rules move players to better outcomes.</li></ul></div>`;

LECTURES.m13l4 = R`
<h3>Congratulations!</h3>
<p>You have reached the final lesson. Here is the whole course in one table. When you meet a new situation, find the row that describes it, and you will know which tool to use.</p>
<table class="tbl"><tr><th>If the game is…</th><th>Use</th><th>Module</th></tr>
<tr><td>Simultaneous, one strategy always best</td><td>Dominance / IESDS</td><td>2</td></tr>
<tr><td>Simultaneous, general</td><td>Nash equilibrium (best responses)</td><td>3</td></tr>
<tr><td>No pure equilibrium</td><td>Mixed strategies (indifference)</td><td>4</td></tr>
<tr><td>Pure conflict</td><td>Minimax / value</td><td>5</td></tr>
<tr><td>Sequential</td><td>Backward induction / SPE</td><td>6</td></tr>
<tr><td>Firms on quantity / price / timing</td><td>Cournot / Bertrand / Stackelberg</td><td>7</td></tr>
<tr><td>Repeated</td><td>Discounting, trigger strategies, folk theorem</td><td>8</td></tr>
<tr><td>Private information</td><td>Bayesian NE, signalling, screening</td><td>9</td></tr>
<tr><td>Large populations, learning</td><td>ESS, replicator dynamics</td><td>10</td></tr>
<tr><td>Binding agreements</td><td>Core, Shapley value, Nash bargaining</td><td>11</td></tr>
<tr><td>Designing rules</td><td>Auctions, mechanism design</td><td>12</td></tr>
<tr><td>Shared resources, location, contests, hiring and incentives</td><td>Public goods and the commons, Hotelling, war of attrition and all-pay auctions, principal–agent</td><td>13</td></tr>
<tr><td>Several equilibria, a shared signal, or "unreasonable" equilibria</td><td>Correlated equilibrium, refinements, computing equilibria</td><td>14</td></tr>
<tr><td>Private information revealed over time</td><td>Perfect Bayesian equilibrium, reputation, cheap talk, persuasion</td><td>15</td></tr>
<tr><td>Negotiation over time, matching, traffic and networks</td><td>Rubinstein bargaining, stable matching, potential games, network games</td><td>16</td></tr>
<tr><td>Players who learn step by step (and may never settle)</td><td>Fictitious play, regret matching, Q-learning, cycles and chaos</td><td>17</td></tr>
<tr><td>Real people who think only a few steps ahead or make noisy choices; group decisions</td><td>Level-k, quantal response equilibrium, voting rules and Arrow's theorem, winner's curse</td><td>18</td></tr>
<tr><td>Writing your own research</td><td>Building a model, payoffs from data</td><td>19</td></tr></table>

<h3>The most important formulas, on one page</h3>
<table class="tbl small"><tr><th>Idea</th><th>Formula</th></tr>
<tr><td>Nash equilibrium</td><td>$u_i(s_i^*, s_{-i}^*) \ge u_i(s_i, s_{-i}^*)$ for all $i$, $s_i$</td></tr>
<tr><td>Expected payoff</td><td>$E = \sum (\text{probability} \times \text{payoff})$</td></tr>
<tr><td>Mixed equilibrium</td><td>Make the opponent indifferent between their choices</td></tr>
<tr><td>2×2 zero-sum mix</td><td>$p^* = \frac{d-c}{a-b-c+d}$, $v = \frac{ad-bc}{a-b-c+d}$</td></tr>
<tr><td>Cournot</td><td>$q^* = \frac{a-c}{3}$</td></tr>
<tr><td>Grim trigger</td><td>$\delta \ge \frac{T-R}{T-P}$</td></tr>
<tr><td>Bayes' rule</td><td>$\Pr(\theta \mid m) = \frac{\Pr(m\mid\theta)\Pr(\theta)}{\Pr(m)}$</td></tr>
<tr><td>Hawk–Dove</td><td>$x^* = V/C$</td></tr>
<tr><td>Nash bargaining</td><td>$u_i = d_i + \frac{P - d_1 - d_2}{2}$</td></tr>
<tr><td>First-price auction</td><td>$b(v) = \frac{n-1}{n}v$</td></tr>
<tr><td>Public goods (free-riding)</td><td>contribute nothing if $\frac{r}{n} < 1$</td></tr>
<tr><td>Hotelling share</td><td>$s_A = \frac{x_A + x_B}{2}$</td></tr>
<tr><td>Tullock contest</td><td>$x^* = \frac{(n-1)V}{n^2}$</td></tr>
<tr><td>Optimal bonus</td><td>$b^* = \frac{1}{1 + rc\sigma^2}$</td></tr>
<tr><td>Q-learning</td><td>$Q \leftarrow Q + \alpha(r - Q)$</td></tr>
<tr><td>Learning stability (Cournot)</td><td>$\alpha(a-c) < 2$</td></tr>
<tr><td>Logit choice / QRE</td><td>$\Pr(a) \propto e^{\lambda U(a)}$</td></tr>
<tr><td>Level-k guess</td><td>$x_k = p^k \cdot 50$</td></tr>
<tr><td>Winner's curse</td><td>$e\frac{n-1}{n+1}$</td></tr></table>

<h3>Common mistakes to avoid</h3>
<ul><li><b>Mixing up whose payoff is whose:</b> the row player's payoff is always first.</li>
<li><b>Checking dominance against only one column:</b> you must check every case.</li>
<li><b>Thinking an equilibrium is always good:</b> the Prisoner's Dilemma shows it can be bad for everyone.</li>
<li><b>Choosing your own mix to help yourself:</b> in a mixed equilibrium, your mix makes the <b>opponent</b> indifferent.</li>
<li><b>Believing empty threats:</b> always check what a player would really do when the time comes.</li>
<li><b>Forgetting where payoffs come from:</b> a prediction is only as good as its payoffs.</li></ul>

<p><b>Where to go next:</b> if you want to know what happens when players <i>learn</i> step by step instead of jumping to an equilibrium (cycles, chaos and how to control them), continue with the companion app <b>Strategic Chaos Steps</b>. For the mathematics of chaos itself, see <b>Chaos Theory Steps</b>.</p>
<p><b>Next steps:</b> re-take the quizzes you found hard, open the Formulas tab as a study sheet, and try modelling one real situation from your own work using the recipe in the previous lesson.</p>
<p class="tip">Suggested reading: Dixit, Skeath &amp; McAdams, <i>Games of Strategy</i>; Gibbons, <i>Game Theory for Applied Economists</i>; Osborne, <i>An Introduction to Game Theory</i>; for Level 3, Osborne &amp; Rubinstein, <i>A Course in Game Theory</i>, and Roth &amp; Sotomayor, <i>Two-Sided Matching</i>.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Identify the type of game first, then choose the matching tool.</li>
<li>Keep the one-page formula table as a study sheet.</li>
<li>Avoid the common mistakes listed above.</li>
<li>Practise by modelling a real situation from your own work.</li></ul></div>`;
