/* Game Theory Steps — course assembly: puts every module in order, groups modules into levels,
   and attaches the plain-language summaries, worked examples and discussion questions (extras*.js). */
var LEVELS = [
  { n: 1, name: "Beginner", about: "What a game is, dominance, Nash equilibrium, mixed strategies, zero-sum and sequential games." },
  { n: 2, name: "Intermediate", about: "Competition between firms, repeated games, hidden information, evolution, cooperation, auctions, public goods, location, contests and incentives." },
  { n: 3, name: "Advanced", about: "Sharper equilibrium ideas, information revealed over time, bargaining, matching, networks, learning and chaos, and how real people decide." },
  { n: 4, name: "Capstone", about: "Applying everything: real cases, building your own model, and a review of the whole course." }
];

(function () {
  var ORDER = [
    ["m1", 1], ["m2", 1], ["m3", 1], ["m4", 1], ["m5", 1], ["m6", 1],
    ["m7", 2], ["m8", 2], ["m9", 2], ["m10", 2], ["m11", 2], ["m12", 2], ["m14", 2],
    ["a1", 3], ["a2", 3], ["a3", 3], ["a4", 3], ["a5", 3],
    ["m13", 4]
  ];
  var byId = {};
  MODULES.forEach(function (m) { byId[m.id] = m; });
  if (byId.m13) { byId.m13.title = "Capstone: applications and your own model"; }

  var out = [];
  ORDER.forEach(function (o) {
    var m = byId[o[0]];
    if (!m) return;
    m.level = o[1];
    out.push(m);
  });
  MODULES.length = 0;
  out.forEach(function (m) { MODULES.push(m); });

  // Full lectures (lectures*.js) replace the short lesson text when available.
  var L = window.LECTURES || {};
  MODULES.forEach(function (m) {
    m.lessons.forEach(function (l) { if (L[l.id]) l.body = L[l.id]; });
  });

  // Extra lecture sections (additions.js) go just before the lecture's "Key points" box.
  var ADD = window.ADDS || {}, KP = '<div class="derive"><h4>Key points</h4>';
  MODULES.forEach(function (m) {
    m.lessons.forEach(function (l) {
      if (!ADD[l.id]) return;
      var i = l.body.lastIndexOf(KP);
      l.body = i >= 0 ? l.body.slice(0, i) + ADD[l.id] + l.body.slice(i) : l.body + ADD[l.id];
    });
  });

  // Attach plain-language summaries, worked examples and discussion questions.
  var X = window.EXTRAS || {};
  MODULES.forEach(function (m) {
    m.lessons.forEach(function (l) {
      var e = X[l.id];
      if (!e) return;
      if (e.plain) l.plain = e.plain;
      if (e.ex) l.examples = e.ex;
      if (e.disc) l.discuss = e.disc;
    });
  });

  // Second worked example for every lesson (examples_more*.js, extras3.js).
  var X2 = window.EX2 || {};
  MODULES.forEach(function (m) {
    m.lessons.forEach(function (l) {
      if (!X2[l.id]) return;
      l.examples = (l.examples || []).concat([X2[l.id]]);
    });
  });
})();
