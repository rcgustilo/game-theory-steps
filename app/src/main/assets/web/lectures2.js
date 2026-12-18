/* Game Theory Steps — full lectures, part 2 (Level 1: modules 4–6). */
var LECTURES = window.LECTURES || {};
window.LECTURES = LECTURES;

/* ============================== MODULE 4: MIXED STRATEGIES ============================== */

LECTURES.m4l1 = R`
<h3>A game with no stable choice</h3>
<p>Two players each hide a coin showing Heads or Tails, then reveal at the same time. The <b>row player wins ₱1</b> if the coins <b>match</b>. The <b>column player wins ₱1</b> if they are <b>different</b>. This is called <b>Matching Pennies</b>.</p>
<table class="payoff"><tr><th></th><th>Heads</th><th>Tails</th></tr>
<tr><th>Heads</th><td>(1, −1)</td><td>(−1, 1)</td></tr>
<tr><th>Tails</th><td>(−1, 1)</td><td>(1, −1)</td></tr></table>
<div class="derive"><h4>Try every cell: someone always wants to switch</h4>
<table class="tbl small"><tr><th>Cell</th><th>Who loses?</th><th>What the loser does</th></tr>
<tr><td>(Heads, Heads)</td><td>Column player (−1)</td><td>Switches to Tails</td></tr>
<tr><td>(Heads, Tails)</td><td>Row player (−1)</td><td>Switches to Tails</td></tr>
<tr><td>(Tails, Tails)</td><td>Column player</td><td>Switches to Heads</td></tr>
<tr><td>(Tails, Heads)</td><td>Row player</td><td>Switches to Heads</td></tr></table>
<p>The players chase each other around the table forever. There is <b>no pure Nash equilibrium</b>: no single cell where both are happy.</p></div>

<h3>The solution: be unpredictable</h3>
<p>If you always play Heads, a smart opponent will figure it out and beat you. If you play Heads 70% of the time, the opponent will lean toward beating Heads. The only way to avoid being exploited is to be <b>completely unpredictable</b>: play Heads half the time and Tails half the time, at random, for example by secretly tossing the coin.</p>
<p>Choosing randomly in a planned way is called a <b>mixed strategy</b>. Choosing one option for sure is called a <b>pure strategy</b>.</p>

<h3>The formula</h3>
<p>A mixed strategy is a list of probabilities, one for each pure strategy:</p>
$$\sigma_i = (p_1,\dots,p_k),\quad p_j \ge 0,\quad \sum_j p_j = 1$$
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$\sigma_i$</td><td>"sigma i": player $i$'s mixed strategy. (Sigma is the Greek letter s, for "strategy")</td></tr>
<tr><td>$k$</td><td>How many pure strategies the player has</td></tr>
<tr><td>$p_j$</td><td>The probability of playing pure strategy number $j$</td></tr>
<tr><td>$p_j \ge 0$</td><td>A probability can never be negative</td></tr>
<tr><td>$\sum_j p_j = 1$</td><td>All the probabilities add up to 1 (that is, 100%). You must do <b>something</b></td></tr></table>
<div class="derive"><h4>Examples</h4>
<ul><li>Matching Pennies, 50–50: $\sigma = (0.5, 0.5)$. Check: 0.5 + 0.5 = 1 ✓.</li>
<li>Rock-paper-scissors, equal chances: $\sigma = (1/3, 1/3, 1/3)$. Check: 1/3 + 1/3 + 1/3 = 1 ✓.</li>
<li>Always Heads (a pure strategy): $\sigma = (1, 0)$. Pure strategies are just mixed strategies with one probability equal to 1.</li>
<li>$(0.6, 0.6)$ is <b>not</b> allowed: 0.6 + 0.6 = 1.2, which is more than 1.</li></ul></div>

<h3>What does a probability mean here?</h3>
<p>A probability is a number from 0 to 1 that tells how likely something is. 0 means "never", 1 means "always", 0.5 means "half the time". You can think of it as a percentage: 0.3 = 30%.</p>
<p>There are two ways to understand a mixed strategy:</p>
<ol><li><b>Real randomness:</b> the player actually flips a coin or uses a random method in their head.</li>
<li><b>Unpredictability:</b> the opponent cannot predict the choice, so <b>from the opponent's point of view</b> it looks random. A goalkeeper does not know where a kicker will aim, so it is as if the kicker were randomizing.</li></ol>

<h3>Where mixing happens in real life</h3>
<ul><li><b>Sports:</b> penalty kicks, tennis serves, volleyball spikes, basketball plays.</li>
<li><b>Inspections:</b> tax audits, ticket checks on trains, surprise quizzes, random drug tests. If inspections were predictable, people would cheat on the other days.</li>
<li><b>Security:</b> airport guards change their patrol routes randomly.</li>
<li><b>Games:</b> bluffing in poker, rock-paper-scissors.</li></ul>
<p>In the next lessons you will learn how to calculate the <b>exact</b> best mix.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Some games, like Matching Pennies, have no pure Nash equilibrium.</li>
<li>A mixed strategy chooses each option with a planned probability.</li>
<li>Probabilities are between 0 and 1 and add up to 1.</li>
<li>Mixing keeps you unpredictable, so the opponent cannot exploit you.</li></ul></div>`;

LECTURES.m4l2 = R`
<h3>What is an expected payoff?</h3>
<p>When players mix, we cannot know the exact result of one round. But we can calculate the <b>average</b> result over many rounds. This average is called the <b>expected payoff</b> (or expected value).</p>
<div class="derive"><h4>A simple example first</h4>
<p>A game pays ₱10 if a coin lands Heads and ₱0 if Tails. Each happens half the time. The expected payoff is:</p>
$$E = 0.5 \times 10 + 0.5 \times 0 = 5$$
<p>You never actually win exactly ₱5 in one toss. But if you play 100 times, you win about ₱500 in total, which is ₱5 per toss on average.</p>
<p><b>The rule:</b> multiply each possible payoff by its probability, then add them all up.</p>
$$E = \sum (\text{probability} \times \text{payoff})$$</div>

<h3>Expected payoff in a 2×2 game</h3>
<p>Now both players mix. Let:</p>
<ul><li>the row player play <b>Top</b> with probability $p$ (so <b>Bottom</b> with probability $1-p$);</li>
<li>the column player play <b>Left</b> with probability $q$ (so <b>Right</b> with probability $1-q$).</li></ul>
<p>Why $1-p$? Because the two probabilities must add up to 1. If Top is 0.7, then Bottom is 1 − 0.7 = 0.3.</p>
<p>Since the two players choose <b>independently</b> (without seeing each other), the probability of each cell is found by multiplying:</p>
<table class="payoff"><tr><th></th><th>Left (prob. $q$)</th><th>Right (prob. $1-q$)</th></tr>
<tr><th>Top (prob. $p$)</th><td>$p \times q$</td><td>$p \times (1-q)$</td></tr>
<tr><th>Bottom (prob. $1-p$)</th><td>$(1-p) \times q$</td><td>$(1-p)\times(1-q)$</td></tr></table>
<p>Then the row player's expected payoff is each cell's payoff times that cell's probability, all added up:</p>
$$\begin{aligned} E[u_1] = \;& pq\,a_{11} + p(1-q)\,a_{12} \\ +\;& (1-p)q\,a_{21} + (1-p)(1-q)\,a_{22} \end{aligned}$$
<p>Remember from Module 1: $a_{jk}$ is the row player's payoff in row $j$, column $k$. $E[u_1]$ is read "the expected payoff of player 1".</p>
<div class="derive"><h4>Why multiply probabilities?</h4>
<p>If I play Top 70% of the time and you play Left 50% of the time, and we choose independently, then (Top, Left) happens in 50% of the 70% of rounds when I play Top. That is 0.7 × 0.5 = 0.35, or 35% of all rounds.</p>
<p>Check: the four cell probabilities always add to 1. With $p=0.7$ and $q=0.5$: 0.35 + 0.35 + 0.15 + 0.15 = 1 ✓.</p></div>

<h3>Worked example: Matching Pennies</h3>
<p>Row player payoffs: $a_{11}=1$ (Heads, Heads), $a_{12}=-1$, $a_{21}=-1$, $a_{22}=1$. Take $p = 0.7$ (row plays Heads 70%) and $q = 0.5$ (column plays Heads 50%).</p>
<div class="derive"><h4>Step by step</h4>
<table class="tbl small"><tr><th>Cell</th><th>Probability</th><th>Payoff</th><th>Probability × payoff</th></tr>
<tr><td>(H, H)</td><td>0.7 × 0.5 = 0.35</td><td>1</td><td>0.35</td></tr>
<tr><td>(H, T)</td><td>0.7 × 0.5 = 0.35</td><td>−1</td><td>−0.35</td></tr>
<tr><td>(T, H)</td><td>0.3 × 0.5 = 0.15</td><td>−1</td><td>−0.15</td></tr>
<tr><td>(T, T)</td><td>0.3 × 0.5 = 0.15</td><td>1</td><td>0.15</td></tr>
<tr><td colspan="3"><b>Total (expected payoff)</b></td><td><b>0</b></td></tr></table>
$$\begin{aligned} E[u_1] &= 0.35(1)+0.35(-1)+0.15(-1)+0.15(1) \\ &= 0 \end{aligned}$$</div>
<div class="derive"><h4>Try other values of p, with q = 0.5</h4>
<table class="tbl small"><tr><th>p</th><th>Calculation</th><th>E[u₁]</th></tr>
<tr><td>1 (always Heads)</td><td>0.5(1) + 0.5(−1)</td><td>0</td></tr>
<tr><td>0 (always Tails)</td><td>0.5(−1) + 0.5(1)</td><td>0</td></tr>
<tr><td>0.3</td><td>0.15 − 0.15 − 0.35 + 0.35</td><td>0</td></tr></table>
<p>Every value of $p$ gives 0! When the opponent mixes exactly 50–50, the row player gets the same average no matter what she does. We say she is <b>indifferent</b>. That surprising fact is the key to the next lesson.</p></div>

<h3>A shortcut: expected payoff of each pure choice</h3>
<p>It is often easier to first find the expected payoff of each <b>row</b> on its own, against the opponent's mix:</p>
$$E[\text{Top}] = q\,a_{11} + (1-q)\,a_{12}$$$$E[\text{Bottom}] = q\,a_{21} + (1-q)\,a_{22}$$
<p>Then the full expected payoff is just $p \times E[\text{Top}] + (1-p) \times E[\text{Bottom}]$. With Matching Pennies and $q=0.5$: $E[\text{Heads}] = 0.5(1)+0.5(-1) = 0$ and $E[\text{Tails}] = 0.5(-1)+0.5(1) = 0$.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Expected payoff = the average payoff over many rounds.</li>
<li>Multiply each payoff by its probability, then add.</li>
<li>The probability of a cell = row probability × column probability.</li>
<li>Against a 50–50 opponent in Matching Pennies, every choice gives the same expected payoff.</li></ul></div>`;

LECTURES.m4l3 = R`
<h3>The key idea: make your opponent indifferent</h3>
<p>Here is the most useful trick for finding mixed equilibria. In a mixed equilibrium, <b>each player chooses their probabilities so that the other player does not care which pure choice they pick</b>.</p>
<p>Why? Think about it from your opponent's side. If one of their choices gave them a higher expected payoff, they would always pick it. They would not mix. The only time a player is happy to mix is when <b>all the choices they mix between give exactly the same expected payoff</b>. So in equilibrium, your mix must make your opponent indifferent.</p>
<p class="tip">Common confusion: you do <b>not</b> pick your mix to help yourself directly. You pick it to make your <b>opponent</b> indifferent. Your own probabilities come from your opponent's payoffs.</p>

<h3>The recipe for a 2×2 game</h3>
<ol><li>Let the column player mix with probability $q$ on the first column. Write the row player's expected payoff for each row (as in the last lesson).</li>
<li>Set the two expected payoffs equal and solve for $q$. That is the column player's equilibrium mix, $q^*$.</li>
<li>Let the row player mix with probability $p$ on the first row. Write the column player's expected payoff for each column.</li>
<li>Set them equal and solve for $p$. That is $p^*$.</li></ol>

<h3>Worked example: Battle of the Sexes</h3>
<table class="payoff"><tr><th></th><th>Opera ($q$)</th><th>Football ($1-q$)</th></tr>
<tr><th>Opera ($p$)</th><td>(2, 1)</td><td>(0, 0)</td></tr>
<tr><th>Football ($1-p$)</th><td>(0, 0)</td><td>(1, 2)</td></tr></table>
<div class="derive"><h4>Steps 1–2: find q (the column player's mix)</h4>
<p>The column player goes to the Opera with probability $q$. The row player's expected payoffs (first numbers):</p>
<ul><li>Row picks Opera: $2 \times q + 0 \times (1-q) = 2q$</li>
<li>Row picks Football: $0 \times q + 1 \times (1-q) = 1-q$</li></ul>
<p>Make the row player indifferent by setting them equal:</p>
$$2q = 1 - q$$
<p>Add $q$ to both sides: $3q = 1$. Divide by 3: $q^* = \tfrac13$.</p>
<p><b>Check:</b> with $q = 1/3$, Opera gives $2 \times 1/3 = 2/3$, and Football gives $1 - 1/3 = 2/3$. Equal ✓.</p></div>
<div class="derive"><h4>Steps 3–4: find p (the row player's mix)</h4>
<p>The row player goes to the Opera with probability $p$. The column player's expected payoffs (second numbers):</p>
<ul><li>Column picks Opera: $1 \times p + 0 \times (1-p) = p$</li>
<li>Column picks Football: $0 \times p + 2 \times (1-p) = 2 - 2p$</li></ul>
$$p = 2 - 2p \;\Rightarrow\; 3p = 2 \;\Rightarrow\; p^* = \tfrac23$$
<p><b>Check:</b> Opera gives $2/3$; Football gives $2 - 4/3 = 2/3$. Equal ✓.</p></div>
<p><b>The mixed equilibrium:</b> the row player goes to the Opera 2/3 of the time; the column player goes to the Opera 1/3 of the time.</p>
<p>Notice something interesting: each player goes to <b>their own favourite</b> event more often (row likes Opera and goes 2/3 of the time; column likes Football and goes 2/3 of the time). That is because each one's mix is set by the <b>other's</b> payoffs.</p>

<h3>How good is the mixed equilibrium?</h3>
<div class="derive"><h4>Expected payoff at the mixed equilibrium</h4>
<p>From the check above, each player gets an expected payoff of $2/3$. Compare with the pure equilibria: (Opera, Opera) gives (2, 1), and (Football, Football) gives (1, 2). In both pure equilibria, each player gets at least 1.</p>
<p>So the mixed equilibrium (2/3 each) is <b>worse for both</b> than either pure one. Why? Because they often end up in different places. The probability that they miss each other is:</p>
$$\begin{aligned} p(1-q) + (1-p)q &= \tfrac23\cdot\tfrac23 + \tfrac13\cdot\tfrac13 \\ &= \tfrac49 + \tfrac19 = \tfrac59 \end{aligned}$$
<p>They miss each other more than half the time! This is why coordination tools like talking first or focal points are so valuable.</p></div>

<h3>Payoff sizes matter for mixing</h3>
<p>In Module 1 you learned that only the <b>order</b> of payoffs matters for pure equilibria, but the <b>sizes</b> matter for mixing. Here is the proof. Change the row player's Opera payoff from 2 to 3:</p>
$$3q = 1 - q \;\Rightarrow\; 4q = 1 \;\Rightarrow\; q^* = \tfrac14$$
<p>The pure equilibria stay the same, but the mix changes from 1/3 to 1/4.</p>

<h3>Reading the chart</h3>
<p>The chart below plots the row player's expected payoff from each pure strategy as the opponent's $q$ changes from 0 to 1. Each line is one row. Where the lines <b>cross</b>, the two rows give the same payoff. That crossing point is $q^*$. To the left of it, one row is better; to the right, the other row is better.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>In a mixed equilibrium, each player's mix makes the opponent indifferent.</li>
<li>Recipe: write expected payoffs of the opponent's choices, set them equal, solve.</li>
<li>Battle of the Sexes: $p^*=2/3$, $q^*=1/3$, and each gets $2/3$.</li>
<li>Mixed equilibria can be worse than pure ones because players miscoordinate.</li></ul></div>`;

LECTURES.m4l4 = R`
<h3>Nash's theorem: an equilibrium always exists</h3>
<p>Some games have no pure equilibrium, like Matching Pennies. Is there a game with no equilibrium at all? John Nash proved the answer is <b>no</b>:</p>
<p class="tip"><b>Nash's theorem (1950):</b> every game with a finite number of players, each with a finite number of pure strategies, has at least one Nash equilibrium, possibly in mixed strategies.</p>
<p>"Finite" means you can count them; there is a last one. Pure equilibria count too: a pure strategy is just a mix with probability 1 on one choice. So the theorem says: <b>if we allow mixing, there is always somewhere stable to land.</b> (Level 3 explains why this is true.)</p>
<p>For Matching Pennies, the equilibrium is both players choosing Heads with probability ½.</p>

<h3>A real example: the penalty kick</h3>
<p>In football, a penalty kick is a zero-sum game. The kicker aims Left or Right. The goalie dives Left or Right at the same moment (the ball is too fast to wait and see). The numbers show the <b>probability of a goal</b>:</p>
<table class="payoff"><tr><th>Kicker \ Goalie</th><th>Dive L ($g$)</th><th>Dive R ($1-g$)</th></tr>
<tr><th>Kick L ($k$)</th><td>0.60</td><td>0.95</td></tr>
<tr><th>Kick R ($1-k$)</th><td>0.90</td><td>0.70</td></tr></table>
<div class="derive"><h4>Where do 0.60, 0.95, 0.90 and 0.70 come from?</h4>
<p>From counting kicks. If, out of 200 kicks to the left when the goalie also dived left, 120 were goals, the probability is 120 ÷ 200 = 0.60. The same calculation gives 190/200 = 0.95, 180/200 = 0.90 and 140/200 = 0.70 for the other cells. These counts are illustrative; real studies use thousands of professional penalty kicks.</p>
<p>Notice: kicking Left into an empty side scores 95%, but kicking Right into an empty side only 90%. This kicker is better at hitting the left side, but also gets saved more often there (0.60 vs. 0.70).</p></div>
<p>The kicker wants a high number; the goalie wants a low number. Check: is there a pure equilibrium? If the kicker always goes Left, the goalie dives Left (0.60). Then the kicker switches Right (0.90). Then the goalie dives Right (0.70). Then the kicker switches Left (0.95)… A chase again. So both must mix.</p>

<h3>Step 1: the goalie's mix (make the kicker indifferent)</h3>
<div class="derive"><h4>Solve for g</h4>
<p>The goalie dives Left with probability $g$. The kicker's expected goal probability:</p>
<ul><li>Kick Left: $0.60g + 0.95(1-g) = 0.95 - 0.35g$</li>
<li>Kick Right: $0.90g + 0.70(1-g) = 0.70 + 0.20g$</li></ul>
<p>Set them equal:</p>
$$0.95 - 0.35g = 0.70 + 0.20g$$
<p>Move the numbers: $0.95 - 0.70 = 0.20g + 0.35g$, so $0.25 = 0.55g$.</p>
$$g^* = \frac{0.25}{0.55} \approx 0.45$$
<p>The goalie dives Left about 45% of the time.</p></div>

<h3>Step 2: the kicker's mix (make the goalie indifferent)</h3>
<div class="derive"><h4>Solve for k</h4>
<p>The kicker kicks Left with probability $k$. The goal probability when the goalie:</p>
<ul><li>Dives Left: $0.60k + 0.90(1-k) = 0.90 - 0.30k$</li>
<li>Dives Right: $0.95k + 0.70(1-k) = 0.70 + 0.25k$</li></ul>
$$0.90 - 0.30k = 0.70 + 0.25k$$<p>So $0.20 = 0.55k$, and</p>$$k^* = \frac{0.20}{0.55} \approx 0.36$$
<p>The kicker kicks Left about 36% of the time.</p></div>

<h3>Step 3: the goal probability in equilibrium</h3>
<div class="derive"><h4>Plug in</h4>
<p>Use either expression from Step 2 with $k = 0.3636$: $0.90 - 0.30 \times 0.3636 \approx 0.90 - 0.109 = 0.791$. So about <b>79%</b> of penalties are goals.</p></div>

<h3>A surprising result</h3>
<p>The kicker is <b>better</b> at kicking Left (95% into an empty left side). Yet in equilibrium, the kicker kicks Left <b>less</b> often (36%)! Why?</p>
<p>Because the goalie knows the kicker is strong on the Left and guards it more. If the kicker kicked Left too often, the goalie would dive Left more and save more. The kicker's mix is chosen to keep the <b>goalie</b> indifferent, not to use the kicker's favourite side as much as possible. This is the indifference principle in action.</p>

<h3>Does real life match the theory?</h3>
<p>Yes, remarkably well. The economist Ignacio Palacios-Huerta (2003) studied over 1,400 professional penalty kicks. Kickers and goalies mixed in proportions very close to what the theory predicts, and their choices looked truly random from one kick to the next. Professional players, without doing any math, behave like game theorists.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Nash's theorem: every finite game has at least one equilibrium, if mixing is allowed.</li>
<li>To solve the penalty kick: make the kicker indifferent to find the goalie's mix, and make the goalie indifferent to find the kicker's mix.</li>
<li>Equilibrium: goalie dives Left ≈ 45%, kicker kicks Left ≈ 36%, goals ≈ 79%.</li>
<li>Real professional players mix very close to these predictions.</li></ul></div>`;

/* ============================== MODULE 5: ZERO-SUM GAMES ============================== */

LECTURES.m5l1 = R`
<h3>Pure conflict</h3>
<p>In a <b>zero-sum game</b>, one player's gain is exactly the other player's loss. If I win ₱5, you lose ₱5. There is no way for both to gain together. These are games of pure conflict.</p>
<p>The name comes from adding the payoffs: my +5 and your −5 add up to <b>zero</b>.</p>
$$u_2 = -u_1 \quad \text{for every outcome}$$
<p>How to read it: player 2's payoff is the negative of player 1's payoff. If $u_1 = 3$, then $u_2 = -3$.</p>

<h3>Writing only one number per cell</h3>
<p>Since the column player's payoff is always the negative of the row player's, we do not need to write both. We write only the <b>row player's payoff</b>:</p>
<ul><li>The <b>row player</b> wants the number to be <b>high</b>.</li>
<li>The <b>column player</b> wants the number to be <b>low</b> (because the column player's payoff is minus that number).</li></ul>
<table class="payoff"><tr><th></th><th>C1</th><th>C2</th><th>C3</th></tr>
<tr><th>R1</th><td>4</td><td>2</td><td>5</td></tr>
<tr><th>R2</th><td>3</td><td>1</td><td>0</td></tr>
<tr><th>R3</th><td>6</td><td>2</td><td>3</td></tr></table>
<div class="derive"><h4>Reading the table</h4>
<p>The cell (R1, C3) = 5 means: if the row player picks R1 and the column player picks C3, the row player wins 5 and the column player loses 5. Written in full, it would be (5, −5).</p>
<p>The column player would love to choose C3 if the row player picks R2 (giving 0). The row player would love to pick R3 if the column player chooses C1 (giving 6). Their interests are completely opposite.</p></div>

<h3>Examples of zero-sum games</h3>
<ul><li><b>Sports and board games:</b> chess, a penalty kick, tennis points. One side wins exactly what the other loses.</li>
<li><b>Poker hands:</b> the money one player wins comes from the other players.</li>
<li><b>A fixed market:</b> if two companies split a fixed market, every customer one company gains is a customer the other loses.</li>
<li><b>Competitive bidding for one contract:</b> only one firm can win it.</li></ul>

<h3>Constant-sum games</h3>
<p>Sometimes the payoffs do not add up to zero, but they always add up to the <b>same number</b>. For example, two companies sharing 100% of a market: 60% + 40% = 100%, or 70% + 30% = 100%. The total never changes.</p>
<p class="tip">"Constant-sum" games behave exactly like zero-sum games. Just subtract 50 from each company's share: 60% − 50 = +10 and 40% − 50 = −10, which add to zero. The strategic situation is the same.</p>

<h3>Why zero-sum games are special</h3>
<p>In non-zero-sum games, there can be several equilibria with different payoffs, and players can disagree about which is best. In zero-sum games, things are cleaner:</p>
<ul><li>There is no point in cooperating or talking, because what helps you hurts me.</li>
<li>Every equilibrium gives the row player the <b>same payoff</b>, called the <b>value</b> of the game.</li>
<li>There is a simple, safe way to play: protect yourself against the worst case. You will learn this "maximin" method in the next lesson.</li></ul>
<p>Most real situations are <b>not</b> zero-sum. Trade, cooperation and tourism partnerships can make both sides better off. Be careful not to treat a non-zero-sum situation as pure conflict, because you might miss chances to gain together.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Zero-sum: one player's gain is the other's loss, $u_2 = -u_1$.</li>
<li>We write only the row player's payoff; the row player wants it high, the column player wants it low.</li>
<li>Constant-sum games (fixed total) work the same way.</li>
<li>In zero-sum games there is nothing to gain from cooperating.</li></ul></div>`;

LECTURES.m5l2 = R`
<h3>Playing it safe</h3>
<p>In a zero-sum game, your opponent wants you to lose. So a careful player asks: <b>"For each of my choices, what is the worst that could happen? Then which choice has the least-bad worst case?"</b></p>
<p>This is like choosing a route to school when you are afraid of being late. For each route, think of the worst traffic it could have. Then choose the route whose worst traffic is the least bad.</p>

<h3>The row player: maximin</h3>
<p>The row player wants high numbers. For each row, the worst case is the <b>smallest</b> number in that row (the column player will try to push the number down). Then the row player picks the row whose smallest number is the <b>biggest</b>. This is called <b>maximin</b>: the maximum of the minimums.</p>
$$\underline{v} = \max_{i}\ \min_{j}\ a_{ij}$$
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$a_{ij}$</td><td>The number in row $i$, column $j$</td></tr>
<tr><td>$\min_j a_{ij}$</td><td>"For row $i$, the smallest number across all columns": the worst case of that row</td></tr>
<tr><td>$\max_i$</td><td>"Pick the row with the largest of those worst cases"</td></tr>
<tr><td>$\underline{v}$</td><td>"v lower": the maximin value. The row player can <b>guarantee</b> at least this much</td></tr></table>
<p>Read the formula from the inside out: first take the min (inside), then take the max (outside).</p>

<h3>The column player: minimax</h3>
<p>The column player wants low numbers. For each column, the worst case is the <b>biggest</b> number (the row player will push it up). Then the column player picks the column whose biggest number is the <b>smallest</b>. This is <b>minimax</b>: the minimum of the maximums.</p>
$$\overline{v} = \min_{j}\ \max_{i}\ a_{ij}$$
<p>$\overline{v}$ ("v upper") is the most the column player could ever have to give away. The column player can hold the row player to <b>at most</b> this much.</p>

<h3>Worked example</h3>
<table class="payoff"><tr><th></th><th>C1</th><th>C2</th><th>C3</th><th>row min</th></tr>
<tr><th>R1</th><td>4</td><td>2</td><td>5</td><td><b>2</b></td></tr>
<tr><th>R2</th><td>3</td><td>1</td><td>0</td><td>0</td></tr>
<tr><th>R3</th><td>6</td><td>2</td><td>3</td><td><b>2</b></td></tr>
<tr><th>col max</th><td>6</td><td><b>2</b></td><td>5</td><td></td></tr></table>
<div class="derive"><h4>Step 1: maximin for the row player</h4>
<p>Find the smallest number in each row:</p>
<ul><li>R1: smallest of 4, 2, 5 is <b>2</b>.</li>
<li>R2: smallest of 3, 1, 0 is <b>0</b>.</li>
<li>R3: smallest of 6, 2, 3 is <b>2</b>.</li></ul>
<p>Now pick the biggest of these worst cases: max(2, 0, 2) = <b>2</b>. The row player should pick R1 or R3, and can guarantee at least 2.</p></div>
<div class="derive"><h4>Step 2: minimax for the column player</h4>
<p>Find the biggest number in each column:</p>
<ul><li>C1: biggest of 4, 3, 6 is <b>6</b>.</li>
<li>C2: biggest of 2, 1, 2 is <b>2</b>.</li>
<li>C3: biggest of 5, 0, 3 is <b>5</b>.</li></ul>
<p>Pick the smallest of these: min(6, 2, 5) = <b>2</b>. The column player should pick C2, and will never lose more than 2.</p></div>
<p>The maximin (2) and the minimax (2) are <b>equal</b>! The row player can guarantee 2, and the column player can make sure the row player gets no more than 2. So the outcome is settled at 2. The next lesson explains what this means.</p>

<h3>An important rule</h3>
<p>It is always true that:</p>
$$\underline{v} \le \overline{v}$$
<p>In words: what the row player can guarantee is never more than what the column player can hold her to. This makes sense: the row player's safe amount cannot be more than the amount the column player can limit her to, or both claims could not be true at the same time.</p>
<div class="derive"><h4>An example where they are not equal</h4>
<p>Matching Pennies, row player's payoffs: rows (1, −1) and (−1, 1).</p>
<p>Row minimums: −1 and −1, so maximin = −1. Column maximums: 1 and 1, so minimax = 1.</p>
<p>Here $\underline{v} = -1 &lt; 1 = \overline{v}$. There is a gap. When there is a gap, playing a pure strategy is not enough, and players must mix (Lesson 4).</p></div>
<div class="derive"><h4>Key points</h4>
<ul><li>Maximin (row): find each row's minimum, then pick the largest. That is what the row player can guarantee.</li>
<li>Minimax (column): find each column's maximum, then pick the smallest.</li>
<li>Always: maximin ≤ minimax.</li>
<li>If they are equal, the game is settled; if not, players need to mix.</li></ul></div>`;

LECTURES.m5l3 = R`
<h3>When maximin equals minimax</h3>
<p>In the last lesson, the row player could guarantee 2 and the column player could hold her to 2. When these two numbers are the same, the game has a <b>saddle point</b>.</p>
<p class="tip"><b>Saddle point:</b> a cell that is the <b>smallest number in its row</b> and, at the same time, the <b>largest number in its column</b>.</p>
<p>Why "saddle"? A horse saddle curves <b>down</b> from front to back but curves <b>up</b> from side to side. The middle point is the lowest point in one direction and the highest point in the other, just like our special cell.</p>

<h3>The value of the game</h3>
<p>When there is a saddle point, its number is called the <b>value</b> of the game, written $v$:</p>
$$\max_i \min_j a_{ij} = \min_j \max_i a_{ij} = v$$
<p>In words: maximin = minimax = the value. The value is what the row player wins (and the column player loses) when both play well.</p>

<h3>Finding saddle points</h3>
<ol><li>Find the smallest number in each row and mark it.</li>
<li>Find the largest number in each column and mark it.</li>
<li>Any cell marked <b>twice</b> (smallest in its row <b>and</b> largest in its column) is a saddle point.</li></ol>
<div class="derive"><h4>Worked example</h4>
<table class="payoff"><tr><th></th><th>C1</th><th>C2</th><th>C3</th></tr>
<tr><th>R1</th><td>4</td><td><b>2</b> ✓</td><td>5</td></tr>
<tr><th>R2</th><td>3</td><td>1</td><td>0</td></tr>
<tr><th>R3</th><td>6</td><td><b>2</b> ✓</td><td>3</td></tr></table>
<p><b>Cell (R1, C2) = 2:</b> Is it the smallest in row R1? Row R1 is 4, 2, 5 → yes. Is it the largest in column C2? Column C2 is 2, 1, 2 → yes (tied). <b>Saddle point.</b></p>
<p><b>Cell (R3, C2) = 2:</b> Smallest in row R3 (6, 2, 3)? Yes. Largest in column C2? Yes (tied). <b>Saddle point.</b></p>
<p><b>Cell (R2, C3) = 0:</b> Smallest in row R2? Yes. Largest in column C3 (5, 0, 3)? No, 5 is bigger. Not a saddle point.</p>
<p>The value of the game is $v = 2$. The row player plays R1 or R3; the column player plays C2.</p></div>

<h3>Why a saddle point is stable</h3>
<p>At (R1, C2), check whether either player wants to switch alone:</p>
<ul><li><b>Row player</b> (wants high): staying at R1 gives 2. Switching to R2 gives 1, and switching to R3 gives 2. No improvement. (That is because 2 is the <b>largest in its column</b>.)</li>
<li><b>Column player</b> (wants low): staying at C2 gives 2. Switching to C1 gives 4 and C3 gives 5. Both worse for the column player. (That is because 2 is the <b>smallest in its row</b>.)</li></ul>
<p>Nobody wants to switch alone, so <b>a saddle point is exactly a pure Nash equilibrium</b> of the zero-sum game.</p>

<h3>Special facts about zero-sum games</h3>
<ul><li>If there are several saddle points, they <b>all have the same value</b>. Here both give 2.</li>
<li>They are <b>interchangeable</b>: any saddle-point row combined with any saddle-point column is also a saddle point. Here, R1 or R3 with C2 both work.</li>
<li>Because of this, players do not need to coordinate, unlike in Battle of the Sexes. In non-zero-sum games, mixing up two equilibria can be a disaster; in zero-sum games, it is always fine.</li></ul>

<h3>When there is no saddle point</h3>
<p>In Matching Pennies (rows 1, −1 and −1, 1), no cell is both the smallest in its row and largest in its column. Then maximin (−1) is less than minimax (1), and no pure choice is stable. The players must <b>mix</b>. The next lesson shows how to find the best mix and the value for any 2×2 game.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A saddle point is the smallest in its row and the largest in its column.</li>
<li>At a saddle point, maximin = minimax = the value $v$.</li>
<li>A saddle point is a pure Nash equilibrium of the zero-sum game.</li>
<li>All saddle points have the same value; with no saddle point, players must mix.</li></ul></div>`;

LECTURES.m5l4 = R`
<h3>The problem</h3>
<p>When a 2×2 zero-sum game has no saddle point, both players must mix. We want to find: how often should each player pick each choice, and what is the value of the game? There is a neat formula for this.</p>
<p>Write the row player's payoffs with letters:</p>
$$A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$$
<p>So $a$ is (row 1, column 1), $b$ is (row 1, column 2), $c$ is (row 2, column 1) and $d$ is (row 2, column 2).</p>

<h3>The formulas</h3>
<p>The row player plays row 1 with probability $p^*$, the column player plays column 1 with probability $q^*$, and the value is $v$:</p>
$$p^* = \frac{d-c}{a-b-c+d}$$
$$q^* = \frac{d-b}{a-b-c+d}$$
$$v = \frac{ad-bc}{a-b-c+d}$$
<p>All three share the same bottom number (denominator), $a - b - c + d$. Compute it once and reuse it.</p>
<p class="tip">Only use these formulas when there is <b>no saddle point</b>. If there is one, the answer is the saddle point and no mixing is needed. Always check first.</p>

<h3>Where the formula for p comes from</h3>
<div class="derive"><h4>Derivation using indifference</h4>
<p>The row player picks $p$ so that the column player does not care which column she chooses. Equivalently, the row player's expected payoff is the same against both columns:</p>
<ul><li>Against column 1: $a\,p + c\,(1-p)$</li>
<li>Against column 2: $b\,p + d\,(1-p)$</li></ul>
<p>Set them equal:</p>
$$ap + c - cp = bp + d - dp$$
<p>Put every term with $p$ on the left and everything else on the right:</p>
$$ap - cp - bp + dp = d - c$$
$$p\,(a - b - c + d) = d - c$$
$$p^* = \frac{d - c}{a - b - c + d}$$
<p>The formula for $q^*$ comes from the same idea, making the row player indifferent between her rows. The value $v$ comes from plugging $p^*$ back into either expected payoff.</p></div>

<h3>Worked example</h3>
$$A=\begin{pmatrix}3&-1\\-2&1\end{pmatrix}$$
<p>So $a = 3$, $b = -1$, $c = -2$, $d = 1$.</p>
<div class="derive"><h4>Step 0: check for a saddle point</h4>
<p>Row minimums: row 1 → −1, row 2 → −2. Maximin = −1.</p>
<p>Column maximums: column 1 → 3, column 2 → 1. Minimax = 1.</p>
<p>−1 ≠ 1, so there is no saddle point. We need to mix.</p></div>
<div class="derive"><h4>Step 1: the denominator</h4>
$$\begin{aligned} a - b - c + d &= 3 - (-1) - (-2) + 1 \\ &= 3 + 1 + 2 + 1 = 7 \end{aligned}$$
<p>Careful with the minus signs: subtracting a negative number is the same as adding.</p></div>
<div class="derive"><h4>Step 2: p*, q* and v</h4>
$$p^* = \frac{d - c}{7} = \frac{1 - (-2)}{7} = \frac{3}{7} \approx 0.43$$
$$q^* = \frac{d - b}{7} = \frac{1 - (-1)}{7} = \frac{2}{7} \approx 0.29$$
$$\begin{aligned} v = \frac{ad - bc}{7} &= \frac{(3)(1) - (-1)(-2)}{7} \\ &= \frac{3 - 2}{7} = \frac{1}{7} \approx 0.14 \end{aligned}$$
<p>The row player plays row 1 three times out of seven. The column player plays column 1 two times out of seven. On average, the row player wins 1/7 per round.</p></div>
<div class="derive"><h4>Step 3: check the answer</h4>
<p>With $p = 3/7$, the row player's expected payoff against each column:</p>
<ul><li>Column 1: $3 \times \tfrac37 + (-2) \times \tfrac47 = \tfrac{9}{7} - \tfrac{8}{7} = \tfrac17$ ✓</li>
<li>Column 2: $(-1) \times \tfrac37 + 1 \times \tfrac47 = -\tfrac37 + \tfrac47 = \tfrac17$ ✓</li></ul>
<p>Both give 1/7, which is the value. The column player cannot push the row player below 1/7, whatever she does.</p></div>

<h3>The minimax theorem</h3>
<p>In 1928, the mathematician John von Neumann proved that <b>every</b> two-player zero-sum game with finitely many strategies has a value, once mixing is allowed:</p>
$$\max_{\text{row mix}}\ \min_{\text{column}} = \min_{\text{column mix}}\ \max_{\text{row}} = v$$
<p>The gap between maximin and minimax we saw in Lesson 2 disappears when mixing is allowed. This was one of the first big results of game theory, 22 years before Nash's theorem.</p>

<h3>Reading the chart</h3>
<p>In the chart, the horizontal axis is $p$ (how often the row player plays row 1). Each line shows the row player's expected payoff against one column. The column player will always choose the column that is <b>worse</b> for the row player, so the row player really gets the <b>lower line</b> at each $p$. This lower line is called the <b>lower envelope</b>. The row player picks the $p$ where the lower envelope is <b>highest</b>. That peak is where the lines cross, and its height is the value.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>First check for a saddle point. Use the mixing formulas only if there is none.</li>
<li>$p^*=(d-c)/(a-b-c+d)$, $q^*=(d-b)/(a-b-c+d)$, $v=(ad-bc)/(a-b-c+d)$.</li>
<li>The formulas come from the indifference principle.</li>
<li>Von Neumann's minimax theorem: with mixing, every finite zero-sum game has a value.</li></ul></div>`;

/* ============================== MODULE 6: SEQUENTIAL GAMES ============================== */

LECTURES.m6l1 = R`
<h3>Games where players take turns</h3>
<p>In many games, players do not move at the same time. One moves, the other <b>sees</b> that move, then responds. Chess, tic-tac-toe, a job offer and counter-offer, and a company deciding whether to enter a market are all like this. These are called <b>sequential games</b>.</p>
<p>A matrix does not show who moves first. So for sequential games, we draw a <b>game tree</b> (also called the <b>extensive form</b>).</p>

<h3>The parts of a game tree</h3>
<table class="tbl"><tr><th>Part</th><th>What it is</th><th>How it looks</th></tr>
<tr><td><b>Root</b></td><td>The starting point: the first decision</td><td>The top (or left) node</td></tr>
<tr><td><b>Decision node</b></td><td>A point where a player chooses. It is labelled with the player's name</td><td>A dot</td></tr>
<tr><td><b>Branch</b></td><td>One possible action at a node</td><td>A line going out of the dot, labelled with the action</td></tr>
<tr><td><b>Terminal node</b></td><td>An end point: the game is over</td><td>The end of a branch, with the payoffs written as $(u_1, u_2)$</td></tr>
<tr><td><b>Information set</b></td><td>Nodes a player cannot tell apart, because they did not see an earlier move</td><td>Nodes joined by a dashed line</td></tr></table>
<p>If every player always sees all earlier moves (no dashed lines), the game has <b>perfect information</b>. Chess has perfect information. Poker does not, because you cannot see the other players' cards.</p>

<h3>Example: the market entry game</h3>
<p>A big company (the <b>Incumbent</b>) owns a market. A new company (the <b>Entrant</b>) is deciding whether to come in.</p>
<ol><li>The Entrant moves first: stay <b>Out</b> or come <b>In</b>.</li>
<li>If the Entrant comes In, the Incumbent responds: <b>Accommodate</b> (share the market peacefully) or <b>Fight</b> (start a price war).</li></ol>
<div class="derive"><h4>The tree, written as a list</h4>
<p>Payoffs are in million pesos per year, written (Entrant, Incumbent):</p>
<ul><li><b>Out</b> → (0, 4). The Entrant earns nothing; the Incumbent keeps its whole monopoly profit of 4.</li>
<li><b>In → Accommodate</b> → (2, 2). They share the market, 2 each.</li>
<li><b>In → Fight</b> → (−1, 1). A price war. The Entrant loses its entry cost (−1), and the Incumbent's profit falls to 1.</li></ul>
<p>The Entrant's node is the root. The Incumbent's node comes after "In". There are three terminal nodes.</p></div>

<h3>What is a strategy in a sequential game?</h3>
<p>This is the trickiest idea in this lesson. In a sequential game, a <b>strategy</b> is a <b>complete plan</b>. It says what you would do at <b>every</b> node where you might have to move, <b>even if that node is never reached</b>.</p>
<p>Think of it like instructions you leave for a friend who will play for you while you are away. The friend must know what to do in every situation that could come up.</p>
<div class="derive"><h4>Strategies in the entry game</h4>
<ul><li>The Entrant has one node, so 2 strategies: <b>In</b> or <b>Out</b>.</li>
<li>The Incumbent has one node, so 2 strategies: <b>Accommodate if entry happens</b> or <b>Fight if entry happens</b>.</li></ul>
<p>Even if the Entrant stays Out, the Incumbent's strategy must still say what it <b>would</b> do if the Entrant came In. This matters a lot in Lesson 3, when we ask whether threats are believable.</p>
<p>In bigger trees, the number of strategies grows fast. A player with 3 nodes and 2 choices at each has 2 × 2 × 2 = 8 strategies.</p></div>

<h3>From a tree to a matrix</h3>
<p>We can turn the tree into a matrix by listing each player's strategies:</p>
<table class="payoff"><tr><th>Entrant \ Incumbent</th><th>Accommodate if In</th><th>Fight if In</th></tr>
<tr><th>In</th><td>(2, 2)</td><td>(−1, 1)</td></tr>
<tr><th>Out</th><td>(0, 4)</td><td>(0, 4)</td></tr></table>
<p>Notice the bottom row: if the Entrant stays Out, the Incumbent's plan never happens, so both columns give (0, 4). The matrix loses the information about <b>who moves first</b>, which is why trees are better for sequential games.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Sequential games are drawn as trees: decision nodes, branches and terminal nodes with payoffs.</li>
<li>Perfect information means every player sees all earlier moves.</li>
<li>A strategy is a complete plan for every node where you might move, even unreached ones.</li>
<li>The entry game: Out (0, 4); In → Accommodate (2, 2); In → Fight (−1, 1).</li></ul></div>`;

LECTURES.m6l2 = R`
<h3>Solve from the end</h3>
<p>How do you solve a game tree? Start at the <b>end</b> and work <b>backwards</b> to the beginning. This method is called <b>backward induction</b>.</p>
<p>The idea is simple: the last player to move does not need to think about anyone else, because no one moves after them. They just pick what is best for them. Once we know what the last player will do, the second-to-last player can predict it, and so on, back to the start.</p>
<p>It is like planning a trip backwards: "The movie starts at 7. The ride takes 30 minutes. So I must leave at 6:30. I need 15 minutes to get ready, so I start at 6:15."</p>

<h3>The steps</h3>
<ol><li>Go to the <b>last</b> decision nodes (the ones right before the end).</li>
<li>At each one, find the action that gives the <b>moving player</b> the highest payoff.</li>
<li>Cut away the other branches and replace the node with the payoffs of the chosen action.</li>
<li>Now the tree is shorter. Repeat steps 1–3 until you reach the root.</li></ol>

<h3>Worked example: the entry game</h3>
<p>Payoffs (Entrant, Incumbent): Out → (0, 4); In → Accommodate → (2, 2); In → Fight → (−1, 1).</p>
<div class="derive"><h4>Step 1: the last move (the Incumbent)</h4>
<p>If the Entrant has come In, the Incumbent chooses. It looks only at its own payoffs (the second numbers):</p>
<ul><li>Accommodate → 2</li><li>Fight → 1</li></ul>
<p>2 &gt; 1, so the Incumbent <b>Accommodates</b>. Replace the Incumbent's node with (2, 2).</p></div>
<div class="derive"><h4>Step 2: the first move (the Entrant)</h4>
<p>The Entrant now knows: "If I come In, the Incumbent will Accommodate, and I get 2." So it compares (first numbers):</p>
<ul><li>In → 2 (because the Incumbent will accommodate)</li><li>Out → 0</li></ul>
<p>2 &gt; 0, so the Entrant comes <b>In</b>.</p></div>
<p><b>Result:</b> the Entrant comes In, and the Incumbent Accommodates. Payoffs (2, 2).</p>

<h3>What if the numbers change?</h3>
<div class="derive"><h4>Suppose fighting gave the Incumbent 3</h4>
<p>Maybe the Incumbent has very low costs, so a price war hurts the Entrant much more than itself. Now In → Fight gives (−1, 3).</p>
<p><b>Step 1:</b> the Incumbent compares Accommodate (2) and Fight (3). 3 &gt; 2, so it <b>Fights</b>.</p>
<p><b>Step 2:</b> the Entrant knows it will be fought. In gives −1; Out gives 0. 0 &gt; −1, so the Entrant stays <b>Out</b>.</p>
<p>Result: Out, with payoffs (0, 4). The same tree with one different number gives a completely different prediction.</p></div>

<h3>A longer example: the centipede game</h3>
<div class="derive"><h4>Four moves</h4>
<p>Two players take turns. A pot of money grows each turn. At each turn, a player can <b>Take</b> (end the game and keep the bigger share) or <b>Pass</b> (let the pot grow, giving the turn to the other player).</p>
<table class="tbl small"><tr><th>Turn</th><th>Mover</th><th>If Take: (P1, P2)</th></tr>
<tr><td>1</td><td>P1</td><td>(2, 0)</td></tr>
<tr><td>2</td><td>P2</td><td>(1, 3)</td></tr>
<tr><td>3</td><td>P1</td><td>(4, 2)</td></tr>
<tr><td>4</td><td>P2</td><td>(3, 5); if P2 passes instead, (6, 4)</td></tr></table>
<p><b>Turn 4:</b> P2 compares Take (5) with Pass (4). Takes.</p>
<p><b>Turn 3:</b> P1 knows P2 will take at turn 4 (P1 would get 3). Take now gives 4. 4 &gt; 3, so P1 takes.</p>
<p><b>Turn 2:</b> P2 knows P1 will take at turn 3 (P2 would get 2). Take now gives 3 &gt; 2. Takes.</p>
<p><b>Turn 1:</b> P1 knows P2 will take at turn 2 (P1 would get 1). Take now gives 2 &gt; 1. Takes.</p>
<p>Backward induction says P1 takes immediately: (2, 0). But if both had passed to the end, they would get (6, 4), better for both! In experiments, real people usually pass for a few turns. This shows that backward induction requires players to trust that everyone will reason perfectly all the way to the end.</p></div>

<h3>Why backward induction works</h3>
<p>Backward induction only needs each player to be rational at the moment they move, and to believe the later players will be rational too. In games with perfect information, it always gives an answer (as long as there are no ties). A famous result called <b>Zermelo's theorem</b> (1913) uses this idea to show that in chess, either White can force a win, Black can force a win, or both can force at least a draw. We just do not know which, because the chess tree is far too big to solve.</p>

<p>Press <b>Next step</b> in the tree to watch backward induction work. Then change the payoffs. What if fighting gave the Incumbent 3?</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Backward induction: solve the last decisions first, then work back to the start.</li>
<li>At each node, the moving player picks the action with their highest payoff.</li>
<li>Entry game: Incumbent accommodates (2 &gt; 1), so the Entrant enters (2 &gt; 0).</li>
<li>Changing one payoff can change the whole prediction.</li></ul></div>`;

LECTURES.m6l3 = R`
<h3>Two equilibria, but only one makes sense</h3>
<p>Let us look for <b>Nash equilibria</b> in the entry game, using the matrix from Lesson 1:</p>
<table class="payoff"><tr><th>Entrant \ Incumbent</th><th>Accommodate if In</th><th>Fight if In</th></tr>
<tr><th>In</th><td>(<u>2</u>, <u>2</u>) ★</td><td>(−1, 1)</td></tr>
<tr><th>Out</th><td>(0, 4)</td><td>(<u>0</u>, <u>4</u>) ★</td></tr></table>
<div class="derive"><h4>Finding the equilibria with underlining</h4>
<p><b>Entrant</b> (first numbers, per column): against Accommodate, In (2) beats Out (0). Against Fight, Out (0) beats In (−1).</p>
<p><b>Incumbent</b> (second numbers, per row): against In, Accommodate (2) beats Fight (1). Against Out, both give 4, a tie, so both are underlined.</p>
<p>Two cells have both numbers underlined: <b>(In, Accommodate)</b> and <b>(Out, Fight)</b>.</p></div>
<table class="tbl"><tr><th>Equilibrium</th><th>Why no one deviates alone</th><th>Believable?</th></tr>
<tr><td>(In, Accommodate)</td><td>Each is a best response to the other</td><td>Yes</td></tr>
<tr><td>(Out, Fight)</td><td>The Entrant fears a fight, so stays out. The Incumbent's plan never has to be carried out, so it costs nothing</td><td><b>No: the threat is empty</b></td></tr></table>

<h3>Empty threats</h3>
<p>In (Out, Fight), the Incumbent is saying: "If you come in, I will fight you!" But think about what happens if the Entrant comes in anyway. At that moment, the Incumbent compares Fight (1) with Accommodate (2). Fighting hurts the Incumbent too. A rational Incumbent would accommodate.</p>
<p>So the threat is <b>not credible</b>: it is not believable, because the Incumbent would not actually carry it out. A smart Entrant ignores it and enters.</p>
<p>It is like a parent saying "If you don't eat your vegetables, we will cancel the family vacation!" The child knows the parents want the vacation too, so the threat is not believable.</p>

<h3>Subgame perfect equilibrium</h3>
<p>To remove equilibria built on empty threats, the economist Reinhard Selten created a stronger idea.</p>
<p>A <b>subgame</b> is any part of the tree that starts at a single decision node and includes everything after it. The whole game is also a subgame.</p>
<p>A <b>subgame perfect equilibrium (SPE)</b> is a strategy profile that is a Nash equilibrium in <b>every subgame</b>, including the parts of the tree that are never reached when players follow their plans.</p>
<div class="derive"><h4>Checking the two equilibria</h4>
<p>The entry game has two subgames: the whole game, and the small subgame starting at the Incumbent's node (after In).</p>
<p><b>(Out, Fight):</b> in the small subgame, the Incumbent's plan is Fight, giving 1. But Accommodate gives 2. So Fight is not a best response there. ✗ Not subgame perfect.</p>
<p><b>(In, Accommodate):</b> in the small subgame, Accommodate (2) is best ✓. In the whole game, In (2) beats Out (0) ✓. Subgame perfect.</p></div>
<p class="tip">In games with perfect information, <b>backward induction finds exactly the subgame perfect equilibria</b>. That is why backward induction gave us (In, Accommodate) in the last lesson. Selten shared the 1994 Nobel Prize with Nash for this idea.</p>

<h3>How to make a threat believable: commitment</h3>
<p>The Incumbent would love to scare the Entrant away (keeping 4 instead of 2). To do that, it must make fighting <b>actually</b> its best response after entry. This is called <b>commitment</b>: changing your own future payoffs, or removing your own options, so that your threat becomes believable.</p>
<div class="derive"><h4>Examples of commitment</h4>
<ul><li><b>Building extra capacity:</b> the Incumbent builds a big factory in advance. If entry happens, using all that capacity to flood the market and cut prices is now cheap, so fighting pays. Suppose this makes Fight give the Incumbent 3 instead of 1. Then (from Lesson 2) the Entrant stays out.</li>
<li><b>Price-matching promises:</b> "We match any competitor's price." This commits the store to fight a price cut.</li>
<li><b>Contracts and penalties:</b> signing a contract that makes backing down costly.</li>
<li><b>Burning bridges:</b> the general who burned his own ships so his army could not retreat. Fighting became the only option, and the enemy knew it.</li></ul></div>
<p>The surprising lesson: <b>having fewer options can make you stronger</b>, because it makes your threats believable.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>The entry game has two Nash equilibria, but (Out, Fight) relies on an empty threat.</li>
<li>A credible threat is one the player would really carry out when the time comes.</li>
<li>Subgame perfect equilibrium = Nash equilibrium in every subgame; backward induction finds it.</li>
<li>Commitment (removing options or changing payoffs in advance) can make threats credible.</li></ul></div>`;

LECTURES.m6l4 = R`
<h3>The game</h3>
<p>Two players must split ₱100.</p>
<ol><li>The <b>Proposer</b> offers an amount $x$ to the <b>Responder</b>, and keeps the rest, $100 - x$.</li>
<li>The <b>Responder</b> either <b>accepts</b> (both get the proposed amounts) or <b>rejects</b> (both get nothing).</li></ol>
<p>It is called the <b>ultimatum game</b> because the offer is "take it or leave it". There is no bargaining.</p>

<h3>Solving with backward induction</h3>
<div class="derive"><h4>Step 1: the Responder (last mover)</h4>
<p>The Responder has been offered $x$. Accepting gives $x$; rejecting gives 0. If $x$ is more than 0, accepting is better. Even ₱1 is better than nothing. So the Responder <b>accepts any positive offer</b>.</p></div>
<div class="derive"><h4>Step 2: the Proposer (first mover)</h4>
<p>The Proposer knows the Responder will accept anything positive. So the Proposer offers the <b>smallest possible amount</b>, like ₱1, and keeps ₱99.</p></div>
<p>The subgame perfect equilibrium is:</p>
$$x^* = \varepsilon,\qquad (u_P,u_R) = (100-\varepsilon,\ \varepsilon)$$
<p>Here $\varepsilon$ (the Greek letter epsilon) means "a very small amount", like ₱1 or even 1 centavo. $u_P$ is the Proposer's payoff and $u_R$ is the Responder's. So the theory predicts: the Proposer takes almost everything.</p>

<h3>What real people do</h3>
<p>Researchers have played this game with thousands of people in dozens of countries, often with real money. The results are very different from the prediction:</p>
<table class="tbl"><tr><th></th><th>Theory (SPE)</th><th>Typical real result</th></tr>
<tr><td>Offer</td><td>≈ 0%</td><td>40–50% of the money</td></tr>
<tr><td>Low offers (below about 20%)</td><td>Accepted</td><td>Often rejected</td></tr></table>
<p>People reject unfair offers, even though rejecting means getting <b>nothing</b>. They would rather lose ₱20 than let the Proposer get away with ₱80. And Proposers, expecting this, make generous offers.</p>

<h3>Is the theory wrong?</h3>
<p>Not exactly. The <b>logic</b> of backward induction is correct. What is wrong is the assumption that people care <b>only</b> about money. Real people also care about <b>fairness</b> and are willing to pay to punish unfair behaviour.</p>
<div class="derive"><h4>Putting fairness into the payoff</h4>
<p>Suppose the Responder feels bad when the split is unequal. We can write their payoff as money minus a penalty for unfairness:</p>
$$u_R = x - \alpha \cdot \max(0,\ (100 - x) - x)$$
<table class="tbl small"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$x$</td><td>The money the Responder gets</td></tr>
<tr><td>$(100-x) - x$</td><td>How much more the Proposer gets than the Responder</td></tr>
<tr><td>$\max(0, \dots)$</td><td>Only count it if the Proposer gets more (if it is negative, use 0)</td></tr>
<tr><td>$\alpha$</td><td>"alpha": how much the Responder dislikes unfairness. 0 means not at all</td></tr></table>
<p><b>Example:</b> with $\alpha = 0.5$ and an offer of $x = 20$: the gap is 80 − 20 = 60. So $u_R = 20 - 0.5 \times 60 = 20 - 30 = -10$. Rejecting gives 0, which is better than −10. So the Responder <b>rejects</b>!</p>
<p>With an offer of $x = 40$: gap = 60 − 40 = 20. $u_R = 40 - 0.5 \times 20 = 30$. That beats 0, so the Responder accepts.</p>
<p>Where is the cut-off? The Responder accepts when $x - 0.5(100 - 2x) \ge 0$, that is, $x - 50 + x \ge 0$, so $2x \ge 50$, so $x \ge 25$. A Proposer who knows this offers ₱25. With fairness in the payoff, backward induction predicts real behaviour much better.</p></div>

<h3>The big lesson</h3>
<p class="tip">Game theory predictions are only as good as the payoffs. If people care about fairness, reputation or other people, that must be part of the payoff function. A "wrong" prediction often means a missing ingredient in the payoffs, not wrong logic.</p>
<p>This idea started the field of <b>behavioural game theory</b>, which combines game theory with psychology and experiments.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Ultimatum game: the Proposer offers a split; the Responder accepts or both get nothing.</li>
<li>Backward induction (money only): offer the smallest amount; the Responder accepts.</li>
<li>Real people offer 40–50% and reject offers below about 20%.</li>
<li>Adding fairness to the payoff makes the theory match real behaviour.</li></ul></div>`;
