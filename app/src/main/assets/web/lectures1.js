/* Game Theory Steps — full lectures, part 1 (Level 1: modules 1–3).
   Each lecture replaces the short lesson body (see course.js). Written for a high school reader:
   simple words, every symbol explained, every formula worked out with numbers.
   Math uses KaTeX: $...$ inline, $$...$$ display. */
var LECTURES = window.LECTURES || {};
window.LECTURES = LECTURES;

/* ============================== MODULE 1: FOUNDATIONS ============================== */

LECTURES.m1l1 = R`
<h3>The big idea</h3>
<p>Imagine you are choosing what to do, but your result also depends on what <b>other people</b> choose. That is a <b>game</b>. It does not have to be fun or have a winner. A game is simply any situation where people's choices affect each other.</p>
<p>Some examples from daily life:</p>
<ul><li>Two coffee shops on the same street deciding their prices.</li>
<li>Students deciding whether to study hard when grades are curved.</li>
<li>Drivers choosing a route when everyone else is also choosing a route.</li>
<li>Two countries deciding whether to build more weapons.</li></ul>
<p><b>Game theory</b> is the study of how people make choices in these situations. It helps us predict what people will do and explains why groups sometimes end up worse off than they could be.</p>
<p>A situation where only you matter is <b>not</b> a game. Choosing your own breakfast alone is just a decision. It becomes a game when someone else's choice changes your result, for example when you and a housemate are fighting over the last egg.</p>

<h3>The four ingredients of every game</h3>
<p>To study any game, write down four things. Think of them like the ingredients of a recipe.</p>
<table class="tbl"><tr><th>Ingredient</th><th>Question it answers</th><th>Example: two coffee shops</th></tr>
<tr><td><b>Players</b></td><td>Who is deciding?</td><td>Shop A and Shop B</td></tr>
<tr><td><b>Strategies</b></td><td>What can each player choose?</td><td>Charge ₱120 or ₱150 per cup</td></tr>
<tr><td><b>Payoffs</b></td><td>What does each player get from each combination of choices?</td><td>Daily profit in pesos</td></tr>
<tr><td><b>Information</b></td><td>What does each player know when choosing?</td><td>Do they see the other's price first, or choose at the same time?</td></tr></table>
<p>A <b>payoff</b> is a number that shows how good an outcome is for a player. A bigger number means a better outcome. It can be money, points, years, or just a ranking.</p>

<h3>Writing a game with symbols</h3>
<p>Mathematicians like short ways to write things. A game is often written like this:</p>
$$G = (N,\ \{S_i\}_{i\in N},\ \{u_i\}_{i\in N})$$
<p>Do not be scared by the symbols. Here is what each one means:</p>
<table class="tbl"><tr><th>Symbol</th><th>Read it as</th><th>Meaning</th><th>In the coffee example</th></tr>
<tr><td>$G$</td><td>"the game"</td><td>The whole game, as one package</td><td>The coffee price game</td></tr>
<tr><td>$N$</td><td>"the set of players"</td><td>The list of everyone who decides</td><td>$N = \{A, B\}$</td></tr>
<tr><td>$i$</td><td>"player i"</td><td>Any one player. $i$ is just a label, like a blank to fill in</td><td>$i$ can be A or B</td></tr>
<tr><td>$S_i$</td><td>"S sub i"</td><td>The list of strategies player $i$ can choose from</td><td>$S_A = \{120, 150\}$</td></tr>
<tr><td>$u_i$</td><td>"u sub i"</td><td>Player $i$'s <b>payoff function</b>: a rule that gives $i$'s payoff for every combination of choices</td><td>$u_A$ gives Shop A's profit</td></tr>
<tr><td>$i \in N$</td><td>"i in N"</td><td>"for every player in the list"</td><td>for A and for B</td></tr></table>
<p>So the formula just says: <i>a game is a list of players, a list of choices for each player, and a payoff rule for each player.</i> That is the same as the four ingredients (the information part is shown by how we draw the game, which we learn later).</p>

<h3>Strategy profiles</h3>
<p>A <b>strategy profile</b> is one choice for every player, put together. We write it as</p>
$$s = (s_1, s_2, \dots, s_n)$$
<p>where $s_1$ is player 1's choice, $s_2$ is player 2's choice, and so on up to the last player, player $n$. The dots "$\dots$" just mean "and so on".</p>
<p>In the coffee game there are 2 × 2 = 4 profiles: (120, 120), (120, 150), (150, 120) and (150, 150). Then $u_A(120, 150)$ means "Shop A's profit when A charges ₱120 and B charges ₱150".</p>
<div class="derive"><h4>Counting profiles</h4>
<p>Multiply the number of choices of each player. Two players with 2 choices each: 2 × 2 = 4 profiles. Three players with 3 choices each: 3 × 3 × 3 = 27 profiles. This is why games with many players get complicated quickly.</p></div>

<h3>Why study games?</h3>
<ul><li><b>Prediction:</b> what will people or firms most likely do?</li>
<li><b>Explanation:</b> why do price wars, traffic jams and overfishing happen, even when nobody wants them?</li>
<li><b>Design:</b> how can we set rules (prices, laws, auctions, grading systems) so that people's choices lead to good results?</li></ul>

<p class="tip">Slow-pace tip: whenever you meet a new situation, first write down the four ingredients. That alone often reveals the answer.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A game is any situation where your result depends on other people's choices.</li>
<li>Every game has players, strategies, payoffs and information.</li>
<li>$G=(N,\{S_i\},\{u_i\})$ is just a short way to write the players, their choices and their payoffs.</li>
<li>A strategy profile is one choice for every player.</li></ul></div>`;

LECTURES.m1l2 = R`
<h3>A table that shows the whole game</h3>
<p>When two players each have only a few choices, we can show the whole game in one table called a <b>payoff matrix</b>. "Matrix" is just a math word for a table of numbers.</p>
<ul><li>One player picks a <b>row</b>. We call this player the <b>row player</b>.</li>
<li>The other player picks a <b>column</b>. We call this player the <b>column player</b>.</li>
<li>Where the row and column meet is a <b>cell</b>. The cell shows two numbers: <b>(row player's payoff, column player's payoff)</b>.</li></ul>
<p class="tip">Remember the order: the <b>row</b> player's payoff always comes <b>first</b>. A simple way to remember: "rows before columns", like reading left to right.</p>

<h3>The coffee shop game</h3>
<p>Shop A is the row player and Shop B is the column player. Each charges ₱120 or ₱150 per cup. The numbers are daily profits in thousands of pesos.</p>
<table class="payoff"><tr><th></th><th>B: ₱120</th><th>B: ₱150</th></tr>
<tr><th>A: ₱120</th><td>(6, 6)</td><td>(9, 3)</td></tr>
<tr><th>A: ₱150</th><td>(3, 9)</td><td>(8, 8)</td></tr></table>
<p>How to read each cell:</p>
<table class="tbl small"><tr><th>Cell</th><th>What happened</th><th>Shop A gets</th><th>Shop B gets</th></tr>
<tr><td>(6, 6)</td><td>Both charge ₱120</td><td>₱6,000</td><td>₱6,000</td></tr>
<tr><td>(9, 3)</td><td>A charges ₱120, B charges ₱150</td><td>₱9,000 (A is cheaper and wins most customers)</td><td>₱3,000</td></tr>
<tr><td>(3, 9)</td><td>A charges ₱150, B charges ₱120</td><td>₱3,000</td><td>₱9,000</td></tr>
<tr><td>(8, 8)</td><td>Both charge ₱150</td><td>₱8,000</td><td>₱8,000</td></tr></table>

<div class="derive"><h4>Where do 6, 9, 3 and 8 come from?</h4>
<p>A payoff is never just a number someone made up. It is the result of a calculation. Here the payoff is daily profit:</p>
$$\text{profit} = (\text{price} - \text{cost}) \times \text{customers}$$
<p>In words: for each cup, the shop keeps the price minus what the cup cost to make. Then multiply by how many cups it sells.</p>
<p><b>Step 1: money kept per cup (the margin).</b> Each cup costs the shop ₱100 (beans, milk, cup, staff time). At ₱120 the shop keeps 120 − 100 = ₱20 per cup. At ₱150 it keeps 150 − 100 = ₱50 per cup.</p>
<p><b>Step 2: customers.</b> Estimate how many customers each shop gets in each situation:</p>
<table class="tbl small"><tr><th>Situation</th><th>Shop A</th><th>Shop B</th><th>Why</th></tr>
<tr><td>Both ₱120</td><td>300</td><td>300</td><td>Same price: they split the market</td></tr>
<tr><td>Both ₱150</td><td>160</td><td>160</td><td>Higher price: fewer people buy coffee</td></tr>
<tr><td>A ₱120, B ₱150</td><td>450</td><td>60</td><td>Most customers walk to the cheaper shop</td></tr></table>
<p><b>Step 3: multiply.</b></p>
<table class="tbl small"><tr><th>Cell</th><th>Shop A</th><th>Shop B</th></tr>
<tr><td>₱120 / ₱120</td><td>20 × 300 = 6,000</td><td>20 × 300 = 6,000</td></tr>
<tr><td>₱120 / ₱150</td><td>20 × 450 = <b>9,000</b></td><td>50 × 60 = <b>3,000</b></td></tr>
<tr><td>₱150 / ₱120</td><td>50 × 60 = 3,000</td><td>20 × 450 = 9,000</td></tr>
<tr><td>₱150 / ₱150</td><td>50 × 160 = 8,000</td><td>50 × 160 = 8,000</td></tr></table>
<p>Written in thousands, that is exactly the matrix above. The <b>9</b> is the shop that undercuts and wins most customers. The <b>3</b> is the shop left with the high price and few buyers.</p></div>
<p class="tip">The customer numbers here are an illustrative assumption. In a real study they come from sales records, a customer survey ("would you switch shops for ₱30?") or a demand model. The <b>Payoff builder</b> in the next lesson lets you change every assumption.</p>

<h3>The general form</h3>
<p>Any 2×2 game (2 rows, 2 columns) can be written with letters instead of numbers:</p>
<table class="payoff"><tr><th></th><th>Left</th><th>Right</th></tr>
<tr><th>Top</th><td>$(a_{11}, b_{11})$</td><td>$(a_{12}, b_{12})$</td></tr>
<tr><th>Bottom</th><td>$(a_{21}, b_{21})$</td><td>$(a_{22}, b_{22})$</td></tr></table>
<p>The letter $a$ is the row player's payoff, and $b$ is the column player's payoff. The two small numbers tell you the position: the first is the <b>row</b>, the second is the <b>column</b>. So $a_{12}$ means "row player's payoff in row 1, column 2". In the coffee game, $a_{12} = 9$ and $b_{12} = 3$.</p>

<h3>When do we use a matrix?</h3>
<ul><li>When players choose <b>at the same time</b> (or without seeing each other's choice). This is called a <b>simultaneous</b> game.</li>
<li>When each player has only a <b>few</b> choices, so the table fits on a page.</li></ul>
<p>If players move one after another (like chess), we use a <b>game tree</b> instead. You will learn trees in Module 6.</p>

<p>Try the explorer below. Change any number and watch which cells are highlighted. We will learn what the highlights mean in Module 3. Tap <b>ⓘ Where do these numbers come from?</b> under any table for its derivation.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A payoff matrix shows every combination of choices and what each player gets.</li>
<li>Each cell is (row player's payoff, column player's payoff).</li>
<li>Payoffs come from a calculation, such as profit = (price − cost) × customers.</li>
<li>$a_{jk}$ means the row player's payoff in row $j$, column $k$.</li></ul></div>`;

LECTURES.m1l2b = R`
<h3>Why payoffs matter so much</h3>
<p>Every answer in game theory depends on the payoffs. If the numbers are wrong, the prediction is wrong. So before solving any game, ask: <b>where does each number come from?</b></p>
<p>Every payoff answers one question: <b>how good is this outcome for this player?</b> There are four common ways to measure that.</p>
<table class="tbl"><tr><th>Type of payoff</th><th>How you get the number</th><th>Example in this course</th></tr>
<tr><td>💰 Money</td><td>Calculate it: profit = (price − cost) × quantity</td><td>Pricing game, Cournot, resorts</td></tr>
<tr><td>📦 Physical outcomes</td><td>Count or measure: years, kilograms, passengers, minutes</td><td>Prisoner's Dilemma, Stag Hunt</td></tr>
<tr><td>🎯 Probabilities</td><td>Estimate from data: successes ÷ attempts</td><td>Penalty kicks</td></tr>
<tr><td>⭐ Rankings</td><td>Rank the outcomes: best = highest number</td><td>Battle of the Sexes, Chicken</td></tr></table>

<div class="derive"><h4>Example 1 (money): two Boracay resorts</h4>
<p>Two resorts, each with 100 rooms, choose a room rate of ₱3,500 or ₱5,000 per night. Each occupied room costs the resort ₱1,500 (cleaning, breakfast, power, booking commission).</p>
<p><b>Step 1: margin per room.</b> At ₱3,500: 3,500 − 1,500 = ₱2,000. At ₱5,000: 5,000 − 1,500 = ₱3,500.</p>
<p><b>Step 2: rooms sold</b> (estimated) and <b>Step 3: multiply</b>:</p>
<table class="tbl small"><tr><th>Situation</th><th>Rooms sold</th><th>Profit per night</th></tr>
<tr><td>Both ₱3,500</td><td>70 each</td><td>2,000 × 70 = ₱140,000 each</td></tr>
<tr><td>Both ₱5,000</td><td>45 each</td><td>3,500 × 45 = ₱157,500 each</td></tr>
<tr><td>One at ₱3,500, one at ₱5,000</td><td>90 and 25</td><td>2,000 × 90 = ₱180,000 and 3,500 × 25 = ₱87,500</td></tr></table>
<table class="payoff"><tr><th>₱ thousand</th><th>B: ₱3,500</th><th>B: ₱5,000</th></tr>
<tr><th>A: ₱3,500</th><td>(140, 140)</td><td>(180, 87.5)</td></tr>
<tr><th>A: ₱5,000</th><td>(87.5, 180)</td><td>(157.5, 157.5)</td></tr></table>
<p>Because 180 &gt; 157.5 &gt; 140 &gt; 87.5, this is a <b>price war</b> (a Prisoner's Dilemma, Module 2): both resorts cut to ₱3,500 and earn 140 instead of 157.5.</p></div>

<div class="derive"><h4>Example 2 (physical outcomes): two tricycle drivers</h4>
<p>Two drivers choose where to wait. The market terminal has about 60 passengers per hour. The school gate has about 40. If both wait at the same place, they share the passengers equally: 60 ÷ 2 = 30 at the market, 40 ÷ 2 = 20 at the school.</p>
<table class="payoff"><tr><th>passengers/hour</th><th>Driver 2: Market</th><th>Driver 2: School</th></tr>
<tr><th>Driver 1: Market</th><td>(30, 30)</td><td>(60, 40)</td></tr>
<tr><th>Driver 1: School</th><td>(40, 60)</td><td>(20, 20)</td></tr></table>
<p>The drivers do best by <b>splitting up</b>. If each passenger pays ₱15, multiply every number by 15 to get pesos per hour. The best choices do not change, because every number grows by the same factor.</p></div>

<div class="derive"><h4>Example 3 (probabilities): penalty kicks from data</h4>
<p>A probability is "how often something happens out of the times it was tried". Suppose a league recorded 200 kicks in each situation. Divide goals by attempts:</p>
$$\text{probability} = \frac{\text{number of goals}}{\text{number of kicks}}$$
<table class="tbl small"><tr><th>Kick / Dive</th><th>Goals</th><th>Probability of a goal</th></tr>
<tr><td>Left / Left</td><td>120 of 200</td><td>120 ÷ 200 = 0.60</td></tr>
<tr><td>Left / Right</td><td>190 of 200</td><td>190 ÷ 200 = 0.95</td></tr>
<tr><td>Right / Left</td><td>180 of 200</td><td>180 ÷ 200 = 0.90</td></tr>
<tr><td>Right / Right</td><td>140 of 200</td><td>140 ÷ 200 = 0.70</td></tr></table>
<p>These are the numbers used in Module 4. The goalie's payoff is 1 minus the goal probability. For example, in Left/Left the goalie's payoff is 1 − 0.60 = 0.40.</p></div>

<div class="derive"><h4>Example 4 (rankings): where to eat</h4>
<p>Two friends want to eat together, but one prefers Jollibee and the other Mang Inasal. They cannot measure happiness in pesos, so each simply <b>ranks</b> the outcomes: together at my favourite = <b>2</b>, together at the other's favourite = <b>1</b>, apart = <b>0</b>. These numbers only show the <b>order</b> of what they like. This is the Battle of the Sexes in Module 3.</p></div>

<h3>Five rules for using payoff numbers</h3>
<ol><li><b>For finding the best choices (dominance and pure equilibria), only the order matters.</b> Replace 9, 8, 6, 3 by 100, 50, 10, 1 and the answers stay the same, because the order of the numbers is the same.</li>
<li><b>For mixing and averages, the sizes matter.</b> When players randomize (Module 4), the size of each number changes the answer. In the restaurant game, changing the top payoff from 2 to 3 keeps the same pure equilibria but changes the mixed one (q* moves from 1/3 to 1/4).</li>
<li><b>Changing units changes nothing strategic.</b> Pesos or thousands of pesos, hours or minutes: multiplying all of a player's payoffs by the same positive number, or adding the same amount to all of them, gives the same predictions.</li>
<li><b>Include everything the player cares about.</b> A shop also cares about rent, risk or reputation. Leave something important out and the prediction can be wrong.</li>
<li><b>Say where each number comes from:</b> data, a formula or an assumption. Then test what happens if the assumption changes. This is exactly what reviewers ask in a research paper.</li></ol>
<div class="derive"><h4>Why rule 3 works, with numbers</h4>
<p>In the coffee game, Shop A prefers 9 over 8. In pesos that is 9,000 over 8,000. If we add 5 to every payoff, A compares 14 with 13. In every case the bigger number stays bigger, so A's best choice does not change. The formula for this "safe change" is:</p>
$$u_i' = k \cdot u_i + c,\quad k > 0$$
<p>Here $u_i$ is the old payoff, $u_i'$ (read "u i prime") is the new payoff, $k$ is any positive number you multiply by, and $c$ is any number you add. Example: changing thousands of pesos into pesos is $k = 1000$, $c = 0$.</p></div>

<p>Use the <b>Payoff builder</b> below. Pick an example, change the cost, prices or customer numbers, and watch the calculation, the matrix and the game type update. Try the "loyal customers" example: when few customers switch, undercutting stops paying and the price war disappears.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Payoffs can be money, physical amounts, probabilities or rankings.</li>
<li>Money payoffs usually come from (price − cost) × quantity.</li>
<li>For best choices only the order of payoffs matters; for mixing, their sizes matter too.</li>
<li>Always explain where every number comes from.</li></ul></div>`;

LECTURES.m1l3 = R`
<h3>What does "rational" mean?</h3>
<p>In everyday language, "rational" means "sensible". In game theory it has a precise meaning: <b>a rational player always picks the choice that gives them the highest payoff, based on what they expect the others to do.</b></p>
<p>Rational does not mean selfish. If you care about your friend, your friend's happiness is part of your payoff. Rational only means you choose what is best <b>for you, given what you care about</b>.</p>

<h3>The formula for a rational choice</h3>
$$s_i^{*} \in \arg\max_{s_i \in S_i}\ u_i(s_i, s_{-i})$$
<p>This looks hard, but read it piece by piece:</p>
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$s_i$</td><td>A choice (strategy) of player $i$</td></tr>
<tr><td>$S_i$</td><td>All the choices player $i$ could make</td></tr>
<tr><td>$s_i \in S_i$</td><td>"$s_i$ is one of the choices in $S_i$"</td></tr>
<tr><td>$s_{-i}$</td><td>The choices of <b>everyone except</b> player $i$. The minus sign means "without $i$"</td></tr>
<tr><td>$u_i(s_i, s_{-i})$</td><td>Player $i$'s payoff when $i$ chooses $s_i$ and the others choose $s_{-i}$</td></tr>
<tr><td>$\max$</td><td>"the biggest value"</td></tr>
<tr><td>$\arg\max$</td><td>"the <b>choice</b> that gives the biggest value". (max gives the best payoff; arg max gives the choice that produces it)</td></tr>
<tr><td>$s_i^{*}$</td><td>The star means "the best one"</td></tr></table>
<p>So the whole line says: <i>player $i$'s best choice is the one that gives the highest payoff, given what the others are doing.</i></p>

<div class="derive"><h4>Example: max vs. arg max</h4>
<p>Shop B charges ₱150. Shop A compares its two options from the coffee matrix:</p>
<ul><li>A charges ₱120 → payoff 9</li><li>A charges ₱150 → payoff 8</li></ul>
<p>The <b>max</b> is 9 (the best payoff). The <b>arg max</b> is ₱120 (the choice that gives it). So $s_A^{*} = 120$ when B charges 150.</p>
<p>Why "$\in$" and not "$=$"? Sometimes two choices tie for the best payoff. Then arg max is a <b>set</b> of choices, and the best choice is any one of them.</p></div>

<h3>The notation $s_{-i}$</h3>
<p>You will see $s_{-i}$ everywhere in game theory, so get comfortable with it. If there are three players and we look at player 2, then $s_{-2} = (s_1, s_3)$: the choices of players 1 and 3. A full profile can then be written as $(s_i, s_{-i})$: "my choice, and everyone else's choices".</p>

<h3>Common knowledge of rationality</h3>
<p>Game theory also assumes something stronger: <b>common knowledge of rationality</b>. That means:</p>
<ol><li>Everyone is rational.</li>
<li>Everyone <b>knows</b> that everyone is rational.</li>
<li>Everyone knows that everyone knows that everyone is rational.</li>
<li>…and so on, forever.</li></ol>
<p>Why do we need this? Because good decisions in a game require <b>thinking about what others think</b>. If I know you are rational, I can predict you will never make an obviously bad choice. If you know that I know that, you can predict my prediction, and so on.</p>
<div class="derive"><h4>Example: guessing game</h4>
<p>Everyone in a class writes a number from 0 to 100. The winner is the person closest to <b>2/3 of the class average</b>.</p>
<ul><li>Level 0: someone picks randomly. The average might be 50.</li>
<li>Level 1: "If others pick around 50, I should pick 2/3 × 50 ≈ 33."</li>
<li>Level 2: "But if others think like that, they pick 33, so I pick 2/3 × 33 ≈ 22."</li>
<li>Keep going: 15, 10, 7, ... With full common knowledge of rationality, everyone picks <b>0</b>.</li></ul>
<p>In real classrooms, the winning number is usually around 20 to 35. People think only a few levels deep. This shows both the power and the limit of the rationality assumption.</p></div>

<h3>Is the assumption realistic?</h3>
<p>Not always. Real people get tired, make mistakes, care about fairness, and sometimes do not think ahead. A branch called <b>behavioural game theory</b> studies how real people differ from the theory. Still, the rational model is very useful. It gives a clear <b>benchmark</b>: a "what would happen if everyone thought carefully" answer that we can compare with real behaviour.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Rational = choosing the option with the highest payoff, given what others do.</li>
<li>$\arg\max$ gives the <b>choice</b> with the highest payoff; $\max$ gives the payoff itself.</li>
<li>$s_{-i}$ means "the choices of everyone except player $i$".</li>
<li>Common knowledge of rationality lets players reason about each other's reasoning.</li></ul></div>`;

LECTURES.m1l4 = R`
<h3>Why sort games into types?</h3>
<p>A doctor first figures out what kind of illness a patient has, then picks the right medicine. Game theory works the same way. First decide what <b>kind</b> of game you have. Then use the right tool to solve it.</p>
<p>Games are sorted along five questions:</p>
<table class="tbl"><tr><th>Question</th><th>Type 1</th><th>Type 2</th><th>Main tool</th></tr>
<tr><td>Do players move at the same time?</td><td>Simultaneous</td><td>Sequential (one after another)</td><td>Matrix vs. game tree</td></tr>
<tr><td>Does one player's gain equal the other's loss?</td><td>Zero-sum</td><td>Non-zero-sum</td><td>Minimax vs. Nash equilibrium</td></tr>
<tr><td>Can players make binding agreements?</td><td>Non-cooperative</td><td>Cooperative</td><td>Equilibrium vs. core / Shapley value</td></tr>
<tr><td>Does everyone know all the payoffs?</td><td>Complete information</td><td>Incomplete information</td><td>Nash vs. Bayesian equilibrium</td></tr>
<tr><td>Is the game played once or many times?</td><td>One-shot</td><td>Repeated</td><td>Static vs. repeated-game analysis</td></tr></table>

<h3>1. Simultaneous or sequential</h3>
<p>In a <b>simultaneous</b> game, players choose without seeing each other's choice, like rock-paper-scissors or sealed bids. They do not have to move at exactly the same second. What matters is that nobody sees the other's choice first. We draw these as a <b>matrix</b>.</p>
<p>In a <b>sequential</b> game, players take turns and can see earlier moves, like chess or a company deciding to enter a market after seeing a rival's price. We draw these as a <b>tree</b> (Module 6).</p>

<h3>2. Zero-sum or non-zero-sum</h3>
<p>In a <b>zero-sum</b> game, what one player wins, the other loses. The payoffs always add up to zero:</p>
$$\sum_i u_i(s) = 0 \quad \text{for every profile } s$$
<p>How to read this: $\sum$ (the Greek letter sigma) means "add up". $\sum_i u_i(s)$ means "add the payoffs of all players in outcome $s$". The formula says this total is always zero.</p>
<div class="derive"><h4>Check it with numbers</h4>
<p>In Matching Pennies (Module 4), one player wins ₱1 and the other loses ₱1. Total: 1 + (−1) = 0 in every cell. Zero-sum.</p>
<p>In the coffee game, the cell (8, 8) adds to 16 but (6, 6) adds to 12. The total changes, so it is <b>non-zero-sum</b>. Both shops can do better or worse together.</p></div>
<p>Most real business, tourism and policy situations are non-zero-sum. Both sides can gain, for example two destinations marketing a region together, or both can lose, as in a price war. That is exactly where cooperation becomes interesting.</p>

<h3>3. Non-cooperative or cooperative</h3>
<p>In a <b>non-cooperative</b> game, players cannot sign promises that are enforced. Each does what is best for themselves. Most of this course is about these games.</p>
<p>In a <b>cooperative</b> game, players can form groups (called <b>coalitions</b>) and make binding agreements, like companies signing a contract. The question then becomes: how should the group share what it earns together? (Module 11.)</p>

<h3>4. Complete or incomplete information</h3>
<p>With <b>complete information</b>, everyone knows everyone's payoffs. With <b>incomplete information</b>, some players have private information. For example, a seller knows whether a used car is good, but the buyer does not. Module 9 shows how to handle this using probabilities.</p>

<h3>5. One-shot or repeated</h3>
<p>A <b>one-shot</b> game is played once, like bargaining with a vendor you will never see again. A <b>repeated</b> game is played many times with the same people, like neighbouring stores competing every day. Repetition changes everything: if you cheat today, the other player can punish you tomorrow. Module 8 shows how this makes cooperation possible.</p>

<div class="derive"><h4>Practice: classify these</h4>
<table class="tbl small"><tr><th>Situation</th><th>Type</th></tr>
<tr><td>Rock-paper-scissors</td><td>Simultaneous, zero-sum, one-shot</td></tr>
<tr><td>Chess</td><td>Sequential, zero-sum, complete information</td></tr>
<tr><td>Two jeepney operators setting fares every month</td><td>Simultaneous, non-zero-sum, repeated</td></tr>
<tr><td>Bidding on a house when you do not know others' budgets</td><td>Simultaneous, incomplete information</td></tr>
<tr><td>Three towns sharing the cost of a road</td><td>Cooperative</td></tr></table></div>
<div class="derive"><h4>Key points</h4>
<ul><li>Sort a game by timing, sum, agreements, information and repetition.</li>
<li>Zero-sum means the payoffs always add to zero: $\sum_i u_i(s)=0$.</li>
<li>Most real situations are non-zero-sum, so both sides can gain or lose together.</li>
<li>The type of game tells you which tool to use.</li></ul></div>`;

/* ============================== MODULE 2: DOMINANCE ============================== */

LECTURES.m2l1 = R`
<h3>The easiest way to solve a game</h3>
<p>Sometimes one choice is better than another <b>no matter what</b> the other player does. Then the decision is easy: always pick the better one. This idea is called <b>dominance</b>.</p>
<p>Example: you can buy the same shirt for ₱300 at one store or ₱400 at another store next door. Whatever anyone else does, ₱300 is better. Buying at ₱300 <b>dominates</b> buying at ₱400.</p>

<h3>The formula for strict dominance</h3>
<p>Strategy $s_i$ <b>strictly dominates</b> strategy $s_i'$ if:</p>
$$u_i(s_i, s_{-i}) > u_i(s_i', s_{-i}) \quad \text{for all } s_{-i}$$
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$s_i$ and $s_i'$</td><td>Two different choices of player $i$. The mark ' (called "prime") just means "a different one"</td></tr>
<tr><td>$u_i(s_i, s_{-i})$</td><td>Player $i$'s payoff from choosing $s_i$ when the others choose $s_{-i}$</td></tr>
<tr><td>$&gt;$</td><td>"strictly greater than" (bigger, not equal)</td></tr>
<tr><td>for all $s_{-i}$</td><td>"whatever the others choose": the comparison must hold in <b>every</b> case</td></tr></table>
<p>In words: <i>$s_i$ gives a bigger payoff than $s_i'$ in every possible situation.</i></p>
<p>If one strategy dominates <b>all</b> of a player's other strategies, it is called a <b>dominant strategy</b>. A rational player always uses a dominant strategy. There is nothing to think about.</p>

<h3>How to check for dominance in a matrix</h3>
<p>For the <b>row player</b>, compare two rows, column by column. Look only at the <b>first</b> number in each cell.</p>
<p>For the <b>column player</b>, compare two columns, row by row. Look only at the <b>second</b> number in each cell.</p>
<p>If one row (or column) wins in <b>every</b> comparison, it dominates.</p>

<div class="derive"><h4>Worked example: the coffee game</h4>
<table class="payoff"><tr><th></th><th>B: ₱120</th><th>B: ₱150</th></tr>
<tr><th>A: ₱120</th><td>(<b>6</b>, 6)</td><td>(<b>9</b>, 3)</td></tr>
<tr><th>A: ₱150</th><td>(3, 9)</td><td>(8, 8)</td></tr></table>
<p><b>Shop A</b> (rows, first numbers):</p>
<ul><li>If B charges ₱120: A gets 6 with ₱120, or 3 with ₱150. Since 6 &gt; 3, ₱120 is better.</li>
<li>If B charges ₱150: A gets 9 with ₱120, or 8 with ₱150. Since 9 &gt; 8, ₱120 is better.</li></ul>
<p>₱120 wins in both cases, so <b>₱120 strictly dominates ₱150</b> for Shop A.</p>
<p><b>Shop B</b> (columns, second numbers):</p>
<ul><li>If A charges ₱120: B gets 6 with ₱120, or 3 with ₱150. 6 &gt; 3.</li>
<li>If A charges ₱150: B gets 9 with ₱120, or 8 with ₱150. 9 &gt; 8.</li></ul>
<p>So ₱120 dominates for Shop B too. <b>Prediction: both charge ₱120</b>, and each earns 6.</p></div>

<h3>A surprising result</h3>
<p>Notice something strange. Both shops would earn 8 if they both charged ₱150. That is better than 6! But each shop, thinking only about itself, picks ₱120. Each one is being sensible, yet both end up worse off. This is the famous <b>Prisoner's Dilemma</b>, the topic of the next lesson.</p>

<p class="tip">Common mistake: comparing only one column. To prove dominance, you must check <b>every</b> column (for the row player) or <b>every</b> row (for the column player). If a choice is better in some cases and worse in others, it does not dominate.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>$s_i$ strictly dominates $s_i'$ if it gives more in every possible situation.</li>
<li>A dominant strategy is best no matter what others do, so rational players always use it.</li>
<li>Row player: compare first numbers down each column. Column player: compare second numbers along each row.</li>
<li>Everyone choosing their dominant strategy can still leave everyone worse off.</li></ul></div>`;

LECTURES.m2l2 = R`
<h3>The story</h3>
<p>Two suspects are arrested for a crime. The police put them in <b>separate rooms</b>, so they cannot talk. Each suspect can either stay <b>Silent</b> (protect the partner) or <b>Confess</b> (blame the partner). The prosecutor offers each one a deal.</p>
<table class="payoff"><tr><th></th><th>Silent</th><th>Confess</th></tr>
<tr><th>Silent</th><td>(−1, −1)</td><td>(−3, 0)</td></tr>
<tr><th>Confess</th><td>(0, −3)</td><td>(−2, −2)</td></tr></table>
<div class="derive"><h4>Where do −1, −3, 0 and −2 come from?</h4>
<p>They are <b>years in prison</b>, written with a minus sign because fewer years is better (−1 is better than −3, just as losing ₱1 is better than losing ₱3).</p>
<ul><li>Both stay silent: there is only evidence for a minor charge, so <b>1 year</b> each (−1).</li>
<li>One confesses, the other stays silent: the confessor goes <b>free</b> (0). The silent one gets the full <b>3 years</b> (−3).</li>
<li>Both confess: each gets a reduced <b>2 years</b> (−2).</li></ul></div>

<h3>Solving it step by step</h3>
<p>Think as Suspect 1 (the row player):</p>
<ul><li>"If my partner stays silent, I get −1 by staying silent or 0 by confessing. 0 is better, so I confess."</li>
<li>"If my partner confesses, I get −3 by staying silent or −2 by confessing. −2 is better, so I confess."</li></ul>
<p>Confess is better in both cases, so <b>Confess is a dominant strategy</b>. Suspect 2 reasons the same way. Both confess and each gets 2 years: (−2, −2).</p>
<p>But look at (Silent, Silent): only 1 year each! Both would be better off if both stayed silent. Yet each one's own sensible reasoning leads them to confess. This is the <b>dilemma</b>:</p>
<p class="tip"><b>Each person doing what is best for themselves leads to a result that is worse for everyone.</b></p>

<h3>The general Prisoner's Dilemma</h3>
<p>The story is about prisoners, but the same pattern appears everywhere. Game theorists give the four payoffs special names. "Cooperate" means the nice choice (Silent), and "defect" means the selfish choice (Confess).</p>
<table class="tbl"><tr><th>Letter</th><th>Name</th><th>When you get it</th><th>Prisoners</th></tr>
<tr><td>T</td><td><b>Temptation</b></td><td>You defect, the other cooperates</td><td>0</td></tr>
<tr><td>R</td><td><b>Reward</b></td><td>Both cooperate</td><td>−1</td></tr>
<tr><td>P</td><td><b>Punishment</b></td><td>Both defect</td><td>−2</td></tr>
<tr><td>S</td><td><b>Sucker's payoff</b></td><td>You cooperate, the other defects</td><td>−3</td></tr></table>
<p>A game is a Prisoner's Dilemma when these two conditions hold:</p>
$$T > R > P > S \quad\text{and}\quad 2R > T + S$$
<p><b>What the first condition means:</b> T &gt; R makes defecting tempting when the other cooperates. P &gt; S makes defecting safer when the other defects. Together, they make defecting dominant. R &gt; P means mutual cooperation beats mutual defection, which is the "dilemma".</p>
<p><b>What the second condition means:</b> 2R is the total that two cooperators earn. T + S is the total when one cheats and the other is cheated. 2R &gt; T + S means cooperating together is better than taking turns cheating each other.</p>

<div class="derive"><h4>Check the conditions with numbers</h4>
<table class="tbl small"><tr><th>Example</th><th>T</th><th>R</th><th>P</th><th>S</th><th>T&gt;R&gt;P&gt;S?</th><th>2R &gt; T+S?</th></tr>
<tr><td>Prisoners (years)</td><td>0</td><td>−1</td><td>−2</td><td>−3</td><td>0 &gt; −1 &gt; −2 &gt; −3 ✓</td><td>−2 &gt; −3 ✓</td></tr>
<tr><td>Coffee shops (₱ thousand)</td><td>9</td><td>8</td><td>6</td><td>3</td><td>9 &gt; 8 &gt; 6 &gt; 3 ✓</td><td>16 &gt; 12 ✓</td></tr>
<tr><td>Boracay resorts (₱ thousand)</td><td>180</td><td>157.5</td><td>140</td><td>87.5</td><td>✓</td><td>315 &gt; 267.5 ✓</td></tr>
<tr><td>T=5, R=3, P=1, S=0</td><td>5</td><td>3</td><td>1</td><td>0</td><td>✓</td><td>6 &gt; 5 ✓</td></tr></table>
<p>All four are Prisoner's Dilemmas, even though one is about prison, two are about money, and one is just numbers.</p></div>

<h3>Prisoner's Dilemmas in real life</h3>
<ul><li><b>Price wars:</b> each store cuts prices to steal customers; all earn less.</li>
<li><b>Arms races:</b> each country builds weapons to be safe; all spend more and feel less safe.</li>
<li><b>Overfishing:</b> each boat catches more fish; the fish run out for everyone.</li>
<li><b>Group projects:</b> each member hopes others will do the work; the project suffers.</li>
<li><b>Tourism:</b> nearby destinations undercut each other's hotel rates instead of promoting the region together.</li></ul>
<p>Later modules show ways out of the dilemma: playing again and again (Module 8), contracts and rules (Module 11), and reputation (Level 3).</p>

<p>Load the "Prisoner's Dilemma" preset below and confirm the highlighted cell.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>In the Prisoner's Dilemma, defecting (confessing) is dominant for both players.</li>
<li>The result (both defect) is worse for both than both cooperating.</li>
<li>Any game with $T&gt;R&gt;P&gt;S$ and $2R&gt;T+S$ is a Prisoner's Dilemma.</li>
<li>Price wars, arms races and overfishing all follow this pattern.</li></ul></div>`;

LECTURES.m2l3 = R`
<h3>When there is no dominant strategy</h3>
<p>Many games have no single choice that is always best. But we can still make progress. Even if no choice is <b>always best</b>, some choice may be <b>always worse</b> than another. A rational player will never pick an always-worse choice, so we can cross it out.</p>
<p>After crossing out one choice, the game becomes smaller. In the smaller game, another choice may now be always worse. Cross that out too. Keep going. This method is called <b>iterated elimination of strictly dominated strategies</b>, or <b>IESDS</b> for short. "Iterated" just means "repeated".</p>

<h3>Why can I cross out the other player's choices?</h3>
<p>This is where <b>common knowledge of rationality</b> (Module 1) is used. I know my opponent is rational, so I know they will never pick a choice that is always worse for them. So I can plan as if that choice does not exist. My opponent knows I know this, and so on. This "thinking about the other's thinking" is what lets the crossing out continue round after round.</p>

<h3>Worked example, step by step</h3>
<table class="payoff"><tr><th></th><th>L</th><th>C</th><th>R</th></tr>
<tr><th>U</th><td>(1, 0)</td><td>(1, 2)</td><td>(0, 1)</td></tr>
<tr><th>D</th><td>(0, 3)</td><td>(0, 1)</td><td>(2, 0)</td></tr></table>
<p>The row player chooses Up (U) or Down (D). The column player chooses Left (L), Center (C) or Right (R).</p>

<div class="derive"><h4>Round 1: check the column player</h4>
<p>Compare columns C and R using the <b>second</b> numbers:</p>
<ul><li>If row is U: C gives 2, R gives 1. 2 &gt; 1, so C is better.</li>
<li>If row is D: C gives 1, R gives 0. 1 &gt; 0, so C is better.</li></ul>
<p>C is better than R in every case, so <b>R is dominated. Cross out R.</b></p>
<p>Is anything dominated for the row player right now? Compare U and D (first numbers): in L, 1 &gt; 0 (U better); in C, 1 &gt; 0 (U better); in R, 0 &lt; 2 (D better). Not yet, because column R still makes D look good.</p></div>

<div class="derive"><h4>Round 2: the smaller game</h4>
<table class="payoff"><tr><th></th><th>L</th><th>C</th></tr>
<tr><th>U</th><td>(1, 0)</td><td>(1, 2)</td></tr>
<tr><th>D</th><td>(0, 3)</td><td>(0, 1)</td></tr></table>
<p>Now compare U and D for the row player (first numbers): in L, 1 &gt; 0; in C, 1 &gt; 0. U wins in both, so <b>D is dominated. Cross out D.</b></p>
<p>Notice: D was <b>not</b> dominated in round 1. It only became dominated after R was removed. That is why we repeat the process.</p></div>

<div class="derive"><h4>Round 3: only row U is left</h4>
<table class="payoff"><tr><th></th><th>L</th><th>C</th></tr>
<tr><th>U</th><td>(1, 0)</td><td>(1, 2)</td></tr></table>
<p>The column player compares L (0) and C (2). 2 &gt; 0, so <b>L is dominated. Cross out L.</b></p></div>
<p>Only one cell survives: <b>(U, C)</b>, with payoffs (1, 2). This is our prediction.</p>

<h3>The steps as a recipe</h3>
<ol><li>Look for any row that is worse than another row in <b>every</b> column. Cross it out.</li>
<li>Look for any column that is worse than another column in <b>every</b> remaining row. Cross it out.</li>
<li>Repeat steps 1 and 2 until nothing more can be crossed out.</li>
<li>If one cell is left, that is the prediction. If several are left, use Nash equilibrium (Module 3) to narrow it down.</li></ol>
<p class="tip">Good news: with <b>strict</b> dominance, the order of crossing out never changes the final answer. You can start with either player.</p>

<h3>How many rounds of thinking does this need?</h3>
<p>Each round needs one more level of "I know that you know":</p>
<ul><li>Round 1: the column player is rational (so never plays R).</li>
<li>Round 2: the row player knows the column player is rational (so ignores R, and then drops D).</li>
<li>Round 3: the column player knows that the row player knows (so expects U, and drops L).</li></ul>
<p>Longer chains need deeper thinking, which is why real people sometimes do not reach the predicted answer in games with many rounds.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>IESDS = repeatedly cross out choices that are always worse than another choice.</li>
<li>It works because of common knowledge of rationality.</li>
<li>A choice that is not dominated at first can become dominated after other choices are removed.</li>
<li>With strict dominance, the order of elimination does not matter.</li></ul></div>`;

LECTURES.m2l4 = R`
<h3>"Never worse" is not the same as "always better"</h3>
<p>So far, a dominated choice was <b>always strictly worse</b>. Sometimes a choice is <b>never worse and sometimes better</b>, but ties in some cases. This is called <b>weak dominance</b>.</p>
<p>Example: Store X and Store Y sell the same phone for the same price, but Store X sometimes gives a free case. Store X is never worse and sometimes better. Store X <b>weakly dominates</b> Store Y.</p>

<h3>The formula</h3>
<p>Strategy $s_i$ <b>weakly dominates</b> $s_i'$ if:</p>
$$u_i(s_i,s_{-i}) \ge u_i(s_i',s_{-i}) \quad \text{for all } s_{-i}$$<p>and the inequality is strict ($&gt;$) for at least one $s_{-i}$.</p>
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$\ge$</td><td>"greater than or equal to": never worse, ties allowed</td></tr>
<tr><td>for all $s_{-i}$</td><td>in every situation</td></tr>
<tr><td>$&gt;$ for at least one</td><td>strictly better in at least one situation (otherwise the two choices would be exactly the same)</td></tr></table>
<p>Compare with strict dominance from Lesson 1: strict uses "$&gt;$" everywhere; weak uses "$\ge$" everywhere and "$&gt;$" at least once.</p>

<h3>Trap 1: weak dominance can remove a sensible answer</h3>
<table class="payoff"><tr><th></th><th>L</th><th>R</th></tr>
<tr><th>U</th><td>(1, 1)</td><td>(0, 0)</td></tr>
<tr><th>D</th><td>(0, 0)</td><td>(0, 0)</td></tr></table>
<div class="derive"><h4>Check the dominance</h4>
<p>Row player, U vs. D (first numbers): in L, 1 &gt; 0 (U better); in R, 0 = 0 (tie). U is never worse and once better, so <b>U weakly dominates D</b>.</p>
<p>Column player, L vs. R (second numbers): in U, 1 &gt; 0; in D, 0 = 0. <b>L weakly dominates R</b>.</p>
<p>If we cross out D and R, only (U, L) is left.</p></div>
<div class="derive"><h4>But look at (D, R)</h4>
<p>Suppose the players are at (D, R), both getting 0. Can the row player do better by switching alone? Switching to U gives (U, R) = 0. No gain. Can the column player do better by switching alone? Switching to L gives (D, L) = 0. No gain.</p>
<p>Nobody can improve by changing alone. In Module 3 we will call this a <b>Nash equilibrium</b>. So (D, R) is a stable outcome, but weak dominance threw it away.</p></div>
<p>(U, L) is clearly the more sensible outcome here. But in other games, the outcome removed by weak dominance can be the important one. So weak dominance is a <b>hint</b>, not a proof.</p>

<h3>Trap 2: the order of elimination can change the answer</h3>
<p>With strict dominance, the order never matters. With weak dominance, it can.</p>
<div class="derive"><h4>Example</h4>
<table class="payoff"><tr><th></th><th>L</th><th>R</th></tr>
<tr><th>T</th><td>(1, 1)</td><td>(0, 0)</td></tr>
<tr><th>M</th><td>(1, 1)</td><td>(2, 1)</td></tr>
<tr><th>B</th><td>(0, 0)</td><td>(2, 1)</td></tr></table>
<p>For the row player: M weakly dominates T (L: 1 = 1, R: 2 &gt; 0). M also weakly dominates B (L: 1 &gt; 0, R: 2 = 2).</p>
<p><b>Order 1:</b> remove T first. Then for the column player, in rows M and B, R gives 1 and 1, while L gives 1 and 0. R weakly dominates L, so remove L. We are left with M or B against R: payoff <b>(2, 1)</b>.</p>
<p><b>Order 2:</b> remove B first. Then in rows T and M, L gives 1 and 1, while R gives 0 and 1. L weakly dominates R, so remove R. We are left with T or M against L: payoff <b>(1, 1)</b>.</p>
<p>Different order, different answer! That never happens with strict dominance.</p></div>

<h3>Where weak dominance is useful</h3>
<p>Weak dominance is still important. In a <b>second-price auction</b> (Module 12), bidding your true value weakly dominates every other bid. It is never worse and sometimes better. That result is the basis of many real auction designs. Just remember to double-check the answer with Nash equilibrium.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Weak dominance: never worse ($\ge$) and sometimes better ($&gt;$).</li>
<li>Removing weakly dominated choices can throw away a Nash equilibrium.</li>
<li>The order of removal can change the result.</li>
<li>Treat weak dominance as a useful hint, not a final answer.</li></ul></div>`;

/* ============================== MODULE 3: NASH EQUILIBRIUM ============================== */

LECTURES.m3l1 = R`
<h3>What is a best response?</h3>
<p>A <b>best response</b> is your best choice <b>if you already knew</b> what the other player will do. It answers the question: "If they do this, what should I do?"</p>
<p>Example: in rock-paper-scissors, if you knew your friend would play rock, your best response is paper. If they play paper, your best response is scissors. Your best response changes depending on what the other person does.</p>
<p>Dominance (Module 2) asked for a choice that is best against <b>everything</b>. A best response only needs to be best against <b>one particular</b> choice of the other player. That makes best responses useful in every game, even games with no dominant strategy.</p>

<h3>The formula</h3>
$$BR_i(s_{-i}) = \arg\max_{s_i\in S_i} u_i(s_i, s_{-i})$$
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$BR_i$</td><td>"the best response of player $i$"</td></tr>
<tr><td>$(s_{-i})$</td><td>"to the others' choices $s_{-i}$": the best response depends on what the others do</td></tr>
<tr><td>$\arg\max_{s_i\in S_i}$</td><td>"the choice among all of $i$'s choices that gives the highest payoff"</td></tr>
<tr><td>$u_i(s_i, s_{-i})$</td><td>$i$'s payoff from choosing $s_i$ when the others choose $s_{-i}$</td></tr></table>
<p>In words: <i>player $i$'s best response to what the others do is the choice that gives $i$ the highest payoff.</i> This is the same "rational choice" formula from Module 1, now with a name.</p>
<p>Sometimes two choices tie for the highest payoff. Then the best response is a <b>set</b> with both choices in it.</p>

<h3>Finding best responses in a matrix: the underline method</h3>
<ol><li><b>Row player:</b> go to each column. Look only at the <b>first</b> numbers in that column. Underline the biggest one. That row is the row player's best response to that column.</li>
<li><b>Column player:</b> go to each row. Look only at the <b>second</b> numbers in that row. Underline the biggest one. That column is the column player's best response to that row.</li>
<li>If there is a tie, underline all the tied numbers.</li></ol>

<div class="derive"><h4>Worked example: the coffee game</h4>
<table class="payoff"><tr><th></th><th>B: ₱120</th><th>B: ₱150</th></tr>
<tr><th>A: ₱120</th><td>(<u>6</u>, <u>6</u>)</td><td>(<u>9</u>, 3)</td></tr>
<tr><th>A: ₱150</th><td>(3, <u>9</u>)</td><td>(8, 8)</td></tr></table>
<p><b>Shop A's best responses</b> (first numbers, column by column):</p>
<ul><li>Column "B: ₱120": compare 6 and 3. Biggest is 6 → underline. $BR_A(120) = 120$.</li>
<li>Column "B: ₱150": compare 9 and 8. Biggest is 9 → underline. $BR_A(150) = 120$.</li></ul>
<p><b>Shop B's best responses</b> (second numbers, row by row):</p>
<ul><li>Row "A: ₱120": compare 6 and 3. Biggest is 6 → underline. $BR_B(120) = 120$.</li>
<li>Row "A: ₱150": compare 9 and 8. Biggest is 9 → underline. $BR_B(150) = 120$.</li></ul></div>

<div class="derive"><h4>Worked example: a game where best responses change</h4>
<p>Two friends choose a place to meet. They only care about meeting.</p>
<table class="payoff"><tr><th></th><th>Mall</th><th>Park</th></tr>
<tr><th>Mall</th><td>(<u>1</u>, <u>1</u>)</td><td>(0, 0)</td></tr>
<tr><th>Park</th><td>(0, 0)</td><td>(<u>1</u>, <u>1</u>)</td></tr></table>
<p>If your friend goes to the Mall, your best response is Mall. If your friend goes to the Park, your best response is Park. There is no dominant strategy, because your best choice depends on your friend. This is exactly the kind of game where best responses are needed.</p></div>

<h3>Best response as a function</h3>
<p>A best response is like a machine: you put in the other player's choice, and it gives back your best choice. When choices are numbers (like quantities or prices), we can even draw it as a line on a graph. You will see this in Module 7, where two companies choose how much to produce.</p>

<p>In the explorer below, the best-response payoffs are highlighted in colour. Change the numbers and watch them move.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A best response is your best choice given what the others do.</li>
<li>$BR_i(s_{-i})=\arg\max_{s_i} u_i(s_i,s_{-i})$.</li>
<li>Underline method: the row player's biggest first number in each column; the column player's biggest second number in each row.</li>
<li>There can be ties, so a best response can contain more than one choice.</li></ul></div>`;

LECTURES.m3l2 = R`
<h3>The most important idea in game theory</h3>
<p>A <b>Nash equilibrium</b> is an outcome where <b>nobody wants to change their choice alone</b>. Each player is already doing their best, given what the others are doing.</p>
<p>"Equilibrium" means a state of balance, like a ball resting at the bottom of a bowl. Once players reach a Nash equilibrium, nobody has a reason to move.</p>
<p>Example: on a two-way road, everyone in the Philippines drives on the right. If everyone else drives on the right, you should too. Driving on the left alone would be a disaster. So "everyone drives on the right" is a Nash equilibrium. (In Japan, "everyone drives on the left" is also a Nash equilibrium.)</p>

<h3>The formula</h3>
<p>A strategy profile $s^*$ is a Nash equilibrium if:</p>
$$u_i(s_i^*, s_{-i}^*) \ge u_i(s_i, s_{-i}^*)$$<p>for every player $i$ and every choice $s_i \in S_i$.</p>
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$s^*$</td><td>The equilibrium: one choice for each player (the star means "equilibrium")</td></tr>
<tr><td>$u_i(s_i^*, s_{-i}^*)$</td><td>What player $i$ gets by sticking with the equilibrium choice</td></tr>
<tr><td>$u_i(s_i, s_{-i}^*)$</td><td>What player $i$ would get by switching to some other choice $s_i$, while everyone else stays put</td></tr>
<tr><td>$\ge$</td><td>Staying is at least as good as switching</td></tr>
<tr><td>for every $i$ and every $s_i$</td><td>This must be true for <b>all</b> players and <b>all</b> possible switches</td></tr></table>
<p>In words: <i>no player can get a higher payoff by changing their own choice while the others keep theirs.</i></p>
<p>An equivalent way to say it: <b>every player is playing a best response to the others.</b> That gives an easy method for finding equilibria.</p>

<h3>How to find Nash equilibria in a matrix</h3>
<ol><li>Underline the row player's best responses (biggest first number in each column).</li>
<li>Underline the column player's best responses (biggest second number in each row).</li>
<li>Any cell where <b>both</b> numbers are underlined is a Nash equilibrium.</li></ol>

<div class="derive"><h4>Worked example 1: the coffee game</h4>
<table class="payoff"><tr><th></th><th>B: ₱120</th><th>B: ₱150</th></tr>
<tr><th>A: ₱120</th><td>(<u>6</u>, <u>6</u>) ★</td><td>(<u>9</u>, 3)</td></tr>
<tr><th>A: ₱150</th><td>(3, <u>9</u>)</td><td>(8, 8)</td></tr></table>
<p>Only (₱120, ₱120) has both numbers underlined. That is the Nash equilibrium.</p>
<p><b>Double-check by trying switches:</b> At (120, 120), if A switches to 150, A gets 3 instead of 6. Worse. If B switches to 150, B gets 3 instead of 6. Worse. Nobody wants to switch alone. ✓</p>
<p>What about (150, 150)? If A switches to 120, A gets 9 instead of 8. Better! So (150, 150) is <b>not</b> an equilibrium, even though both earn more there.</p></div>

<div class="derive"><h4>Worked example 2: the game of Chicken</h4>
<p>Two drivers race toward each other. Each can Swerve or go Straight.</p>
<table class="payoff"><tr><th></th><th>Swerve</th><th>Straight</th></tr>
<tr><th>Swerve</th><td>(0, 0)</td><td>(<u>−1</u>, <u>1</u>) ★</td></tr>
<tr><th>Straight</th><td>(<u>1</u>, <u>−1</u>) ★</td><td>(−10, −10)</td></tr></table>
<p><b>Reading the numbers:</b> they are points of pride, a ranking rather than money. Both swerve = 0 (nothing changes). Go straight while the other swerves = +1 (respect), and the one who swerved gets −1 (embarrassment). Both go straight = −10 (a crash). Only the order matters for the ★ cells: −10 could be −100 and the equilibria would be the same.</p>
<p><b>Row player's best responses:</b> if the other swerves, Straight (1 &gt; 0). If the other goes straight, Swerve (−1 &gt; −10).</p>
<p><b>Column player's best responses:</b> the same, by symmetry.</p>
<p>Two cells have both numbers underlined: (Swerve, Straight) and (Straight, Swerve). Chicken has <b>two</b> Nash equilibria. In each one, one driver gives way and the other does not.</p></div>

<h3>Important facts about Nash equilibrium</h3>
<ul><li><b>A game can have one, several, or no pure equilibria.</b> The coffee game has one, Chicken has two, and Matching Pennies (Module 4) has none in pure choices.</li>
<li><b>An equilibrium is not always good for everyone.</b> In the coffee game, both shops would prefer (150, 150), but it is not stable.</li>
<li><b>A dominant-strategy outcome is always a Nash equilibrium.</b> If each player's choice is best against everything, it is certainly best against what the others actually do.</li>
<li><b>It only checks switching alone.</b> Two players switching together might both gain. Nash equilibrium does not rule that out; it only says nobody gains by switching on their own.</li></ul>

<h3>A bit of history</h3>
<p>John Nash proved in 1950 that every game with a finite number of players and choices has at least one equilibrium, if players are allowed to randomize (Module 4). He was only 21 years old. He shared the 1994 Nobel Prize in Economics for this work. His life story was told in the film <i>A Beautiful Mind</i>.</p>

<p>Use the explorer: cells with a ★ are pure-strategy Nash equilibria. Try the presets and edit payoffs until a new equilibrium appears.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Nash equilibrium: nobody can do better by changing their own choice alone.</li>
<li>Equivalently, every player is playing a best response.</li>
<li>In a matrix: underline best responses; cells with both numbers underlined are equilibria.</li>
<li>A game can have several equilibria, and an equilibrium can be bad for everyone.</li></ul></div>`;

LECTURES.m3l3 = R`
<h3>When there is more than one equilibrium</h3>
<p>Some games have two or more Nash equilibria. Then game theory tells us which outcomes are stable, but not <b>which one</b> will actually happen. Players face a <b>coordination problem</b>: they must somehow end up at the same equilibrium.</p>
<p>Example: two friends lose each other in a crowded mall and their phones are dead. Meeting at the main entrance is an equilibrium. Meeting at the food court is also an equilibrium. The problem is choosing the same one without talking.</p>

<h3>Game 1: Battle of the Sexes</h3>
<p>A couple wants to spend the evening together. One prefers the Opera; the other prefers Football. Being apart is worst for both.</p>
<table class="payoff"><tr><th></th><th>Opera</th><th>Football</th></tr>
<tr><th>Opera</th><td>(<u>2</u>, <u>1</u>) ★</td><td>(0, 0)</td></tr>
<tr><th>Football</th><td>(0, 0)</td><td>(<u>1</u>, <u>2</u>) ★</td></tr></table>
<div class="derive"><h4>Where these numbers come from, and how to solve it</h4>
<p><b>Rankings:</b> together at my favourite event = 2, together at the other's favourite = 1, apart = 0.</p>
<p><b>Best responses:</b> if the partner goes to the Opera, go to the Opera (2 &gt; 0 for row; 1 &gt; 0 for column). If the partner goes to Football, go to Football.</p>
<p><b>Equilibria:</b> (Opera, Opera) and (Football, Football). Both are stable. But the row player prefers the first and the column player prefers the second. They agree on wanting to be together, but disagree on where. That conflict is what makes it a "battle".</p></div>

<h3>Game 2: the Stag Hunt</h3>
<p>Two hunters can go after a big stag (deer) together, or each catch a small hare alone.</p>
<table class="payoff"><tr><th></th><th>Stag</th><th>Hare</th></tr>
<tr><th>Stag</th><td>(<u>4</u>, <u>4</u>) ★</td><td>(0, 3)</td></tr>
<tr><th>Hare</th><td>(3, 0)</td><td>(<u>3</u>, <u>3</u>) ★</td></tr></table>
<div class="derive"><h4>Where these numbers come from, and how to solve it</h4>
<p><b>Kilograms of meat:</b> a stag gives 8 kg but needs both hunters, so 8 ÷ 2 = 4 kg each. A hare gives 3 kg and can be caught alone. Chase the stag alone and it escapes: 0 kg.</p>
<p><b>Best responses:</b> if the partner hunts the stag, hunt the stag too (4 &gt; 3). If the partner hunts hares, hunt a hare (3 &gt; 0).</p>
<p><b>Equilibria:</b> (Stag, Stag) and (Hare, Hare).</p></div>

<h3>Which equilibrium will happen?</h3>
<p>In the Stag Hunt, both players <b>agree</b> that (Stag, Stag) is better: 4 each instead of 3. So why might they still end up hunting hares? Because hunting the stag is <b>risky</b>. If your partner does not show up, you get nothing. Hunting a hare always gives 3, no matter what.</p>
<table class="tbl"><tr><th>Name</th><th>Meaning</th><th>In the Stag Hunt</th></tr>
<tr><td><b>Payoff-dominant</b></td><td>The equilibrium that is best for everyone</td><td>(Stag, Stag): 4 each</td></tr>
<tr><td><b>Risk-dominant</b></td><td>The equilibrium that is safer when you are unsure about the other player</td><td>(Hare, Hare): 3 guaranteed</td></tr></table>
<div class="derive"><h4>Measuring the risk with a simple calculation</h4>
<p>Suppose you think your partner will hunt the stag with probability $p$ (a number from 0 to 1, like a chance out of 100%). Your <b>expected</b> (average) payoff is:</p>
$$\text{Stag: } 4p + 0(1-p) = 4p$$$$\text{Hare: } 3p + 3(1-p) = 3$$
<p>Stag is better when $4p &gt; 3$, that is, when $p &gt; 3/4 = 0.75$. So you need to be <b>more than 75% sure</b> your partner will cooperate before the stag is worth it. If trust is low, people pick the hare. This explains why groups with low trust often settle for the "safe but worse" outcome.</p>
<p>(You will learn expected payoffs properly in Module 4.)</p></div>

<h3>Focal points: how people coordinate</h3>
<p>The economist Thomas Schelling noticed that people often coordinate surprisingly well, even without talking. He asked students: "You must meet a stranger in New York tomorrow, but you cannot contact them. Where and when?" Most answered: <b>Grand Central Station, at noon</b>. That answer "stands out" to everyone.</p>
<p>An equilibrium that stands out because of culture, history, habit or simple logic is called a <b>focal point</b>. Examples:</p>
<ul><li>Meeting at the main entrance of a mall.</li>
<li>Splitting a bill 50–50.</li>
<li>Two neighbouring towns holding their festivals in the same week because "it has always been that way".</li></ul>
<p>Other ways to coordinate: <b>talking first</b> ("let's meet at the entrance"), <b>leaders or rules</b> (traffic laws decide which side of the road to drive on), and <b>history</b> (doing what worked last time).</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Many games have more than one Nash equilibrium.</li>
<li>Battle of the Sexes: players want to coordinate but prefer different equilibria.</li>
<li>Stag Hunt: one equilibrium is better (payoff-dominant), the other is safer (risk-dominant).</li>
<li>Focal points, communication and rules help players choose the same equilibrium.</li></ul></div>`;

LECTURES.m3l4 = R`
<h3>Stable is not the same as good</h3>
<p>A Nash equilibrium is <b>stable</b>: nobody wants to change alone. But stable does not mean <b>good</b>. In the Prisoner's Dilemma, the equilibrium (both confess) is stable but worse for both players than both staying silent. This lesson gives tools to measure how good or bad an outcome is.</p>

<h3>Pareto efficiency</h3>
<p>An outcome is <b>Pareto efficient</b> (named after the Italian economist Vilfredo Pareto) if you <b>cannot make anyone better off without making someone else worse off</b>.</p>
<p>If you <b>can</b> make someone better off without hurting anyone, the outcome is <b>wasteful</b>. We say there is a <b>Pareto improvement</b> available.</p>
<div class="derive"><h4>Check each cell of the coffee game</h4>
<table class="payoff"><tr><th></th><th>B: ₱120</th><th>B: ₱150</th></tr>
<tr><th>A: ₱120</th><td>(6, 6)</td><td>(9, 3)</td></tr>
<tr><th>A: ₱150</th><td>(3, 9)</td><td>(8, 8)</td></tr></table>
<table class="tbl small"><tr><th>Cell</th><th>Can we improve someone without hurting anyone?</th><th>Pareto efficient?</th></tr>
<tr><td>(6, 6)</td><td>Yes: moving to (8, 8) makes both better</td><td>No</td></tr>
<tr><td>(9, 3)</td><td>Any move makes A worse (9 is A's best)</td><td>Yes</td></tr>
<tr><td>(3, 9)</td><td>Any move makes B worse</td><td>Yes</td></tr>
<tr><td>(8, 8)</td><td>Only (9, 3) or (3, 9) raise one shop, but they lower the other</td><td>Yes</td></tr></table>
<p>The Nash equilibrium (6, 6) is the <b>only</b> outcome that is <b>not</b> Pareto efficient. The equilibrium is the wasteful one!</p></div>
<p class="tip">Pareto efficient does not mean fair. (9, 3) is Pareto efficient but very unequal. Efficiency only means "no waste".</p>

<h3>Total welfare</h3>
<p>Another way to measure how good an outcome is: add up everyone's payoffs. This total is called <b>welfare</b> (or "social welfare").</p>
$$W(s) = \sum_{i\in N} u_i(s)$$
<p>How to read it: $W(s)$ is the welfare of outcome $s$. The $\sum_{i\in N}$ means "add up over every player $i$ in the set of players $N$". So $W(s) = u_1(s) + u_2(s) + \dots$.</p>
<div class="derive"><h4>Welfare in the coffee game</h4>
<table class="tbl small"><tr><th>Cell</th><th>Calculation</th><th>Welfare W</th></tr>
<tr><td>(120, 120)</td><td>6 + 6</td><td>12 ← equilibrium</td></tr>
<tr><td>(120, 150)</td><td>9 + 3</td><td>12</td></tr>
<tr><td>(150, 120)</td><td>3 + 9</td><td>12</td></tr>
<tr><td>(150, 150)</td><td>8 + 8</td><td><b>16 ← best</b></td></tr></table></div>

<h3>The price of anarchy</h3>
<p>How much does selfish behaviour cost the group? The <b>price of anarchy</b> (PoA) compares the best possible welfare with the welfare at the worst equilibrium. ("Anarchy" here means "no one in charge; everyone decides for themselves".)</p>
$$PoA = \frac{\max_s W(s)}{\min_{s \in NE} W(s)}$$
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$\max_s W(s)$</td><td>The highest welfare over all outcomes (what a perfect planner could achieve)</td></tr>
<tr><td>$\min_{s \in NE} W(s)$</td><td>The lowest welfare among the Nash equilibria ($NE$ = the set of Nash equilibria)</td></tr>
<tr><td>The fraction</td><td>How many times bigger the best is than the worst equilibrium</td></tr></table>
<div class="derive"><h4>Calculating the price of anarchy</h4>
<p><b>Coffee game:</b> best welfare = 16. Equilibrium welfare = 12. So $PoA = 16 / 12 \approx 1.33$. Selfish pricing gives the shops only 12 out of a possible 16, losing 25% of the total.</p>
<p><b>Prisoner's Dilemma</b> (treating years as costs, so lower is better, and dividing the other way): at equilibrium, total years = 2 + 2 = 4. At best, total years = 1 + 1 = 2. $PoA = 4 / 2 = 2$. Selfish choices double the total time in prison.</p>
<p>A PoA of exactly <b>1</b> means the equilibrium is already as good as possible. The bigger the PoA, the more the group loses from everyone acting alone.</p></div>

<h3>So what can we do about it?</h3>
<p>The gap between "stable" and "good" is the reason we have:</p>
<ul><li><b>Contracts and laws:</b> make cheating costly, so cooperation becomes the best response.</li>
<li><b>Repeated interaction:</b> if you will meet again, cheating today can be punished tomorrow (Module 8).</li>
<li><b>Organisations and agreements:</b> groups can share the gains from cooperating (Module 11).</li>
<li><b>Smart rule design:</b> design the game so that the stable outcome is also a good one (Module 12).</li></ul>
<div class="derive"><h4>Key points</h4>
<ul><li>A Nash equilibrium is stable, but it can be wasteful.</li>
<li>Pareto efficient = no one can gain without someone losing.</li>
<li>Welfare $W(s)$ = the sum of everyone's payoffs.</li>
<li>Price of anarchy = best welfare ÷ worst equilibrium welfare. Bigger means more waste.</li></ul></div>`;
