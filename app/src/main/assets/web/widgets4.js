/* Game Theory Steps — interactive tools for Modules 13, 17 and 18: public goods, Hotelling, principal–agent,
   fictitious play, chaos in learning, level-k, quantal response, voting rules and the winner's curse.
   Uses the chart helpers of widgets.js. Mounted with the prefix "nx_". */
var W4 = (function () {
  "use strict";
  var h = W.h, fmt = W.fmt, NS = "http://www.w3.org/2000/svg";
  function sv(tag, attrs, text) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (text != null) e.textContent = text; return e; }
  function slider(label, min, max, step, val, onInput, dig) {
    var wrap = h("label", { class: "sl" }), top = h("div", { class: "sl-top" });
    var out = h("b", null, fmt(val, dig == null ? 2 : dig));
    top.appendChild(h("span", null, label)); top.appendChild(out);
    var inp = h("input", { type: "range", min: min, max: max, step: step, value: val });
    inp.addEventListener("input", function () { out.textContent = fmt(+inp.value, dig == null ? 2 : dig); onInput(+inp.value); });
    wrap.appendChild(top); wrap.appendChild(inp);
    wrap.set = function (v) { inp.value = v; out.textContent = fmt(v, dig == null ? 2 : dig); };
    return wrap;
  }
  function buttons(list) {
    var row = h("div", { class: "btnrow" });
    list.forEach(function (b) { var x = h("button", { class: "btn ghost" }, b[0]); x.onclick = b[1]; row.appendChild(x); });
    return row;
  }
  function seg(options, cur, onPick) {
    var row = h("div", { class: "seg", style: "margin:6px 0;flex-wrap:wrap" }), btns = [];
    options.forEach(function (o, i) {
      var b = h("button", { class: i === cur ? "on" : "" }, o);
      b.onclick = function () { btns.forEach(function (x) { x.className = ""; }); b.className = "on"; onPick(i); };
      btns.push(b); row.appendChild(b);
    });
    return row;
  }
  function pill(kind, t) { return "<span class='pill " + kind + "'>" + t + "</span>"; }
  function put(box, node) { box.innerHTML = ""; box.appendChild(node); }
  function whyBox(html) {
    var d = h("details", { class: "numsrc" });
    d.appendChild(h("summary", null, "ⓘ Where do the default numbers come from?"));
    d.appendChild(h("div", { class: "whybody" }, html));
    return d;
  }
  function peso(x) { return "₱" + Math.round(x).toLocaleString("en-US"); }

  // simple scatter plot (for the bifurcation diagram)
  function scatter(opts) {
    var Wd = 360, Ht = 230, L = 44, Rm = 12, T = 12, B = 40;
    var svg = sv("svg", { viewBox: "0 0 " + Wd + " " + Ht, class: "chart", role: "img" });
    function X(x) { return L + (x - opts.xMin) / (opts.xMax - opts.xMin) * (Wd - L - Rm); }
    function Y(y) { return T + (1 - (y - opts.yMin) / (opts.yMax - opts.yMin)) * (Ht - T - B); }
    var i, t;
    for (i = 0; i <= 5; i++) { t = opts.yMin + (opts.yMax - opts.yMin) * i / 5; svg.appendChild(sv("line", { x1: L, x2: Wd - Rm, y1: Y(t), y2: Y(t), class: "grid" })); svg.appendChild(sv("text", { x: L - 5, y: Y(t) + 3, class: "tick", "text-anchor": "end" }, fmt(t, 1))); }
    for (i = 0; i <= 5; i++) { t = opts.xMin + (opts.xMax - opts.xMin) * i / 5; svg.appendChild(sv("text", { x: X(t), y: Ht - B + 13, class: "tick", "text-anchor": "middle" }, fmt(t, 2))); }
    svg.appendChild(sv("line", { x1: L, x2: Wd - Rm, y1: Ht - B, y2: Ht - B, class: "axis" }));
    svg.appendChild(sv("line", { x1: L, x2: L, y1: T, y2: Ht - B, class: "axis" }));
    if (opts.xLabel) svg.appendChild(sv("text", { x: (L + Wd - Rm) / 2, y: Ht - 6, class: "alabel", "text-anchor": "middle" }, opts.xLabel));
    if (opts.yLabel) svg.appendChild(sv("text", { x: 11, y: (T + Ht - B) / 2, class: "alabel", "text-anchor": "middle", transform: "rotate(-90 11 " + ((T + Ht - B) / 2) + ")" }, opts.yLabel));
    var d = "";
    opts.pts.forEach(function (p) { d += "M" + X(p[0]).toFixed(1) + "," + Y(p[1]).toFixed(1) + "h0.9"; });
    svg.appendChild(sv("path", { d: d, stroke: "var(--c1)", "stroke-width": 1.4, fill: "none", "stroke-linecap": "round" }));
    (opts.vlines || []).forEach(function (v) { svg.appendChild(sv("line", { x1: X(v.x), x2: X(v.x), y1: T, y2: Ht - B, stroke: v.color || "var(--c2)", "stroke-dasharray": "4 3", "stroke-width": 1.5 })); if (v.label) { var nearR = X(v.x) > Wd - 70; svg.appendChild(sv("text", { x: X(v.x) + (nearR ? -4 : 4), y: T + 11, class: "vlabel", "text-anchor": nearR ? "end" : "start" }, v.label)); } });
    var wrap = h("div", { class: "chartwrap" }); wrap.appendChild(svg); return wrap;
  }

  // ---------- 1. public goods ----------
  function publicgoods(el) {
    var n = 4, r = 2, E = 100;
    el.appendChild(h("div", { class: "wtitle" }, "Your payoff when k of the other players contribute everything"));
    el.appendChild(slider("Group size n", 2, 10, 1, n, function (v) { n = v; draw(); }, 0));
    el.appendChild(slider("Multiplier r", 0.5, 12, 0.5, r, function (v) { r = v; draw(); }, 1));
    var out = h("div", { class: "winfo" }), chart = h("div");
    el.appendChild(chart); el.appendChild(out);
    function draw() {
      var give = [], keep = [];
      for (var k = 0; k <= n - 1; k++) { give.push([k, (r / n) * E * (k + 1)]); keep.push([k, E + (r / n) * E * k]); }
      put(chart, W.lineChart({ xMin: 0, xMax: Math.max(1, n - 1), xLabel: "other players who contribute ₱100", yLabel: "your payoff (₱)",
        series: [{ name: "you contribute ₱100", pts: give, color: "var(--c1)" }, { name: "you contribute 0", pts: keep, color: "var(--c2)", dash: "5 4" }] }));
      var mpcr = r / n, gap = E * (1 - mpcr);
      out.innerHTML = "Each peso you give returns <b>" + fmt(mpcr, 2) + "</b> to you (MPCR = r/n)." +
        "<br>" + (mpcr < 1 ? pill("bad", "free-riding pays: you keep " + peso(gap) + " more by giving nothing") : mpcr > 1 ? pill("good", "r ≥ n: contributing pays even for you") : pill("mid", "you are indifferent")) +
        "<br>Everyone gives: each gets <b>" + peso(r * E) + "</b>. Nobody gives: each gets <b>" + peso(E) + "</b>. " +
        (r > 1 ? pill("good", "the group gains from contributions (r > 1)") : pill("bad", "contributions destroy value (r < 1)"));
    }
    draw();
    el.appendChild(whyBox("The default values (4 players, ₱100 each, multiplier 2) are the standard design of public goods experiments, such as Fehr and Gächter (2000). The two lines are parallel: the gap between them, ₱100 × (1 − r/n), is your private gain from free-riding, whatever the others do."));
  }

  // ---------- 2. Hotelling ----------
  function hotelling(el) {
    var A = 0.2, B = 0.6;
    el.appendChild(h("div", { class: "wtitle" }, "Two carts on a 1 km beach; customers walk to the nearer cart"));
    var sa = slider("Cart A position (km)", 0, 1, 0.01, A, function (v) { A = v; draw(); });
    var sb = slider("Cart B position (km)", 0, 1, 0.01, B, function (v) { B = v; draw(); });
    el.appendChild(sa); el.appendChild(sb);
    function share(a, b) { if (Math.abs(a - b) < 1e-9) return 0.5; return a < b ? (a + b) / 2 : 1 - (a + b) / 2; }
    function best(mine, other) { // best response on a grid, staying just next to the rival
      var bestX = mine, bestS = -1;
      for (var x = 0; x <= 1.0001; x += 0.01) { var s = share(x, other); if (s > bestS + 1e-9) { bestS = s; bestX = x; } }
      return Math.round(bestX * 100) / 100;
    }
    el.appendChild(buttons([["A: best response", function () { A = best(A, B); sa.set(A); draw(); }], ["B: best response", function () { B = best(B, A); sb.set(B); draw(); }], ["Both at 0.25 / 0.75", function () { A = 0.25; B = 0.75; sa.set(A); sb.set(B); draw(); }]]));
    var vis = h("div"), out = h("div", { class: "winfo" });
    el.appendChild(vis); el.appendChild(out);
    function draw() {
      var sA = share(A, B), mid = (A + B) / 2;
      var svg = sv("svg", { viewBox: "0 0 360 70", class: "chart" });
      var X = function (x) { return 14 + x * 332; };
      var leftCol = A <= B ? "var(--c1)" : "var(--c2)", rightCol = A <= B ? "var(--c2)" : "var(--c1)";
      if (Math.abs(A - B) < 1e-9) { svg.appendChild(sv("rect", { x: X(0), y: 30, width: 332, height: 10, fill: "var(--chip)" })); }
      else {
        svg.appendChild(sv("rect", { x: X(0), y: 30, width: X(mid) - X(0), height: 10, fill: leftCol, opacity: 0.35 }));
        svg.appendChild(sv("rect", { x: X(mid), y: 30, width: X(1) - X(mid), height: 10, fill: rightCol, opacity: 0.35 }));
      }
      [[A, "A", "var(--c1)"], [B, "B", "var(--c2)"]].forEach(function (c, i) {
        svg.appendChild(sv("circle", { cx: X(c[0]), cy: 35, r: 7, fill: c[2] }));
        svg.appendChild(sv("text", { x: X(c[0]), y: i ? 62 : 20, class: "vlabel", "text-anchor": "middle" }, c[1]));
      });
      svg.appendChild(sv("text", { x: X(0), y: 58, class: "tick" }, "0")); svg.appendChild(sv("text", { x: X(1), y: 58, class: "tick", "text-anchor": "end" }, "1 km"));
      put(vis, svg);
      var walk = 0, N = 1000; for (var i = 0; i < N; i++) { var x = (i + 0.5) / N; walk += Math.min(Math.abs(x - A), Math.abs(x - B)); } walk /= N;
      out.innerHTML = "Cart A serves <b>" + fmt(sA * 100, 1) + "%</b>, cart B serves <b>" + fmt((1 - sA) * 100, 1) + "%</b>." +
        "<br>Average walk for a customer: <b>" + fmt(walk * 1000, 0) + " m</b> (the best possible is 125 m, with carts at 0.25 and 0.75)." +
        "<br>" + (Math.abs(A - 0.5) < 0.011 && Math.abs(B - 0.5) < 0.011 ? pill("mid", "both at the centre: the Nash equilibrium") : pill("good", "press the best-response buttons a few times"));
    }
    draw();
    el.appendChild(whyBox("Customers are spread evenly along the beach, prices are equal, and each customer walks to the nearer cart. A best response moves a cart to the position that gives it the largest share, which is right next to the rival on the side with more customers."));
  }

  // ---------- 3. principal–agent ----------
  function agent(el) {
    var r = 2, s2 = 0.25, c = 1;
    el.appendChild(h("div", { class: "wtitle" }, "Total surplus for each bonus rate b (effort e = b/c)"));
    el.appendChild(slider("Agent's risk aversion r", 0, 10, 0.1, r, function (v) { r = v; draw(); }, 1));
    el.appendChild(slider("Noise in output σ²", 0, 2, 0.05, s2, function (v) { s2 = v; draw(); }));
    el.appendChild(slider("Effort cost c", 0.5, 3, 0.1, c, function (v) { c = v; draw(); }, 1));
    var chart = h("div"), out = h("div", { class: "winfo" });
    el.appendChild(chart); el.appendChild(out);
    function surplus(b) { var e = b / c; return e - c * e * e / 2 - r / 2 * b * b * s2; }
    function draw() {
      var pts = [], eff = [], risk = [];
      for (var i = 0; i <= 100; i++) { var b = i / 100; pts.push([b, surplus(b)]); eff.push([b, b / c - b * b / (2 * c)]); risk.push([b, -r / 2 * b * b * s2]); }
      var bs = 1 / (1 + r * c * s2);
      put(chart, W.lineChart({ xMin: 0, xMax: 1, xLabel: "bonus rate b", yLabel: "value",
        series: [{ name: "total surplus", pts: pts, color: "var(--c1)" }, { name: "effort value minus effort cost", pts: eff, color: "var(--c3)", dash: "4 3", width: 1.8 }, { name: "risk cost", pts: risk, color: "var(--c2)", dash: "2 3", width: 1.8 }],
        vlines: [{ x: bs, label: "b* = " + fmt(bs, 2) }], dots: [{ x: bs, y: surplus(bs) }] }));
      out.innerHTML = "Best bonus rate <b>b* = 1/(1 + r·c·σ²) = " + fmt(bs, 2) + "</b>; the agent's effort is <b>e* = " + fmt(bs / c, 2) + "</b>; total surplus " + fmt(surplus(bs), 3) + "." +
        "<br>" + (bs > 0.85 ? pill("good", "strong incentives: little risk to share") : bs < 0.4 ? pill("bad", "weak incentives: results are mostly luck, or the agent fears risk") : pill("mid", "a balance of salary and bonus"));
    }
    draw();
    el.appendChild(whyBox("This is the linear contract model of Holmström and Milgrom (1987). Defaults: effort cost e²/2 (c = 1), risk aversion r = 2 and output noise σ² = 0.25, which give b* = 2/3. The fixed salary does not change effort, so it is not shown; it only divides the surplus."));
  }

  // ---------- 4. fictitious play ----------
  function fp(el) {
    var games = [
      { name: "Matching Pennies", A: [[1, -1], [-1, 1]], B: [[-1, 1], [1, -1]], acts: ["H", "T"] },
      { name: "Rock–Paper–Scissors", A: [[0, -1, 1], [1, 0, -1], [-1, 1, 0]], B: null, acts: ["R", "P", "S"] },
      { name: "Shapley's game", A: [[0, 0, 1], [1, 0, 0], [0, 1, 0]], B: null, acts: ["R", "P", "S"] }
    ];
    games.forEach(function (g) { if (!g.B) { g.B = g.A.map(function (row, i) { return row.map(function (_, j) { return g.A[j][i]; }); }); } });
    var gi = 0, T = 3000;
    el.appendChild(h("div", { class: "wtitle" }, "Share of the first action in each player's history"));
    el.appendChild(seg(games.map(function (g) { return g.name; }), 0, function (i) { gi = i; draw(); }));
    el.appendChild(slider("Rounds", 200, 20000, 100, T, function (v) { T = v; draw(); }, 0));
    var chart = h("div"), out = h("div", { class: "winfo" });
    el.appendChild(chart); el.appendChild(out);
    function br(M, opp, asRow) {
      var n = M.length, best = 0, bv = -1e9;
      for (var a = 0; a < n; a++) { var v = 0; for (var b = 0; b < opp.length; b++) v += (asRow ? M[a][b] : M[b][a]) * opp[b]; if (v > bv + 1e-12) { bv = v; best = a; } }
      return best;
    }
    function draw() {
      var g = games[gi], n = g.acts.length, c1 = [], c2 = [], i, a1 = 0, a2 = n > 2 ? 1 : 1;
      for (i = 0; i < n; i++) { c1.push(0); c2.push(0); }
      var p1 = [], p2 = [], step = Math.max(1, Math.floor(T / 300));
      for (var t = 1; t <= T; t++) {
        c1[a1]++; c2[a2]++;
        if (t % step === 0) { p1.push([t, c1[0] / t]); p2.push([t, c2[0] / t]); }
        var n1 = br(g.A, c2, true), n2 = br(g.B, c1, false);
        a1 = n1; a2 = n2;
      }
      var eq = 1 / n;
      put(chart, W.lineChart({ xMin: 0, xMax: T, yMin: 0, yMax: 1, xLabel: "round", yLabel: "share of " + g.acts[0],
        series: [{ name: "player 1", pts: p1, color: "var(--c1)" }, { name: "player 2", pts: p2, color: "var(--c2)", dash: "5 4" }],
        hlines: [{ y: eq }] }));
      var f1 = c1.map(function (x) { return fmt(x / T, 3); }).join(", "), f2 = c2.map(function (x) { return fmt(x / T, 3); }).join(", ");
      out.innerHTML = "After " + T.toLocaleString("en-US") + " rounds: player 1 frequencies (" + g.acts.join(", ") + ") = (" + f1 + "); player 2 = (" + f2 + "). The dashed line is the Nash share " + fmt(eq, 3) + "." +
        "<br>" + (gi === 2 ? pill("bad", "the swings grow: fictitious play cycles forever") : pill("good", "the frequencies close in on the mixed equilibrium"));
    }
    draw();
    el.appendChild(whyBox("Each player starts with a different action and then always plays a best response to the other's past frequencies (ties go to the first action). In Rock–Paper–Scissors a tie scores 0 and a loss −1; in Shapley's game a tie and a loss both score 0, which is what makes the cycles grow."));
  }

  // ---------- 5. chaos in learning ----------
  function chaos(el) {
    var A = 90, k = 2.2;
    el.appendChild(h("div", { class: "wtitle" }, "Cournot firms that learn by gradient steps: q′ = q + α·q·(a − c − 3q), with a − c = 90"));
    var mode = 0;
    el.appendChild(seg(["Time path", "Bifurcation diagram"], 0, function (i) { mode = i; draw(); }));
    var sk = slider("Speed k = α(a − c)", 0.5, 2.95, 0.01, k, function (v) { k = v; draw(); });
    el.appendChild(sk);
    el.appendChild(buttons([["Stable (1.5)", function () { k = 1.5; sk.set(k); draw(); }], ["2-cycle (2.2)", function () { k = 2.2; sk.set(k); draw(); }], ["4-cycle (2.5)", function () { k = 2.5; sk.set(k); draw(); }], ["Chaos (2.8)", function () { k = 2.8; sk.set(k); draw(); }]]));
    var chart = h("div"), out = h("div", { class: "winfo" });
    el.appendChild(chart); el.appendChild(out);
    function f(q, kk) { return q + (kk / A) * q * (A - 3 * q); }
    function lyap(kk) { var q = 20, s = 0, t; for (t = 0; t < 500; t++) q = f(q, kk); for (t = 0; t < 3000; t++) { s += Math.log(Math.abs(1 + (kk / A) * (A - 6 * q)) + 1e-12); q = f(q, kk); } return s / 3000; }
    function draw() {
      if (mode === 0) {
        var a = [], b = [], q1 = 20, q2 = 20.001;
        for (var t = 0; t <= 60; t++) { a.push([t, q1]); b.push([t, q2]); q1 = f(q1, k); q2 = f(q2, k); }
        put(chart, W.lineChart({ xMin: 0, xMax: 60, yMin: 0, yMax: 45, xLabel: "period", yLabel: "output q",
          series: [{ name: "start 20", pts: a, color: "var(--c1)" }, { name: "start 20.001", pts: b, color: "var(--c2)", dash: "4 3", width: 1.8 }], hlines: [{ y: 30 }] }));
      } else {
        var pts = [];
        for (var kk = 0.5; kk <= 2.95; kk += 0.0049) { var q = 20; for (var i = 0; i < 300; i++) q = f(q, kk); for (i = 0; i < 60; i++) { q = f(q, kk); pts.push([kk, q]); } }
        put(chart, scatter({ xMin: 0.5, xMax: 2.95, yMin: 0, yMax: 45, xLabel: "speed k = α(a − c)", yLabel: "long-run outputs", pts: pts, vlines: [{ x: k, label: "k = " + fmt(k, 2) }, { x: 2, color: "var(--muted)" }] }));
      }
      var L = lyap(k);
      out.innerHTML = "Equilibrium output 30. Stability needs k &lt; 2; here k = <b>" + fmt(k, 2) + "</b>." +
        "<br>Lyapunov exponent ≈ <b>" + fmt(L, 3) + "</b> " + (L > 0.01 ? pill("bad", "chaos: nearby paths separate") : k > 2 ? pill("mid", "a stable cycle") : pill("good", "converges to the equilibrium")) +
        (mode === 0 ? "<br><span class='muted'>The two paths start 0.001 apart. With chaos they soon look completely different.</span>" : "<br><span class='muted'>Each dot is an output visited in the long run. One dot = equilibrium, two = 2-cycle, a smear = chaos.</span>");
    }
    draw();
    el.appendChild(whyBox("Linear demand P = a − b(q₁ + q₂) with a − c = 90 and b = 1, so the Cournot output is 30. Both firms use the same gradient rule and start at the same output, so they stay equal. The rule is a rescaled logistic map with r = 1 + k, which is why the famous cascade to chaos appears near k = 2.57."));
  }

  // ---------- 6. level-k ----------
  function levelk(el) {
    var p = 2 / 3, tau = 1.5;
    el.appendChild(h("div", { class: "wtitle" }, "Guess p × the average: level-k guesses and cognitive hierarchy"));
    el.appendChild(slider("Target fraction p", 0.1, 0.95, 0.01, p, function (v) { p = v; draw(); }));
    el.appendChild(slider("Average thinking steps τ", 0.2, 5, 0.1, tau, function (v) { tau = v; draw(); }, 1));
    var chart = h("div"), out = h("div", { class: "winfo" });
    el.appendChild(chart); el.appendChild(out);
    function draw() {
      var K = 7, f = [], x = [50], fact = 1, i, k;
      for (k = 0; k < K; k++) { if (k > 0) fact *= k; f.push(Math.exp(-tau) * Math.pow(tau, k) / fact); }
      for (k = 1; k < K; k++) { var sw = 0, sx = 0; for (i = 0; i < k; i++) { sw += f[i]; sx += f[i] * x[i]; } x.push(p * sx / sw); }
      var lk = []; for (k = 0; k < K; k++) lk.push(50 * Math.pow(p, k));
      var cats = []; for (k = 0; k < K; k++) cats.push("L" + k);
      var tot = 0, avg = 0; for (k = 0; k < K; k++) { tot += f[k]; avg += f[k] * x[k]; } avg /= tot;
      put(chart, W.barChart({ cats: cats, series: [{ name: "level-k guess", values: lk, color: "var(--c1)" }, { name: "cognitive-hierarchy guess", values: x, color: "var(--c2)" }], yMax: 55, legend: true }));
      out.innerHTML = "Shares of each level (Poisson, τ = " + fmt(tau, 1) + "): " + f.slice(0, 5).map(function (v, i) { return "L" + i + " " + fmt(v * 100, 0) + "%"; }).join(", ") + "…" +
        "<br>Predicted average guess: <b>" + fmt(avg, 1) + "</b>, so the winning number would be about <b>" + fmt(p * avg, 1) + "</b>. Nash equilibrium: 0.";
    }
    draw();
    el.appendChild(whyBox("Level 0 is assumed to guess 50 on average. τ = 1.5 is the typical value Camerer, Ho and Chong (2004) estimated across many experiments, and p = 2/3 is the version used by Nagel (1995)."));
  }

  // ---------- 7. quantal response ----------
  function qre(el) {
    var big = 9, lam = 1;
    el.appendChild(h("div", { class: "wtitle" }, "Asymmetric Matching Pennies: Row wins X on (Top, Left) and 1 on (Bottom, Right)"));
    el.appendChild(slider("Row's big payoff X", 1, 30, 1, big, function (v) { big = v; draw(); }, 0));
    var sl = slider("Precision λ", 0, 20, 0.1, lam, function (v) { lam = v; draw(); }, 1);
    el.appendChild(sl);
    var chart = h("div"), out = h("div", { class: "winfo" });
    el.appendChild(chart); el.appendChild(out);
    function L(z) { z = Math.max(-700, Math.min(700, z)); return 1 / (1 + Math.exp(-z)); }
    function solve(l) { var lo = 0, hi = 1, p = 0.5; for (var i = 0; i < 80; i++) { p = (lo + hi) / 2; var q = L(l * (1 - 2 * p)); var hh = L(l * ((big + 1) * q - 1)) - p; if (hh > 0) lo = p; else hi = p; } return [p, L(l * (1 - 2 * p))]; }
    function draw() {
      var a = [], b = [];
      for (var i = 0; i <= 100; i++) { var l = i * 0.2, s = solve(l); a.push([l, s[0]]); b.push([l, s[1]]); }
      var cur = solve(lam), qN = 1 / (big + 1);
      put(chart, W.lineChart({ xMin: 0, xMax: 20, yMin: 0, yMax: 1, xLabel: "precision λ", yLabel: "probability",
        series: [{ name: "Row plays Top", pts: a, color: "var(--c1)" }, { name: "Column plays Left", pts: b, color: "var(--c2)", dash: "5 4" }],
        hlines: [{ y: 0.5 }], vlines: [{ x: lam }], dots: [{ x: lam, y: cur[0], color: "var(--c1)" }, { x: lam, y: cur[1], color: "var(--c2)" }] }));
      out.innerHTML = "QRE at λ = " + fmt(lam, 1) + ": Row plays Top <b>" + fmt(cur[0], 3) + "</b>, Column plays Left <b>" + fmt(cur[1], 3) + "</b>." +
        "<br>Nash equilibrium: Row Top <b>0.5</b> (whatever X is), Column Left <b>1/(X + 1) = " + fmt(qN, 3) + "</b>." +
        "<br><span class='muted'>Raise X: Nash says Row's behaviour stays at 0.5, but with noise Row plays Top more. Experiments agree with QRE.</span>";
    }
    draw();
    el.appendChild(whyBox("The game is Top-Left (X, 0), Top-Right (0, 1), Bottom-Left (0, 1), Bottom-Right (1, 0), a version of the experiments of Goeree and Holt (2001). The QRE is found by solving the logit fixed point for each λ."));
  }

  // ---------- 8. voting rules ----------
  function voting(el) {
    var R = [["A", "B", "C"], ["A", "C", "B"], ["B", "A", "C"], ["B", "C", "A"], ["C", "A", "B"], ["C", "B", "A"]];
    var cnt = [4, 0, 0, 3, 0, 2];
    el.appendChild(h("div", { class: "wtitle" }, "Number of voters with each ranking"));
    var sls = R.map(function (r, i) { var s = slider(r.join(" ≻ "), 0, 20, 1, cnt[i], function (v) { cnt[i] = v; draw(); }, 0); el.appendChild(s); return s; });
    el.appendChild(buttons([["Club example", function () { set([4, 0, 0, 3, 0, 2]); }], ["Condorcet cycle", function () { set([1, 0, 0, 1, 1, 0]); }], ["Spoiler", function () { set([45, 0, 40, 0, 0, 15]); }]]));
    function set(a) { a.forEach(function (v, i) { cnt[i] = v; sls[i].set(v); }); draw(); }
    var chart = h("div"), out = h("div", { class: "winfo" });
    el.appendChild(chart); el.appendChild(out);
    function draw() {
      var C = ["A", "B", "C"], first = { A: 0, B: 0, C: 0 }, borda = { A: 0, B: 0, C: 0 }, n = 0;
      R.forEach(function (r, i) { first[r[0]] += cnt[i]; borda[r[0]] += 2 * cnt[i]; borda[r[1]] += cnt[i]; n += cnt[i]; });
      if (!n) { out.innerHTML = "Add some voters."; chart.innerHTML = ""; return; }
      function pref(x, y) { var s = 0; R.forEach(function (r, i) { if (r.indexOf(x) < r.indexOf(y)) s += cnt[i]; }); return s; }
      function top(o) { var m = Math.max(o.A, o.B, o.C); var w = C.filter(function (c) { return o[c] === m; }); return w.length > 1 ? "tie (" + w.join(", ") + ")" : w[0]; }
      var plur = top(first), bor = top(borda);
      var sorted = C.slice().sort(function (x, y) { return first[y] - first[x]; }), f1 = sorted[0], f2 = sorted[1];
      var run = pref(f1, f2) > pref(f2, f1) ? f1 : pref(f2, f1) > pref(f1, f2) ? f2 : "tie";
      var cond = C.filter(function (x) { return C.every(function (y) { return y === x || pref(x, y) > pref(y, x); }); });
      var pairs = [["A", "B"], ["A", "C"], ["B", "C"]].map(function (p) { return p[0] + " vs " + p[1] + ": " + pref(p[0], p[1]) + "–" + pref(p[1], p[0]); }).join("; ");
      put(chart, W.barChart({ cats: C, series: [{ name: "first-place votes", values: C.map(function (c) { return first[c]; }), color: "var(--c1)" }, { name: "Borda points", values: C.map(function (c) { return borda[c]; }), color: "var(--c2)" }], legend: true }));
      out.innerHTML = "<b>Plurality:</b> " + plur + " · <b>Runoff (" + f1 + " vs " + f2 + "):</b> " + run + " · <b>Borda:</b> " + bor +
        "<br><b>Head to head:</b> " + pairs +
        "<br><b>Condorcet winner:</b> " + (cond.length ? cond[0] : pill("bad", "none: majority preferences cycle or tie"));
    }
    draw();
    el.appendChild(whyBox("The club example is from the lesson: 4 voters A ≻ B ≻ C, 3 voters B ≻ C ≻ A and 2 voters C ≻ B ≻ A. Plurality picks A, but B wins the runoff, the Borda count and every head-to-head vote. Borda gives 2, 1 and 0 points; the runoff is between the two candidates with the most first places."));
  }

  // ---------- 9. winner's curse ----------
  function winners(el) {
    var n = 5, e = 30, shade = 0, V = 100;
    el.appendChild(h("div", { class: "wtitle" }, "Common-value auction: true value ₱100M, each bidder's estimate is off by up to ±e"));
    el.appendChild(slider("Number of bidders n", 2, 20, 1, n, function (v) { n = v; draw(); }, 0));
    el.appendChild(slider("Estimate error range e (₱M)", 0, 60, 1, e, function (v) { e = v; draw(); }, 0));
    el.appendChild(slider("How much below your estimate you bid (₱M)", 0, 60, 1, shade, function (v) { shade = v; draw(); }, 0));
    var chart = h("div"), out = h("div", { class: "winfo" });
    el.appendChild(chart); el.appendChild(out);
    var seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    function draw() {
      seed = 7;
      var runs = 2000, prof = 0, hist = [0, 0, 0, 0, 0, 0, 0, 0];
      for (var t = 0; t < runs; t++) {
        var mx = -1e9; for (var i = 0; i < n; i++) { var s = V + (2 * rnd() - 1) * e; if (s > mx) mx = s; }
        var pr = V - (mx - shade); prof += pr;
        var b = Math.max(0, Math.min(7, Math.floor((pr + 60) / 15))); hist[b]++;
      }
      prof /= runs;
      var cats = ["−60", "−45", "−30", "−15", "0", "15", "30", "45"];
      put(chart, W.barChart({ cats: cats, series: [{ name: "winner's profit (₱M), share of auctions in %", values: hist.map(function (x) { return 100 * x / runs; }), color: "var(--c1)" }], legend: true, fmt: function (v) { return fmt(v, 0); } }));
      var theory = e * (n - 1) / (n + 1);
      out.innerHTML = "Expected overestimate of the highest estimate: e(n − 1)/(n + 1) = <b>" + fmt(theory, 1) + "</b>." +
        "<br>Average profit of the winner over 2,000 simulated auctions: <b>" + fmt(prof, 1) + "M</b> " + (prof < -0.5 ? pill("bad", "winner's curse") : prof > 0.5 ? pill("good", "the shading protects you") : pill("mid", "about break-even")) +
        "<br><span class='muted'>Bid " + fmt(theory, 1) + " below your estimate to break even on average. Notice that more bidders need more shading.</span>";
    }
    draw();
    el.appendChild(whyBox("Every bidder bids her estimate minus the same shading amount. Estimates are the true value plus an error spread evenly between −e and +e. The bars group the winner's profit (true value minus price) into ₱15M bands; the leftmost and rightmost bands also include anything beyond them."));
  }

  var REG = { publicgoods: publicgoods, hotelling: hotelling, agent: agent, fp: fp, chaos: chaos, levelk: levelk, qre: qre, voting: voting, winners: winners };
  return {
    mount: function (name, el, opts) {
      if (!REG[name]) return;
      try { REG[name](el, opts || {}); } catch (e) { el.innerHTML = "<p class='bad'>This interactive part could not load: " + e.message + "</p>"; }
    }
  };
})();
