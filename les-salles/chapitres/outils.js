// =====================================================================
//  LES SALLES · outils communs aux temples des chapitres
// =====================================================================
//  Chargé par js/chapitre.js juste avant le fichier du chapitre.
//  Un fichier de chapitre (par exemple seconde-ensembles.js) n'écrit que
//  ce qui lui est propre : couleurs, leçons, générateurs, boss et salles.
//  Il appelle SALLES_OUTILS.temple({ ... }) qui fabrique la liste
//  CHAPITRES lue par le moteur (même format que niveaux/niveaux.js).
//
//  Les plans des sept salles (PLANS.registre, .passerelle, .blocs,
//  .dalle, .hermes, .marches, .boss) sont ceux du temple des Suites,
//  eux-mêmes repris de la version Seconde : seuls les textes, les
//  exercices et les couleurs changent d'un chapitre à l'autre.
//   - registre   : 2 stèles (la 1re de la liste est la plus lointaine) + 1 d'or
//   - passerelle : 2 stèles ; la 1re (la plus proche) construit avec sa
//                  DERNIÈRE manche une passerelle de 6 cases : réponse 6,
//                  avec { effet: "passerelle" }
//   - blocs      : 2 stèles (la 1re est la plus haute) + 1 d'or
//   - dalle      : 2 stèles (la 1re est la plus proche) + 1 dalle + 1 d'or
//   - hermes     : 2 stèles (la 1re est la plus haute) + 1 d'or sur une
//                  corniche + 1 stèle d'Hermès (acrobaties, figure « double »)
//   - marches    : 2 stèles (la 1re est la plus haute) + 1 d'or
//   - boss       : la stèle du boss + 1 d'or
// =====================================================================
(function () {
  function ent(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pioche(t) { return t[Math.floor(Math.random() * t.length)]; }
  function nonNul(a, b) { var x; do { x = ent(a, b); } while (x === 0); return x; }
  function arr(x) { return Math.round(x * 1e6) / 1e6; }
  // Un nombre écrit pour KaTeX : virgule décimale {,} et espace des milliers
  function f(x) {
    x = arr(x);
    var neg = x < 0, t = String(Math.abs(x)).split(".");
    var e = t[0].length > 4 ? t[0].replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : t[0];
    return (neg ? "-" : "") + e + (t[1] ? "{,}" + t[1] : "");
  }
  function p(x) { return x < 0 ? "(" + f(x) + ")" : f(x); }   // entre parenthèses s'il est négatif
  function M(s) { return "$" + s + "$"; }
  function plus(c) { return c < 0 ? " - " + f(-c) : " + " + f(c); }   // « + 3 » ou « - 3 »
  function pct(t) { return f(t) + "\\,\\%"; }
  // Un polynôme : pol([[3, "x^2"], [-2, "x"], [1, ""]]) donne « 3x^2 - 2x + 1 »
  function pol(termes) {
    var s = "";
    termes.forEach(function (t) {
      var c = t[0], x = t[1];
      if (c === 0) return;
      var a = Math.abs(c), part = (a === 1 && x ? "" : f(a)) + x;
      s += s === "" ? (c < 0 ? "-" : "") + part : (c < 0 ? " - " : " + ") + part;
    });
    return s || "0";
  }
  // « (x - 3) », « (x + 2) », « x » : le facteur x - r
  function fac(r, v) { v = v || "x"; return r === 0 ? v : "(" + v + (r < 0 ? " + " + f(-r) : " - " + f(r)) + ")"; }
  function melange(t) { t = t.slice(); for (var i = t.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = t[i]; t[i] = t[j]; t[j] = x; } return t; }
  function q(titre, enonce, reponse, indice, explication, autres) {
    var e = { titre: titre, enonce: enonce, reponse: arr(reponse), indice: indice, explication: explication };
    for (var k in autres || {}) e[k] = autres[k];
    return e;
  }

  var PLANS = {
    registre: [
      "############################",
      "#..........................#",
      "#..........................#",
      "#..........................#",
      "#..........................#",
      "#........................A.#",
      "#.......................####",
      "#..........................#",
      "#....................###...#",
      "#................T.........#",
      "#..............####........#",
      "#..........................S",
      "#J.G..T......##............S",
      "##########...###############"
    ],
    passerelle: [
      "############################",
      "#..........................#",
      "#..........................#",
      "#..........................#",
      "#..........................#",
      "#..........................#",
      "#..........................#",
      "#..........................#",
      "#.......................A..#",
      "#......................###.#",
      "#..........................#",
      "#..................###.....S",
      "#J.G..T..........T.........S",
      "#########PPPPPP#############"
    ],
    blocs: [
      "############################",
      "#..........................#",
      "#..........................#",
      "#..........................#",
      "#...................A......#",
      "#..................##......#",
      "#...............T..........#",
      "#..............##..........#",
      "#..........................#",
      "#...........##.............#",
      "#..........................#",
      "#........##................S",
      "#JG...T....................S",
      "############################"
    ],
    dalle: [
      "############################",
      "#..........................#",
      "#..........................#",
      "#..........................#",
      "#..........................#",
      "#..........................#",
      "#..........................#",
      "#..........................#",
      "#.........................A#",
      "#........................###",
      "#...........D..............#",
      "#.........####........###..S",
      "#J.G...T............T......S",
      "###############...##########"
    ],
    hermes: [
      "############################",
      "#..........................#",
      "#.A...R....................#",
      "#######....................#",
      "#..........................#",
      "#..........................#",
      "#......................T...#",
      "#....................####..#",
      "#..........................#",
      "#................###.......#",
      "#..........................#",
      "#.............###..........S",
      "#JG.T...H..................S",
      "##########...###############"
    ],
    marches: [
      "############################",
      "#..........................#",
      "#..........................#",
      "#..........................#",
      "#............T........A....#",
      "#...........###......###...#",
      "#..........................#",
      "#...............###........#",
      "#..........................#",
      "#...........###............#",
      "#..........................#",
      "#.......###................S",
      "#J.G..T....................S",
      "############################"
    ],
    boss: [
      "############################",
      "#..........................#",
      "#..........................#",
      "#..........................#",
      "#..A.......................#",
      "#.###......................#",
      "#..........................#",
      "#....###...................#",
      "#..........................#",
      "#........###...............#",
      "#..........................#",
      "#.....###..................S",
      "#J.G................T......S",
      "############################"
    ]
  };

  // Fabrique le temple d'un chapitre.
  //  d = { couleurs, accroche, niveau, titre, introduction, conclusion,
  //        GEN, LECONS, boss (fonction : { boss, monstre, contexte, exercices }),
  //        salles: [{ nom, notion, fond, plan (nom d'un PLAN), athena, guide: { nom, portrait, texte },
  //                   steles: [["leçon", ["gen1", "gen2", "gen3"]], …] (ou ["boss"]),
  //                   bonus: [["leçon", [...]]], acrobaties: ["gen"] }] }
  function temple(d) {
    for (var k in d.couleurs) document.documentElement.style.setProperty(k, d.couleurs[k]);
    var acc = document.getElementById("titre-accroche");
    if (acc) acc.textContent = d.accroche;
    var GEN = d.GEN, LECONS = d.LECONS;
    function tirer(st) {
      return { capsule: st[0] ? LECONS[st[0]] : null, exercices: st[1].map(function (g) { return GEN[g](); }) };
    }
    var salles = d.salles.map(function (s) {
      var def = { nom: s.nom, notion: s.notion, fond: s.fond, athena: s.athena, plan: PLANS[s.plan], guides: [s.guide] };
      def.preparer = function () {
        def.steles = s.steles.map(function (st) { return st === "boss" ? d.boss() : tirer(st); });
        def.bonus = (s.bonus || []).map(tirer);
        def.acrobaties = (s.acrobaties || []).map(function (g) { return GEN[g](); });
      };
      def.preparer();
      return def;
    });
    window.SALLES_GEN = { GEN: GEN, problemeBoss: d.boss, LECONS: LECONS };
    return [{ niveau: d.niveau, titre: d.titre, introduction: d.introduction, conclusion: d.conclusion, salles: salles }];
  }

  window.SALLES_OUTILS = { ent: ent, pioche: pioche, nonNul: nonNul, arr: arr, f: f, p: p, M: M, plus: plus, pct: pct,
    pol: pol, fac: fac, melange: melange, q: q, PLANS: PLANS, temple: temple };
})();
