// =====================================================================
//  LES SALLES · Première spécialité · Chapitre 2 : Second degré 1, forme factorisée
// =====================================================================
//  Chargé par chapitre.html?c=premiere-second-degre, après chapitres/outils.js
//  (outils communs et plans des salles : lire son en-tête).
//  Programme : forme factorisée, racines, signe, somme et produit des
//  racines, factorisations directes, identité ou équation, modéliser,
//  Python. La forme canonique et le discriminant viennent au chapitre 5 :
//  aucun exercice ne les demande ici.
//  Règles : chaque générateur donne au moins 29 questions différentes
//  (outils/salles-verifier.js) ; réponses décimales ; jamais deux choix.
// =====================================================================
var CHAPITRES = (function () {
  var O = window.SALLES_OUTILS;
  var ent = O.ent, pioche = O.pioche, nonNul = O.nonNul, arr = O.arr, f = O.f, p = O.p, M = O.M, plus = O.plus, pct = O.pct, q = O.q, pol = O.pol, fac = O.fac;

  function pgcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function deux() { var a = ent(-9, 9), b; do { b = ent(-9, 9); } while (b === a); return a < b ? [a, b] : [b, a]; }
  function coef(a) { return a === 1 ? "" : a === -1 ? "-" : f(a); }
  // a(x - x1)(x - x2), écrit proprement
  function ff(a, x1, x2) { return coef(a) + (x1 === x2 ? fac(x1) + "^2" : fac(x1) + fac(x2)); }
  function dev(a, x1, x2) { return pol([[a, "x^2"], [arr(-a * (x1 + x2)), "x"], [arr(a * x1 * x2), ""]]); }
  function val(a, x1, x2, x) { return arr(a * (x - x1) * (x - x2)); }
  function iv(a, b, fg, fd) {
    var A = a === -Infinity ? "-\\infty" : f(a), B = b === Infinity ? "+\\infty" : f(b);
    return "\\mathopen{" + (fg && a !== -Infinity ? "[" : "]") + "}" + A + "\\,;\\," + B + "\\mathclose{" + (fd && b !== Infinity ? "]" : "[") + "}";
  }
  var OPS = { "<": function (v) { return v < 0; }, "\\leqslant": function (v) { return v <= 0; }, ">": function (v) { return v > 0; }, "\\geqslant": function (v) { return v >= 0; } };
  // La solution de a(x - x1)(x - x2) op 0 (x1 < x2) écrite en intervalles
  function solution(a, x1, x2, op) {
    var large = op.indexOf("slant") >= 0, entre = (op === "<" || op === "\\leqslant") === (a > 0);
    return entre ? iv(x1, x2, large, large) : iv(-Infinity, x1, false, large) + " \\cup " + iv(x2, Infinity, large, false);
  }

  // ---------------------------------------------------------------
  //  LES GÉNÉRATEURS
  // ---------------------------------------------------------------
  var GEN = {

    // ----- Forme factorisée, racines -----
    "fac-racine": function () {
      var a = nonNul(-5, 5), r = deux(), grand = Math.random() < 0.5;
      return q("Lire les racines",
        "Pour tout réel $x$, " + M("f(x) = " + ff(a, r[0], r[1])) + ". Donne la plus " + (grand ? "grande" : "petite") + " racine de $f$.",
        grand ? r[1] : r[0], "Un produit est nul si l'un de ses facteurs est nul. Dans " + M("(x + 3)") + ", la racine est " + M("-3") + " : attention au signe.",
        M("f(x) = 0 \\iff x = " + f(r[0]) + " \\text{ ou } x = " + f(r[1])) + ". La plus " + (grand ? "grande" : "petite") + " est " + M(f(grand ? r[1] : r[0])) + ".");
    },
    "fac-racine-lin": function () {
      var P = pioche([2, 4, 5]), Q, R = ent(1, 9);
      do { Q = ent(1, 4 * P); } while (pgcd(P, Q) !== 1);
      return q("Une racine décimale",
        "Pour tout réel $x$, " + M("f(x) = (" + P + "x - " + Q + ")(x + " + R + ")") + ". Donne la racine positive de $f$ en écriture décimale.",
        Q / P, "Résous " + M(P + "x - " + Q + " = 0") + ".",
        M(P + "x - " + Q + " = 0 \\iff x = \\dfrac{" + Q + "}{" + P + "} = " + f(Q / P)) + " ; l'autre racine, " + M(-R) + ", est négative.");
    },
    "fac-image": function () {
      var a = nonNul(-4, 4), r = deux(), k;
      do { k = ent(-6, 6); } while (k === r[0] || k === r[1]);
      return q("Calculer une image",
        "Pour tout réel $x$, " + M("f(x) = " + ff(a, r[0], r[1])) + ". Calcule " + M("f(" + k + ")") + ".",
        val(a, r[0], r[1], k), "Remplace $x$ par " + M(k) + " dans chaque facteur, puis multiplie.",
        M("f(" + k + ") = " + coef(a) + (a === 1 || a === -1 ? "" : " \\times ") + p(k - r[0]) + " \\times " + p(k - r[1]) + " = " + f(val(a, r[0], r[1], k))) + ".");
    },
    "dev-c": function () {
      var a = nonNul(-5, 5), r = deux();
      return q("Développer",
        "On développe " + M("f(x) = " + ff(a, r[0], r[1])) + " sous la forme " + M("ax^2 + bx + c") + ". Quelle est la valeur de $c$ ?",
        arr(a * r[0] * r[1]), "$c$ est la valeur de " + M("f(0)") + " : remplace $x$ par $0$ dans la forme factorisée.",
        M("f(x) = " + dev(a, r[0], r[1])) + ", donc " + M("c = " + f(arr(a * r[0] * r[1]))) + ". Contrôle : " + M("f(0) = " + coef(a) + (a === 1 || a === -1 ? "" : " \\times ") + p(-r[0]) + " \\times " + p(-r[1]) + " = " + f(arr(a * r[0] * r[1]))) + ".");
    },
    "dev-b": function () {
      var a = nonNul(-5, 5), r = deux();
      return q("Développer",
        "On développe " + M("f(x) = " + ff(a, r[0], r[1])) + " sous la forme " + M("ax^2 + bx + c") + ". Quelle est la valeur de $b$ ?",
        arr(-a * (r[0] + r[1])), "Développe d'abord le produit des deux parenthèses, puis multiplie chaque terme par " + M(f(a)) + ".",
        M("f(x) = " + dev(a, r[0], r[1])) + ", donc " + M("b = " + f(arr(-a * (r[0] + r[1])))) + ".");
    },
    "dev-lin": function () {
      var P = nonNul(-5, 5), Q = nonNul(-9, 9), R = nonNul(-5, 5), S = nonNul(-9, 9);
      return q("Développer deux facteurs",
        "On développe " + M("(" + pol([[P, "x"], [Q, ""]]) + ")(" + pol([[R, "x"], [S, ""]]) + ")") + ". Quel est le coefficient de $x$ ?",
        P * S + Q * R, "Le terme en $x$ vient de deux produits : " + M(f(P) + "x \\times " + p(S)) + " et " + M(f(Q) + " \\times " + p(R) + "x") + ".",
        M("(" + pol([[P, "x"], [Q, ""]]) + ")(" + pol([[R, "x"], [S, ""]]) + ") = " + pol([[P * R, "x^2"], [P * S + Q * R, "x"], [Q * S, ""]])) + ".");
    },

    // ----- Signe et inéquations -----
    "signe-entiers": function () {
      var a = nonNul(-4, 4), r = deux(), op = pioche(["<", "\\leqslant", ">", "\\geqslant"]), n = 0;
      for (var x = -10; x <= 10; x++) if (OPS[op](val(a, r[0], r[1], x))) n++;
      return q("Le signe d'une forme factorisée",
        "Pour tout réel $x$, " + M("f(x) = " + ff(a, r[0], r[1])) + ". Parmi les entiers de " + M("-10") + " à " + M("10") + ", combien vérifient " + M("f(x) " + op + " 0") + " ?",
        n, "$f(x)$ est du signe de " + M("a = " + f(a)) + " à l'extérieur des racines, du signe contraire entre les racines, et nul en " + M(f(r[0])) + " et " + M(f(r[1])) + ".",
        "Les solutions sont " + M(solution(a, r[0], r[1], op)) + " : parmi les entiers de " + M("-10") + " à " + M("10") + ", il y en a " + M(n) + ".");
    },
    // La passerelle de la salle mesure 6 cases : la réponse est toujours 6.
    "signe-passerelle": function () {
      var pos = Math.random() < 0.5, a = pos ? ent(1, 5) : -ent(1, 5), x1 = ent(-9, 2), x2 = x1 + 7, op = pos ? "<" : ">";
      return q("La passerelle",
        "Pour tout réel $x$, " + M("f(x) = " + ff(a, x1, x2)) + ". Combien d'entiers $x$ vérifient " + M("f(x) " + op + " 0") + " ? (La passerelle mesurera ce nombre de cases.)",
        6, "Avec " + M("a " + (pos ? "> 0" : "< 0")) + ", " + M("f(x) " + op + " 0") + " entre les racines " + M(f(x1)) + " et " + M(f(x2)) + ", racines exclues.",
        "Les solutions forment " + M(iv(x1, x2, false, false)) + " : les entiers " + M(f(x1 + 1)) + " à " + M(f(x2 - 1)) + ", soit $6$ entiers.",
        { effet: "passerelle" });
    },
    "ineq-lin": function () {
      var P = pioche([2, 4, 5]), Q, R = ent(1, 9), op = pioche(["\\leqslant", "\\geqslant"]);
      do { Q = ent(1, 4 * P); } while (pgcd(P, Q) !== 1);
      var x0 = Q / P, entre = op === "\\leqslant";
      return q("Résoudre une inéquation",
        "On résout " + M("(" + P + "x - " + Q + ")(x + " + R + ") " + op + " 0") + ". " + (entre ? "L'ensemble des solutions est un intervalle : donne sa borne supérieure." : "L'ensemble des solutions est la réunion de deux intervalles : donne la borne de l'intervalle de droite.") + " (Écriture décimale.)",
        x0, "Les racines sont " + M(-R) + " et " + M("\\dfrac{" + Q + "}{" + P + "}") + ". Le coefficient de " + M("x^2") + " vaut " + M(P) + " : positif.",
        "Coefficient de " + M("x^2") + " positif : négatif entre les racines, positif à l'extérieur. " + M("S = " + solution(P, -R, x0, op)) + ".");
    },
    "ineq-entier": function () {
      var a = nonNul(-4, 4), r, op = pioche(["<", "\\leqslant", ">", "\\geqslant"]), n = null;
      do {
        r = deux(); n = null;
        for (var x = 0; x <= 40 && n === null; x++) if (OPS[op](val(a, r[0], r[1], x))) n = x;
      } while (n === null);
      return q("Le plus petit entier naturel",
        "Pour tout réel $x$, " + M("f(x) = " + ff(a, r[0], r[1])) + ". Quel est le plus petit entier naturel $n$ tel que " + M("f(n) " + op + " 0") + " ?",
        n, "Trouve d'abord l'ensemble des solutions avec la règle des signes, puis cherche le premier entier " + M("0, 1, 2\\dots") + " qui y est.",
        M("S = " + solution(a, r[0], r[1], op)) + " : le plus petit entier naturel de $S$ est " + M(n) + ".");
    },
    "ineq-longueur": function () {
      var a = nonNul(-5, 5), x1 = arr(ent(-18, 10) / 2), x2 = arr(x1 + ent(2, 24) / 2), large = Math.random() < 0.5;
      var op = a > 0 ? (large ? "\\leqslant" : "<") : (large ? "\\geqslant" : ">");
      return q("Où la parabole passe",
        "Pour tout réel $x$, " + M("f(x) = " + ff(a, x1, x2)) + ". L'ensemble des solutions de " + M("f(x) " + op + " 0") + " est un intervalle. Quelle est sa longueur ?",
        arr(x2 - x1), "Le signe de " + M("a = " + f(a)) + " te dit si les solutions sont entre les racines ou à l'extérieur.",
        M("S = " + solution(a, x1, x2, op)) + ", de longueur " + M(f(x2) + " - " + p(x1) + " = " + f(arr(x2 - x1))) + ".");
    },

    // ----- Somme et produit des racines, retrouver f -----
    "sp-somme": function () {
      var a = nonNul(-4, 4), r = deux();
      return q("Somme des racines",
        "La fonction " + M("f(x) = " + dev(a, r[0], r[1])) + " a deux racines " + M("x_1") + " et " + M("x_2") + ". Calcule " + M("x_1 + x_2") + " sans les chercher.",
        r[0] + r[1], M("x_1 + x_2 = -\\dfrac{b}{a}") + ".",
        M("x_1 + x_2 = -\\dfrac{" + f(arr(-a * (r[0] + r[1]))) + "}{" + f(a) + "} = " + f(r[0] + r[1])) + ". (Les racines sont " + M(f(r[0])) + " et " + M(f(r[1])) + ".)");
    },
    "sp-produit": function () {
      var a = nonNul(-4, 4), r = deux();
      return q("Produit des racines",
        "La fonction " + M("f(x) = " + dev(a, r[0], r[1])) + " a deux racines " + M("x_1") + " et " + M("x_2") + ". Calcule " + M("x_1 x_2") + " sans les chercher.",
        r[0] * r[1], M("x_1 x_2 = \\dfrac{c}{a}") + ".",
        M("x_1 x_2 = \\dfrac{" + f(arr(a * r[0] * r[1])) + "}{" + f(a) + "} = " + f(r[0] * r[1])) + ".");
    },
    "sp-autre": function () {
      var a = nonNul(-3, 3), r;
      do { r = deux(); } while (r[0] === 0 || r[1] === 0);
      var k = Math.random() < 0.5 ? 0 : 1;
      return q("L'autre racine",
        M(f(r[k])) + " est une racine de " + M("f(x) = " + dev(a, r[0], r[1])) + ". Trouve l'autre racine grâce au produit des racines.",
        r[1 - k], "Le produit des racines vaut " + M("\\dfrac{c}{a}") + " : divise-le par " + M(f(r[k])) + ".",
        M("\\dfrac{c}{a} = " + f(r[0] * r[1])) + " et " + M(f(r[0] * r[1]) + " \\div " + p(r[k]) + " = " + f(r[1 - k])) + ".");
    },
    "tr-a": function () {
      var r = deux(), k, a = pioche([-3, -2, -1, -0.5, 0.5, 1, 2, 3, 4]);
      do { k = ent(-6, 6); } while (k === r[0] || k === r[1]);
      var v = val(a, r[0], r[1], k);
      return q("Retrouver la fonction",
        "Une fonction du second degré $f$ s'annule en " + M(f(r[0])) + " et en " + M(f(r[1])) + ", et " + M("f(" + k + ") = " + f(v)) + ". On écrit " + M("f(x) = a" + fac(r[0]) + fac(r[1])) + ". Quelle est la valeur de $a$ ?",
        a, "Remplace $x$ par " + M(k) + " : " + M("a \\times " + p(k - r[0]) + " \\times " + p(k - r[1]) + " = " + f(v)) + ".",
        M(f((k - r[0]) * (k - r[1])) + "a = " + f(v)) + ", donc " + M("a = " + f(a)) + ".");
    },
    "tr-image": function () {
      var r = deux(), k, m, a = pioche([-3, -2, -1, 1, 2, 3]);
      do { k = ent(-6, 6); m = ent(-6, 6); } while (k === r[0] || k === r[1] || m === k || m === r[0] || m === r[1]);
      return q("Retrouver, puis calculer",
        "Une fonction du second degré $f$ s'annule en " + M(f(r[0])) + " et en " + M(f(r[1])) + ", et " + M("f(" + k + ") = " + f(val(a, r[0], r[1], k))) + ". Calcule " + M("f(" + m + ")") + ".",
        val(a, r[0], r[1], m), "Écris " + M("f(x) = a" + fac(r[0]) + fac(r[1])) + ", trouve $a$ avec " + M("f(" + k + ")") + ", puis calcule " + M("f(" + m + ")") + ".",
        M("a = " + f(a)) + ", donc " + M("f(" + m + ") = " + f(a) + " \\times " + p(m - r[0]) + " \\times " + p(m - r[1]) + " = " + f(val(a, r[0], r[1], m))) + ".");
    },
    "tr-somme": function () {
      var r = deux();
      return q("Somme et produit donnés",
        "Deux nombres ont pour somme " + M(f(r[0] + r[1])) + " et pour produit " + M(f(r[0] * r[1])) + " : ce sont les racines de " + M(pol([[1, "x^2"], [-(r[0] + r[1]), "x"], [r[0] * r[1], ""]])) + ". Donne le plus grand des deux.",
        r[1], "Cherche deux entiers dont le produit vaut " + M(f(r[0] * r[1])) + " et la somme " + M(f(r[0] + r[1])) + ".",
        M(f(r[0]) + " + " + p(r[1]) + " = " + f(r[0] + r[1])) + " et " + M(f(r[0]) + " \\times " + p(r[1]) + " = " + f(r[0] * r[1])) + " : le plus grand est " + M(f(r[1])) + ".");
    },

    // ----- Factoriser directement -----
    "fx-diff-carres": function () {
      var P = pioche([1, 2, 4, 5]), Q = ent(1, 12), k = pioche([1, 1, 2, 3]);
      if (pgcd(P, Q) !== 1) Q = Q + 1;
      while (pgcd(P, Q) !== 1) Q++;
      var A = k * P * P, C = k * Q * Q;
      return q("Coefficient de x nul",
        "Factorise " + M(pol([[A, "x^2"], [-C, ""]])) + " et donne sa racine positive (écriture décimale).",
        Q / P, (k > 1 ? "Mets " + M(k) + " en facteur, puis r" : "R") + "econnais " + M("A^2 - B^2 = (A - B)(A + B)") + ".",
        M(pol([[A, "x^2"], [-C, ""]]) + " = " + (k > 1 ? k : "") + "(" + (P === 1 ? "" : P) + "x - " + Q + ")(" + (P === 1 ? "" : P) + "x + " + Q + ")") + " : racines " + M(f(-Q / P)) + " et " + M(f(Q / P)) + ".");
    },
    "fx-sans-constante": function () {
      var a = pioche([1, 2, 4, 5, -1, -2, -4, -5]), b;
      do { b = nonNul(-30, 30); } while (b % a === 0 && Math.abs(a) > 1 && Math.random() < 0.3);
      return q("Pas de terme constant",
        "Factorise " + M(pol([[a, "x^2"], [b, "x"]])) + " et donne sa racine non nulle (écriture décimale).",
        -b / a, "Mets $x$ en facteur : " + M(pol([[a, "x^2"], [b, "x"]]) + " = x(" + pol([[a, "x"], [b, ""]]) + ")") + ".",
        M(pol([[a, "x^2"], [b, "x"]]) + " = x(" + pol([[a, "x"], [b, ""]]) + ")") + " : racines $0$ et " + M(f(arr(-b / a))) + ".");
    },
    "fx-somme-produit": function () {
      var r = deux(), grand = Math.random() < 0.5;
      return q("Trouver deux nombres",
        "Factorise " + M(pol([[1, "x^2"], [-(r[0] + r[1]), "x"], [r[0] * r[1], ""]])) + " sous la forme " + M("(x - x_1)(x - x_2)") + ". Donne la plus " + (grand ? "grande" : "petite") + " racine.",
        grand ? r[1] : r[0], "Cherche deux nombres de somme " + M(f(r[0] + r[1])) + " et de produit " + M(f(r[0] * r[1])) + ".",
        M(pol([[1, "x^2"], [-(r[0] + r[1]), "x"], [r[0] * r[1], ""]]) + " = " + (fac(r[0]) + fac(r[1]))) + ".");
    },
    "ev-autre": function () {
      var a = pioche([2, 4, 5]), n, un = Math.random() < 0.5 ? 1 : -1;
      do { n = nonNul(-20, 20); } while (pgcd(n, a) !== 1);
      var r = n / a, b = un === 1 ? -(a + n) : a - n, c = un === 1 ? n : -n;
      return q("Racine évidente",
        M(un) + " est une racine évidente de " + M(pol([[a, "x^2"], [b, "x"], [c, ""]])) + ". Donne l'autre racine (écriture décimale).",
        r, "Vérifie que " + M(un) + " est racine, puis utilise le produit des racines " + M("\\dfrac{c}{a}") + ".",
        M(pol([[a, "x^2"], [b, "x"], [c, ""]])) + " vaut $0$ en " + M(un) + ". Le produit des racines vaut " + M("\\dfrac{" + c + "}{" + a + "} = " + f(c / a)) + ", donc l'autre racine est " + M(f(r)) + ".");
    },
    "ev-carre": function () {
      var P = pioche([1, 2, 4, 5]), Q = nonNul(-9, 9);
      while (pgcd(P, Q) !== 1) Q++;
      return q("Identité remarquable",
        "Factorise " + M(pol([[P * P, "x^2"], [2 * P * Q, "x"], [Q * Q, ""]])) + " : c'est un carré. Donne son unique racine (écriture décimale).",
        -Q / P, "Reconnais " + M("A^2 + 2AB + B^2 = (A + B)^2") + " avec " + M("A^2 = " + (P === 1 ? "" : P * P) + "x^2") + ".",
        M(pol([[P * P, "x^2"], [2 * P * Q, "x"], [Q * Q, ""]]) + " = (" + pol([[P, "x"], [Q, ""]]) + ")^2") + " : racine double " + M(f(arr(-Q / P))) + ".");
    },
    "ev-test": function () {
      var a = nonNul(-3, 3), x1 = pioche([-3, -2, -1, 1, 2, 3]), x2;
      do { x2 = ent(-12, 12); } while (Math.abs(x2) <= 3);
      return q("Chercher la racine évidente",
        "Un seul des entiers " + M("-3, -2, -1, 1, 2, 3") + " est racine de " + M("f(x) = " + dev(a, x1, x2)) + ". Lequel ?",
        x1, "Calcule " + M("f(1)") + ", " + M("f(-1)") + ", " + M("f(2)") + "… jusqu'à trouver $0$.",
        M("f(" + x1 + ") = 0") + ". L'autre racine est " + M(f(x2)) + " : " + M("f(x) = " + ff(a, Math.min(x1, x2), Math.max(x1, x2))) + ".");
    },

    // ----- Parabole, modéliser -----
    "par-axe": function () {
      var a = nonNul(-4, 4), x1 = ent(-12, 8), x2 = x1 + ent(1, 14);
      return q("L'axe de symétrie",
        "La parabole de " + M("f(x) = " + ff(a, x1, x2)) + " a un axe de symétrie vertical " + M("x = m") + ". Donne $m$.",
        arr((x1 + x2) / 2), "L'axe passe au milieu des deux racines.",
        M("m = \\dfrac{" + f(x1) + " + " + p(x2) + "}{2} = " + f(arr((x1 + x2) / 2))) + ".");
    },
    "par-extremum": function () {
      var a = nonNul(-4, 4), x1 = ent(-10, 6), x2 = x1 + 2 * ent(1, 6), m = (x1 + x2) / 2;
      return q("Le sommet",
        "Pour tout réel $x$, " + M("f(x) = " + ff(a, x1, x2)) + ". Quelle est la valeur " + (a > 0 ? "minimale" : "maximale") + " de $f$, atteinte au sommet de la parabole ?",
        val(a, x1, x2, m), "Le sommet est sur l'axe de symétrie, au milieu des racines : " + M("x = " + f(m)) + ".",
        M("f(" + f(m) + ") = " + f(a) + " \\times " + p(m - x1) + " \\times " + p(m - x2) + " = " + f(val(a, x1, x2, m))) + ".");
    },
    "par-sym": function () {
      var a = nonNul(-4, 4), x1 = ent(-10, 6), x2 = x1 + ent(1, 12), k;
      do { k = ent(-12, 12); } while (2 * k === x1 + x2);
      return q("Par symétrie",
        "Pour tout réel $x$, " + M("f(x) = " + ff(a, x1, x2)) + ". Trouve le nombre " + M("m \\neq " + k) + " tel que " + M("f(m) = f(" + k + ")") + ".",
        x1 + x2 - k, "Les points de même ordonnée sont symétriques par rapport à l'axe " + M("x = " + f(arr((x1 + x2) / 2))) + ".",
        "Le symétrique de " + M(k) + " par rapport à " + M(f(arr((x1 + x2) / 2))) + " est " + M(f(x1) + " + " + p(x2) + " - " + p(k) + " = " + f(x1 + x2 - k)) + ".");
    },
    "jar-aire": function () {
      var L = ent(5, 16), l = ent(3, L), x = pioche([0.5, 1, 1.5, 2, 2.5, 3]), A = arr((L + 2 * x) * (l + 2 * x) - L * l);
      return q("L'allée du jardin",
        "Un jardin créole de " + M(L) + " m sur " + M(l) + " m est bordé d'une allée de largeur $x$ m. Le grand rectangle mesure " + M("(" + L + " + 2x)") + " sur " + M("(" + l + " + 2x)") + ". Quelle est l'aire de l'allée, en m², pour " + M("x = " + f(x)) + " ?",
        A, "Aire de l'allée = aire du grand rectangle − aire du jardin.",
        M(f(L + 2 * x) + " \\times " + f(l + 2 * x) + " - " + L * l + " = " + f(A)) + " m².");
    },
    "jar-coef": function () {
      var L = ent(5, 16), l = ent(3, L);
      return q("Développer l'aire de l'allée",
        "Un jardin de " + M(L) + " m sur " + M(l) + " m est bordé d'une allée de largeur $x$ m : son aire est " + M("A(x) = (" + L + " + 2x)(" + l + " + 2x) - " + L * l) + ". On développe : " + M("A(x) = 4x^2 + bx") + ". Donne $b$.",
        2 * (L + l), "Développe " + M("(" + L + " + 2x)(" + l + " + 2x)") + " : les termes en $x$ sont " + M(L + " \\times 2x") + " et " + M("2x \\times " + l) + ".",
        M("A(x) = " + L * l + " + " + 2 * L + "x + " + 2 * l + "x + 4x^2 - " + L * l + " = 4x^2 + " + 2 * (L + l) + "x") + ".");
    },
    "jar-racine": function () {
      var L = ent(5, 16), l = ent(3, L), s = (L + l) / 2;
      return q("Factoriser l'aire",
        "L'aire d'une allée autour d'un jardin de " + M(L) + " m sur " + M(l) + " m est " + M("A(x) = 4x^2 + " + 2 * (L + l) + "x") + ". On la factorise : " + M("A(x) = 4x(x + k)") + ". Donne $k$.",
        s, "Mets " + M("4x") + " en facteur : divise " + M(2 * (L + l) + "x") + " par " + M("4x") + ".",
        M("A(x) = 4x\\left(x + " + f(s) + "\\right)") + " : les racines sont $0$ et " + M(f(-s)) + ", qui n'ont pas de sens pour une largeur ; l'aire est positive pour " + M("x > 0") + ".");
    },
    // La stèle d'Hermès : la trajectoire du saut de Talos
    "saut": function () {
      var T = arr(ent(6, 40) / 10), k = pioche([2, 4, 5]);
      return q("Le saut de Talos",
        "Talos s'élance : sa hauteur, en mètres, au bout de $t$ secondes est " + M("h(t) = -" + k + "t" + fac(T, "t")) + ". Au bout de combien de secondes retombe-t-il au sol ?",
        T, "Il retombe quand " + M("h(t) = 0") + " avec " + M("t > 0") + " : lis les racines.",
        "Les racines sont $0$ (le départ) et " + M(f(T)) + " : il retombe au bout de " + M(f(T)) + " s, et il est au plus haut à " + M(f(arr(T / 2))) + " s.",
        { figure: "double" });
    },

    // ----- Python, statut des lettres -----
    "py-valeur": function () {
      var a = nonNul(-4, 4), b = ent(-9, 9), c = ent(-9, 9), x = nonNul(-5, 5);
      var expr = (a === 1 ? "" : a === -1 ? "-" : a + " * ") + "x**2" + (b ? (b < 0 ? " - " + -b : " + " + b) + " * x" : "") + (c ? (c < 0 ? " - " + -c : " + " + c) : "");
      return q("Évaluer en Python",
        "En Python, on exécute :\n`x = " + x + "`\n`y = " + expr + "`\nQue vaut `y` ?",
        a * x * x + b * x + c, "`x**2` est le carré de `x`. Ici `x` vaut " + M(x) + ", donc `x**2` vaut " + M(x * x) + ".",
        M(pol([[a, "x^2"], [b, "x"], [c, ""]])) + " pour " + M("x = " + x) + " : " + M(f(a * x * x + b * x + c)) + ".");
    },
    "py-somme": function () {
      var a = pioche([1, 2]), x1 = ent(-9, 9), x2;
      do { x2 = Math.random() < 0.3 ? arr(ent(-19, 19) / 2) : ent(-12, 12); } while (x2 === x1);
      // a(x - x1)(x - x2) à coefficients entiers
      if (!Number.isInteger(x2)) a = 2;
      var b = arr(-a * (x1 + x2)), c = arr(a * x1 * x2), L = [x1, x2].filter(function (x) { return Number.isInteger(x) && x >= -10 && x <= 10; });
      var s = L.reduce(function (t, x) { return t + x; }, 0);
      return q("Les racines entières",
        "On a défini :\n`def est_racine(a, b, c, x):`\n`    return a * x**2 + b * x + c == 0`\nQue vaut `sum([x for x in range(-10, 11) if est_racine(" + a + ", " + b + ", " + c + ", x)])` ?",
        s, "La liste garde les entiers de " + M("-10") + " à " + M("10") + " qui sont racines de " + M(pol([[a, "x^2"], [b, "x"], [c, ""]])) + ". Factorise, puis additionne ceux qui sont entiers.",
        M(pol([[a, "x^2"], [b, "x"], [c, ""]]) + " = " + ff(a, Math.min(x1, x2), Math.max(x1, x2))) + ". La liste vaut `[" + L.sort(function (u, v) { return u - v; }).join(", ") + "]`, de somme " + M(s) + ".");
    },
    "py-compte": function () {
      var r = deux(), a = pioche([1, -1, 2]), op = pioche(["<", ">"]), n = 0;
      for (var x = -10; x <= 10; x++) if (OPS[op](val(a, r[0], r[1], x))) n++;
      var b = -a * (r[0] + r[1]), c = a * r[0] * r[1];
      var expr = (a === 1 ? "" : a === -1 ? "-" : a + " * ") + "x**2" + (b ? (b < 0 ? " - " + -b : " + " + b) + " * x" : "") + (c ? (c < 0 ? " - " + -c : " + " + c) : "");
      return q("Compter les solutions en Python",
        "Que vaut `len([x for x in range(-10, 11) if " + expr + " " + (op === "<" ? "<" : ">") + " 0])` ?",
        n, "La liste garde les entiers de " + M("-10") + " à " + M("10") + " où l'expression est " + (op === "<" ? "strictement négative" : "strictement positive") + ". Factorise et utilise la règle des signes.",
        M(pol([[a, "x^2"], [b, "x"], [c, ""]]) + " = " + ff(a, r[0], r[1])) + ". Solutions : " + M(solution(a, r[0], r[1], op)) + ", soit " + M(n) + " entiers entre " + M("-10") + " et " + M("10") + ".");
    },
    "st-contre": function () {
      var a = nonNul(-9, 9), k = nonNul(-6, 6);
      return q("Un contre-exemple",
        "Un élève écrit " + M("(x " + (a < 0 ? "- " + -a : "+ " + a) + ")^2 = x^2 + " + a * a) + ". Pour lui montrer que ce n'est pas une identité, on prend " + M("x = " + k) + ". Calcule le membre de gauche moins le membre de droite.",
        2 * a * k, "Calcule séparément " + M("(" + k + plus(a) + ")^2") + " et " + M(p(k) + "^2 + " + a * a) + ".",
        M("(" + f(k + a) + ")^2 - (" + k * k + " + " + a * a + ") = " + (k + a) * (k + a) + " - " + (k * k + a * a) + " = " + f(2 * a * k)) + ". Il manque le double produit " + M(2 * a + "x") + " : " + M("(x " + plus(a).trim() + ")^2 = x^2 " + plus(2 * a).trim() + "x + " + a * a) + ".");
    },
    "st-parametre": function () {
      var m = ent(-12, 40);
      var n = m > 0 ? 2 : m === 0 ? 1 : 0;
      return q("Un paramètre",
        "Dans l'équation " + M("x^2 = m") + ", la lettre $m$ est un paramètre. Pour " + M("m = " + f(m)) + ", combien l'équation a-t-elle de solutions réelles ?",
        n, "Un carré n'est jamais négatif ; " + M("x^2 = 0") + " n'a qu'une solution.",
        m > 0 ? "Deux solutions : " + (Number.isInteger(Math.sqrt(m)) ? M(f(-Math.sqrt(m))) + " et " + M(f(Math.sqrt(m))) : M("-\\sqrt{" + m + "}") + " et " + M("\\sqrt{" + m + "}")) + "." : m === 0 ? "Une seule solution : $0$." : "Aucune solution : un carré n'est jamais égal à " + M(f(m)) + ".");
    },
    "st-identite": function () {
      var a = ent(2, 15), forme = Math.random() < 0.4;
      if (!forme && Math.random() < 0.5) return q("Compléter une identité",
        "Pour quelle valeur de $b$ l'égalité " + M("(x - " + a + ")^2 = x^2 + bx + " + a * a) + " est-elle vraie pour tout $x$ ?",
        -2 * a, "Développe " + M("(x - " + a + ")^2 = x^2 - 2 \\times " + a + " \\times x + " + a + "^2") + ".",
        M("b = -2 \\times " + a + " = " + f(-2 * a)) + ".");
      return forme
        ? q("Compléter une identité",
          "Pour quelle valeur de $c$ l'égalité " + M("(x - " + a + ")(x + " + a + ") = x^2 - c") + " est-elle vraie pour tout $x$ ?",
          a * a, "Développe le membre de gauche : c'est une identité remarquable.",
          M("(x - " + a + ")(x + " + a + ") = x^2 - " + a * a) + " : " + M("c = " + a * a) + ".")
        : q("Compléter une identité",
          "Pour quelle valeur de $b$ l'égalité " + M("(x + " + a + ")^2 = x^2 + bx + " + a * a) + " est-elle vraie pour tout $x$ ?",
          2 * a, "Développe " + M("(x + " + a + ")^2 = x^2 + 2 \\times " + a + " \\times x + " + a + "^2") + ".",
          M("b = 2 \\times " + a + " = " + 2 * a) + ".");
    },

    // ----- Automatismes (stèles d'or) -----
    "auto-pourcent": function () {
      var t = pioche([5, 10, 15, 20, 25, 30, 40, 50, 75]), N = ent(1, 30) * 20;
      return q("Pourcentage", "Calcule " + M(pct(t)) + " de " + M(N) + ".",
        N * t / 100, M(pct(t) + " = \\dfrac{" + t + "}{100}") + " : multiplie " + M(N) + " par " + M(f(t / 100)) + ".",
        M(f(t / 100) + " \\times " + N + " = " + f(N * t / 100)) + ".");
    },
    "auto-coef": function () {
      var hausse = Math.random() < 0.5, t = ent(1, 60);
      return q("Coefficient multiplicateur",
        (hausse ? "Augmenter" : "Baisser") + " une quantité de " + M(pct(t)) + " revient à la multiplier par quel nombre ?",
        hausse ? 1 + t / 100 : 1 - t / 100, M("1 " + (hausse ? "+" : "-") + " \\dfrac{" + t + "}{100}") + ".",
        M("1 " + (hausse ? "+" : "-") + " " + f(t / 100) + " = " + f(hausse ? 1 + t / 100 : 1 - t / 100)) + ".");
    },
    "auto-carre": function () {
      var a = ent(2, 12), b = ent(2, 12), s = Math.random() < 0.5;
      return q("Carrés et signes",
        "Calcule " + M((s ? "-" + a + "^2" : "(-" + a + ")^2") + " + (-" + b + ")^2") + ".",
        (s ? -a * a : a * a) + b * b, "Attention : " + M("-" + a + "^2 = -(" + a + "^2)") + " alors que " + M("(-" + a + ")^2 = " + a + "^2") + ".",
        M((s ? "-" + a + "^2" : "(-" + a + ")^2") + " = " + f(s ? -a * a : a * a)) + " et " + M("(-" + b + ")^2 = " + b * b) + ", donc le total vaut " + M(f((s ? -a * a : a * a) + b * b)) + ".");
    },
    "auto-equation": function () {
      var a = nonNul(-9, 9), x = ent(-12, 12), b = nonNul(-20, 20);
      if (a === 1) a = 2;
      return q("Équation", "Résous l'équation " + M(pol([[a, "x"], [b, ""]]) + " = " + f(a * x + b)) + ". Donne $x$.",
        x, "Isole " + M(f(a) + "x") + ", puis divise par " + M(f(a)) + ".",
        M(f(a) + "x = " + f(a * x)) + ", donc " + M("x = " + f(x)) + ".");
    },
    "auto-image": function () {
      var a = nonNul(-3, 3), b = ent(-9, 9), c = ent(-9, 9), x = nonNul(-4, 4);
      return q("Image d'un nombre",
        "Pour " + M("g(x) = " + pol([[a, "x^2"], [b, "x"], [c, ""]])) + ", calcule " + M("g(" + x + ")") + ".",
        a * x * x + b * x + c, "Le carré d'abord : " + M(p(x) + "^2 = " + x * x) + ".",
        M("g(" + x + ") = " + f(a) + " \\times " + x * x + plus(b * x) + plus(c) + " = " + f(a * x * x + b * x + c)) + ".");
    },
    "auto-fraction": function () {
      var b = pioche([2, 4, 5, 10]), d = pioche([2, 4, 5, 10]), a, c, moins = Math.random() < 0.4;
      do { a = nonNul(-9, 9); c = nonNul(1, 9); } while (pgcd(a, b) !== 1 || pgcd(c, d) !== 1);
      return q("Fractions",
        "Calcule " + M((a < 0 ? "-" : "") + "\\dfrac{" + Math.abs(a) + "}{" + b + "}" + (moins ? " - " : " + ") + "\\dfrac{" + c + "}{" + d + "}") + " et donne le résultat en écriture décimale.",
        arr(a / b + (moins ? -c : c) / d), "Écris chaque fraction en écriture décimale, puis calcule.",
        M(f(arr(a / b)) + (moins ? " - " : " + ") + f(arr(c / d)) + " = " + f(arr(a / b + (moins ? -c : c) / d))) + ".");
    }
  };

  // ---------------------------------------------------------------
  //  Le boss : le plongeon depuis le ponton
  // ---------------------------------------------------------------
  function boss() {
    var k = pioche([0.2, 0.25, 0.4, 0.5, 0.8, 1]), P, Q;
    var h0, hm;
    // P + Q entier : la hauteur maximale a au plus 4 décimales ; hauteurs réalistes (plongeoir, rocher)
    do {
      k = pioche([0.2, 0.25, 0.4, 0.5, 0.8, 1]); P = arr(ent(1, 6) / 2); Q = arr(ent(6, 18) / 2);
      h0 = arr(k * P * Q); hm = arr(k * (Q + P) * (Q + P) / 4);
    } while (Q - P < 2 || !Number.isInteger(P + Q) || h0 < 1 || h0 > 6 || hm > 9);
    var m = arr((Q - P) / 2);
    var lieu = pioche(["du ponton de Mamoudzou", "d'un rocher de la plage de Sakouli", "du ponton de Dzaoudzi", "d'un rocher de N'Gouja", "d'un bateau dans le lagon"]);
    var h = "h(x) = -" + f(k) + "(x + " + f(P) + ")(x - " + f(Q) + ")";
    return {
      boss: "L'Hydre du lagon",
      monstre: "hydre",
      contexte: "Un plongeur saute " + lieu + ". À une distance horizontale de $x$ mètres du bord, sa hauteur au-dessus de l'eau, en mètres, est " + M(h) + " pour " + M("x \\geqslant 0") + ".",
      exercices: [
        q("Question 1 : le départ", "De quelle hauteur saute-t-il ? Calcule " + M("h(0)") + ".", h0,
          "Remplace $x$ par $0$ dans la forme factorisée.",
          M("h(0) = -" + f(k) + " \\times " + f(P) + " \\times (-" + f(Q) + ") = " + f(h0)) + " m."),
        q("Question 2 : l'entrée dans l'eau", "À quelle distance du bord entre-t-il dans l'eau ?", Q,
          "Il touche l'eau quand " + M("h(x) = 0") + " avec " + M("x \\geqslant 0") + ".",
          "Les racines sont " + M(f(-P)) + " et " + M(f(Q)) + " ; seule " + M(f(Q)) + " est positive : il entre dans l'eau à " + M(f(Q)) + " m du bord."),
        q("Question 3 : le point le plus haut", "À quelle distance du bord est-il au plus haut ?", m,
          "Le sommet est sur l'axe de symétrie, au milieu des racines.",
          M("\\dfrac{-" + f(P) + " + " + f(Q) + "}{2} = " + f(m)) + " m."),
        q("Question 4 : la hauteur maximale", "Quelle hauteur maximale atteint-il, en mètres ?", hm,
          "Calcule " + M("h(" + f(m) + ")") + ".",
          M("h(" + f(m) + ") = -" + f(k) + " \\times " + f(arr(m + P)) + " \\times (" + f(arr(m - Q)) + ") = " + f(hm)) + " m."),
        q("Question 5 : plus haut que le départ", "Sur quelle distance horizontale, à partir du bord, est-il plus haut que son point de départ (" + M("h(x) \\geqslant h(0)") + ") ?", arr(Q - P),
          "Par symétrie, le point de la parabole de même hauteur que le départ est le symétrique de $0$ par rapport à l'axe " + M("x = " + f(m)) + ".",
          "Le symétrique de $0$ par rapport à " + M(f(m)) + " est " + M(f(arr(Q - P))) + " : de " + M("x = 0") + " à " + M("x = " + f(arr(Q - P))) + ", il est au-dessus de son point de départ, soit " + M(f(arr(Q - P))) + " m.")
      ]
    };
  }

  // ---------------------------------------------------------------
  //  Les leçons des stèles
  // ---------------------------------------------------------------
  var LECONS = {
    factorisee: {
      titre: "la forme factorisée",
      texte: "Une fonction du second degré s'écrit $f(x) = ax^2 + bx + c$ avec $a \\neq 0$ : c'est la **forme développée**. Sa courbe est une **parabole**.\n" +
        "- Quand elle s'annule en $x_1$ et $x_2$, elle s'écrit $f(x) = a(x - x_1)(x - x_2)$ : la **forme factorisée**.\n" +
        "- $x_1$ et $x_2$ sont les **racines** : dans $(x + 3)$, la racine est $-3$.\n" +
        "- Pour une image, la forme factorisée est souvent la plus rapide.",
      exemple: "$f(x) = 2(x - 1)(x + 3)$ : racines $1$ et $-3$, et $f(2) = 2 \\times 1 \\times 5 = 10$."
    },
    developper: {
      titre: "développer",
      texte: "On passe de la forme factorisée à la forme développée en développant :\n" +
        "- $a(x - x_1)(x - x_2) = ax^2 - a(x_1 + x_2)x + a\\,x_1 x_2$ ;\n" +
        "- le coefficient $a$ est le même dans les deux formes ;\n" +
        "- contrôle rapide : $c = f(0)$ dans les deux formes.",
      exemple: "$2(x - 1)(x + 3) = 2(x^2 + 2x - 3) = 2x^2 + 4x - 6$ et $f(0) = -6$."
    },
    signe: {
      titre: "le signe d'une forme factorisée",
      texte: "Avec $x_1 < x_2$, $a(x - x_1)(x - x_2)$ est :\n" +
        "- **du signe de $a$ à l'extérieur** des racines ;\n" +
        "- **du signe contraire de $a$ entre** les racines ;\n" +
        "- nul en $x_1$ et en $x_2$.\n" +
        "Sur la parabole : avec $a > 0$, la courbe est sous l'axe des abscisses entre les racines.",
      exemple: "$3(x + 1)(x - 4) < 0$ pour $x \\in \\,]-1\\,;4[$, car $a = 3 > 0$."
    },
    inequation: {
      titre: "résoudre une inéquation",
      texte: "Pour résoudre $f(x) < 0$ (ou $\\leqslant$, $>$, $\\geqslant$) :\n" +
        "- on écrit $f$ sous forme factorisée et on lit les racines ;\n" +
        "- on applique la règle des signes (ou un tableau de signes) ;\n" +
        "- avec $\\leqslant$ ou $\\geqslant$, les racines font partie des solutions : crochets fermés.",
      exemple: "$-2(x - 1)(x - 5) > 0$ : $a < 0$, donc positif entre les racines. $S = \\,]1\\,;5[$."
    },
    sommeProduit: {
      titre: "somme et produit des racines",
      texte: "Si $ax^2 + bx + c$ a deux racines $x_1$ et $x_2$ :\n" +
        "- $x_1 + x_2 = -\\dfrac{b}{a}$ et $x_1 x_2 = \\dfrac{c}{a}$ ;\n" +
        "- connaissant une racine, le produit donne l'autre ;\n" +
        "- deux nombres de somme $s$ et de produit $p$ sont les racines de $x^2 - sx + p$.",
      exemple: "$2x^2 - 6x - 8$ : $x_1 + x_2 = 3$ et $x_1 x_2 = -4$. Les racines sont $4$ et $-1$."
    },
    trouver: {
      titre: "retrouver une fonction",
      texte: "Les fonctions du second degré qui s'annulent en $x_1$ et $x_2$ sont les $f(x) = a(x - x_1)(x - x_2)$, avec $a \\neq 0$.\n" +
        "- Un point de plus de la courbe donne $a$ : on remplace $x$ et $f(x)$, puis on résout.\n" +
        "- Ensuite, on peut calculer n'importe quelle image.",
      exemple: "$f$ s'annule en $-1$ et $4$, et $f(0) = 8$ : $a \\times 1 \\times (-4) = 8$, donc $a = -2$."
    },
    factoriser: {
      titre: "factoriser directement",
      texte: "Avant tout calcul, on cherche une factorisation **directe** :\n" +
        "- **pas de terme en $x$** : $3x^2 - 12 = 3(x - 2)(x + 2)$ ;\n" +
        "- **pas de terme constant** : $x^2 - 7x = x(x - 7)$ ;\n" +
        "- **somme et produit** : $x^2 + x - 12$, deux nombres de somme $-1$ et de produit $-12$ : $3$ et $-4$.",
      exemple: "$4x^2 - 9 = (2x - 3)(2x + 3)$ : racines $-1{,}5$ et $1{,}5$."
    },
    evidente: {
      titre: "racine évidente, identité remarquable",
      texte: "- Une **racine évidente** se teste de tête : $1$, $-1$, $2$… Si $a + b + c = 0$, alors $1$ est racine.\n" +
        "- Connaissant une racine, le produit $\\dfrac{c}{a}$ donne l'autre.\n" +
        "- Une **identité remarquable** donne une racine double : $4x^2 + 12x + 9 = (2x + 3)^2$.\n" +
        "Les cas qui résistent seront traités au chapitre 5, avec le discriminant.",
      exemple: "$3x^2 - 7x + 4$ : $3 - 7 + 4 = 0$, donc $1$ est racine, et l'autre vaut $\\dfrac{4}{3}$."
    },
    parabole: {
      titre: "l'axe de symétrie",
      texte: "La parabole de $f(x) = a(x - x_1)(x - x_2)$ est symétrique par rapport à la droite verticale $x = \\dfrac{x_1 + x_2}{2}$, au **milieu des racines**.\n" +
        "- Le **sommet** est sur cet axe : $f\\left(\\dfrac{x_1 + x_2}{2}\\right)$ est le minimum si $a > 0$, le maximum si $a < 0$.\n" +
        "- Deux nombres symétriques par rapport à l'axe ont la même image.",
      exemple: "$f(x) = (x - 1)(x - 7)$ : axe $x = 4$, minimum $f(4) = 3 \\times (-3) = -9$, et $f(0) = f(8) = 7$."
    },
    modele: {
      titre: "modéliser",
      texte: "Pour mettre une situation en équation :\n" +
        "- on nomme l'inconnue (une largeur $x$) et on exprime la grandeur demandée (une aire) en fonction de $x$ ;\n" +
        "- la **forme développée** sert à calculer des valeurs ;\n" +
        "- la **forme factorisée** donne les racines et le signe ;\n" +
        "- on garde seulement les valeurs qui ont un sens (une largeur est positive).",
      exemple: "Jardin de $10$ m sur $6$ m, allée de largeur $x$ : $A(x) = (10 + 2x)(6 + 2x) - 60 = 4x^2 + 32x = 4x(x + 8)$."
    },
    python: {
      titre: "le second degré en Python",
      texte: "- `x**2` est le carré de `x` ; `a * x**2 + b * x + c` calcule une image.\n" +
        "- `def est_racine(a, b, c, x): return a * x**2 + b * x + c == 0` répond `True` ou `False`.\n" +
        "- `[x for x in range(-10, 11) if ...]` garde les entiers de $-10$ à $10$ qui vérifient la condition ; `len` les compte, `sum` les additionne.",
      exemple: "`[x for x in range(-10, 11) if x**2 + x - 12 == 0]` vaut `[-4, 3]`."
    },
    statut: {
      titre: "identité ou équation ?",
      texte: "- Une **identité** est vraie **pour tout** $x$ : $(x - 3)(x + 3) = x^2 - 9$.\n" +
        "- Une **équation** n'est vraie que pour certaines valeurs de l'**inconnue** : $x^2 - 9 = 0$.\n" +
        "- Un **paramètre** est une lettre fixée : le nombre de solutions de $x^2 = m$ dépend de $m$.\n" +
        "- Pour montrer qu'une égalité n'est **pas** une identité, un **contre-exemple** suffit.",
      exemple: "$(x + 2)^2 = x^2 + 4$ ? Pour $x = 1$ : $9 \\neq 5$. Ce n'est pas une identité."
    },
    automatismes: {
      titre: "les automatismes",
      texte: "Les stèles d'or entraînent les automatismes du programme : pourcentages, carrés, équations, images, fractions. Calcule de tête, ou au brouillon.",
      exemple: "$(-3)^2 = 9$ mais $-3^2 = -9$."
    }
  };

  return O.temple({
    couleurs: {
      "--fond": "#14111c", "--panneau": "#1d1829", "--bordure": "#43375e", "--texte": "#ece7f6",
      "--texte-doux": "#ada3c4", "--or": "#b08cf0", "--or-sombre": "#6f52a8", "--parchemin": "#f2eedf"
    },
    accroche: "Première spécialité · Second degré, forme factorisée. Chaque stèle t'apprend un morceau du chapitre, puis te met à l'épreuve : résous ses exercices pour ouvrir les portes du temple.",
    niveau: "Première spécialité",
    titre: "Second degré 1 : forme factorisée",
    introduction: "Bienvenue dans le temple des paraboles. Chaque stèle t'enseigne d'abord une leçon, puis son gardien te met à l'épreuve. Au bout du temple, l'Hydre du lagon t'attend avec un plongeon à étudier.",
    conclusion: "L'Hydre est vaincue : tu sais lire les racines, développer, étudier un signe, factoriser sans calcul compliqué et modéliser. Au chapitre 5, la forme canonique et le discriminant viendront compléter ta boîte à outils.",
    GEN: GEN, LECONS: LECONS, boss: boss,
    salles: [
      {
        nom: "Les équations de Diophante", notion: "Forme factorisée, racines, développer", fond: "temple", plan: "registre",
        athena: "Deux stèles gardent la porte : l'une près de toi, l'autre au-delà du précipice. Chacune t'apprend d'abord sa leçon.",
        guide: { nom: "Diophante d'Alexandrie (IIIe siècle)", portrait: "grec",
          texte: "Dans mes « Arithmétiques », j'ai été l'un des premiers à noter l'inconnue par un symbole et à résoudre des équations où elle apparaît au carré. Je cherchais toujours des solutions positives : une longueur ou un nombre d'objets ne peut pas être négatif." },
        steles: [["developper", ["dev-c", "dev-b", "dev-lin"]], ["factorisee", ["fac-racine", "fac-image", "fac-racine-lin"]]],
        bonus: [["automatismes", ["auto-carre", "auto-pourcent", "auto-image"]]]
      },
      {
        nom: "La règle de Descartes", notion: "Signe d'une forme factorisée, inéquations", fond: "mer", plan: "passerelle",
        athena: "Le gouffre est trop large pour sauter. La première stèle construira une passerelle : elle aura exactement la longueur que tu calculeras.",
        guide: { nom: "René Descartes (1596 – 1650)", portrait: "perruque",
          texte: "Dans « La Géométrie » (1637), j'ai décrit les courbes par des équations, en repérant leurs points par des coordonnées. J'y énonce aussi une règle des signes qui renseigne sur les racines d'un polynôme : c'est en lisant les signes que l'on comprend où la courbe passe." },
        steles: [["signe", ["signe-entiers", "ineq-entier", "signe-passerelle"]], ["inequation", ["ineq-lin", "ineq-longueur", "ineq-entier"]]],
        bonus: [["automatismes", ["auto-equation", "auto-fraction", "auto-carre"]]]
      },
      {
        nom: "Les formules de Viète", notion: "Somme et produit des racines, retrouver une fonction", fond: "bibliotheque", plan: "blocs",
        athena: "Grimpe de bloc en bloc jusqu'à la seconde stèle.",
        guide: { nom: "François Viète (1540 – 1603)", portrait: "renaissance",
          texte: "Conseiller des rois de France, j'ai eu l'idée d'écrire les nombres connus avec des lettres, comme les inconnues. J'ai alors remarqué que les coefficients d'une équation se calculent avec ses racines : leur somme et leur produit." },
        steles: [["trouver", ["tr-somme", "tr-a", "tr-image"]], ["sommeProduit", ["sp-somme", "sp-produit", "sp-autre"]]],
        bonus: [["automatismes", ["auto-image", "auto-coef", "auto-equation"]]]
      },
      {
        nom: "Le livre d'al-Khwarizmi", notion: "Factoriser directement, racine évidente", fond: "orient", plan: "dalle",
        athena: "Une dalle, deux stèles, et un précipice entre les deux.",
        guide: { nom: "Al-Khwarizmi (vers 780 – vers 850)", portrait: "turban",
          texte: "À la Maison de la sagesse de Bagdad, j'ai écrit un livre sur « al-jabr », qui a donné le mot algèbre. J'y résous, avec des figures géométriques, des équations où l'inconnue apparaît au carré, en ramenant chaque cas à une forme simple." },
        steles: [["factoriser", ["fx-sans-constante", "fx-diff-carres", "fx-somme-produit"]], ["evidente", ["ev-test", "ev-autre", "ev-carre"]]],
        bonus: [["automatismes", ["auto-pourcent", "auto-fraction", "auto-coef"]]]
      },
      {
        nom: "Les jardins de Galilée", notion: "Axe de symétrie, sommet, modéliser", fond: "crepuscule", plan: "hermes",
        athena: "La seconde stèle est perchée en haut des marches. Une corniche cachée garde la stèle d'or : seule la stèle d'Hermès y mène.",
        guide: { nom: "Galilée (1564 – 1642)", portrait: "renaissance",
          texte: "En faisant rouler des billes sur des plans inclinés, j'ai montré qu'un objet lancé décrit une parabole. Sa hauteur est une fonction du second degré du temps : elle s'annule au départ et à l'arrivée, et son maximum est au milieu." },
        steles: [["modele", ["jar-aire", "jar-coef", "jar-racine"]], ["parabole", ["par-axe", "par-sym", "par-extremum"]]],
        bonus: [["automatismes", ["auto-carre", "auto-image", "auto-pourcent"]]],
        acrobaties: ["saut"]
      },
      {
        nom: "Le terminal de Grace Hopper", notion: "Python, identité ou équation, paramètre", fond: "nuit", plan: "marches",
        athena: "Dernière salle avant l'antre de l'Hydre. La seconde stèle est tout en haut.",
        guide: { nom: "Grace Hopper (1906 – 1992)", portrait: "moderne",
          texte: "Mathématicienne et officière de marine, j'ai créé l'un des premiers compilateurs : un programme qui traduit des instructions écrites presque en anglais pour l'ordinateur. Une machine ne devine rien : elle exécute exactement ce qu'on écrit, comme une égalité doit être exacte pour tout $x$." },
        steles: [["python", ["py-valeur", "py-compte", "py-somme"]], ["statut", ["st-identite", "st-parametre", "st-contre"]]],
        bonus: [["automatismes", ["auto-equation", "auto-coef", "auto-fraction"]]]
      },
      {
        nom: "L'antre de l'Hydre", notion: "Boss du chapitre : un plongeon", fond: "brumes", plan: "boss",
        athena: "L'Hydre garde la sortie du temple. Pour la vaincre, résous son problème en cinq questions : tu as plus de temps pour chaque question.",
        guide: { nom: "Isaac Newton (1643 – 1727)", portrait: "perruque",
          texte: "J'ai expliqué pourquoi un objet lancé suit une parabole : la pesanteur le tire vers le bas à chaque instant, pendant qu'il continue d'avancer. L'Hydre va te demander d'étudier la trajectoire d'un plongeur." },
        steles: ["boss"],
        bonus: [["automatismes", ["auto-image", "auto-pourcent", "auto-carre"]]]
      }
    ]
  });
})();
