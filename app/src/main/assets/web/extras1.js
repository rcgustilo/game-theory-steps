/* Game Theory Steps — plain-language summaries, worked examples and discussion questions.
   Part 1: Level 1 (modules 1–6). Keyed by lesson id; attached to lessons in course.js. */
var EXTRAS = {};

EXTRAS.m1l1 = {
  plain: "A game is any situation where your result depends on what other people choose, not only on what you choose.",
  ex: [{ t: "Two sari-sari stores and Sunday opening", b: R`<p>Aling Nena and Mang Ben run sari-sari stores on the same street. Each decides whether to open on Sunday.</p>
<table class="tbl"><tr><th>Ingredient</th><th>In this example</th></tr>
<tr><td>Players</td><td>Nena and Ben</td></tr>
<tr><td>Strategies</td><td>Open or Close on Sunday</td></tr>
<tr><td>Payoffs</td><td>Sunday profit. If only one opens, she or he gets all the Sunday customers; if both open, they share them</td></tr>
<tr><td>Information</td><td>Each decides on Saturday night without knowing the other's plan</td></tr></table>
<p>Because Nena's profit depends on Ben's choice and Ben's on Nena's, this is a game. Writing the four ingredients down already tells you what to find out next: how many Sunday customers there are, and what opening costs.</p>` }],
  disc: [
    { q: "Is deciding what to cook for yourself tonight a game? What would make it one?", a: "On its own, no: nobody else's choice changes your result. It becomes a game if, for example, you share the kitchen and the last eggs with a housemate, or a family member might also cook, so your best choice depends on theirs." },
    { q: "Name a situation from your own week that is a game, and list its four ingredients.", a: "Example: choosing a jeepney or bus route to work. Players: you and other commuters. Strategies: the routes. Payoffs: travel time. Information: you see traffic only after you choose. Any answer with other people's choices affecting yours is a good one." }
  ]
};

EXTRAS.m1l2 = {
  plain: "A payoff matrix is a table: one player picks a row, the other a column, and the cell shows what each gets.",
  ex: [{ t: "Two tricycle drivers choosing a terminal", b: R`<p>Two tricycle drivers each choose where to wait for passengers: the <b>Market</b> or the <b>School</b>. Payoffs are morning earnings in pesos.</p>
<table class="payoff"><tr><th></th><th>Driver 2: Market</th><th>Driver 2: School</th></tr>
<tr><th>Driver 1: Market</th><td>(300, 300)</td><td>(500, 400)</td></tr>
<tr><th>Driver 1: School</th><td>(400, 500)</td><td>(250, 250)</td></tr></table>
<p>How to read it: in the top-right cell, driver 1 is at the Market and driver 2 at the School, so driver 1 earns ₱500 and driver 2 earns ₱400. The Market has more passengers (₱500 alone, ₱300 each when shared); the School has fewer (₱400 alone, ₱250 each when shared).</p>
<p>We will come back to these two drivers several times in Modules 3 and 4.</p>` }],
  disc: [
    { q: "In the tricycle matrix, which cell is best for the two drivers together? Is that cell likely to happen?", a: "Market/School or School/Market: ₱900 in total, compared with ₱600 or ₱500 when they wait at the same place. Whether it happens depends on whether each one is happy staying put, which is exactly the Nash equilibrium question of Module 3." },
    { q: "Why do we always list the row player's payoff first?", a: "It is only a convention, but a useful one: once everyone agrees, a cell like (500, 400) can be read without labels. Mixing up the order is one of the most common beginner mistakes." }
  ]
};

EXTRAS.m1l2b = {
  plain: "Payoff numbers should come from somewhere: money calculations, time, probabilities or honest rankings.",
  ex: [{ t: "Choosing where to eat with a friend, using rankings", b: R`<p>You and a friend each choose a restaurant: <b>Ramen</b> or <b>Lechon</b>. Neither outcome involves money you can measure, so use rankings: 2 = together at my favourite, 1 = together at yours, 0 = apart.</p>
<table class="payoff"><tr><th></th><th>Friend: Ramen</th><th>Friend: Lechon</th></tr>
<tr><th>You: Ramen</th><td>(2, 1)</td><td>(0, 0)</td></tr>
<tr><th>You: Lechon</th><td>(0, 0)</td><td>(1, 2)</td></tr></table>
<p>You prefer Ramen; your friend prefers Lechon; both prefer being together to eating alone. Rankings are fine here because we will only ask “which outcome does each person prefer?” For questions about probabilities (Module 4) the size of the gaps matters, and you should think harder about the numbers.</p>` }],
  disc: [
    { q: "When is it enough to rank outcomes (3, 2, 1), and when do you need real numbers like pesos?", a: "Rankings are enough when you only compare outcomes one against another, as for dominance and pure Nash equilibria. You need real numbers, or at least meaningful gaps, when you mix or average outcomes, for example with probabilities, or when you add payoffs across people." },
    { q: "Think of a decision at work or school. How would you measure the payoffs?", a: "For example, a teacher setting homework could measure learning (test scores), time spent, or student satisfaction from a survey. A good answer names a measurement and a source of data." }
  ]
};

EXTRAS.m1l3 = {
  plain: "We usually assume everyone picks what is best for them, and that everyone knows that everyone does this.",
  ex: [{ t: "Guess two-thirds of the average", b: R`<p>Everyone in a class writes a whole number from 0 to 100. The winner is whoever is closest to <b>two-thirds of the class average</b>.</p>
<ul><li>A player who thinks others choose randomly expects an average near 50 and writes about 33.</li>
<li>A player who thinks everyone else reasons that way expects about 33 and writes about 22.</li>
<li>One more step gives about 15, then 10, … With full common knowledge of rationality, the only stopping point is <b>0</b>.</li></ul>
<p>In real classrooms, the winning number is usually well above 0, often somewhere in the teens or twenties. People reason only a few steps ahead. Game theory gives the benchmark; knowing how far real people deviate from it is part of good judgement.</p>` }],
  disc: [
    { q: "If you played the two-thirds game with your classmates, what number would you choose and why?", a: "A good answer thinks about the others: if they are beginners, many may choose 33 or 50, so the best guess might be around 20 to 25. Choosing 0 is correct only if everyone else is perfectly rational and knows it." },
    { q: "Is it realistic to assume people are rational? Give one case where it works well and one where it does not.", a: "It works well when stakes are high, people have experience and get feedback, such as professional traders or firms setting prices over many years. It works less well for one-time, complicated or emotional choices, such as the first time someone buys insurance." }
  ]
};

EXTRAS.m1l4 = {
  plain: "Before solving a game, decide its type: who moves when, whether gains and losses cancel out, and what people know.",
  ex: [{ t: "Classify four everyday games", b: R`<table class="tbl"><tr><th>Situation</th><th>Timing</th><th>Zero-sum?</th><th>Information</th><th>Main tool</th></tr>
<tr><td>Rock–Paper–Scissors</td><td>Simultaneous</td><td>Yes</td><td>Complete</td><td>Mixed strategies (Module 4)</td></tr>
<tr><td>Chess</td><td>Sequential</td><td>Yes</td><td>Perfect: you see every move</td><td>Backward induction (Module 6)</td></tr>
<tr><td>Two online shops pricing for a sale day</td><td>Simultaneous</td><td>No: both can gain or both can lose</td><td>Complete, roughly</td><td>Nash equilibrium (Module 3)</td></tr>
<tr><td>Salary negotiation where only you know your other offer</td><td>Sequential</td><td>No</td><td>Incomplete</td><td>Bayesian games (Module 9)</td></tr></table>` }],
  disc: [
    { q: "Is a basketball game zero-sum? Is the sale of a used phone zero-sum?", a: "The basketball result is zero-sum: one team's win is the other's loss. Selling a phone is not: if the buyer values it more than the seller does, both gain from the trade, so the total is positive." },
    { q: "Why does it matter whether moves are simultaneous or sequential?", a: "If you move second and can see the first move, you can respond to it, and the first mover can anticipate that. Simultaneous games are drawn as matrices and solved with best responses; sequential games are drawn as trees and solved backwards." }
  ]
};

EXTRAS.m2l1 = {
  plain: "A dominant strategy is best no matter what the others do. If you have one, use it.",
  ex: [{ t: "Guessing on a quiz with no penalty", b: R`<p>A multiple-choice quiz gives 1 point for a correct answer and 0 for a wrong or blank answer. On a question you are unsure about, should you guess or leave it blank?</p>
<table class="tbl"><tr><th>Your choice</th><th>If your guess is right</th><th>If your guess is wrong</th></tr>
<tr><td>Guess</td><td>1</td><td>0</td></tr>
<tr><td>Leave blank</td><td>0</td><td>0</td></tr></table>
<p>Guessing is never worse and is sometimes better, so it <b>weakly</b> dominates leaving the answer blank (Module 2, lesson 4 explains “weakly”). Now suppose a wrong answer costs 1/3 of a point and there are four options. If you can rule out two options, guessing earns $\tfrac12(1) + \tfrac12(-\tfrac13) = \tfrac13 > 0$ on average, so guessing still pays. Changing the rules changes which strategy is best.</p>` }],
  disc: [
    { q: "Can you think of a real choice where one option is best no matter what others do?", a: "Examples: wearing a seatbelt (safer whatever other drivers do), or bidding your true value in a second-price auction (Module 12). Many everyday choices do depend on others, which is why dominance is not always available." },
    { q: "If both players have a dominant strategy, is the result always good for them?", a: "No. In the Prisoner's Dilemma (next lesson) both have a dominant strategy, and the result is worse for both than if they had cooperated." }
  ]
};

EXTRAS.m2l2 = {
  plain: "Each player has a reason to act selfishly, and when both do, both end up worse off than if they had cooperated.",
  ex: [{ t: "Two stores and advertising", b: R`<p>Two stores on the same street each decide whether to pay for Facebook ads. Ads mostly steal customers from the other store rather than bringing new ones. Payoffs are weekly profit in thousand pesos.</p>
<table class="payoff"><tr><th></th><th>B: No ads</th><th>B: Ads</th></tr>
<tr><th>A: No ads</th><td>(50, 50)</td><td>(25, 70)</td></tr>
<tr><th>A: Ads</th><td>(70, 25)</td><td>(40, 40)</td></tr></table>
<p>For A: if B does not advertise, ads give 70 instead of 50; if B advertises, ads give 40 instead of 25. Advertising is dominant, and the same holds for B. Both advertise and earn 40 each, although both would earn 50 without ads. That is a Prisoner's Dilemma. The pattern T &gt; R &gt; P &gt; S holds: 70 &gt; 50 &gt; 40 &gt; 25, and 2R = 100 &gt; T + S = 95, so steady cooperation would beat taking turns.</p>` }],
  disc: [
    { q: "Give two real situations that work like a Prisoner's Dilemma.", a: "Overfishing (each boat catches more, the stock collapses), arms races, students all hiring tutors to beat a curve, countries delaying climate action. In each, the individual gain from defecting is real, but everyone defecting is worse for all." },
    { q: "How do people escape Prisoner's Dilemmas in real life?", a: "By repeating the interaction so that cheating is punished later (Module 8), by contracts and laws that change the payoffs, by reputation, or by norms and trust. Each of these changes the game so that cooperation is no longer a losing move." }
  ]
};

EXTRAS.m2l3 = {
  plain: "Cross out strategies that are always worse, one at a time, because rational players will never use them.",
  ex: [{ t: "Solving a 2×3 game by elimination", b: R`<table class="payoff"><tr><th></th><th>Left</th><th>Middle</th><th>Right</th></tr>
<tr><th>Up</th><td>(1, 0)</td><td>(1, 2)</td><td>(0, 1)</td></tr>
<tr><th>Down</th><td>(0, 3)</td><td>(0, 1)</td><td>(2, 0)</td></tr></table>
<ol><li>Column player: compare Middle with Right. Middle gives 2 &gt; 1 against Up and 1 &gt; 0 against Down. Right is strictly dominated: cross it out.</li>
<li>Row player, with only Left and Middle left: Up gives 1 &gt; 0 and 1 &gt; 0. Down is now dominated: cross it out.</li>
<li>Column player, against Up only: Middle gives 2 &gt; 0. Cross out Left.</li></ol>
<p>Only (Up, Middle) remains, with payoffs (1, 2). Note that Down was not dominated at the start (it is best against Right); it only became dominated after Right was removed. That is why the method is “iterated”.</p>` }],
  disc: [
    { q: "Why can we remove a dominated strategy of the other player before deciding our own move?", a: "Because we assume the other player is rational (never plays a dominated strategy) and that we know it. Each removal uses one more level of “I know that you know that I am rational”." },
    { q: "What happens if no strategy is dominated?", a: "Elimination stops and gives no answer. Most games are like that, and we need Nash equilibrium (Module 3)." }
  ]
};

EXTRAS.m2l4 = {
  plain: "A strategy that is never worse and sometimes better is weakly dominant, but removing weakly worse strategies can give different answers in different orders.",
  ex: [{ t: "The order of elimination changes the answer", b: R`<table class="payoff"><tr><th></th><th>Left</th><th>Right</th></tr>
<tr><th>Up</th><td>(1, 1)</td><td>(0, 0)</td></tr>
<tr><th>Middle</th><td>(1, 1)</td><td>(2, 1)</td></tr>
<tr><th>Down</th><td>(0, 0)</td><td>(2, 1)</td></tr></table>
<p><b>Order 1.</b> Up is weakly dominated by Middle (1 = 1 and 2 &gt; 0): remove Up. Against Middle and Down, Right gives the column player (1, 1) and Left gives (1, 0): remove Left. We end with Right and payoffs <b>(2, 1)</b>.</p>
<p><b>Order 2.</b> Down is weakly dominated by Middle (1 &gt; 0 and 2 = 2): remove Down. Against Up and Middle, Left gives (1, 1) and Right gives (0, 1): remove Right. We end with Left and payoffs <b>(1, 1)</b>.</p>
<p>Two different answers from the same game. With <b>strict</b> dominance the order never matters; with weak dominance it can.</p>` }],
  disc: [
    { q: "Why is eliminating weakly dominated strategies risky?", a: "Because the result can depend on the order, and you may throw away a Nash equilibrium. It is safe to use when one strategy is weakly dominant for a player (like truthful bidding in Module 12), but not as an automatic procedure." },
    { q: "Give a real-life case of a weakly dominant choice.", a: "Bidding your true value in a second-price (eBay-style) auction: it is never worse than any other bid and sometimes strictly better. Guessing on a quiz with no penalty is another." }
  ]
};

EXTRAS.m3l1 = {
  plain: "Your best response is your best choice, given what the others are doing.",
  ex: [{ t: "Best responses for the tricycle drivers", b: R`<p>Use the tricycle game from Module 1 (Market/School).</p>
<ul><li>If driver 2 is at the Market, driver 1 compares Market (300) with School (400): best response <b>School</b>.</li>
<li>If driver 2 is at the School, driver 1 compares Market (500) with School (250): best response <b>Market</b>.</li></ul>
<p>The game is symmetric, so driver 2's best responses are the same. Underline them:</p>
<table class="payoff"><tr><th></th><th>2: Market</th><th>2: School</th></tr>
<tr><th>1: Market</th><td>(300, 300)</td><td>(<u>500</u>, <u>400</u>)</td></tr>
<tr><th>1: School</th><td>(<u>400</u>, <u>500</u>)</td><td>(250, 250)</td></tr></table>
<p>Each driver wants to be where the other is <b>not</b>. That “do the opposite” pattern is called an anti-coordination game.</p>` }],
  disc: [
    { q: "Does a best response depend on what the other player actually does, or on what you believe they will do?", a: "On what you believe. In a simultaneous game you cannot see the other choice, so you best-respond to your belief. At a Nash equilibrium those beliefs turn out to be correct." },
    { q: "Can a player have two best responses at once?", a: "Yes, when two strategies give the same highest payoff. This happens in mixed equilibria, where a player is exactly indifferent (Module 4)." }
  ]
};

EXTRAS.m3l2 = {
  plain: "A Nash equilibrium is a situation where nobody can do better by changing only their own choice.",
  ex: [{ t: "Checking every cell of the tricycle game", b: R`<table class="tbl"><tr><th>Cell</th><th>Can driver 1 gain by switching?</th><th>Can driver 2?</th><th>Nash?</th></tr>
<tr><td>Market, Market (300, 300)</td><td>Yes: School gives 400</td><td>Yes</td><td>No</td></tr>
<tr><td>Market, School (500, 400)</td><td>No: School gives 250</td><td>No: Market gives 300</td><td><b>Yes</b></td></tr>
<tr><td>School, Market (400, 500)</td><td>No</td><td>No</td><td><b>Yes</b></td></tr>
<tr><td>School, School (250, 250)</td><td>Yes: Market gives 500</td><td>Yes</td><td>No</td></tr></table>
<p>There are two equilibria: the drivers split up. Which driver gets the busy Market is not decided by the theory; habit, who arrives first or a simple agreement can settle it.</p>` }],
  disc: [
    { q: "A Nash equilibrium is “stable”. Does that mean it is fair or good?", a: "No. It only means nobody wants to change alone. In the tricycle game one driver earns ₱500 and the other ₱400, and in the Prisoner's Dilemma the equilibrium is bad for both." },
    { q: "Why do we only check changes by one player at a time?", a: "Because in a non-cooperative game players cannot sign binding agreements to change together. If two players could coordinate a joint change, we would be in cooperative game theory (Module 11)." }
  ]
};

EXTRAS.m3l3 = {
  plain: "Some games have several equilibria, and the real question becomes which one people will coordinate on.",
  ex: [{ t: "Which messaging app?", b: R`<p>Two friends each install one messaging app, A or B. They can only chat if they use the same one. App A is slightly better.</p>
<table class="payoff"><tr><th></th><th>Friend: A</th><th>Friend: B</th></tr>
<tr><th>You: A</th><td>(3, 3)</td><td>(0, 0)</td></tr>
<tr><th>You: B</th><td>(0, 0)</td><td>(2, 2)</td></tr></table>
<p>Both (A, A) and (B, B) are equilibria. If everyone already uses B, switching alone to A gives you 0, so a whole group can stay stuck on the worse app. This is why networks with many users are hard to replace.</p>
<p><b>Focal points.</b> Thomas Schelling (Nobel 2005) asked people where they would meet a stranger in New York with no way to communicate. Many chose Grand Central Station at noon. In Manila, many people would choose a famous landmark such as Rizal Park. Shared culture helps pick an equilibrium.</p>` }],
  disc: [
    { q: "Give an example where a whole society coordinates on one equilibrium.", a: "Driving on the right side of the road, using a shared currency, a standard phone charger, the language of a meeting. Any of these could have been different, but once everyone uses one, nobody gains by switching alone." },
    { q: "How could a group move from the worse equilibrium (B, B) to the better one (A, A)?", a: "By communicating and switching together, by a leader or rule that announces the change (a school says “all classes use A from Monday”), or by making the new option compatible with the old one during the transition." }
  ]
};

EXTRAS.m3l4 = {
  plain: "An outcome is efficient if nobody can be made better off without hurting someone else; equilibria are not always efficient.",
  ex: [{ t: "Welfare in the tricycle game", b: R`<table class="tbl"><tr><th>Outcome</th><th>Payoffs</th><th>Total</th><th>Pareto efficient?</th></tr>
<tr><td>Market, Market</td><td>(300, 300)</td><td>600</td><td>No: (500, 400) is better for both</td></tr>
<tr><td>Market, School</td><td>(500, 400)</td><td>900</td><td>Yes</td></tr>
<tr><td>School, Market</td><td>(400, 500)</td><td>900</td><td>Yes</td></tr>
<tr><td>School, School</td><td>(250, 250)</td><td>500</td><td>No</td></tr></table>
<p>Here both equilibria happen to be efficient. In the store-advertising game of Module 2 the equilibrium (40, 40) is not efficient, because (50, 50) is better for both.</p>` }],
  disc: [
    { q: "Is the outcome with the highest total always the “best”?", a: "Not necessarily. A total of ₱900 split 900/0 has the same total as 450/450, but many people would call the second fairer. Efficiency and fairness are different questions." },
    { q: "Why might a government care when an equilibrium is inefficient?", a: "Because everyone could be better off, and rules can change the game: taxes on pollution, fishing quotas or contracts can move people to a better outcome." }
  ]
};

EXTRAS.m4l1 = {
  plain: "When being predictable can be exploited, the best plan is to be unpredictable on purpose.",
  ex: [{ t: "Surprise quizzes", b: R`<p>A teacher wants students to study every week, and students want to study only when there is a quiz. If the teacher always gives quizzes on Fridays, students study only on Thursday nights. If the teacher picks the quiz day at random, students must stay prepared all week.</p>
<p>Being predictable lets the other side exploit you. The same logic explains why a basketball defender cannot always guard the left side, why a goalkeeper cannot always dive the same way, and why security checks are random.</p>` }],
  disc: [
    { q: "Does randomizing mean acting without thinking?", a: "No. The probabilities are chosen carefully so that the opponent cannot gain by guessing. A player who mixes 50/50 when 70/30 is right will be exploited." },
    { q: "Where else in everyday life is being unpredictable valuable?", a: "Ticket inspections on trains, tax audits, sports plays, poker, and when to launch a sale. In each, the other side would exploit any fixed pattern." }
  ]
};

EXTRAS.m4l2 = {
  plain: "With mixed strategies, you average the payoffs, weighting each cell by how likely it is.",
  ex: [{ t: "Expected earnings of a tricycle driver", b: R`<p>In the tricycle game, suppose each driver goes to the Market half the time ($p = q = 0.5$). Each cell then happens with probability $0.5 \times 0.5 = 0.25$.</p>
$$E[u_1] = 0.25(300) + 0.25(500) + 0.25(400) + 0.25(250) = 362.5$$
<p>Driver 1 expects ₱362.50 per morning. Check the meaning: in 100 mornings, about 25 would be at each cell, and the average earning would be about ₱362.50.</p>` }],
  disc: [
    { q: "Does an expected payoff of ₱362.50 mean the driver earns ₱362.50 every morning?", a: "No. Each morning the driver earns 300, 500, 400 or 250. ₱362.50 is the long-run average over many mornings." },
    { q: "When is the expected payoff a poor guide to a decision?", a: "When the decision happens only once and a bad outcome would be very costly, or when people dislike risk. Then the spread of outcomes matters, not only the average." }
  ]
};

EXTRAS.m4l3 = {
  plain: "In a mixed equilibrium, each player mixes in just the way that leaves the other player indifferent between their options.",
  ex: [{ t: "The mixed equilibrium of the tricycle game", b: R`<p>Let driver 2 go to the Market with probability $q$. Driver 1's expected earnings:</p>
$$\text{Market: } 300q + 500(1-q) = 500 - 200q$$
$$\text{School: } 400q + 250(1-q) = 250 + 150q$$
<p>Driver 1 is willing to mix only if these are equal: $500 - 200q = 250 + 150q$, so $350q = 250$ and $q = 5/7 \approx 0.71$. By symmetry driver 1 also goes to the Market with probability 5/7.</p>
<p>Each driver expects $500 - 200 \times 5/7 \approx ₱357$, less than in either pure equilibrium (₱400 or ₱500), because sometimes both end up at the same place. Coordination is valuable.</p>` }],
  disc: [
    { q: "Why does driver 2's probability depend on driver 1's payoffs, and not on driver 2's own?", a: "Because driver 2 mixes so that driver 1 cannot exploit her. Her probability is chosen to make driver 1 indifferent, so it is determined by driver 1's payoffs. This surprises almost everyone at first." },
    { q: "Why is the mixed equilibrium worse for both drivers than the pure ones?", a: "Because random choices sometimes put both drivers at the same terminal, where they share passengers. Any way of coordinating, even a simple rule like “odd days you take the Market”, would make both better off." }
  ]
};

EXTRAS.m4l4 = {
  plain: "Every finite game has at least one equilibrium if we allow mixing, and real sports players mix close to the predicted rates.",
  ex: [{ t: "Tennis serves", b: R`<p>A server aims Left or Right; the receiver leans Left or Right. Entries are the server's chance of winning the point.</p>
<table class="payoff"><tr><th></th><th>Receiver leans L</th><th>Receiver leans R</th></tr>
<tr><th>Serve L</th><td>0.50</td><td>0.80</td></tr>
<tr><th>Serve R</th><td>0.90</td><td>0.60</td></tr></table>
<p><b>Server's mix</b> $p$ on Left must make the receiver indifferent: $0.5p + 0.9(1-p) = 0.8p + 0.6(1-p)$, so $0.9 - 0.4p = 0.6 + 0.2p$ and $p = 0.5$.</p>
<p><b>Receiver's mix</b> $q$ on leaning Left makes the server indifferent: $0.5q + 0.8(1-q) = 0.9q + 0.6(1-q)$, so $0.8 - 0.3q = 0.6 + 0.3q$ and $q = 1/3$.</p>
<p>The server wins $0.5(0.5) + 0.5(0.9) = 0.70$ of points. Studies of professional tennis (Walker &amp; Wooders 2001) found that top players' serves win at nearly equal rates on both sides, as the theory predicts.</p>` }],
  disc: [
    { q: "The receiver leans Left only 1/3 of the time, even though the server serves Left half the time. Why?", a: "The receiver's mix is set by the server's payoffs, not by the server's mix. Leaning Left 1/3 of the time is exactly what makes the server equally happy serving either way." },
    { q: "Why do you think professional players come close to the theory without solving equations?", a: "Years of practice and feedback: any pattern an opponent can exploit gets punished, so players drift toward the unexploitable mix. This is an early hint of the “learning” idea in Level 4." }
  ]
};

EXTRAS.m5l1 = {
  plain: "In a zero-sum game, whatever one player gains, the other loses, so there is pure conflict.",
  ex: [{ t: "A fixed prize", b: R`<p>Two salespeople compete for a single ₱20,000 commission. Whatever one wins, the other does not. Only one payoff needs to be written: if salesperson A gets ₱12,000, B gets ₱8,000.</p>
<p>By contrast, two companies doing a joint project are <b>not</b> in a zero-sum game: if the project succeeds, both can gain. Many disagreements feel zero-sum but are not, and noticing that is often the first step to a better deal.</p>` }],
  disc: [
    { q: "Is competition between two shops for customers zero-sum?", a: "Partly. If total customers are fixed, gaining one means the other loses one. But prices, quality and advertising can also grow or shrink the total market, so it is not purely zero-sum." },
    { q: "Why is it useful to recognise that a situation is NOT zero-sum?", a: "Because then there are gains from cooperation to find: trades, shared costs or joint projects that make both sides better off." }
  ]
};

EXTRAS.m5l2 = {
  plain: "A cautious player picks the option whose worst case is best; in zero-sum games this cautious plan is a good guide.",
  ex: [{ t: "Maximin and minimax in a 3×3 game", b: R`<p>Entries are what the column player pays the row player.</p>
<table class="payoff"><tr><th></th><th>C1</th><th>C2</th><th>C3</th><th>Row minimum</th></tr>
<tr><th>R1</th><td>3</td><td>−1</td><td>2</td><td>−1</td></tr>
<tr><th>R2</th><td>1</td><td>0</td><td>4</td><td><b>0</b></td></tr>
<tr><th>R3</th><td>−2</td><td>5</td><td>−3</td><td>−3</td></tr>
<tr><th>Column maximum</th><td><b>3</b></td><td>5</td><td>4</td><td></td></tr></table>
<p>Maximin = 0 (row R2 guarantees at least 0). Minimax = 3 (column C1 never pays more than 3). Since $0 \ne 3$, there is no saddle point: each player can do better by mixing, and the true value lies between 0 and 3.</p>` }],
  disc: [
    { q: "Why is maximin always less than or equal to minimax?", a: "The row player's guaranteed amount can never exceed what the column player can hold him to. If it did, both guarantees could not be true at once." },
    { q: "Is playing it safe (maximin) a good idea in non-zero-sum games too?", a: "Not always. In non-zero-sum games the other player is not trying to hurt you, so protecting against the worst case can mean giving up outcomes that are good for both, like cooperating." }
  ]
};

EXTRAS.m5l3 = {
  plain: "A saddle point is a cell that is the smallest in its row and the largest in its column; it solves the game.",
  ex: [{ t: "Finding a saddle point", b: R`<table class="payoff"><tr><th></th><th>C1</th><th>C2</th><th>C3</th><th>Row minimum</th></tr>
<tr><th>R1</th><td>5</td><td><b>3</b></td><td>4</td><td><b>3</b></td></tr>
<tr><th>R2</th><td>2</td><td>1</td><td>6</td><td>1</td></tr>
<tr><th>R3</th><td>4</td><td>2</td><td>3</td><td>2</td></tr>
<tr><th>Column maximum</th><td>5</td><td><b>3</b></td><td>6</td><td></td></tr></table>
<p>Maximin = 3 = minimax. The entry 3 at (R1, C2) is the smallest in its row and the largest in its column: a saddle point. The value of the game is 3. The row player plays R1, the column player C2, and neither can do better by switching alone.</p>` }],
  disc: [
    { q: "If a zero-sum game has a saddle point, does either player need to keep their plan secret?", a: "No. Announcing the saddle-point strategy does not help the opponent, because it is already a best response. Secrecy only matters when there is no saddle point and players must mix." },
    { q: "Can a game have two saddle points? What would their values be?", a: "Yes, and they always have the same value. Any two saddle points of a zero-sum game give the same number." }
  ]
};

EXTRAS.m5l4 = {
  plain: "Without a saddle point, each side mixes; simple formulas give the best mix and the value.",
  ex: [{ t: "Solving a 2×2 zero-sum game", b: R`<p>$A = \begin{pmatrix} 3 & -1 \\ -2 & 1 \end{pmatrix}$ (what column pays row). Row minima −1, −2; column maxima 3, 1: no saddle point. With $a = 3, b = -1, c = -2, d = 1$, the denominator is $a - b - c + d = 3 + 1 + 2 + 1 = 7$.</p>
$$p^* = \frac{d-c}{7} = \frac{3}{7},\qquad q^* = \frac{d-b}{7} = \frac{2}{7},\qquad v = \frac{ad-bc}{7} = \frac{3-2}{7} = \frac17$$
<p>Check: against $q^* = 2/7$, row 1 earns $3(2/7) - 1(5/7) = 1/7$ and row 2 earns $-2(2/7) + 1(5/7) = 1/7$. The row player is indifferent, as expected, and wins on average 1/7 per play.</p>` }],
  disc: [
    { q: "The value is positive (1/7). Who is favoured by this game?", a: "The row player: with optimal play on both sides, the row player wins 1/7 per round on average, and no strategy of the column player can prevent it." },
    { q: "Why should you check that there is no saddle point before using the mixing formula?", a: "If there is a saddle point, the formula can give probabilities outside 0 to 1 or a wrong answer. The pure saddle-point strategies are then the solution." }
  ]
};

EXTRAS.m6l1 = {
  plain: "A game tree shows who moves first, what they can do, and what happens after each choice.",
  ex: [{ t: "A product launch drawn as a tree", b: R`<p>Firm A decides whether to <b>Launch</b> a new snack. If it launches, firm B decides whether to <b>Copy</b> it. Payoffs (A, B) in million pesos:</p>
<table class="tbl"><tr><th>Path</th><th>Payoffs (A, B)</th></tr>
<tr><td>A: Don't launch</td><td>(0, 0)</td></tr>
<tr><td>A: Launch → B: Copy</td><td>(2, 1)</td></tr>
<tr><td>A: Launch → B: Don't copy</td><td>(5, 0)</td></tr></table>
<p>Drawn as a tree: one node for A with two branches; at the end of “Launch”, a node for B with two branches; payoffs at the four endings. B moves second and sees A's choice, so this is a game of <b>perfect information</b>.</p>` }],
  disc: [
    { q: "In the launch game, what will B do if A launches, and so what should A do?", a: "B copies (1 is better than 0). Knowing that, A compares Launch, which gives 2, with Don't launch, which gives 0, and launches. This is backward induction, the next lesson." },
    { q: "What changes if B cannot see whether A launched before deciding?", a: "Then B's two nodes become one information set, and the game is really simultaneous. Module 14 deals with such games." }
  ]
};

EXTRAS.m6l2 = {
  plain: "Solve a sequential game from the end: work out the last mover's choice, then the one before, and so on back to the start.",
  ex: [{ t: "The centipede game", b: R`<p>A pot grows each time a player passes. At each stage the mover can <b>Take</b> (end the game) or <b>Pass</b>.</p>
<table class="tbl"><tr><th>Stage</th><th>Mover</th><th>Take gives (1, 2)</th></tr>
<tr><td>1</td><td>Player 1</td><td>(4, 1)</td></tr>
<tr><td>2</td><td>Player 2</td><td>(2, 8)</td></tr>
<tr><td>3</td><td>Player 1</td><td>(16, 4)</td></tr>
<tr><td>End (all passed)</td><td></td><td>(8, 32)</td></tr></table>
<ol><li>Stage 3: player 1 takes (16 &gt; 8).</li>
<li>Stage 2: player 2 knows that, so passing gives her 4; taking gives 8. She takes.</li>
<li>Stage 1: player 1 knows that, so passing gives him 2; taking gives 4. He takes.</li></ol>
<p>Backward induction predicts the game ends at once with (4, 1), although (8, 32) was possible. In laboratory experiments (McKelvey &amp; Palfrey 1992) most people pass for a while. Trust and doubts about others' rationality matter.</p>` }],
  disc: [
    { q: "Why might real people pass in the centipede game even though theory says take?", a: "They may trust the other player, care about fairness, or believe the other player is not a perfect backward-inductor. If there is a good chance the other will pass, passing early can actually pay." },
    { q: "Name a real situation where thinking backwards from the end helps.", a: "Planning a negotiation (what will they do if talks fail?), a chess endgame, saving for retirement, or deciding how to study for a final exam by working back from the exam date." }
  ]
};

EXTRAS.m6l3 = {
  plain: "A threat only works if carrying it out would actually be in your interest when the time comes.",
  ex: [{ t: "A parent's threat", b: R`<p>A parent says: “If you don't finish your homework, the whole family skips the beach trip.” Payoffs (child, parent):</p>
<table class="tbl"><tr><th>Path</th><th>Payoffs</th></tr>
<tr><td>Child does homework → trip</td><td>(2, 3)</td></tr>
<tr><td>Child skips → parent cancels trip</td><td>(0, 0)</td></tr>
<tr><td>Child skips → parent goes anyway</td><td>(3, 1)</td></tr></table>
<p>If the child skips, cancelling gives the parent 0 and going gives 1, so the parent would go anyway. The threat is not credible, and a clever child knows it. A credible punishment hurts the child but not the parent, for example “no phone tonight”.</p>
<p><b>Commitment</b> makes a threat credible by removing your own escape route: a company signs a contract with a penalty, a negotiator says “my boss will not approve more”, a student pays for a gym membership in advance.</p>` }],
  disc: [
    { q: "Give an example of a threat or promise that is not credible, and explain why.", a: "A store saying “we will match any price, forever, even below cost”, or a friend saying “I will never speak to you again”. In both, carrying it out would hurt the person making it, so others expect them to back down." },
    { q: "How can limiting your own options make you stronger?", a: "If you cannot back down, the other side must take your threat seriously. Burning bridges, signing contracts, public promises and automatic rules all work this way." }
  ]
};

EXTRAS.m6l4 = {
  plain: "Theory says the proposer offers almost nothing and the responder accepts; real people often reject unfair offers.",
  ex: [{ t: "What happens in real ultimatum games", b: R`<p>Hundreds of experiments around the world (starting with Güth, Schmittberger &amp; Schwarze 1982) show a consistent pattern:</p>
<ul><li>Most proposers offer between 40% and 50%.</li>
<li>Offers below about 20% are often rejected, even though rejecting means getting nothing.</li></ul>
<p>So with ₱100, offering ₱1 is a bad plan in practice. If a responder rejects anything below ₱30, the proposer's best offer is ₱30, keeping ₱70. Game theory still works: we just need payoffs that include feelings about fairness, not only money.</p>` }],
  disc: [
    { q: "Is rejecting a low offer irrational?", a: "Not if the person cares about fairness or about teaching the proposer a lesson. Rationality means doing what best serves your goals, and money is not the only goal." },
    { q: "How would you change the payoffs to include fairness?", a: "Subtract a penalty for unequal splits, for example u = money − 0.5 × (how much less I get than the other). With this, a responder rejects offers that are too unequal, matching the experiments." }
  ]
};
