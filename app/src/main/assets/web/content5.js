/* Game Theory Steps — Level 3 additions: learning and chaos in games (Module 17) and how real people
   decide: level-k, quantal response, voting and the winner's curse (Module 18). */

MODULES.push({
  id: "a4", title: "Learning and chaos in games", icon: "🌀",
  intro: "What happens when players learn step by step instead of jumping to an equilibrium: fictitious play, regret, Q-learning, cycles and chaos.",
  lessons: [
    { id: "a4l1", title: "Fictitious play: learning from history",
      widget: "nx_fp", labName: "Fictitious play lab", widgetOpts: {},
      body: R`
<h3>From "knowing" to "learning"</h3>
<p>Nash equilibrium assumes that each player already knows what the others will do. But how would they know? In real life, people meet a new game, play it, watch what others do, and adjust. <b>Learning models</b> describe this adjustment and ask: does it lead to a Nash equilibrium, or somewhere else?</p>
<p>The oldest learning model is <b>fictitious play</b> (George Brown, 1951). Each player:</p>
<ol><li>keeps a record of how often each opponent has used each action so far;</li>
<li>treats these frequencies as the opponent's mixed strategy (a "belief");</li>
<li>plays a best response to that belief.</li></ol>
<p>$$\hat p_j^{\,t}(a) = \frac{1}{t}\sum_{\tau=1}^{t} \mathbf{1}\big[a_j^{\tau} = a\big], \qquad a_i^{t+1} \in BR_i\big(\hat p_j^{\,t}\big)$$</p>
<ul><li>$\hat p_j^{\,t}(a)$ is the share of the first $t$ rounds in which opponent $j$ played action $a$.</li>
<li>$\mathbf{1}[\cdot]$ is 1 if the statement inside is true and 0 otherwise, so the sum counts the rounds.</li>
<li>$BR_i$ is player $i$'s best response.</li></ul>

<h3>Worked example: Matching Pennies</h3>
<p>Row wins (+1) if the coins match; Column wins if they differ. In round 1, suppose Row plays H and Column plays T. After each round, each player best-responds to the other's history (keeping the same move on ties).</p>
<table class="tbl"><tr><th>Round</th><th>Row</th><th>Column</th><th>Column's share of H so far</th><th>Row's share of H so far</th></tr>
<tr><td>1</td><td>H</td><td>T</td><td>0/1</td><td>1/1</td></tr>
<tr><td>2</td><td>T</td><td>T</td><td>0/2</td><td>1/2</td></tr>
<tr><td>3</td><td>T</td><td>T</td><td>0/3</td><td>1/3</td></tr>
<tr><td>4</td><td>T</td><td>H</td><td>1/4</td><td>1/4</td></tr>
<tr><td>5–7</td><td>T</td><td>H</td><td>rises to 4/7</td><td>falls to 1/7</td></tr>
<tr><td>8–12</td><td>H</td><td>H</td><td>rises to 9/12</td><td>rises to 6/12</td></tr></table>
<p>The actual moves keep switching in longer and longer runs. But the <b>frequencies</b> move toward 1/2 and 1/2, the mixed Nash equilibrium. This was proved for all two-player zero-sum games by Julia Robinson (1951).</p>

<h3>When does fictitious play work?</h3>
<table class="tbl"><tr><th>Kind of game</th><th>Do the frequencies reach a Nash equilibrium?</th></tr>
<tr><td>Two-player zero-sum games</td><td>Yes (Robinson 1951)</td></tr>
<tr><td>2×2 games (two players, two actions each)</td><td>Yes (Miyasawa 1961)</td></tr>
<tr><td>Potential games, such as congestion games</td><td>Yes (Monderer and Shapley 1996)</td></tr>
<tr><td>Some 3×3 games, such as Shapley's game</td><td><b>No</b>: play cycles forever</td></tr></table>
<p><b>Shapley's game (1964).</b> A version of Rock–Paper–Scissors in which only the winner scores 1; losing and tying both score 0. Fictitious play goes around a cycle of six action pairs, and each lap takes longer than the one before, roughly by a fixed factor. The frequencies never settle down. This was the first clear proof that natural learning need not find an equilibrium.</p>
<p class="key">Learning is a <b>dynamic process</b>. Equilibrium is only its possible end point. Whether the process gets there depends on the game, and studying this question leads straight to cycles and chaos (lesson 4).</p>

<h3>Strengths and weaknesses</h3>
<ul><li><b>Strength:</b> it needs only memory and best responses, no knowledge of the other's payoffs.</li>
<li><b>Weakness:</b> it assumes the opponent's behaviour is fixed, even while the opponent is also learning. A clever opponent can exploit a fictitious player by predicting her next move.</li>
<li><b>Smooth fictitious play</b> replaces the best response with a slightly random "logit" choice. This makes the player harder to exploit, and it connects to quantal response equilibrium (Module 18).</li></ul>
<p>Open the lab below. Try Matching Pennies, then Rock–Paper–Scissors, then Shapley's game, and compare the frequency paths.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Fictitious play: best-respond to the opponent's past frequencies.</li>
<li>The frequencies converge to Nash in zero-sum games, 2×2 games and potential games.</li>
<li>In Shapley's game, play cycles forever with growing lap lengths.</li>
<li>Learning is a dynamic process; equilibrium is only one possible outcome.</li></ul></div>`,
      formulas: [
        { name: "Fictitious play belief", tex: R`\hat p_j^{\,t}(a) = \frac{1}{t}\sum_{\tau=1}^{t} \mathbf{1}\big[a_j^{\tau} = a\big]` },
        { name: "Fictitious play choice", tex: R`a_i^{t+1} \in BR_i\big(\hat p_j^{\,t}\big)` }
      ],
      quiz: [
        { q: "In fictitious play, what does a player assume about the opponent?", options: ["That the opponent is irrational", "That the opponent plays according to the frequencies seen so far", "That the opponent copies her", "That the opponent always plays the equilibrium"], a: 1, why: "Each player treats the opponent's past frequencies as a fixed mixed strategy and best-responds to it." },
        { q: "In which game does fictitious play fail to converge?", options: ["Matching Pennies", "A 2×2 coordination game", "Shapley's 3×3 game", "Any zero-sum game"], a: 2, why: "Shapley (1964) showed that play cycles forever, with longer and longer laps." },
        { q: "In Matching Pennies, fictitious play's moves keep switching. What converges?", options: ["Nothing", "The moves", "The long-run frequencies, to 1/2 each", "The payoffs, to 1"], a: 2, why: "Robinson (1951): in zero-sum games, the empirical frequencies approach a Nash equilibrium even if the moves never settle." }
      ] },

    { id: "a4l2", title: "Regret: learning that guarantees good results",
      body: R`
<h3>"I should have…"</h3>
<p>After a round of Rock–Paper–Scissors you might think: "If I had played Paper every time, I would have done better." That feeling has a number: <b>regret</b>.</p>
<p>$$R_i^T(a) = \sum_{t=1}^{T}\Big[u_i\big(a, a_{-i}^t\big) - u_i\big(a_i^t, a_{-i}^t\big)\Big]$$</p>
<ul><li>$a_i^t$ is what you actually played in round $t$; $a_{-i}^t$ is what the others played.</li>
<li>$u_i(a, a_{-i}^t)$ is what you would have earned in round $t$ by playing $a$ instead, with the others' moves unchanged.</li>
<li>$R_i^T(a)$ adds up these differences over $T$ rounds. Positive regret means "always playing $a$ would have earned more".</li></ul>

<h3>Worked example</h3>
<p>Rock–Paper–Scissors (win 1, lose −1, tie 0), four rounds:</p>
<table class="tbl"><tr><th>Round</th><th>Opponent</th><th>You</th><th>You earned</th><th>Always Rock</th><th>Always Paper</th><th>Always Scissors</th></tr>
<tr><td>1</td><td>Paper</td><td>Rock</td><td>−1</td><td>−1</td><td>0</td><td>+1</td></tr>
<tr><td>2</td><td>Scissors</td><td>Rock</td><td>+1</td><td>+1</td><td>−1</td><td>0</td></tr>
<tr><td>3</td><td>Paper</td><td>Paper</td><td>0</td><td>−1</td><td>0</td><td>+1</td></tr>
<tr><td>4</td><td>Rock</td><td>Scissors</td><td>−1</td><td>0</td><td>+1</td><td>−1</td></tr>
<tr><th>Total</th><td></td><td></td><td><b>−1</b></td><td>−1</td><td>0</td><td>+1</td></tr></table>
<p>Regrets: Rock $= -1 - (-1) = 0$, Paper $= 0 - (-1) = 1$, Scissors $= 1 - (-1) = 2$.</p>

<h3>Regret matching</h3>
<p>Sergiu Hart and Andreu Mas-Colell (2000) proposed a simple rule: <b>play each action with probability proportional to its positive regret.</b></p>
<p>$$p_i^{T+1}(a) = \frac{\max\{R_i^T(a), 0\}}{\sum_{b}\max\{R_i^T(b), 0\}}$$</p>
<p>In the example, the positive regrets are 0, 1 and 2, adding to 3. So next round you play Rock with probability 0, Paper with probability 1/3 and Scissors with probability 2/3. (If no regret is positive, play anything, for example uniformly.)</p>

<h3>The no-regret guarantee</h3>
<p>A learning rule has <b>no regret</b> if the average regret per round goes to zero: $\frac{1}{T}\max_a R_i^T(a) \to 0$. In the long run, you do as well as the best single action in hindsight, <b>whatever the opponents do</b>, even if they are adversarial or irrational. Regret matching and the "multiplicative weights" rule (used widely in computer science) both have this property.</p>
<p>What happens when <b>everyone</b> uses a no-regret rule?</p>
<ul><li>In two-player zero-sum games, the average play approaches the minimax solution (Module 5).</li>
<li>In any game, the long-run frequency of action profiles approaches the set of <b>coarse correlated equilibria</b>.</li>
<li>With regret matching, which uses a stronger kind of regret ("internal regret": "whenever I played X, I should have played Y"), it approaches the set of <b>correlated equilibria</b> (Module 14).</li></ul>
<p class="key">This is a beautiful link: the correlated equilibrium, which looked like it needed a traffic light, is what simple, selfish, regret-reducing learners reach on their own. Note that it is the <b>average</b> behaviour that settles. The actual moves may keep moving.</p>

<h3>Where you meet it</h3>
<ul><li>Poker-playing programs such as Libratus (2017) used "counterfactual regret minimization" to beat top professionals.</li>
<li>Online advertising auctions use no-regret bidding algorithms.</li>
<li>Routing traffic in computer networks uses multiplicative weights.</li></ul>
<div class="derive"><h4>Key points</h4>
<ul><li>Regret of action $a$: how much more you would have earned by always playing $a$.</li>
<li>Regret matching: play actions in proportion to their positive regret.</li>
<li>No-regret learning does as well as the best fixed action in hindsight, against any opponents.</li>
<li>When all players have no (internal) regret, average play approaches (coarse) correlated equilibria.</li></ul></div>`,
      formulas: [
        { name: "Regret", tex: R`R_i^T(a) = \sum_{t=1}^{T}\Big[u_i\big(a, a_{-i}^t\big) - u_i\big(a_i^t, a_{-i}^t\big)\Big]` },
        { name: "Regret matching", tex: R`p_i^{T+1}(a) = \frac{\max\{R_i^T(a), 0\}}{\sum_{b}\max\{R_i^T(b), 0\}}` }
      ],
      quiz: [
        { q: "Your regrets are Rock 3, Paper −2, Scissors 1. With regret matching, how often do you play Rock next?", options: ["3/4", "1/2", "3/2", "0"], a: 0, why: "Only positive regrets count: 3 and 1, total 4. Rock gets 3/4, Scissors 1/4, Paper 0." },
        { q: "What does the no-regret property guarantee?", options: ["You win every round", "In the long run you do as well as the best single action in hindsight", "Everyone reaches a pure Nash equilibrium", "Your opponent loses"], a: 1, why: "Average regret goes to zero, so your average payoff is at least as good as the best fixed action's, whatever others do." },
        { q: "If all players use regret matching, their long-run average play approaches…", options: ["The core", "The set of correlated equilibria", "A pure strategy", "Random play"], a: 1, why: "Hart and Mas-Colell (2000) showed that regret matching leads the empirical distribution to the set of correlated equilibria." }
      ] },

    { id: "a4l3", title: "Reinforcement and Q-learning",
      body: R`
<h3>Learning without a model</h3>
<p>Fictitious play needs to see the opponent's moves. Regret learning needs to know what other actions would have earned. Some learners know even less: they only see their <b>own payoff</b>. They repeat what worked and avoid what did not. This is <b>reinforcement learning</b>, the same idea used to train dogs, game-playing AIs and robots.</p>

<h3>Roth–Erev reinforcement</h3>
<p>Alvin Roth and Ido Erev (1995) used a simple rule that matches how people learn in experiments. Each action $a$ has a "propensity" $q(a)$. After playing $a$ and earning payoff $\pi$, add $\pi$ to $q(a)$. Choose each action with probability $q(a) / \sum_b q(b)$.</p>
<p><b>Example.</b> A vendor chooses between two corners. Start with $q(\text{North}) = q(\text{South}) = 10$. She tries North and earns 6: now $q(\text{North}) = 16$, so she chooses North next time with probability $16/26 \approx 0.62$. Actions that pay well get chosen more, slowly.</p>

<h3>Q-learning</h3>
<p>In Q-learning (Watkins 1989), each action has a value estimate $Q(a)$: "what I expect to earn from this action". After trying $a$ and getting reward $r$, move the estimate a little toward what happened:</p>
<p>$$Q(a) \leftarrow Q(a) + \alpha\,\big[r - Q(a)\big]$$</p>
<ul><li>$\alpha$ (between 0 and 1) is the <b>learning rate</b>: how big each step is.</li>
<li>$r - Q(a)$ is the <b>surprise</b>: positive if the action did better than expected.</li></ul>
<p><b>Example.</b> $Q(\text{High price}) = 5$, $\alpha = 0.1$, and today High earned 9. New value: $5 + 0.1(9 - 5) = 5.4$.</p>
<p>When there are states (for example, "what price did my rival set yesterday?"), the reward also includes the value of where you end up, discounted by $\gamma$:</p>
<p>$$Q(s, a) \leftarrow Q(s, a) + \alpha\big[r + \gamma \max_{a'} Q(s', a') - Q(s, a)\big]$$</p>
<p>With $Q = 5$, $r = 4$, $\gamma = 0.9$ and the best value in the next state 10: target $= 4 + 0.9 \times 10 = 13$, so $Q$ becomes $5 + 0.1(13 - 5) = 5.8$.</p>

<h3>Choosing with some randomness</h3>
<p>A learner must sometimes try actions that look worse; otherwise it never discovers that they may be better. A common rule is the <b>logit</b> (or softmax) choice:</p>
<p>$$\Pr(a) = \frac{e^{\beta Q(a)}}{\sum_b e^{\beta Q(b)}}$$</p>
<p>Here $\beta$ is the "intensity of choice". With $\beta = 0$ the choice is completely random; with very large $\beta$ it always picks the highest $Q$. With $Q(\text{High}) = 5.8$, $Q(\text{Low}) = 5$ and $\beta = 2$: $\Pr(\text{High}) = \frac{1}{1 + e^{-2(0.8)}} = \frac{1}{1 + 0.20} \approx 0.83$.</p>

<h3>When learning algorithms play each other</h3>
<p>In multi-agent settings, each learner's environment includes the other learners, who are changing too. This makes learning much harder to predict.</p>
<ul><li><b>Algorithmic collusion:</b> Calvano, Calzolari, Denicolò and Pastorello (2020) let Q-learning pricing programs compete in a simulated market. Without being told to, and without communicating, they learned to keep prices high and to punish price cuts with temporary price wars, much like the grim trigger strategies of Module 8. Competition authorities now study this risk.</li>
<li><b>Non-convergence:</b> in games like Rock–Paper–Scissors, learners can cycle, or their behaviour can become chaotic (next lesson).</li>
<li><b>Speed matters:</b> a high learning rate $\alpha$ or a high intensity $\beta$ makes learners react strongly to recent results, which tends to make the joint dynamics unstable.</li></ul>
<p class="key">Learning rules are themselves strategies. When AIs set prices, bid in auctions or route traffic, the game is really between their learning rules, and game theory is needed to understand what they will learn together.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Reinforcement learning uses only your own payoffs: repeat what worked.</li>
<li>Q-learning update: $Q \leftarrow Q + \alpha(r - Q)$; with states, add $\gamma \max Q(s', \cdot)$.</li>
<li>Logit choice balances exploring and exploiting through $\beta$.</li>
<li>Learning algorithms playing each other can collude, cycle or become chaotic.</li></ul></div>`,
      formulas: [
        { name: "Q-learning update", tex: R`Q(s,a) \leftarrow Q(s,a) + \alpha\big[r + \gamma \max_{a'} Q(s',a') - Q(s,a)\big]` },
        { name: "Logit (softmax) choice", tex: R`\Pr(a) = \frac{e^{\beta Q(a)}}{\sum_b e^{\beta Q(b)}}` }
      ],
      quiz: [
        { q: "Q(a) = 10, the learning rate is 0.2, and the action just earned 5. What is the new Q(a)?", options: ["9", "11", "5", "7.5"], a: 0, why: "Q ← 10 + 0.2(5 − 10) = 10 − 1 = 9." },
        { q: "What does β = 0 mean in logit choice?", options: ["Always choose the best action", "Choose completely at random", "Never choose", "Choose the worst action"], a: 1, why: "With β = 0, every action has weight e⁰ = 1, so all are equally likely." },
        { q: "What did Calvano et al. (2020) find about Q-learning pricing programs?", options: ["They always priced at cost", "They learned to keep prices high and punish price cuts, without communicating", "They could not learn anything", "They copied human managers"], a: 1, why: "The algorithms discovered collusive strategies with punishment on their own." }
      ] },

    { id: "a4l4", title: "When learning never settles: cycles and chaos",
      widget: "nx_chaos", labName: "Chaos in learning lab", widgetOpts: {},
      body: R`
<h3>Two firms that learn by small steps</h3>
<p>In Module 7, Cournot firms jumped straight to the equilibrium output. Real managers rarely know the whole demand curve. A more realistic rule is <b>gradient learning</b>: "If an extra unit would raise my profit, produce a bit more; if it would lower it, produce a bit less." The step is bigger when the marginal profit is bigger (Bischi and Naimzada 2000):</p>
<p>$$q_{t+1} = q_t + \alpha\, q_t\, \frac{\partial \pi}{\partial q}$$</p>
<p>With demand $P = a - b(q_1 + q_2)$ and cost $c$, the marginal profit is $a - c - 2bq_1 - bq_2$. If both firms start equal, they stay equal, and the rule becomes one equation:</p>
<p>$$q_{t+1} = q_t + \alpha\, q_t\,(a - c - 3b\,q_t)$$</p>
<p>The Cournot equilibrium $q^* = \frac{a - c}{3b}$ is a fixed point: at $q^*$ the bracket is zero, so nothing changes. But will the firms actually get there?</p>

<h3>Stability</h3>
<p>Call the right-hand side $f(q)$. A fixed point is stable if small errors shrink, which happens when $|f'(q^*)| &lt; 1$. Here $f'(q^*) = 1 - \alpha(a - c)$, so</p>
<p>$$\text{the equilibrium is stable} \iff 0 &lt; \alpha(a - c) &lt; 2.$$</p>
<p>Use $a - c = 90$ and $b = 1$, so $q^* = 30$. The key number is $k = \alpha(a - c)$, the "speed of adjustment".</p>
<table class="tbl"><tr><th>Speed $k$</th><th>Long-run behaviour</th></tr>
<tr><td>1.5</td><td>Converges to 30 (from 10: 10 → 20 → 30)</td></tr>
<tr><td>2.2</td><td>A 2-cycle: output jumps between about 22.4 and 34.9 forever</td></tr>
<tr><td>2.5</td><td>A 4-cycle: 16.1, 34.7, 21.0, 36.8, …</td></tr>
<tr><td>2.7 and above</td><td><b>Chaos</b>: output never repeats</td></tr></table>
<p>As $k$ rises past 2, the equilibrium becomes unstable and a 2-cycle appears; then a 4-cycle, an 8-cycle, and so on, faster and faster (a <b>period-doubling cascade</b>), until at about $k \approx 2.57$ the behaviour becomes chaotic. This map is a disguised form of the logistic map studied in chaos theory.</p>

<h3>What chaos means</h3>
<p>Chaos is not randomness. The rule is completely determined. But tiny differences grow fast. With $k = 2.8$, start one firm at 20 and another copy at 20.001:</p>
<table class="tbl"><tr><th>Step</th><th>Path 1</th><th>Path 2</th><th>Difference</th></tr>
<tr><td>1</td><td>38.667</td><td>38.667</td><td>0.0001</td></tr>
<tr><td>10</td><td>8.429</td><td>8.422</td><td>0.007</td></tr>
<tr><td>20</td><td>38.403</td><td>37.937</td><td>0.47</td></tr>
<tr><td>30</td><td>36.828</td><td>12.520</td><td>24.3</td></tr></table>
<p>A difference in the fourth decimal place became a completely different output in 30 steps. Long-run prediction is impossible in practice, even though the rule is simple.</p>
<p>The <b>Lyapunov exponent</b> measures how fast nearby paths separate:</p>
<p>$$\lambda = \lim_{T \to \infty} \frac{1}{T}\sum_{t=0}^{T-1} \ln\big|f'(q_t)\big|$$</p>
<p>If $\lambda &lt; 0$, errors shrink (stable). If $\lambda &gt; 0$, errors grow like $e^{\lambda t}$ (chaos). Numerically, $\lambda \approx -0.69$ at $k = 1.5$, $\lambda \approx +0.36$ at $k = 2.7$ and $\lambda \approx +0.50$ at $k = 2.9$.</p>

<h3>Chaos in other learning games</h3>
<ul><li><b>Rock–Paper–Scissors learners:</b> Sato, Akiyama and Farmer (2002) showed that two reinforcement learners playing a slightly modified RPS can move chaotically forever.</li>
<li><b>Complicated games:</b> Galla and Farmer (2013) found that in games with many actions and conflicting interests, learning is usually chaotic rather than convergent.</li>
<li><b>Markets:</b> similar mechanisms appear in models of price adjustment, the cobweb model of farm prices, and traders who switch between rules (Brock and Hommes 1998).</li></ul>

<h3>Why this matters, and how to tame it</h3>
<p class="key">An equilibrium is only a good prediction if the way people learn actually leads to it. When learning is fast relative to how strongly players affect each other, the equilibrium can be unstable, and behaviour can cycle or become chaotic.</p>
<ul><li><b>Slow down:</b> lowering the adjustment speed $\alpha$ (for example, adjusting prices monthly instead of daily) restores stability when $\alpha(a - c) &lt; 2$.</li>
<li><b>Add inertia or averaging:</b> combining the new choice with the old one damps oscillations.</li>
<li><b>Control:</b> small, well-timed nudges can steer a chaotic system to a stable cycle (the idea of chaos control, Ott, Grebogi and Yorke 1990).</li></ul>
<p>The companion apps <b>Strategic Chaos Steps</b> and <b>Chaos Theory Steps</b> go deeper into these ideas. Use the lab below to draw the bifurcation diagram and see the cascade to chaos for yourself.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Gradient learning in Cournot: $q_{t+1} = q_t + \alpha q_t (a - c - 3bq_t)$.</li>
<li>The equilibrium is stable only if $\alpha(a - c) &lt; 2$.</li>
<li>Faster adjustment gives period doubling, then chaos (from about $\alpha(a - c) \approx 2.57$).</li>
<li>Chaos means sensitive dependence on starting points, measured by a positive Lyapunov exponent.</li></ul></div>`,
      formulas: [
        { name: "Gradient learning in Cournot", tex: R`q_{t+1} = q_t + \alpha\, q_t\,(a - c - 3b\,q_t)` },
        { name: "Stability condition", tex: R`0 < \alpha(a - c) < 2` },
        { name: "Lyapunov exponent", tex: R`\lambda = \lim_{T\to\infty} \frac{1}{T}\sum_{t=0}^{T-1} \ln\big|f'(q_t)\big|` }
      ],
      quiz: [
        { q: "With a − c = 90, which adjustment speed α keeps the Cournot equilibrium stable?", options: ["α = 0.01", "α = 0.03", "α = 0.05", "α = 0.1"], a: 0, why: "Stability needs α(a − c) < 2. Only 0.01 × 90 = 0.9 is below 2." },
        { q: "What does a positive Lyapunov exponent mean?", options: ["The system converges", "Nearby starting points separate exponentially: chaos", "The system is random", "Output is negative"], a: 1, why: "λ > 0 means small differences grow like e^{λt}." },
        { q: "As the adjustment speed increases past 2 (in units of α(a − c)), what happens first?", options: ["Immediate chaos", "A 2-cycle appears", "Output becomes zero", "Nothing changes"], a: 1, why: "The fixed point loses stability and a period-2 cycle appears; then period doubling continues toward chaos." }
      ] }
  ]
});

MODULES.push({
  id: "a5", title: "How real people decide", icon: "🧠",
  intro: "Thinking only a few steps ahead, making noisy choices, voting in groups, and falling for the winner's curse.",
  lessons: [
    { id: "a5l1", title: "Level-k thinking and cognitive hierarchy",
      widget: "nx_levelk", labName: "Level-k guessing lab", widgetOpts: {},
      body: R`
<h3>The guessing game again</h3>
<p>Recall the game from Module 1: everyone picks a number from 0 to 100, and the winner is closest to $p$ times the average (for example $p = 2/3$). The Nash equilibrium is 0. But when Rosemarie Nagel (1995) ran this game, the average was around 35, with spikes near 33 and 22. Nobody plays 0 in the first round. Why?</p>

<h3>Level-k thinking</h3>
<p>The <b>level-k model</b> (Nagel 1995; Stahl and Wilson 1995) says people think a limited number of steps:</p>
<ul><li><b>Level 0</b> does not think strategically; we model it as picking at random, average 50.</li>
<li><b>Level 1</b> best-responds to level 0: $\frac23 \times 50 \approx 33$.</li>
<li><b>Level 2</b> best-responds to level 1: $\frac23 \times 33 \approx 22$.</li>
<li><b>Level $k$</b> picks $x_k = p^k \times 50$.</li></ul>
<p>$$x_k = p^k \cdot 50$$</p>
<p>The spikes at 33 and 22 in real data are level 1 and level 2 players. Most people are level 1 or 2; very few go beyond level 3.</p>

<h3>Cognitive hierarchy</h3>
<p>Level-k assumes a level-2 player thinks <b>everyone</b> else is level 1. That is a bit odd. The <b>cognitive hierarchy</b> model (Camerer, Ho and Chong 2004) assumes each player thinks the others are a mix of all lower levels. The shares of each level follow a <b>Poisson distribution</b>:</p>
<p>$$f(k) = \frac{e^{-\tau}\tau^{k}}{k!}$$</p>
<p>Here $\tau$ is the average number of thinking steps. Across many experiments, $\tau \approx 1.5$ fits well. Then:</p>
<table class="tbl"><tr><th>Level $k$</th><th>Share $f(k)$</th><th>Choice ($p = 2/3$)</th><th>Whom they best-respond to</th></tr>
<tr><td>0</td><td>22%</td><td>50 (random)</td><td>No one</td></tr>
<tr><td>1</td><td>33%</td><td>33.3</td><td>Level 0</td></tr>
<tr><td>2</td><td>25%</td><td>26.7</td><td>Levels 0–1, weighted 22 : 33</td></tr>
<tr><td>3</td><td>13%</td><td>23.9</td><td>Levels 0–2</td></tr>
<tr><td>4+</td><td>7%</td><td>about 22–23</td><td>Levels 0–3</td></tr></table>
<p>Level 2's choice: it thinks others are level 0 with weight $\frac{0.223}{0.223 + 0.335} = 0.40$ and level 1 with weight 0.60, so the expected average is $0.40(50) + 0.60(33.3) = 40$, and it picks $\frac23 \times 40 \approx 26.7$.</p>
<p>The predicted overall average is about 33, close to real first-round data.</p>

<h3>How to win</h3>
<p class="key">Being "more rational" than everyone else does not win the guessing game. The winner is the player who is <b>one step ahead of the typical player</b>. Knowing how others think matters as much as knowing the math.</p>
<ul><li>With repeated play, choices fall toward 0, because people learn what others do.</li>
<li>Level-k also explains behaviour in auctions, in entry decisions, and in "hide-and-seek" games, where people avoid obvious locations (and so the seeker should look in the "least obvious" one).</li>
<li>It explains why people sometimes coordinate better than Nash equilibrium predicts: level-1 players all best-respond to the same "focal" level 0.</li></ul>
<div class="derive"><h4>Key points</h4>
<ul><li>Real people think a limited number of steps: level 0, 1, 2, …</li>
<li>Level-k choice in the guessing game: $x_k = p^k \cdot 50$.</li>
<li>Cognitive hierarchy: levels follow a Poisson distribution with $\tau \approx 1.5$.</li>
<li>To win, be one step ahead of the typical player, not infinitely many.</li></ul></div>`,
      formulas: [
        { name: "Level-k guess", tex: R`x_k = p^k \cdot 50` },
        { name: "Cognitive hierarchy shares", tex: R`f(k) = \frac{e^{-\tau}\tau^{k}}{k!}` }
      ],
      quiz: [
        { q: "In a guessing game with p = 1/2, what does a level-2 player choose?", options: ["25", "12.5", "50", "0"], a: 1, why: "x₂ = (1/2)² × 50 = 12.5." },
        { q: "Why do real first-round averages stay far from the Nash equilibrium of 0?", options: ["People cannot do arithmetic", "Most people think only one or two steps ahead", "The rules are unclear", "People want to lose"], a: 1, why: "Level 1 and level 2 players choose about 33 and 22, which pulls the average far above 0." },
        { q: "In the cognitive hierarchy model with τ = 1.5, which level is most common?", options: ["Level 0", "Level 1", "Level 3", "Level 10"], a: 1, why: "f(1) = e^{−1.5} × 1.5 ≈ 0.335, the largest Poisson share." }
      ] },

    { id: "a5l2", title: "Quantal response equilibrium: noisy best responses",
      widget: "nx_qre", labName: "Quantal response lab", widgetOpts: {},
      body: R`
<h3>Better choices are more likely, not certain</h3>
<p>Nash equilibrium assumes players always pick a best response, even if it is better by only one centavo. Real people make mistakes, and they make <b>small</b> mistakes more often than <b>costly</b> ones. A <b>quantal response</b> captures this: each action is chosen with a probability that rises with its expected payoff.</p>
<p>The most common form is the <b>logit</b> rule (McKelvey and Palfrey 1995):</p>
<p>$$\Pr(a_i) = \frac{e^{\lambda\,U_i(a_i)}}{\sum_{b} e^{\lambda\,U_i(b)}}$$</p>
<ul><li>$U_i(a_i)$ is the expected payoff of action $a_i$, given what the others do.</li>
<li>$\lambda \ge 0$ is the "precision". With $\lambda = 0$, choices are random. As $\lambda \to \infty$, players always choose a best response.</li></ul>
<p>A <b>quantal response equilibrium (QRE)</b> is a situation where every player's choice probabilities are the logit response to the others' choice probabilities. Like Nash equilibrium, it is a fixed point, but with noise built in. As $\lambda$ grows, QRE approaches a Nash equilibrium.</p>

<h3>An example where Nash looks strange</h3>
<p>An asymmetric Matching Pennies game. Row wins 9 by matching on Top, 1 by matching on Bottom. Column wins 1 by mismatching.</p>
<table class="payoff"><tr><th></th><th>Left</th><th>Right</th></tr>
<tr><th>Top</th><td>(9, 0)</td><td>(0, 1)</td></tr>
<tr><th>Bottom</th><td>(0, 1)</td><td>(1, 0)</td></tr></table>
<p><b>Nash equilibrium</b> (indifference principle, Module 4):</p>
<ul><li>Column must make Row indifferent: Top gives $9q$, Bottom gives $1 - q$, so $q = 0.1$ (Column plays Left 10%).</li>
<li>Row must make Column indifferent: Left gives $1 - p$, Right gives $p$, so $p = 0.5$.</li></ul>
<p>So Nash says Row plays Top exactly <b>half</b> the time, even though Top can win 9. Increasing Row's 9 to 90 changes Column's mix, not Row's. Most people find this hard to believe, and in experiments they are right not to: Row players choose Top far more than half the time (Goeree and Holt 2001).</p>
<p><b>QRE predicts this.</b> Solving the logit fixed point:</p>
<table class="tbl"><tr><th>Precision $\lambda$</th><th>Row plays Top</th><th>Column plays Left</th></tr>
<tr><td>0 (random)</td><td>0.50</td><td>0.50</td></tr>
<tr><td>1</td><td>0.89</td><td>0.31</td></tr>
<tr><td>3</td><td>0.80</td><td>0.15</td></tr>
<tr><td>10</td><td>0.61</td><td>0.10</td></tr>
<tr><td>∞ (Nash)</td><td>0.50</td><td>0.10</td></tr></table>
<p>With realistic noise, Row plays Top much more than 50%, because the big payoff of 9 makes Top attractive even when Column often plays Right. This "own-payoff effect" is exactly what experiments show.</p>
<p class="key">QRE keeps the equilibrium idea (everyone responds to everyone else) but replaces perfect best responses with probabilistic ones. It often fits experimental data much better than Nash, using only one extra number, $\lambda$.</p>

<h3>Other uses</h3>
<ul><li><b>Auctions:</b> QRE explains overbidding in first-price auctions.</li>
<li><b>Traveller's dilemma:</b> when the penalty for undercutting is small, people choose high numbers, far from the Nash prediction of the lowest number. QRE predicts this; Nash does not.</li>
<li><b>Estimation:</b> researchers estimate $\lambda$ from data, a way to measure how "precise" decision makers are in a given setting.</li>
<li><b>Link to learning:</b> the logit rule is the same as the softmax choice of Q-learning (Module 17), and QRE is where smooth fictitious play settles when it converges.</li></ul>
<div class="derive"><h4>Key points</h4>
<ul><li>Quantal response: better actions are chosen more often, but not always.</li>
<li>Logit rule: $\Pr(a) \propto e^{\lambda U(a)}$; $\lambda$ measures precision.</li>
<li>QRE is a fixed point of noisy responses; it approaches Nash as $\lambda \to \infty$.</li>
<li>QRE explains the own-payoff effect that Nash equilibrium misses.</li></ul></div>`,
      formulas: [
        { name: "Logit quantal response", tex: R`\Pr(a_i) = \frac{e^{\lambda\,U_i(a_i)}}{\sum_{b} e^{\lambda\,U_i(b)}}` }
      ],
      quiz: [
        { q: "What happens to a QRE as λ becomes very large?", options: ["It becomes random play", "It approaches a Nash equilibrium", "It disappears", "It becomes the social optimum"], a: 1, why: "Large λ means players almost always choose best responses, so QRE approaches Nash." },
        { q: "In the asymmetric Matching Pennies example, why does QRE predict Row plays Top more than half the time?", options: ["Row is irrational", "The large payoff of 9 makes Top attractive even with noise", "Column always plays Left", "Because of the indifference principle"], a: 1, why: "With noisy choices, Top's high possible payoff raises its expected value, so it is chosen more often." },
        { q: "Two actions have expected payoffs 3 and 2, and λ = 0. How often is the first chosen?", options: ["100%", "60%", "50%", "0%"], a: 2, why: "λ = 0 gives both weight e⁰ = 1, so each is chosen 50% of the time." }
      ] },

    { id: "a5l3", title: "Voting: Condorcet, Borda and Arrow's theorem",
      widget: "nx_voting", labName: "Voting rules lab", widgetOpts: {},
      body: R`
<h3>Turning individual rankings into a group choice</h3>
<p>A barangay council, a school club or a company board must choose among several options. Each member has a ranking. How should the rankings be combined? This is the subject of <b>social choice theory</b>, and its answers are surprising.</p>

<h3>Same votes, different winners</h3>
<p>Nine club members choose a president among A, B and C:</p>
<table class="tbl"><tr><th>Number of members</th><th>Ranking (best first)</th></tr>
<tr><td>4</td><td>A ≻ B ≻ C</td></tr>
<tr><td>3</td><td>B ≻ C ≻ A</td></tr>
<tr><td>2</td><td>C ≻ B ≻ A</td></tr></table>
<ul><li><b>Plurality</b> (most first-place votes wins): A has 4, B has 3, C has 2. <b>A wins.</b></li>
<li><b>Runoff</b> (top two face off): A vs B. The 2 C-voters prefer B, so B gets $3 + 2 = 5$ against A's 4. <b>B wins.</b></li>
<li><b>Borda count</b> (2 points for first place, 1 for second, 0 for third): A $= 4 \times 2 = 8$; B $= 4 \times 1 + 3 \times 2 + 2 \times 1 = 12$; C $= 3 \times 1 + 2 \times 2 = 7$. <b>B wins.</b></li>
<li><b>Pairwise (Condorcet) comparisons:</b> B beats A 5–4, and B beats C 7–2. C beats A 5–4. B beats everyone, so B is the <b>Condorcet winner</b>.</li></ul>
<p>The plurality winner, A, actually <b>loses to both rivals</b> head to head. The choice of voting rule decided the election.</p>
<p>$$\text{Borda score: } B(x) = \sum_{i}\big(m - \text{rank}_i(x)\big)$$</p>
<p>Here $m$ is the number of options and $\text{rank}_i(x)$ is 1 for voter $i$'s favourite, 2 for the next, and so on.</p>

<h3>Condorcet's paradox</h3>
<p>Sometimes no Condorcet winner exists. Three voters:</p>
<table class="tbl"><tr><th>Voter 1</th><th>Voter 2</th><th>Voter 3</th></tr>
<tr><td>A ≻ B ≻ C</td><td>B ≻ C ≻ A</td><td>C ≻ A ≻ B</td></tr></table>
<p>A beats B (voters 1 and 3), B beats C (voters 1 and 2), and C beats A (voters 2 and 3). The group preference goes around in a <b>cycle</b>, even though each person's ranking is perfectly consistent. The Marquis de Condorcet noticed this in 1785. Whoever controls the <b>order</b> of pairwise votes (the agenda) can pick the winner: vote A vs B first, then the winner against C, and C wins.</p>

<h3>Arrow's impossibility theorem</h3>
<p>Kenneth Arrow (1951, Nobel 1972) asked: is there <b>any</b> rule for turning individual rankings of three or more options into a group ranking that satisfies a few reasonable conditions?</p>
<ol><li><b>Unanimity:</b> if everyone prefers X to Y, the group does too.</li>
<li><b>Independence of irrelevant alternatives:</b> the group's ranking of X and Y depends only on how people rank X and Y, not on their views of a third option.</li>
<li><b>No dictator:</b> no single person's ranking always becomes the group's ranking.</li></ol>
<p>Arrow proved that <b>no such rule exists</b>. Every voting rule must break at least one condition. Borda breaks independence (adding a weak candidate can change the order of the top two). Plurality breaks it too (the "spoiler" effect).</p>

<h3>Strategic voting</h3>
<p>The Gibbard–Satterthwaite theorem (1973, 1975) adds: with three or more options, every non-dictatorial rule that can pick any option can be <b>manipulated</b>: some voter will sometimes do better by ranking dishonestly.</p>
<p><b>Example.</b> In the club election under plurality, the 2 C-voters know C cannot win. If they vote for B instead (their second choice), B gets 5 votes and beats A. Voting for your second choice to stop your last choice is the familiar "lesser evil" vote.</p>
<p class="key">There is no perfect voting rule. Choosing one means choosing which flaw to accept. Rules like runoff, Borda, approval voting (vote for as many as you like) and ranked-choice voting each have different strengths.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>The same ballots can produce different winners under different voting rules.</li>
<li>A Condorcet winner beats every rival head to head, but it may not exist (Condorcet's paradox).</li>
<li>Arrow: no ranking rule satisfies unanimity, independence and no dictator together.</li>
<li>Gibbard–Satterthwaite: every reasonable rule can be manipulated sometimes.</li></ul></div>`,
      formulas: [
        { name: "Borda score", tex: R`B(x) = \sum_{i}\big(m - \text{rank}_i(x)\big)` },
        { name: "Condorcet winner", tex: R`\#\{i : x \succ_i y\} > \tfrac{n}{2}\quad \text{for every } y \ne x` }
      ],
      quiz: [
        { q: "In the club example, who wins under plurality and who is the Condorcet winner?", options: ["A and A", "A and B", "B and B", "C and B"], a: 1, why: "A has the most first places (4), but B beats both A (5–4) and C (7–2) head to head." },
        { q: "What does Condorcet's paradox show?", options: ["Majorities are always consistent", "Group preferences can cycle even if every individual's ranking is consistent", "Borda count is best", "Voting is impossible"], a: 1, why: "A beats B, B beats C, and C beats A by majority, so there is no stable group ranking." },
        { q: "Which condition does Arrow's theorem say cannot hold together with unanimity and independence of irrelevant alternatives?", options: ["Using paper ballots", "No dictator", "Having three voters", "Secret ballots"], a: 1, why: "With three or more options, the only rules satisfying unanimity and independence are dictatorships." }
      ] },

    { id: "a5l4", title: "Common values and the winner's curse",
      widget: "nx_winners", labName: "Winner's curse lab", widgetOpts: {},
      body: R`
<h3>When the prize is worth the same to everyone</h3>
<p>In Module 12, each bidder had a <b>private value</b>: a painting worth ₱8,000 to me and ₱5,000 to you. In many auctions the item is worth about the <b>same</b> to everyone, but nobody knows exactly how much: an oil field, a mining right, a company for sale, a jar of coins. Each bidder has only an <b>estimate</b>. These are <b>common-value</b> auctions.</p>

<h3>The winner's curse</h3>
<p>Suppose each bidder's estimate is the true value plus an error that is equally likely to be too high or too low. Each estimate is right <b>on average</b>. But the winner is the bidder with the <b>highest</b> estimate, and the highest of several estimates is very likely an <b>overestimate</b>. If you bid your estimate and win, you have probably paid too much.</p>
<p>If errors are equally likely anywhere from $-e$ to $+e$ and there are $n$ bidders, the expected error of the highest estimate is</p>
<p>$$E[\text{highest error}] = e\,\frac{n-1}{n+1}.$$</p>
<p><b>Example.</b> An oil tract is worth ₱100M. Five companies each estimate it, with errors up to ±₱30M. The highest estimate is on average $30 \times \frac{4}{6} = ₱20$M too high. A company that bids its estimate and wins loses about ₱20M on average.</p>
<table class="tbl"><tr><th>Number of bidders $n$</th><th>Average overestimate of the winner (error range ±30)</th></tr>
<tr><td>2</td><td>$30 \times \frac13 = 10$</td></tr>
<tr><td>5</td><td>$30 \times \frac46 = 20$</td></tr>
<tr><td>10</td><td>$30 \times \frac{9}{11} \approx 24.5$</td></tr></table>
<p class="key">More competition makes the curse worse. A rational bidder must <b>shade</b> her bid more when there are more rivals, the opposite of what intuition suggests.</p>

<h3>Evidence</h3>
<ul><li>Petroleum engineers Capen, Clapp and Campbell (1971) found that companies winning offshore oil leases in the Gulf of Mexico earned surprisingly low returns, and named the "winner's curse".</li>
<li>Bazerman and Samuelson (1983) auctioned jars of coins to MBA students. The average bid was below the jar's value, but the <b>winning</b> bid was on average far above it.</li>
<li>Book publishers, sports teams signing free agents and companies buying other companies are often said to suffer from it.</li></ul>

<h3>The "acquiring a company" puzzle</h3>
<p>A company is worth $v$ to its current owner, where $v$ is equally likely anywhere from ₱0 to ₱100M. Only the owner knows $v$. Under your management it would be worth $1.5v$. You make one take-it-or-leave-it offer $b$; the owner accepts if $b \ge v$. What should you offer?</p>
<ul><li>If the owner accepts, you learn that $v \le b$. Given that, $v$ is on average $b/2$.</li>
<li>So the company is worth $1.5 \times \frac{b}{2} = 0.75b$ to you, on average, when your offer is accepted.</li>
<li>You pay $b$ for something worth $0.75b$: you lose $0.25b$ on average whenever you win.</li></ul>
<p>The best offer is <b>₱0</b>. In experiments, most people offer ₱50M–₱75M. They forget that the owner's acceptance is itself bad news about the value (Samuelson and Bazerman 1985).</p>

<h3>How to avoid the curse</h3>
<ul><li><b>Condition on winning:</b> ask "what is the item worth, <i>given</i> that my estimate is the highest?", not "what is it worth?".</li>
<li><b>Shade more with more bidders and noisier estimates.</b></li>
<li>For sellers: English (open) auctions reduce the curse, because bidders learn from others' dropping out, and this tends to raise revenue (Milgrom and Weber 1982). Paul Milgrom and Robert Wilson received the 2020 Nobel Prize for this work and for designing spectrum auctions.</li></ul>
<div class="derive"><h4>Key points</h4>
<ul><li>In common-value auctions, the item has one true value that bidders estimate.</li>
<li>The winner tends to be the one who overestimated most: the winner's curse.</li>
<li>Expected overestimate of the highest of $n$ estimates: $e(n-1)/(n+1)$.</li>
<li>Rational bidders condition on winning and shade more when competition is greater.</li></ul></div>`,
      formulas: [
        { name: "Winner's curse (expected highest error)", tex: R`E[\text{highest error}] = e\,\frac{n-1}{n+1}` }
      ],
      quiz: [
        { q: "With 3 bidders and estimate errors uniform between −40 and +40, how much does the winner overestimate on average?", options: ["10", "20", "40", "0"], a: 1, why: "e(n − 1)/(n + 1) = 40 × 2/4 = 20." },
        { q: "Why should you bid lower in a common-value auction when there are more bidders?", options: ["The item is worth less", "Winning against more rivals means your estimate is more likely to be too high", "The rules require it", "You should bid higher"], a: 1, why: "The highest of many estimates is more likely to be an overestimate, so you must shade more." },
        { q: "In the acquiring-a-company puzzle, what is the expected value to you of the company when an offer b is accepted?", options: ["1.5b", "b", "0.75b", "0.5b"], a: 2, why: "Acceptance means v ≤ b, so v averages b/2; worth 1.5 × b/2 = 0.75b to you." }
      ] }
  ]
});
