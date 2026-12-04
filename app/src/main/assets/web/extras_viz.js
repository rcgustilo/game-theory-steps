/* Game Theory Steps — charts for the worked examples. Each entry draws one chart (with the helpers in widgets.js)
   and gives a caption that explains how to read it. Attached to the first worked example of the lesson. */
var VIZ = {};
(function () {
  function line(f, x0, x1, n) { var p = []; for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n; p.push([x, f(x)]); } return p; }

  VIZ.m1l2 = { cap: "Earnings of each driver in the four possible situations. The tallest bars are when the drivers split up; both waiting at the same place is worst.", draw: function () {
    return W.barChart({ cats: ["Market\nMarket", "Market\nSchool", "School\nMarket", "School\nSchool"], series: [{ name: "Driver 1 (₱)", values: [300, 500, 400, 250], color: "var(--c1)" }, { name: "Driver 2 (₱)", values: [300, 400, 500, 250], color: "var(--c2)" }], yMax: 600, fmt: function (v) { return String(v); } }); } };

  VIZ.m1l3 = { cap: "Each extra step of “I think that they think…” multiplies the guess by 2/3, so the guesses fall toward 0. Real classes usually stop after one to three steps.", draw: function () {
    return W.barChart({ cats: ["Random\n(50)", "1 step", "2 steps", "3 steps", "4 steps", "5 steps"], series: [{ name: "Guess", values: [50, 33.3, 22.2, 14.8, 9.9, 6.6], color: "var(--c3)" }], yMax: 60, fmt: function (v) { return v.toFixed(0); } }); } };

  VIZ.m2l2 = { cap: "Profits in the four situations. Compare the first group (no ads, 50 each) with the last (both advertise, 40 each): both stores lose by advertising, yet each is tempted to.", draw: function () {
    return W.barChart({ cats: ["Neither\nadvertises", "Only B", "Only A", "Both"], series: [{ name: "Store A", values: [50, 25, 70, 40], color: "var(--c1)" }, { name: "Store B", values: [50, 70, 25, 40], color: "var(--c2)" }], yMax: 80, fmt: function (v) { return String(v); } }); } };

  VIZ.m3l4 = { cap: "Total earnings (welfare) of the two drivers in each situation. The two equilibria are also the two best outcomes for the pair: ₱900.", draw: function () {
    return W.barChart({ cats: ["Market\nMarket", "Market\nSchool", "School\nMarket", "School\nSchool"], series: [{ name: "Total ₱", values: [600, 900, 900, 500], color: "var(--c3)" }], yMax: 1000, fmt: function (v) { return String(v); } }); } };

  VIZ.m4l3 = { cap: "Driver 1's expected earnings from each terminal as driver 2's chance of going to the Market (q) rises. The lines cross at q = 5/7 ≈ 0.71: only there is driver 1 willing to mix.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 1, yMin: 200, yMax: 520, xLabel: "q = chance driver 2 is at the Market", yLabel: "driver 1 expects (₱)",
      series: [{ name: "go to Market: 500 − 200q", pts: line(function (q) { return 500 - 200 * q; }, 0, 1, 20), color: "var(--c1)" }, { name: "go to School: 250 + 150q", pts: line(function (q) { return 250 + 150 * q; }, 0, 1, 20), color: "var(--c2)" }],
      dots: [{ x: 5 / 7, y: 500 - 200 * 5 / 7, label: "q = 5/7" }] }); } };

  VIZ.m4l4 = { cap: "The server's chance of winning for each serve, as the receiver leans Left more often. At q = 1/3 both serves win 70% of points: the server cannot exploit the receiver.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 1, yMin: 0.4, yMax: 1, xLabel: "q = chance the receiver leans Left", yLabel: "server wins the point",
      series: [{ name: "serve Left: 0.8 − 0.3q", pts: line(function (q) { return 0.8 - 0.3 * q; }, 0, 1, 20), color: "var(--c1)" }, { name: "serve Right: 0.6 + 0.3q", pts: line(function (q) { return 0.6 + 0.3 * q; }, 0, 1, 20), color: "var(--c2)" }],
      dots: [{ x: 1 / 3, y: 0.7, label: "0.70" }] }); } };

  VIZ.m5l4 = { cap: "The row player's average winnings from each row as the column player's chance of column 1 (q) rises. They meet at q = 2/7, where both rows pay the value 1/7.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 1, yMin: -2.2, yMax: 3.2, xLabel: "q = chance of column 1", yLabel: "row player's average",
      series: [{ name: "row 1: 4q − 1", pts: line(function (q) { return 4 * q - 1; }, 0, 1, 20), color: "var(--c1)" }, { name: "row 2: 1 − 3q", pts: line(function (q) { return 1 - 3 * q; }, 0, 1, 20), color: "var(--c2)" }],
      hlines: [{ y: 0 }], dots: [{ x: 2 / 7, y: 1 / 7, label: "v = 1/7" }] }); } };

  VIZ.m6l2 = { cap: "Payoffs if the game stops at each stage. The pot keeps growing, so both would gain by passing, but backward induction says player 1 takes at stage 1.", draw: function () {
    return W.barChart({ cats: ["Stage 1", "Stage 2", "Stage 3", "All pass"], series: [{ name: "Player 1", values: [4, 2, 16, 8], color: "var(--c1)" }, { name: "Player 2", values: [1, 8, 4, 32], color: "var(--c2)" }], yMax: 35, fmt: function (v) { return String(v); } }); } };

  VIZ.m7l1 = { cap: "Each line shows one bakery's best output for every output of the other (its reaction function). They cross at 15 and 15: the Cournot equilibrium.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 45, yMin: 0, yMax: 45, xLabel: "bakery 1 output q₁ (tens of packs)", yLabel: "bakery 2 output q₂",
      series: [{ name: "bakery 1's best reply q₁ = (45 − q₂)/2", pts: [[22.5, 0], [0, 45]], color: "var(--c1)" }, { name: "bakery 2's best reply q₂ = (45 − q₁)/2", pts: [[0, 22.5], [45, 0]], color: "var(--c2)" }],
      dots: [{ x: 15, y: 15, label: "equilibrium (15, 15)" }] }); } };

  VIZ.m7l3 = { cap: "Profits per morning in each market structure (₱ per ten-pack unit). Moving first raises the leader's profit above the Cournot level and pushes the follower below it.", draw: function () {
    return W.barChart({ cats: ["Cournot", "Stackelberg"], series: [{ name: "Bakery 1", values: [225, 253.1], color: "var(--c1)" }, { name: "Bakery 2", values: [225, 126.6], color: "var(--c2)" }], yMax: 300, fmt: function (v) { return v.toFixed(0); } }); } };

  VIZ.m7l4 = { cap: "A bakery's profit in each case. Cheating (285) beats keeping the cartel (253), which beats competition (225); the partner who is cheated gets only about 190.", draw: function () {
    return W.barChart({ cats: ["Keep cartel\n(R)", "Cheat\n(T)", "Compete\n(P)", "Cheated\n(S)"], series: [{ name: "Profit", values: [253.1, 284.8, 225, 189.8], color: "var(--c3)" }], yMax: 320, fmt: function (v) { return v.toFixed(0); } }); } };

  VIZ.m8l2 = { cap: "Total value of each plan as the chance of meeting again (δ) rises. Below δ = 0.5 cheating pays more; above it, keeping prices wins, and by more and more.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 0.9, yMin: 0, yMax: 32, xLabel: "δ = chance of another week", yLabel: "total value (₱ thousand)",
      series: [{ name: "keep prices: 3/(1 − δ)", pts: line(function (d) { return 3 / (1 - d); }, 0, 0.9, 45), color: "var(--c1)" }, { name: "cheat once: 5 + δ/(1 − δ)", pts: line(function (d) { return 5 + d / (1 - d); }, 0, 0.9, 45), color: "var(--c2)" }],
      vlines: [{ x: 0.5, label: "δ = 0.5" }] }); } };

  VIZ.m8l3 = { cap: "Totals over 5 rounds. Tit-for-Tat loses its match against Always Defect (4 vs 9), but two Tit-for-Tats earn 15 each, three times what two defectors earn.", draw: function () {
    return W.barChart({ cats: ["TFT vs AllD", "TFT vs TFT", "AllD vs AllD"], series: [{ name: "First player", values: [4, 15, 5], color: "var(--c1)" }, { name: "Second player", values: [9, 15, 5], color: "var(--c2)" }], yMax: 18, fmt: function (v) { return String(v); } }); } };

  VIZ.m9l1 = { cap: "Your belief that the supplier is reliable: before any delivery, after an on-time one, and after a late one. Bad news moves the belief more.", draw: function () {
    return W.barChart({ cats: ["Before", "After on-time", "After late"], series: [{ name: "Chance reliable (%)", values: [70, 84, 28], color: "var(--c3)" }], yMax: 100, fmt: function (v) { return v + "%"; } }); } };

  VIZ.m9l2 = { cap: "Expected profit for a bidder who values the item at 0.8, for every possible bid. Bidding too low rarely wins; bidding too high leaves little profit. The peak is at 0.4, half the value.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 0.8, yMin: 0, yMax: 0.36, xLabel: "your bid b", yLabel: "expected profit (v − b) × 2b",
      series: [{ name: "value v = 0.8", pts: line(function (b) { return (0.8 - b) * 2 * b; }, 0, 0.5, 50), color: "var(--c1)" }], dots: [{ x: 0.4, y: 0.32, label: "best bid 0.4" }] }); } };

  VIZ.m9l3 = { cap: "Total warranty cost for each maker by warranty length. The poor maker's cost passes the ₱1,500 premium at 1.5 years; the good maker's only at 7.5 years. Between them the warranty separates the two.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 8, yMin: 0, yMax: 3000, xLabel: "warranty length (years)", yLabel: "cost to the maker (₱)",
      series: [{ name: "poor maker: 1,000 per year", pts: [[0, 0], [3, 3000]], color: "var(--c2)" }, { name: "good maker: 200 per year", pts: [[0, 0], [8, 1600]], color: "var(--c1)" }],
      hlines: [{ y: 1500 }], vlines: [{ x: 1.5, label: "1.5" }, { x: 7.5, label: "7.5" }] }); } };

  VIZ.m10l1 = { cap: "Fitness of each habit as the share of fixed-price shops (x) grows. Left of the crossing at x = 0.5 haggling earns more and spreads; right of it, fixed prices win.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 1, yMin: 0.8, yMax: 3.2, xLabel: "x = share using fixed prices (A)", yLabel: "fitness",
      series: [{ name: "fixed prices: 1 + 2x", pts: [[0, 1], [1, 3]], color: "var(--c1)" }, { name: "haggling: 2", pts: [[0, 2], [1, 2]], color: "var(--c2)" }], dots: [{ x: 0.5, y: 2, label: "tipping point" }] }); } };

  VIZ.m10l2 = { cap: "Fitness of Hawks and Doves as the share of Hawks grows. Where Hawk is above Dove, Hawks spread; where below, they shrink. The population settles where the lines cross, at 40% Hawks.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 1, yMin: -3.2, yMax: 4.2, xLabel: "share of Hawks", yLabel: "fitness",
      series: [{ name: "Hawk: 4 − 7x", pts: [[0, 4], [1, -3]], color: "var(--c2)" }, { name: "Dove: 2 − 2x", pts: [[0, 2], [1, 0]], color: "var(--c1)" }], hlines: [{ y: 0 }], dots: [{ x: 0.4, y: 1.2, label: "V/C = 0.4" }] }); } };

  VIZ.m10l4 = { cap: "The share of fixed-price shops over time, from two starting points. From 0.4 it falls to 0; from 0.6 it rises to 1. The replicator equation moves away from the tipping point at 0.5.", draw: function () {
    function run(x) { var p = [[0, x]], dt = 0.1; for (var i = 1; i <= 300; i++) { x += dt * x * (1 - x) * (2 * x - 1); if (i % 5 === 0) p.push([i * dt, x]); } return p; }
    return W.lineChart({ xMin: 0, xMax: 30, yMin: 0, yMax: 1, xLabel: "time", yLabel: "share x of fixed prices",
      series: [{ name: "start at 0.6", pts: run(0.6), color: "var(--c1)" }, { name: "start at 0.4", pts: run(0.4), color: "var(--c2)" }], hlines: [{ y: 0.5 }] }); } };

  VIZ.m11l2 = { cap: "Total savings each group can get on its own (bars). Any split must give every group at least its bar, and all three together exactly ₱350.", draw: function () {
    return W.barChart({ cats: ["Ana+Ben", "Ana+Cara", "Ben+Cara", "All three"], series: [{ name: "v(S), ₱ saved", values: [200, 200, 100, 350], color: "var(--c3)" }], yMax: 400, fmt: function (v) { return String(v); } }); } };

  VIZ.m11l3 = { cap: "The Shapley value of the carpool: Ana gets the most because her route links the others.", draw: function () {
    return W.barChart({ cats: ["Ana", "Ben", "Cara"], series: [{ name: "Shapley share (₱)", values: [150, 100, 100], color: "var(--c1)" }], yMax: 200, fmt: function (v) { return String(v); } }); } };

  VIZ.m11l4 = { cap: "The Nash product (seller's gain × buyer's gain, both in thousand pesos) for each price. It is largest at ₱50,000, splitting the ₱20,000 gain equally.", draw: function () {
    return W.lineChart({ xMin: 40, xMax: 60, yMin: 0, yMax: 110, xLabel: "price (₱ thousand)", yLabel: "(price − 40) × (60 − price)",
      series: [{ name: "Nash product", pts: line(function (p) { return (p - 40) * (60 - p); }, 40, 60, 40), color: "var(--c1)" }], dots: [{ x: 50, y: 100, label: "₱50,000" }] }); } };

  VIZ.m12l3 = { cap: "Equilibrium bids for every value, with 2, 3 and 5 bidders. More rivals push bids closer to the 45° line, where bid = value.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 1000, yMin: 0, yMax: 1000, xLabel: "your value (₱)", yLabel: "your bid (₱)",
      series: [{ name: "bid = value", pts: [[0, 0], [1000, 1000]], color: "var(--muted)", dash: "4 3" }, { name: "2 bidders", pts: [[0, 0], [1000, 500]], color: "var(--c1)" }, { name: "3 bidders", pts: [[0, 0], [1000, 667]], color: "var(--c2)" }, { name: "5 bidders", pts: [[0, 0], [1000, 800]], color: "var(--c3)" }] }); } };

  VIZ.a1l1 = { cap: "Each driver's average satisfaction under three arrangements. The 1/3–1/3–1/3 traffic light beats both the mixed equilibrium and a plain 50/50 light.", draw: function () {
    return W.barChart({ cats: ["Mixed Nash", "50/50 light", "Light with\n“both yield”"], series: [{ name: "Each driver", values: [14 / 3, 4.5, 5], color: "var(--c1)" }], yMax: 6, fmt: function (v) { return v.toFixed(2); } }); } };

  VIZ.a2l3 = { cap: "The entrant's average payoff from entering, for each chance f that the chain fights. It drops below zero at f = 2/3: past that, entrants stay out.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 1, yMin: -1.2, yMax: 2.2, xLabel: "f = chance the chain fights", yLabel: "entrant's payoff 2 − 3f",
      series: [{ name: "enter", pts: [[0, 2], [1, -1]], color: "var(--c1)" }, { name: "stay out", pts: [[0, 0], [1, 0]], color: "var(--c2)", dash: "5 4" }], dots: [{ x: 2 / 3, y: 0, label: "f = 2/3" }] }); } };

  VIZ.a2l4 = { cap: "Share of graduates hired under each grading policy. The designed policy hires two in three, more than honest grading.", draw: function () {
    return W.barChart({ cats: ["No grades", "Honest grades", "Designed grades"], series: [{ name: "Hired (%)", values: [0, 40, 66.7], color: "var(--c3)" }], yMax: 100, fmt: function (v) { return v.toFixed(0) + "%"; } }); } };

  VIZ.a3l1 = { cap: "The first proposer's share when both are equally patient. Impatient players (low δ) give the proposer a big advantage; very patient players split almost 50–50.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 0.99, yMin: 0.45, yMax: 1, xLabel: "patience δ (same for both)", yLabel: "proposer's share 1/(1 + δ)",
      series: [{ name: "first proposer", pts: line(function (d) { return 1 / (1 + d); }, 0, 0.99, 40), color: "var(--c1)" }], hlines: [{ y: 0.5 }], dots: [{ x: 0.9, y: 1 / 1.9, label: "δ = 0.9" }] }); } };

  VIZ.a3l3 = { cap: "Minutes per trip at equilibrium, with and without the shortcut. Where the dashed line is above the solid one (3,000 to 9,000 drivers), the new road makes everyone slower.", draw: function () {
    var a = [], b = [];
    for (var n = 1000; n <= 9500; n += 250) { a.push([n, n / 200 + 45]); b.push([n, n <= 4500 ? n / 50 : n <= 9000 ? 90 : n / 200 + 45]); }
    return W.lineChart({ xMin: 1000, xMax: 9500, yMin: 0, yMax: 100, xLabel: "drivers", yLabel: "minutes", series: [{ name: "without shortcut", pts: a, color: "var(--c1)" }, { name: "with shortcut", pts: b, color: "var(--c2)", dash: "5 4" }] }); } };

  VIZ.m13l1 = { cap: "Each destination's monthly payoff in the four cases (₱ thousand). Free-riding (17) tempts more than cooperating (16), but cooperating beats the case where neither contributes (10).", draw: function () {
    return W.barChart({ cats: ["Both\ncontribute (R)", "You free-ride\n(T)", "Neither\n(P)", "You are\nfree-ridden (S)"], series: [{ name: "Payoff", values: [16, 17, 10, 9], color: "var(--c3)" }], yMax: 20, fmt: function (v) { return String(v); } }); } };

  VIZ.m13l2 = { cap: "One unit of a student's effort: what it gives back to that student, what it costs, and what it gives the whole group. The group gains, but the student alone loses.", draw: function () {
    return W.barChart({ cats: ["Return to you", "Cost to you", "Return to group"], series: [{ name: "Grade points", values: [0.5, 1, 2], color: "var(--c1)" }], yMax: 2.4, fmt: function (v) { return String(v); } }); } };
})();
