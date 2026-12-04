/* Game Theory Steps — Level 3 interactive tools: correlated equilibrium, persuasion,
   Rubinstein bargaining, stable matching and Braess's paradox. Uses the chart helpers of widgets.js. */
var W3 = (function () {
  "use strict";
  var h = W.h, fmt = W.fmt;
  function slider(label, min, max, step, val, onInput) {
    var wrap = h("label", { class: "sl" }), top = h("div", { class: "sl-top" });
    var out = h("b", null, fmt(val, 2));
    top.appendChild(h("span", null, label)); top.appendChild(out);
    var inp = h("input", { type: "range", min: min, max: max, step: step, value: val });
    inp.addEventListener("input", function () { out.textContent = fmt(+inp.value, 2); onInput(+inp.value); });
    wrap.appendChild(top); wrap.appendChild(inp);
    wrap.set = function (v) { inp.value = v; out.textContent = fmt(v, 2); };
    return wrap;
  }
  function buttons(list) {
    var row = h("div", { class: "btnrow" });
    list.forEach(function (b) { var x = h("button", { class: "btn ghost" }, b[0]); x.onclick = b[1]; row.appendChild(x); });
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
  function frac(x) { for (var d = 1; d <= 12; d++) { var n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-9) return d === 1 ? String(n) : n + "/" + d; } return fmt(x, 3); }

  // ---------- correlated equilibrium at a crossing ----------
  function correlated(el) {
    var U1 = { YY: 6, YG: 2, GY: 7, GG: 0 }, U2 = { YY: 6, YG: 7, GY: 2, GG: 0 }; // key = (driver 1, driver 2)
    var w = { YY: 1, YG: 1, GY: 1, GG: 0 };
    el.appendChild(h("div", { class: "wtitle" }, "Choose how often the light shows each situation (weights are scaled to sum to 1)"));
    var names = { YY: "Both yield", YG: "1 yields, 2 goes", GY: "1 goes, 2 yields", GG: "Both go" };
    var sl = {};
    ["YY", "YG", "GY", "GG"].forEach(function (k) { sl[k] = slider(names[k], 0, 1, 0.01, w[k], function (v) { w[k] = v; draw(); }); el.appendChild(sl[k]); });
    function set(a) { ["YY", "YG", "GY", "GG"].forEach(function (k, i) { w[k] = a[i]; sl[k].set(a[i]); }); draw(); }
    el.appendChild(buttons([["Mixed Nash (4/9, 2/9, 2/9, 1/9)", function () { set([4 / 9, 2 / 9, 2 / 9, 1 / 9]); }], ["Fair light 50/50", function () { set([0, 0.5, 0.5, 0]); }], ["1/3 each, never both go", function () { set([1 / 3, 1 / 3, 1 / 3, 0]); }]]));
    var out = h("div", { class: "winfo" }), chart = h("div");
    el.appendChild(out); el.appendChild(chart);
    function draw() {
      var S = w.YY + w.YG + w.GY + w.GG;
      if (S <= 0) { out.innerHTML = "Set at least one weight above zero."; chart.innerHTML = ""; return; }
      var p = { YY: w.YY / S, YG: w.YG / S, GY: w.GY / S, GG: w.GG / S };
      // Driver 1 told Y: cells YY, YG; compare obeying with switching to G (cells GY, GG with same driver-2 action)
      function check1(told) {
        var a = told === "Y" ? ["YY", "YG"] : ["GY", "GG"], b = told === "Y" ? ["GY", "GG"] : ["YY", "YG"], m = p[a[0]] + p[a[1]];
        if (m < 1e-9) return null;
        return [(p[a[0]] * U1[a[0]] + p[a[1]] * U1[a[1]]) / m, (p[a[0]] * U1[b[0]] + p[a[1]] * U1[b[1]]) / m];
      }
      function check2(told) {
        var a = told === "Y" ? ["YY", "GY"] : ["YG", "GG"], b = told === "Y" ? ["YG", "GG"] : ["YY", "GY"], m = p[a[0]] + p[a[1]];
        if (m < 1e-9) return null;
        return [(p[a[0]] * U2[a[0]] + p[a[1]] * U2[a[1]]) / m, (p[a[0]] * U2[b[0]] + p[a[1]] * U2[b[1]]) / m];
      }
      var rows = "", ok = true;
      [["Driver 1", check1], ["Driver 2", check2]].forEach(function (d) {
        ["Y", "G"].forEach(function (t) {
          var r = d[1](t); if (!r) return;
          var good = r[0] >= r[1] - 1e-9; ok = ok && good;
          rows += "<tr><td>" + d[0] + " told " + (t === "Y" ? "Yield" : "Go") + "</td><td>" + fmt(r[0], 2) + "</td><td>" + fmt(r[1], 2) + "</td><td>" + (good ? "✓" : "✗") + "</td></tr>";
        });
      });
      var e1 = p.YY * 6 + p.YG * 2 + p.GY * 7, e2 = p.YY * 6 + p.YG * 7 + p.GY * 2;
      out.innerHTML = "<div class='scroll'><table class='tbl small'><tr><th>Recommendation</th><th>Obey</th><th>Disobey</th><th></th></tr>" + rows + "</table></div>" +
        "Expected payoffs: driver 1 <b>" + fmt(e1, 2) + "</b>, driver 2 <b>" + fmt(e2, 2) + "</b> · crash probability <b>" + fmt(p.GG * 100, 1) + "%</b><br>" +
        (ok ? pill("good", "correlated equilibrium: everyone obeys") : pill("bad", "not an equilibrium: someone gains by disobeying"));
      put(chart, W.barChart({ cats: ["Mixed Nash", "This light"], series: [{ name: "Driver 1", values: [14 / 3, e1], color: "var(--c1)" }, { name: "Driver 2", values: [14 / 3, e2], color: "var(--c2)" }], yMax: 8, height: 180 }));
    }
    draw();
    el.appendChild(whyBox("Payoffs are a satisfaction score: 7 = you pass first without waiting, 6 = both pause briefly then pass safely, 2 = you wait while the other passes, 0 = crash. These are the numbers of Aumann's (1974) classic example. Only the order and rough size matter: try other numbers on paper and the same idea works."));
  }

  // ---------- Bayesian persuasion ----------
  function persuasion(el) {
    var mu = 0.3, t = 0.5;
    el.appendChild(h("div", { class: "wtitle" }, "The judge convicts only if the probability of guilt is at least the threshold"));
    el.appendChild(slider("Prior: share of suspects who are guilty", 0.01, 0.99, 0.01, mu, function (v) { mu = v; draw(); }));
    el.appendChild(slider("Judge's threshold t", 0.05, 0.99, 0.01, t, function (v) { t = v; draw(); }));
    var out = h("div", { class: "winfo" }), chart = h("div");
    el.appendChild(chart); el.appendChild(out);
    function draw() {
      var conv = Math.min(1, mu / t), x = mu >= t ? 1 : mu * (1 - t) / (t * (1 - mu));
      var pts = [], env = [];
      for (var i = 0; i <= 200; i++) { var m = i / 200; pts.push([m, m >= t ? 1 : 0]); env.push([m, Math.min(1, m / t)]); }
      put(chart, W.lineChart({ xMin: 0, xMax: 1, yMin: 0, yMax: 1.05, xLabel: "judge's belief that the suspect is guilty", yLabel: "chance of conviction",
        series: [{ name: "judge's rule (convict if belief ≥ t)", pts: pts, color: "var(--c2)" }, { name: "best the prosecutor can do", pts: env, color: "var(--c1)", dash: "5 4" }],
        dots: [{ x: mu, y: conv, color: "var(--accent)", label: "prior" }] }));
      out.innerHTML = mu >= t ? "The prior is already above the threshold: with no investigation at all, the judge convicts everyone (100%)." :
        "Best design: report “guilty” for every guilty suspect and for an innocent suspect with probability <b>" + fmt(x, 3) + "</b>." +
        "<br>Share of “guilty” reports: " + fmt(mu, 2) + " + " + fmt(1 - mu, 2) + " × " + fmt(x, 3) + " = <b>" + fmt(conv, 3) + "</b>; among them, the share truly guilty is exactly " + fmt(t, 2) + ", just enough to convict." +
        "<br>Conviction rate: <b>" + fmt(conv * 100, 1) + "%</b> (no investigation: 0%; a perfect investigation: " + fmt(mu * 100, 0) + "%).";
    }
    draw();
    el.appendChild(whyBox("Prior 0.3 and threshold 0.5 are the numbers of Kamenica &amp; Gentzkow's (2011) prosecutor example. The dashed line is the “concave envelope” of the judge's rule: the most the sender can achieve at each prior by splitting beliefs into “just enough to convict” and “certainly innocent”."));
  }

  // ---------- Rubinstein bargaining ----------
  function rubinstein(el) {
    var d1 = 0.9, d2 = 0.9, T = 3;
    el.appendChild(h("div", { class: "wtitle" }, "Split a cake worth 1 (for example ₱10,000) by alternating offers"));
    el.appendChild(slider("Player 1's patience δ₁", 0.05, 0.99, 0.01, d1, function (v) { d1 = v; draw(); }));
    el.appendChild(slider("Player 2's patience δ₂", 0.05, 0.99, 0.01, d2, function (v) { d2 = v; draw(); }));
    el.appendChild(slider("Rounds in the short version", 1, 12, 1, T, function (v) { T = Math.round(v); draw(); }));
    var out = h("div", { class: "winfo" }), chart = h("div");
    el.appendChild(out); el.appendChild(chart);
    function draw() {
      var x1 = (1 - d2) / (1 - d1 * d2);
      // finite T, player 1 offers in odd rounds; solve backward: keep = what proposer keeps in that round
      var keep = [], rows = "";
      for (var r = T; r >= 1; r--) {
        var proposer = r % 2 === 1 ? 1 : 2;
        var k = r === T ? 1 : 1 - (proposer === 1 ? d2 : d1) * keep[r + 1];
        keep[r] = k;
      }
      for (r = 1; r <= T; r++) rows += "<tr><td>" + r + "</td><td>Player " + (r % 2 === 1 ? 1 : 2) + "</td><td>" + fmt(keep[r], 3) + "</td></tr>";
      var p1T = keep[1];
      out.innerHTML = "<b>No fixed end (Rubinstein):</b> player 1 gets x₁ = (1 − δ₂)/(1 − δ₁δ₂) = <b>" + fmt(x1, 3) + "</b>, player 2 gets <b>" + fmt(1 - x1, 3) + "</b>. On ₱10,000 that is ₱" + Math.round(x1 * 10000).toLocaleString("en-US") + " and ₱" + Math.round((1 - x1) * 10000).toLocaleString("en-US") + "." +
        "<br><b>Short version with " + T + " round" + (T > 1 ? "s" : "") + "</b> (solved backward; the offer in round 1 is accepted at once):" +
        "<div class='scroll'><table class='tbl small'><tr><th>Round</th><th>Proposer</th><th>Proposer keeps</th></tr>" + rows + "</table></div>Player 1 gets <b>" + fmt(p1T, 3) + "</b> in the short version.";
      var cats = [], v1 = [];
      for (var n = 1; n <= 12; n++) {
        var kk = []; for (var q = n; q >= 1; q--) { var pr = q % 2 === 1 ? 1 : 2; kk[q] = q === n ? 1 : 1 - (pr === 1 ? d2 : d1) * kk[q + 1]; }
        cats.push(String(n)); v1.push(kk[1]);
      }
      put(chart, W.lineChart({ xMin: 1, xMax: 12, yMin: 0, yMax: 1.05, xLabel: "number of rounds allowed", yLabel: "player 1's share",
        series: [{ name: "short version", pts: v1.map(function (v, i) { return [i + 1, v]; }), color: "var(--c1)" }, { name: "no fixed end", pts: [[1, x1], [12, x1]], color: "var(--c2)", dash: "5 4" }] }));
    }
    draw();
    el.appendChild(whyBox("δ = 0.9 means an agreement one round later is worth 90% of the same agreement now: for example a deal delayed by a week when each week of delay costs about 10% (lost sales, interest, stress). Three rounds is the shortest game that shows the back-and-forth. As the number of rounds grows, the short version zig-zags toward Rubinstein's answer."));
  }

  // ---------- stable matching ----------
  var MPRESETS = {
    three: { name: "Ana, Ben, Cara and companies X, Y, Z", A: ["Ana", "Ben", "Cara"], C: ["X", "Y", "Z"],
      pa: { Ana: ["X", "Y", "Z"], Ben: ["X", "Z", "Y"], Cara: ["Y", "X", "Z"] }, pc: { X: ["Ben", "Ana", "Cara"], Y: ["Ana", "Cara", "Ben"], Z: ["Cara", "Ben", "Ana"] } },
    two: { name: "Two applicants who disagree with the companies", A: ["Dan", "Eva"], C: ["P", "Q"],
      pa: { Dan: ["P", "Q"], Eva: ["Q", "P"] }, pc: { P: ["Eva", "Dan"], Q: ["Dan", "Eva"] } }
  };
  function matching(el) {
    var key = "three", side = "A";
    var row = h("div", { class: "wrow" }, "<span>Example:</span>"), sel = h("select", { class: "sel" });
    Object.keys(MPRESETS).forEach(function (k) { sel.appendChild(h("option", { value: k }, MPRESETS[k].name)); });
    sel.onchange = function () { key = sel.value; draw(); };
    row.appendChild(sel); el.appendChild(row);
    var row2 = h("div", { class: "wrow" }, "<span>Who applies:</span>"), sel2 = h("select", { class: "sel" });
    sel2.appendChild(h("option", { value: "A" }, "Applicants apply to companies")); sel2.appendChild(h("option", { value: "C" }, "Companies offer to applicants"));
    sel2.onchange = function () { side = sel2.value; draw(); };
    row2.appendChild(sel2); el.appendChild(row2);
    var prefs = h("div"), log = h("div", { class: "winfo" });
    el.appendChild(prefs); el.appendChild(log);
    function draw() {
      var g = MPRESETS[key];
      var t = "<div class='scroll'><table class='tbl small'><tr><th>Applicant</th><th>Ranks</th><th>Company</th><th>Ranks</th></tr>";
      for (var i = 0; i < Math.max(g.A.length, g.C.length); i++) t += "<tr><td>" + g.A[i] + "</td><td>" + g.pa[g.A[i]].join(" &gt; ") + "</td><td>" + g.C[i] + "</td><td>" + g.pc[g.C[i]].join(" &gt; ") + "</td></tr>";
      prefs.innerHTML = t + "</table></div>";
      var P = side === "A" ? g.A : g.C, Q = side === "A" ? g.C : g.A, pp = side === "A" ? g.pa : g.pc, pq = side === "A" ? g.pc : g.pa;
      var next = {}, hold = {}, free = P.slice(), lines = [], round = 0;
      P.forEach(function (x) { next[x] = 0; });
      while (free.length && round < 20) {
        round++;
        var asks = {}, msg = [];
        free.forEach(function (x) { var y = pp[x][next[x]++]; if (y === undefined) return; (asks[y] = asks[y] || []).push(x); msg.push(x + " → " + y); });
        var rej = [];
        Object.keys(asks).forEach(function (y) {
          var cands = asks[y].concat(hold[y] ? [hold[y]] : []);
          cands.sort(function (a, b) { return pq[y].indexOf(a) - pq[y].indexOf(b); });
          hold[y] = cands[0]; cands.slice(1).forEach(function (r) { rej.push(r); });
        });
        lines.push("<b>Round " + round + ":</b> " + msg.join(", ") + ". " + (rej.length ? "Rejected: " + rej.join(", ") + "." : "Nobody rejected.") + " Holding: " + Q.filter(function (y) { return hold[y]; }).map(function (y) { return y + "–" + hold[y]; }).join(", ") + ".");
        free = rej.filter(function (r) { return next[r] < pp[r].length; });
      }
      var match = {}; Q.forEach(function (y) { if (hold[y]) { match[y] = hold[y]; match[hold[y]] = y; } });
      var block = [];
      g.A.forEach(function (a) { g.C.forEach(function (c) {
        if (match[a] === c) return;
        var aPrefers = !match[a] || g.pa[a].indexOf(c) < g.pa[a].indexOf(match[a]);
        var cPrefers = !match[c] || g.pc[c].indexOf(a) < g.pc[c].indexOf(match[c]);
        if (aPrefers && cPrefers) block.push(a + "–" + c);
      }); });
      log.innerHTML = lines.join("<br>") + "<br><b>Final matching:</b> " + g.A.map(function (a) { return a + "–" + (match[a] || "none"); }).join(", ") + " · " +
        (block.length ? pill("bad", "blocking pairs: " + block.join(", ")) : pill("good", "stable: no blocking pair")) +
        (key === "two" ? "<br><span class='muted'>Switch who applies: applicants get their favourites when they apply, companies get theirs when they offer. Both matchings are stable.</span>" : "");
    }
    draw();
    el.appendChild(whyBox("The preference lists are made up to keep the example small enough to follow by hand. The first example has one stable matching, so both sides reach the same answer. The second example has two stable matchings, which shows that the side that proposes gets its preferred one."));
  }

  // ---------- Braess's paradox ----------
  function braess(el) {
    var N = 4000;
    el.appendChild(h("div", { class: "wtitle" }, "Narrow roads take (drivers ÷ 100) minutes; highways take 45 minutes"));
    var sN = slider("Number of drivers", 500, 9500, 100, N, function (v) { N = v; draw(); });
    el.appendChild(sN);
    var out = h("div", { class: "winfo" }), chart = h("div");
    el.appendChild(chart); el.appendChild(out);
    function eq(n) {
      var without = n / 200 + 45, withS, z;
      if (n <= 4500) { withS = 2 * n / 100; z = n; }
      else if (n <= 9000) { withS = 90; z = 9000 - n; }
      else { withS = without; z = 0; }
      return { without: without, with: withS, z: z };
    }
    function draw() {
      var e = eq(N), a = [], b = [];
      for (var n = 500; n <= 9500; n += 100) { var q = eq(n); a.push([n, q.without]); b.push([n, q.with]); }
      put(chart, W.lineChart({ xMin: 500, xMax: 9500, yMin: 0, yMax: 100, xLabel: "drivers", yLabel: "minutes per trip (equilibrium)",
        series: [{ name: "without shortcut", pts: a, color: "var(--c1)" }, { name: "with free shortcut", pts: b, color: "var(--c2)", dash: "5 4" }],
        dots: [{ x: N, y: e.without, color: "var(--c1)" }, { x: N, y: e.with, color: "var(--c2)" }] }));
      var diff = e.with - e.without;
      out.innerHTML = "Without the shortcut: drivers split evenly, " + Math.round(N / 2).toLocaleString("en-US") + " per route, trip = " + fmt(N / 200, 1) + " + 45 = <b>" + fmt(e.without, 1) + " min</b>." +
        "<br>With the shortcut: <b>" + Math.round(e.z).toLocaleString("en-US") + "</b> drivers use it; trip = <b>" + fmt(e.with, 1) + " min</b>." +
        "<br>" + (diff > 0.05 ? pill("bad", "the new road makes everyone " + fmt(diff, 1) + " min slower") : diff < -0.05 ? pill("good", "the new road saves " + fmt(-diff, 1) + " min") : pill("mid", "no difference")) +
        "<br><span class='muted'>The paradox appears between 3,000 and 9,000 drivers. With few drivers the shortcut really helps; with very many, nobody uses it.</span>";
    }
    draw();
    el.appendChild(whyBox("These are the textbook numbers for Braess's paradox (4,000 drivers, narrow roads taking drivers/100 minutes, highways 45 minutes). With the shortcut, the equilibrium is: everyone uses it up to 4,500 drivers (trip = 2 × drivers/100); between 4,500 and 9,000 drivers, 9,000 − drivers use it and every route takes 90 minutes."));
  }

  var REG = { correlated: correlated, persuasion: persuasion, rubinstein: rubinstein, matching: matching, braess: braess };
  return {
    mount: function (name, el, opts) {
      if (!REG[name]) return;
      try { REG[name](el, opts || {}); } catch (e) { el.innerHTML = "<p class='bad'>This interactive part could not load: " + e.message + "</p>"; }
    }
  };
})();
