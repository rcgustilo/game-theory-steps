/* Game Theory Steps — Level 3: advanced game theory (modules 13–15). */

MODULES.push({
  id: "a1", title: "Beyond Nash: sharper predictions", icon: "🔭",
  intro: "Equilibria that use a shared signal, how to rule out unreasonable equilibria, why an equilibrium always exists, and how computers find them.",
  lessons: [
    { id: "a1l1", title: "Correlated equilibrium: the traffic light",
      body: R`<p>Two drivers reach a crossing at the same time. Each can <b>Yield</b> or <b>Go</b>. If both go they crash; if both yield they lose a moment but are safe.</p>
<table class="payoff"><tr><th></th><th>Yield</th><th>Go</th></tr>
<tr><th>Yield</th><td>(6, 6)</td><td>(2, 7)</td></tr>
<tr><th>Go</th><td>(7, 2)</td><td>(0, 0)</td></tr></table>
<p class="muted small">Payoffs are a satisfaction score from 0 (crash) to 7 (you pass first without waiting). This is the classic example of Robert Aumann (1974), Nobel 2005.</p>
<p>The game has two pure equilibria, (Go, Yield) and (Yield, Go), which are unfair, and a mixed equilibrium where each driver yields with probability 2/3. In the mixed equilibrium each driver expects only $14/3 \approx 4.67$, and they crash with probability $(1/3)^2 = 1/9$.</p>
<p><b>Now add a traffic light.</b> A device picks one of three situations with probability 1/3 each and tells each driver only their own instruction:</p>
<table class="tbl"><tr><th>Situation (prob. 1/3 each)</th><th>Driver 1 is told</th><th>Driver 2 is told</th></tr>
<tr><td>A</td><td>Yield</td><td>Yield</td></tr>
<tr><td>B</td><td>Yield</td><td>Go</td></tr>
<tr><td>C</td><td>Go</td><td>Yield</td></tr></table>
<p>Is obeying a good idea? If driver 1 is told <b>Go</b>, the situation is C, so the other yields: going gives 7, yielding 6. Obey. If told <b>Yield</b>, the situation is A or B with equal chance, so the other yields or goes with probability 1/2 each: yielding gives $\tfrac12(6) + \tfrac12(2) = 4$, going gives $\tfrac12(7) + \tfrac12(0) = 3.5$. Obey again.</p>
<p>Nobody wants to disobey, so this is an equilibrium: a <b>correlated equilibrium</b>. Each driver now expects $(6 + 2 + 7)/3 = 5$, more than the 4.67 of the mixed equilibrium, and nobody ever crashes.</p>
<p class="key">A correlated equilibrium is a recommendation system that every player is happy to follow, as long as the others follow it too. Every Nash equilibrium is a correlated equilibrium, but there are often better ones.</p>
<p>Correlated equilibria matter for learning too: simple “no-regret” learning rules, the kind used in online algorithms, lead play toward the set of correlated equilibria (Hart &amp; Mas-Colell 2000).</p>`,
      widget: "adv_correlated", labName: "Traffic-light correlated equilibrium",
      formulas: [{ name: "Correlated equilibrium condition", tex: R`\sum_{s_{-i}} p(s_i,s_{-i})\big[u_i(s_i,s_{-i})-u_i(s_i',s_{-i})\big]\ \ge\ 0\quad \forall i,\ s_i,\ s_i'` }],
      quiz: [
        { q: "In the traffic-light equilibrium, why does a driver told “Go” obey?", options: ["Because the law says so", "Because the other driver must then be yielding, so going gives 7 instead of 6", "Because crashing is impossible", "Because both get the same payoff"], a: 1, why: "“Go” is only sent in situation C, where the other driver is told to yield." },
        { q: "How does the correlated equilibrium compare with the mixed Nash equilibrium?", options: ["Both give 4.67", "It gives each driver 5 instead of 4.67 and no crashes", "It is worse for both", "It only helps driver 1"], a: 1, why: "The shared signal removes the crash outcome and raises the expected payoff to 5." }
      ] },
    { id: "a1l2", title: "Trembling hands: ruling out unreasonable equilibria",
      body: R`<p>Some Nash equilibria rely on a player choosing something that is <b>never better and sometimes worse</b> than an alternative (a weakly dominated strategy, Module 2). Look at this game:</p>
<table class="payoff"><tr><th></th><th>Left</th><th>Right</th></tr>
<tr><th>Up</th><td>(1, 1)</td><td>(0, 0)</td></tr>
<tr><th>Down</th><td>(0, 0)</td><td>(0, 0)</td></tr></table>
<p>(Up, Left) is a Nash equilibrium. So is (Down, Right): if the column player plays Right, Down gives the row player 0, the same as Up; and if the row player plays Down, Right gives 0, the same as Left. Nobody gains by switching alone.</p>
<p>But (Down, Right) feels silly. Reinhard Selten (Nobel 1994) gave a test: imagine every player's hand <b>trembles</b>, so each strategy is played by mistake with some tiny probability $\varepsilon$. If the row player sometimes plays Up by mistake, Left now earns the column player $\varepsilon \times 1 > 0$, while Right still earns 0. So Right is no longer a best response, and (Down, Right) falls apart. (Up, Left) survives the trembles.</p>
<p>An equilibrium that survives small trembles is called <b>trembling-hand perfect</b>.</p>
<table class="tbl"><tr><th>Refinement</th><th>What it rules out</th><th>Where you met it</th></tr>
<tr><td>Subgame perfection</td><td>Empty threats in game trees</td><td>Module 6</td></tr>
<tr><td>Trembling-hand perfection</td><td>Equilibria that use weakly dominated strategies or break after a small mistake</td><td>This lesson</td></tr>
<tr><td>Perfect Bayesian equilibrium</td><td>Unreasonable beliefs after surprises</td><td>Module 14</td></tr></table>
<p class="tip">Rule of thumb: in two-player games, the trembling-hand perfect equilibria are exactly the Nash equilibria in which neither player uses a weakly dominated strategy.</p>`,
      formulas: [{ name: "Perturbed (trembling) strategy", tex: R`\sigma_i^\varepsilon = (1-\varepsilon)\,\sigma_i + \varepsilon\,\tau_i,\quad \tau_i \text{ fully mixed}` }],
      quiz: [
        { q: "Why does (Down, Right) fail the trembling-hand test?", options: ["It is not a Nash equilibrium", "If the row player sometimes plays Up by mistake, Left becomes strictly better for the column player", "Because payoffs are zero", "Because Up is dominated"], a: 1, why: "Against a tiny chance of Up, Left earns ε > 0 while Right earns 0." },
        { q: "Which refinement removes empty threats in game trees?", options: ["Correlated equilibrium", "Subgame perfection", "Mixed strategies", "The core"], a: 1, why: "Subgame perfection (Module 6) requires optimal play in every subgame, so threats must be credible." }
      ] },
    { id: "a1l3", title: "Why an equilibrium always exists",
      body: R`<p>Nash's theorem (Module 4) says every game with finitely many players and strategies has at least one equilibrium, possibly in mixed strategies. Why should that be true?</p>
<p><b>The key idea: fixed points.</b> Take any continuous function $f$ from the interval $[0,1]$ to itself. Draw its graph from the left edge to the right edge of a square. It starts on or above the diagonal (since $f(0) \ge 0$) and ends on or below it (since $f(1) \le 1$), so it must <b>cross the diagonal</b> somewhere. At the crossing, $f(x^*) = x^*$: a fixed point. This is the one-dimensional case of <b>Brouwer's fixed-point theorem</b>.</p>
<p>Now think of the best-response map: “given what everyone plays, everyone switches to a best response”. A Nash equilibrium is a profile that this map sends back to itself, a fixed point. John Nash (1950, 1951) used the fixed-point theorems of Kakutani and Brouwer to show that such a point must exist on the space of mixed strategies, which is a closed, bounded and “hole-free” (convex) set.</p>
<p><b>Picture it in Matching Pennies.</b> The row player's best response jumps from Tails to Heads when the column player's probability of Heads passes 1/2; the column player's best response jumps the other way. Drawn on one square, the two best-response curves must cross, and they cross at (1/2, 1/2): the mixed equilibrium.</p>
<p><b>When existence fails.</b> The conditions matter. In the game “each of two players names a number below 1, and the higher number wins ₱100”, there is no best response at all (for any number below 1 there is a higher one), so there is no equilibrium. Infinite strategy sets without a largest choice break the theorem.</p>
<p class="tip">A bonus fact (Wilson 1971): almost every finite game has an <b>odd</b> number of equilibria. Battle of the Sexes has three: two pure and one mixed. If you find an even number, you have probably missed one.</p>`,
      formulas: [{ name: "Fixed point", tex: R`f(x^*) = x^*` }, { name: "Nash equilibrium as a fixed point", tex: R`\sigma^* \in BR(\sigma^*)` }],
      quiz: [
        { q: "A Nash equilibrium is a fixed point of which map?", options: ["The payoff function", "The best-response map", "The probability distribution", "The game tree"], a: 1, why: "At an equilibrium, everyone's best response to the profile is the profile itself." },
        { q: "Why does “name a number below 1, the higher wins” have no equilibrium?", options: ["It is zero-sum", "There is no best response: you can always name a slightly higher number", "Payoffs are too large", "It has two players"], a: 1, why: "The theorem needs finitely many strategies (or a closed, bounded set). Here no maximum exists." },
        { q: "You found 2 equilibria in a typical game. What does Wilson's oddness result suggest?", options: ["You are done", "You have probably missed one", "The game has none", "The game is zero-sum"], a: 1, why: "Generic finite games have an odd number of equilibria." }
      ] },
    { id: "a1l4", title: "How computers find equilibria",
      body: R`<p>For a 2×2 game you can find equilibria by hand (Modules 3 and 4). For bigger games we need a method. The most intuitive one is <b>support enumeration</b>. The <b>support</b> of a mixed strategy is the set of actions played with positive probability.</p>
<ol><li><b>Guess the supports</b> of both players, for example “row uses Top and Bottom, column uses Left and Right”.</li>
<li><b>Write indifference equations</b>: every action in a player's support must give that player the same expected payoff (Module 4). Solve them for the opponent's probabilities.</li>
<li><b>Check</b>: the probabilities must be between 0 and 1, and no action <i>outside</i> the support may pay more.</li>
<li>Repeat for every pair of supports.</li></ol>
<p><b>Example: Battle of the Sexes</b> (Opera/Football with payoffs (2,1), (0,0), (0,0), (1,2)).</p>
<table class="tbl"><tr><th>Supports tried</th><th>Result</th></tr>
<tr><td>{Opera}, {Opera}</td><td>Equilibrium: both get their best response</td></tr>
<tr><td>{Football}, {Football}</td><td>Equilibrium</td></tr>
<tr><td>{Opera}, {Football} and the reverse</td><td>Not equilibria: each would switch</td></tr>
<tr><td>Both mix</td><td>Column indifferent: $1\cdot p = 2(1-p)$ gives $p = 2/3$. Row indifferent: $2q = 1 - q$ gives $q = 1/3$. Equilibrium</td></tr></table>
<p>Three equilibria, an odd number, as the previous lesson predicted.</p>
<p><b>How hard is it in general?</b> The number of support pairs grows exponentially with the number of actions. Better algorithms exist (Lemke–Howson, 1964), but finding a Nash equilibrium is believed to be hard for large games: it is “PPAD-complete” (Daskalakis, Goldberg &amp; Papadimitriou 2006; Chen &amp; Deng 2006). It is also why researchers ask a different question: not only “what is the equilibrium?”, but “do learning players actually find it?” (the subject of the companion app Strategic Chaos Steps).</p>
<p class="tip">Free tools: <b>Gambit</b> (a program for solving games) and the Python library <b>Nashpy</b> both implement support enumeration and Lemke–Howson.</p>`,
      formulas: [{ name: "Indifference on the support", tex: R`(Ay)_k = (Ay)_l\quad \forall k,l \in \operatorname{supp}(x)` }, { name: "No better action outside the support", tex: R`(Ay)_j \le (Ay)_k\quad \forall j \notin \operatorname{supp}(x),\ k\in\operatorname{supp}(x)` }],
      quiz: [
        { q: "In support enumeration, what must hold for every action inside a player's support?", options: ["It has the highest probability", "It gives the same expected payoff as the other actions in the support", "It is dominant", "It is pure"], a: 1, why: "If one action in the support paid more, the player would drop the others." },
        { q: "In Battle of the Sexes, with what probability does the row player choose Opera in the mixed equilibrium?", options: ["1/3", "1/2", "2/3", "1"], a: 2, why: R`It must make the column player indifferent: $p = 2(1-p)$, so $p = 2/3$.` }
      ] }
  ]
});

MODULES.push({
  id: "a2", title: "Dynamic games with private information", icon: "🕵️",
  intro: "Games where some players know more than others and moves happen over time: bluffing, beliefs, reputation and persuasion.",
  lessons: [
    { id: "a2l1", title: "Information sets: when you cannot see everything",
      body: R`<p>In Module 6 every player saw all earlier moves. Often that is false: in card games you do not see the other hand, and in business you do not see a rival's costs. We draw this with an <b>information set</b>: a group of decision nodes that the player <b>cannot tell apart</b>, joined by a dashed line. The player must choose the <b>same action</b> at every node of the set, because they do not know which one they are at.</p>
<p><b>Example: a tiny poker game.</b> Each player puts ₱1 in the pot. Player 1 draws a card, <b>High</b> or <b>Low</b> with equal chance, and looks at it. Player 1 then <b>Bets</b> (adds ₱1) or <b>Folds</b> (loses the ₱1). If player 1 bets, player 2, who has not seen the card, <b>Calls</b> (adds ₱1, then the card is shown: High wins the pot) or <b>Folds</b> (player 1 takes the pot).</p>
<table class="tbl"><tr><th>What happens</th><th>Player 1 gains</th></tr>
<tr><td>1 folds</td><td>−1</td></tr>
<tr><td>1 bets, 2 folds</td><td>+1</td></tr>
<tr><td>1 bets with High, 2 calls</td><td>+2</td></tr>
<tr><td>1 bets with Low, 2 calls</td><td>−2</td></tr></table>
<p>Player 2's two nodes (“1 bet with High” and “1 bet with Low”) form one information set. Player 2 cannot call against Low and fold against High; one choice must cover both.</p>
<p><b>What happens in equilibrium?</b> With High, player 1 always bets. With Low, betting is a <b>bluff</b>. If player 1 never bluffed, player 2 would always fold against a bet; if player 1 always bluffed, player 2 would always call. The equilibrium is in between: player 1 bluffs with Low 1/3 of the time, and player 2 calls 2/3 of the time. Player 1 wins ₱1/3 per hand on average. The worked example below derives these numbers step by step.</p>
<p class="key">A <b>strategy</b> in a game with information sets says what to do at every information set, not at every node. That is what makes bluffing possible.</p>`,
      formulas: [{ name: "Strategy with information sets", tex: R`s_i: \{\text{information sets of } i\} \to \text{actions}` }],
      quiz: [
        { q: "What does an information set represent?", options: ["Nodes a player can tell apart", "Nodes a player cannot tell apart, where they must choose the same action", "The end of the game", "The payoffs"], a: 1, why: "The player does not know which node they are at, so one choice covers all of them." },
        { q: "In the tiny poker game, why is bluffing with probability 1/3 sensible?", options: ["It confuses the dealer", "It keeps player 2 indifferent between calling and folding, so player 2 cannot exploit it", "It maximizes the pot", "It is required by the rules"], a: 1, why: "Like all mixed equilibria, the bluffing rate is set by the opponent's indifference." }
      ] },
    { id: "a2l2", title: "Perfect Bayesian equilibrium: beliefs that make sense",
      body: R`<p>Subgame perfection (Module 6) removes empty threats by asking for optimal play in every subgame. But with information sets there may be <b>no subgame</b> to check. We need a new tool: <b>beliefs</b>.</p>
<p><b>Example.</b> Player 1 chooses <b>Out</b> (both get 2) or enters in one of two ways, <b>a</b> or <b>b</b>. Player 2 sees that player 1 entered but not how, and chooses <b>L</b> or <b>R</b>.</p>
<table class="tbl"><tr><th>Player 1 chose</th><th>Player 2: L</th><th>Player 2: R</th></tr>
<tr><td>a</td><td>(3, 1)</td><td>(0, 0)</td></tr>
<tr><td>b</td><td>(0, 2)</td><td>(1, 1)</td></tr>
<tr><td>Out</td><td colspan="2">(2, 2), player 2 does not move</td></tr></table>
<p>(Out, R) is a Nash equilibrium: if player 2 plays R, entering gives player 1 at most 1, so Out (2) is best; and player 2's choice does not matter because it is never reached. But is R sensible? Whatever player 2 believes, L is better: against a, L gives 1 versus 0; against b, L gives 2 versus 1. The threat to play R is not believable.</p>
<p>A <b>perfect Bayesian equilibrium</b> (PBE) has three parts:</p>
<ol><li><b>Beliefs</b>: at every information set, the player has a probability for each node (here, $\mu$ = probability that player 1 chose a).</li>
<li><b>Sequential rationality</b>: at every information set, the player's action is best given those beliefs, even at sets that are never reached.</li>
<li><b>Consistency</b>: wherever possible, beliefs come from the strategies by Bayes' rule.</li></ol>
<p>Here R is never best for any belief, so (Out, R) is not a PBE. Player 2 plays L, so player 1 enters with a (3 is better than Out's 2), and player 2's belief is $\mu = 1$. The PBE is (a, L) with $\mu = 1$.</p>
<p class="tip">PBE is the standard tool for signalling games (Module 9): a <b>separating</b> equilibrium is one where different types choose different actions, so beliefs become certain; a <b>pooling</b> equilibrium is one where all types do the same thing, so beliefs equal the prior.</p>`,
      formulas: [{ name: "Bayes' rule for beliefs", tex: R`\mu(x \mid h) = \frac{\Pr(x)}{\sum_{x' \in h}\Pr(x')}` }, { name: "Sequential rationality", tex: R`s_i(h) \in \arg\max_{a}\ \sum_{x\in h}\mu(x\mid h)\,u_i(a \mid x)` }],
      quiz: [
        { q: "Why is (Out, R) not a perfect Bayesian equilibrium?", options: ["Out is not optimal", "R is worse than L whatever player 2 believes, so it fails sequential rationality", "Beliefs are missing", "It is not a Nash equilibrium"], a: 1, why: "PBE asks for optimal play at every information set, even off the equilibrium path." },
        { q: "In a pooling equilibrium, beliefs after the common action equal…", options: ["Certainty about the type", "The prior probabilities", "Zero", "One half always"], a: 1, why: "If all types act alike, the action carries no information, so beliefs stay at the prior." }
      ] },
    { id: "a2l3", title: "Reputation: why it pays to look tough",
      body: R`<p><b>The chain-store paradox</b> (Selten 1978). A supermarket chain has branches in 20 towns. In each town, one after another, a local entrant decides whether to open a rival store.</p>
<table class="tbl"><tr><th>In each town</th><th>Entrant</th><th>Chain</th></tr>
<tr><td>Entrant stays out</td><td>0</td><td>5</td></tr>
<tr><td>Entrant enters, chain accommodates</td><td>2</td><td>2</td></tr>
<tr><td>Entrant enters, chain fights a price war</td><td>−1</td><td>0</td></tr></table>
<p>Backward induction (Module 6) says: in the last town, fighting is pointless (0 &lt; 2), so the chain accommodates and the entrant enters. Then the same is true in town 19, 18, … and in every town. Prediction: everyone enters and the chain never fights. Yet real firms often fight early entrants hard. Why?</p>
<p><b>The answer: a little doubt.</b> Kreps &amp; Wilson and Milgrom &amp; Roberts (1982) added a small chance that the chain is a “tough” type who always fights. Now a normal chain has a reason to <b>imitate</b> the tough type: fighting costs it 2 today (0 instead of 2), but if it scares off even one later entrant, it gains 5 − 2 = 3 there. Entrants watch and update their beliefs with Bayes' rule.</p>
<p>An entrant expects $2(1-f) + (-1)f = 2 - 3f$ from entering, where $f$ is the chance of a fight. So it stays out whenever $f > 2/3$. A chain that has fought every time so far keeps $f$ high and keeps entrants out, until near the end of the game, when the future is too short to be worth protecting.</p>
<p class="key">Reputation is a <b>belief</b> other players hold about your type. A small doubt plus a long future can make even a “soft” player behave tough. You see this in price wars, central banks fighting inflation, teachers enforcing deadlines and parents enforcing rules.</p>`,
      formulas: [{ name: "Entrant's expected payoff", tex: R`E[\text{enter}] = 2(1-f) - f = 2 - 3f` }],
      quiz: [
        { q: "What does backward induction predict in the chain-store game without any doubt about the chain?", options: ["The chain fights everywhere", "Everyone enters and the chain always accommodates", "Nobody enters", "The chain leaves"], a: 1, why: "In the last town fighting is pointless, and that logic unravels back to the first town." },
        { q: "With these payoffs, an entrant stays out when the chance of a fight is above…", options: ["1/3", "1/2", "2/3", "1"], a: 2, why: R`Entering pays $2 - 3f$, which is negative when $f > 2/3$.` }
      ] },
    { id: "a2l4", title: "Cheap talk and Bayesian persuasion",
      body: R`<p>Information can also be shared on purpose. Two models are worth knowing.</p>
<p><b>1. Cheap talk</b> (Crawford &amp; Sobel 1982). An expert who knows the facts sends a message that costs nothing to send, and a decision maker acts on it. If their interests are close, the advice is informative. If the expert is <b>biased</b> (a real-estate agent who earns more when you buy a bigger house), the decision maker discounts the message, and only rough categories (“cheap / mid-range / expensive”) can be communicated. The bigger the bias, the coarser the information; with a large enough bias, nothing useful is said at all.</p>
<p><b>2. Bayesian persuasion</b> (Kamenica &amp; Gentzkow 2011). Now the sender commits in advance to <b>how</b> evidence will be produced, for example how thorough an investigation will be. Example: a prosecutor wants a conviction. A judge convicts only if the probability of guilt is at least 0.5. Before any evidence, 30% of suspects are guilty.</p>
<ul><li>No investigation: the judge's belief stays 0.3 &lt; 0.5. Nobody is convicted.</li>
<li>A perfect investigation: the guilty 30% are convicted.</li>
<li>The prosecutor's best design: always report “guilty” for guilty suspects, and also report “guilty” for an innocent suspect with probability 3/7.</li></ul>
<p>Check: the share of “guilty” reports is $0.3 + 0.7 \times 3/7 = 0.6$. Among them, the share truly guilty is $0.3 / 0.6 = 0.5$, just enough for the judge. So 60% of suspects are convicted, double the perfect-investigation rate, and the judge is following Bayes' rule correctly the whole time.</p>
<p class="key">The general rule: if the decision maker acts when belief $\ge t$ and the prior $\mu_0 < t$, the sender can make the action happen with probability $\mu_0 / t$. The widget below lets you try any prior and threshold.</p>
<p class="warn">Persuasion explains a lot of real design choices: how strict school exams are, how much a company tests a product before publishing results, how rating agencies grade. It also shows why rules about how evidence is produced matter, not just the evidence itself.</p>`,
      widget: "adv_persuasion", labName: "Bayesian persuasion: the prosecutor",
      formulas: [{ name: "Optimal persuasion probability (binary action)", tex: R`\Pr(\text{act}) = \min\!\Big(1,\ \frac{\mu_0}{t}\Big)` }, { name: "Posterior after a report", tex: R`\Pr(\text{guilty}\mid g)=\frac{\mu_0}{\mu_0+(1-\mu_0)\,x}` }],
      quiz: [
        { q: "In cheap talk, what happens as the expert's bias grows?", options: ["Advice becomes more precise", "Only coarser information can be communicated, and eventually none", "The decision maker ignores bias", "The expert must pay to talk"], a: 1, why: "A biased expert's fine distinctions are not believed, so only rough categories survive." },
        { q: "Prior 0.3, threshold 0.5. What share of suspects can the prosecutor get convicted with the best design?", options: ["30%", "50%", "60%", "100%"], a: 2, why: R`$\mu_0/t = 0.3/0.5 = 0.6$.` }
      ] }
  ]
});

MODULES.push({
  id: "a3", title: "Bargaining, matching and networks", icon: "🤝",
  intro: "Negotiating over time, matching people to places fairly, traffic jams that new roads make worse, and games played on networks.",
  lessons: [
    { id: "a3l1", title: "Bargaining over time: the Rubinstein model",
      body: R`<p>Nash bargaining (Module 11) picks a fair split but says nothing about <b>how</b> people negotiate. Ariel Rubinstein (1982) modelled the haggling itself: two players split a cake worth 1. Player 1 makes an offer; player 2 accepts or makes a counter-offer next period; and so on. Waiting is costly: a share received one period later is worth only $\delta$ times as much ($\delta$ is the <b>patience</b> or discount factor, between 0 and 1).</p>
<p><b>Start with a short version</b> (three rounds, both with $\delta = 0.9$), solved by backward induction:</p>
<table class="tbl"><tr><th>Round</th><th>Who offers</th><th>What the offer must give the other</th><th>Offerer keeps</th></tr>
<tr><td>3 (last)</td><td>Player 1</td><td>Nothing: player 2 has no future</td><td>1</td></tr>
<tr><td>2</td><td>Player 2</td><td>Player 1 can wait and get 1, worth $0.9 \times 1 = 0.9$ today</td><td>0.1</td></tr>
<tr><td>1</td><td>Player 1</td><td>Player 2 can wait and get 0.1, worth $0.9 \times 0.1 = 0.09$</td><td>0.91</td></tr></table>
<p>The first offer is accepted immediately. With no fixed end, Rubinstein showed the unique subgame-perfect outcome is an immediate agreement where player 1 gets</p>
$$x_1 = \frac{1-\delta_2}{1-\delta_1\delta_2},\qquad x_2 = 1 - x_1$$
<p>With $\delta_1 = \delta_2 = 0.9$: $x_1 = 0.1/0.19 \approx 0.526$. The first mover gets a little more, and as both become very patient the split approaches 50–50.</p>
<p class="key">Two lessons for real negotiations: <b>patience is power</b> (the more patient side gets more), and <b>delay is waste</b> (rational players agree at once). Real strikes and long negotiations usually mean someone has private information (Module 14).</p>`,
      widget: "adv_rubinstein", labName: "Rubinstein bargaining: patience is power",
      formulas: [{ name: "Rubinstein split", tex: R`x_1=\frac{1-\delta_2}{1-\delta_1\delta_2},\qquad x_2=\frac{\delta_2(1-\delta_1)}{1-\delta_1\delta_2}` }],
      quiz: [
        { q: "With δ₁ = δ₂ = 0.9, roughly what share does the first proposer get?", options: ["0.50", "0.53", "0.90", "1.00"], a: 1, why: R`$0.1/0.19 \approx 0.526$.` },
        { q: "If player 2 becomes more patient (δ₂ rises), player 1's share…", options: ["Rises", "Falls", "Stays the same", "Becomes zero immediately"], a: 1, why: R`A more patient responder can credibly wait, so the proposer must offer more: $x_1$ falls as $\delta_2$ rises.` }
      ] },
    { id: "a3l2", title: "Stable matching: students, schools and jobs",
      body: R`<p>Some markets cannot use prices: matching students to schools, doctors to hospitals, or applicants to internships. Each side has <b>preferences</b> over the other side. A matching is <b>stable</b> if there is no <b>blocking pair</b>: an applicant and a company who both prefer each other to the partners they were given. An unstable matching invites people to break the rules and make side deals.</p>
<p><b>The deferred-acceptance algorithm</b> (Gale &amp; Shapley 1962) always finds a stable matching:</p>
<ol><li>Every unmatched applicant applies to their favourite company that has not yet rejected them.</li>
<li>Each company keeps its best applicant so far <b>on hold</b> and rejects the others.</li>
<li>Repeat until nobody is rejected. Then the holds become final.</li></ol>
<p><b>Example.</b> Applicants Ana, Ben and Cara; companies X, Y and Z, one slot each.</p>
<table class="tbl"><tr><th>Applicant</th><th>Preferences</th><th>Company</th><th>Preferences</th></tr>
<tr><td>Ana</td><td>X &gt; Y &gt; Z</td><td>X</td><td>Ben &gt; Ana &gt; Cara</td></tr>
<tr><td>Ben</td><td>X &gt; Z &gt; Y</td><td>Y</td><td>Ana &gt; Cara &gt; Ben</td></tr>
<tr><td>Cara</td><td>Y &gt; X &gt; Z</td><td>Z</td><td>Cara &gt; Ben &gt; Ana</td></tr></table>
<ol><li>Ana and Ben apply to X; Cara applies to Y. X holds Ben and rejects Ana. Y holds Cara.</li>
<li>Ana applies to Y. Y prefers Ana to Cara: holds Ana, rejects Cara.</li>
<li>Cara applies to X. X prefers Ben: rejects Cara.</li>
<li>Cara applies to Z. Z holds Cara. Nobody is rejected: done.</li></ol>
<p>Result: Ana–Y, Ben–X, Cara–Z. Check for blocking pairs: Ana prefers X, but X prefers Ben; Cara prefers Y and X, but both prefer their own applicant. Stable.</p>
<p class="key">Facts worth remembering: the proposing side gets its <b>best</b> stable matching; truthfully listing preferences is a dominant strategy for the proposing side; and real systems (the US medical residency match, school choice in Boston and New York) use this algorithm. Alvin Roth and Lloyd Shapley won the 2012 Nobel prize for this work.</p>`,
      widget: "adv_matching", labName: "Stable matching step by step",
      formulas: [{ name: "Blocking pair (instability)", tex: R`a \succ_c \mu(c)\ \text{ and }\ c \succ_a \mu(a)` }],
      quiz: [
        { q: "When is a matching stable?", options: ["When everyone gets their first choice", "When no applicant and company both prefer each other to their assigned partners", "When companies propose", "When there are equal numbers on both sides"], a: 1, why: "Stability means no blocking pair exists." },
        { q: "In applicant-proposing deferred acceptance, which side gets its best stable matching?", options: ["The companies", "The applicants", "Neither", "Whoever has more members"], a: 1, why: "The proposing side does best among all stable matchings." }
      ] },
    { id: "a3l3", title: "Traffic, potential games and Braess's paradox",
      body: R`<p>Every morning 4,000 drivers travel from Town to City. There are two routes:</p>
<ul><li><b>Top</b>: a narrow road taking $T/100$ minutes when $T$ drivers use it, then a highway taking 45 minutes.</li>
<li><b>Bottom</b>: a highway (45 minutes), then a narrow road taking $B/100$ minutes.</li></ul>
<p>In equilibrium drivers split evenly (otherwise someone would switch): 2,000 each, so each trip takes $2000/100 + 45 = 65$ minutes.</p>
<p><b>Now the city builds a free, instant shortcut</b> joining the two narrow roads. A driver can take the first narrow road, the shortcut, then the second narrow road. If everyone does this, each narrow road carries 4,000 drivers: $40 + 0 + 40 = 80$ minutes. Is switching back worth it? The old top route would take $40 + 45 = 85$ minutes, which is worse. So everyone uses the shortcut, and <b>everyone's trip gets 15 minutes longer</b>. This is <b>Braess's paradox</b> (1968): adding capacity to a network can make the selfish equilibrium worse for everyone. It has been observed in real cities, and closing roads has sometimes sped up traffic.</p>
<p><b>Why do such games always have a pure equilibrium?</b> Route choice is a <b>congestion game</b>, and Rosenthal (1973) showed every congestion game is a <b>potential game</b>: there is one function $\Phi$ that goes up by exactly the amount a driver gains whenever any single driver switches route. Every switch that helps the switcher also improves $\Phi$, so step-by-step improvement must stop somewhere, at a Nash equilibrium. That is also why simple trial-and-error learning tends to settle down in potential games.</p>`,
      widget: "adv_braess", labName: "Braess's paradox: when a new road hurts",
      formulas: [{ name: "Rosenthal potential (cost version: drivers lower it)", tex: R`\Phi(s)=\sum_{\text{roads } e}\ \sum_{k=1}^{n_e(s)} c_e(k)` }, { name: "Potential game property", tex: R`u_i(s_i',s_{-i})-u_i(s_i,s_{-i})=\Phi(s_i',s_{-i})-\Phi(s_i,s_{-i})` }],
      quiz: [
        { q: "With 4,000 drivers, what does the free shortcut do to travel time?", options: ["Cuts it from 65 to 45 minutes", "Raises it from 65 to 80 minutes", "No change", "Raises it to 90 minutes"], a: 1, why: "Everyone uses the shortcut, overloading both narrow roads: 40 + 40 = 80 minutes." },
        { q: "Why does every congestion game have a pure Nash equilibrium?", options: ["Because it is zero-sum", "Because it is a potential game: improving switches always raise one function, so they must stop", "Because drivers are identical", "Because roads are finite"], a: 1, why: "Rosenthal's potential guarantees that improvement steps end at an equilibrium." }
      ] },
    { id: "a3l4", title: "Games on networks",
      body: R`<p>Often you interact only with your <b>neighbours</b>: friends, nearby shops, connected computers. A <b>network game</b> says who is connected to whom, and each player's payoff depends on their own action and their neighbours' actions.</p>
<p><b>Example: sharing Wi-Fi.</b> Four households live in a “star”: the middle house (M) is next to three others (A, B and C), which are not next to each other. A router costs ₱1,000 a month. Having internet (your own router or a neighbour's shared one) is worth ₱2,000 a month to each household.</p>
<table class="tbl"><tr><th>Equilibrium</th><th>Who buys</th><th>Total cost</th><th>Total net value</th></tr>
<tr><td>Hub buys</td><td>M only</td><td>₱1,000</td><td>4 × 2,000 − 1,000 = ₱7,000</td></tr>
<tr><td>Edges buy</td><td>A, B and C</td><td>₱3,000</td><td>4 × 2,000 − 3,000 = ₱5,000</td></tr></table>
<p>Both are Nash equilibria. In the first, A, B and C already use M's Wi-Fi, so buying is wasted money, and M has no neighbour with a router, so M buys (2,000 &gt; 1,000). In the second, M uses its neighbours' Wi-Fi, and each edge house has only M as a neighbour, who has none, so it buys. The network shape creates <b>several equilibria</b> with very different efficiency, and the well-connected player matters most.</p>
<p><b>Two kinds of network effects:</b></p>
<table class="tbl"><tr><th>Type</th><th>Meaning</th><th>Example</th></tr>
<tr><td>Substitutes</td><td>My neighbour's effort makes mine less needed</td><td>Wi-Fi sharing, guarding a shared fence, vaccinations</td></tr>
<tr><td>Complements</td><td>My neighbour's effort makes mine more valuable</td><td>Studying with friends, adopting the same app, joining a protest</td></tr></table>
<p class="key">The network decides who has influence. With complements, a <b>key player</b> (often the most central person) can lift or drop the whole group's effort (Ballester, Calvó-Armengol &amp; Zenou 2006). Targeting that person is how campaigns, teachers and marketers get the most from limited effort.</p>`,
      formulas: [{ name: "Payoff in a network game", tex: R`u_i = u_i\big(a_i,\ \{a_j\}_{j\in N(i)}\big)` }],
      quiz: [
        { q: "In the Wi-Fi star, why do A, B and C not buy when M has a router?", options: ["They cannot afford it", "They already get internet from M, so a router would add cost without value", "M forbids it", "Routers do not work at the edges"], a: 1, why: "With substitutes, a neighbour's purchase makes yours unnecessary." },
        { q: "Studying with friends, where friends' effort makes yours more valuable, is an example of…", options: ["Substitutes", "Complements", "A zero-sum game", "Cheap talk"], a: 1, why: "Effort that raises the value of others' effort is a strategic complement." }
      ] }
  ]
});
