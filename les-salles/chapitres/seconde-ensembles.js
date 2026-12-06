// =====================================================================
//  LES SALLES · Seconde · Chapitre 1 : Ensembles de nombres et intervalles
// =====================================================================
//  Chargé par chapitre.html?c=seconde-ensembles, après chapitres/outils.js
//  (outils communs et plans des salles : lire son en-tête).
//  Formules entre $…$ (KaTeX), **gras**, \n pour aller à la ligne.
//  Règles : chaque générateur donne au moins 29 questions différentes
//  (outils/salles-verifier.js) ; réponses décimales ; jamais deux choix.
// =====================================================================
var CHAPITRES = (function () {
  var O = window.SALLES_OUTILS;
  var ent = O.ent, pioche = O.pioche, nonNul = O.nonNul, arr = O.arr, f = O.f, p = O.p, M = O.M, plus = O.plus, pct = O.pct, q = O.q;

  function pgcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  // n / d en écriture décimale si elle est courte, sinon en fraction
  function qt(n, d) { var g = pgcd(n, d); n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return d === 1 ? f(n) : (d % 3 && d % 7 ? f(n / d) : fr(n, d)); }
  function fr(n, d) { return (n < 0 ? "-" : "") + "\\dfrac{" + Math.abs(n) + "}{" + d + "}"; }
  // Un intervalle : iv(2, 5, true, false) donne « [2 ; 5[ »
  function iv(a, b, fg, fd) {
    var A = a === -Infinity ? "-\\infty" : f(a), B = b === Infinity ? "+\\infty" : f(b);
    return "\\mathopen{" + (fg && a !== -Infinity ? "[" : "]") + "}" + A + "\\,;\\," + B + "\\mathclose{" + (fd && b !== Infinity ? "]" : "[") + "}";
  }
  // Nombre d'entiers d'un intervalle
  function nbEntiers(a, b, fg, fd) {
    var lo = Number.isInteger(a) ? (fg ? a : a + 1) : Math.ceil(a);
    var hi = Number.isInteger(b) ? (fd ? b : b - 1) : Math.floor(b);
    return Math.max(0, hi - lo + 1);
  }
  function dans(x, a, b, fg, fd) { return (fg ? x >= a : x > a) && (fd ? x <= b : x < b); }
  // Une borne : un entier, ou un décimal à une décimale (,5 surtout)
  function borne(a, b) { return Math.random() < 0.6 ? ent(a, b) : arr(ent(a, b - 1) + pioche([0.5, 0.5, 0.2, 0.8])); }
  var ENS = ["\\mathbb{N}", "\\mathbb{Z}", "\\mathbb{D}", "\\mathbb{Q}", "\\mathbb{R}"];
  var NOMS = ["des entiers naturels", "des entiers relatifs", "des nombres décimaux", "des nombres rationnels", "des nombres réels"];

  // Un nombre au hasard dont le plus petit ensemble est ENS[niv]
  function nombre(niv) {
    var k, m, d, n;
    if (niv === 0) {
      k = ent(0, 40); m = ent(2, 6); n = ent(1, 12);
      return pioche([f(k), fr(k * m, m), "\\sqrt{" + n * n + "}"]);
    }
    if (niv === 1) {
      k = ent(1, 40); m = ent(2, 6); n = ent(2, 12);
      return pioche([f(-k), fr(-k * m, m), "-\\sqrt{" + n * n + "}"]);
    }
    if (niv === 2) {
      do { d = pioche([2, 4, 5, 8, 20, 25]); n = nonNul(-60, 60); } while (pgcd(n, d) !== 1);
      return pioche([f(n / d), fr(n, d)]);
    }
    if (niv === 3) {
      do { d = pioche([3, 6, 7, 9, 11, 12, 15]); n = nonNul(-40, 40); } while (pgcd(n, d) !== 1);
      return fr(n, d);
    }
    do { n = ent(2, 60); } while (Math.sqrt(n) === Math.floor(Math.sqrt(n)));
    return pioche(["\\sqrt{" + n + "}", "-\\sqrt{" + n + "}", "\\pi", ent(2, 9) + "\\pi", "1 + \\sqrt{" + n + "}", "\\dfrac{\\pi}{" + ent(2, 9) + "}"]);
  }
  function liste(niveaux) { return niveaux.map(function (v) { return M(nombre(v)); }).join(" ; "); }

  // ---------------------------------------------------------------
  //  LES GÉNÉRATEURS
  // ---------------------------------------------------------------
  var GEN = {

    // ----- Ensembles de nombres -----
    "ens-inclus": function () {
      var niv = ent(0, 4), x = nombre(niv);
      return q("Où habite ce nombre ?",
        "Parmi les cinq ensembles " + M("\\mathbb{N}") + ", " + M("\\mathbb{Z}") + ", " + M("\\mathbb{D}") + ", " + M("\\mathbb{Q}") + " et " + M("\\mathbb{R}") + ", combien contiennent le nombre " + M(x) + " ?",
        5 - niv, "Cherche le plus petit ensemble qui contient " + M(x) + " : il est aussi dans tous les ensembles plus grands, car " + M("\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}") + ".",
        "Le plus petit ensemble de " + M(x) + " est " + M(ENS[niv]) + ", l'ensemble " + NOMS[niv] + ". Il est donc dans " + M(5 - niv) + " ensemble" + (niv < 4 ? "s" : "") + " : " + ENS.slice(niv).map(M).join(", ") + ".");
    },
    "ens-racine": function () {
      var N = ent(10, 400), r = Math.floor(Math.sqrt(N));
      return q("Des racines entières",
        "Combien d'entiers $n$ tels que " + M("1 \\leqslant n \\leqslant " + N) + " ont une racine carrée " + M("\\sqrt{n}") + " qui est un entier naturel ?",
        r, M("\\sqrt{n}") + " est entier quand $n$ est un carré parfait : " + M("1, 4, 9, 16, 25\\dots") + " Lequel est le dernier avant " + M(N) + " ?",
        "Les carrés parfaits de " + M(1) + " à " + M(N) + " sont " + M("1^2, 2^2, \\dots, " + r + "^2 = " + r * r) + " (et " + M((r + 1) + "^2 = " + (r + 1) * (r + 1)) + " dépasse " + M(N) + ") : il y en a " + M(r) + ".");
    },
    "ens-compte": function () {
      var S = ent(0, 3), niv = [];
      for (var i = 0; i < 6; i++) niv.push(ent(0, 4));
      var n = niv.filter(function (v) { return v <= S; }).length;
      return q("Faire le tri",
        "Voici six nombres : " + liste(niv) + ". Combien appartiennent à " + M(ENS[S]) + ", l'ensemble " + NOMS[S] + " ?",
        n, "Simplifie d'abord les fractions et les racines : " + M("\\dfrac{12}{4} = 3") + ", " + M("\\sqrt{25} = 5") + ". Un nombre de " + M(ENS[S]) + " peut aussi venir d'un ensemble plus petit.",
        "Il y en a " + M(n) + " : " + niv.map(function (v) { return v <= S ? "oui" : "non"; }).join(", ") + " (dans l'ordre de la liste).");
    },

    // ----- Décimal ou pas -----
    "dec-ecriture": function () {
      var d, n;
      do { d = pioche([2, 4, 5, 8, 16, 20, 25, 40, 50, 125]); n = nonNul(-3 * d, 3 * d); } while (pgcd(n, d) !== 1 || d === 1);
      return q("L'écriture décimale",
        "Le nombre " + M(fr(n, d)) + " est un nombre décimal. Écris-le en écriture décimale.",
        n / d, "Pose la division de " + M(Math.abs(n)) + " par " + M(d) + ", ou écris la fraction avec un dénominateur " + M("10, 100, 1\\,000\\dots"),
        M(fr(n, d) + " = " + f(n / d)) + " : la division s'arrête, le nombre est bien décimal.");
    },
    "dec-puissance": function () {
      var k = ent(1, 4), m;
      do { m = nonNul(-99999, 99999); } while (m % 10 === 0 || Math.abs(m) < 2);
      var x = m / Math.pow(10, k);
      return q("La définition d'un décimal",
        "Un nombre $x$ est décimal s'il existe un entier naturel $k$ tel que " + M("x \\times 10^k") + " soit un entier. Pour " + M("x = " + f(x)) + ", quel est le plus petit entier $k$ qui convient ?",
        k, "Multiplier par " + M("10") + " décale la virgule d'un rang. Combien de chiffres y a-t-il après la virgule ?",
        M(f(x) + " \\times 10^{" + k + "} = " + f(m)) + " est un entier, mais pas " + M(f(x) + " \\times 10^{" + (k - 1) + "}") + " : donc $k = " + k + "$.");
    },
    "dec-compte": function () {
      var fr5 = [], nb = 0;
      for (var i = 0; i < 5; i++) {
        var deci = Math.random() < 0.5, d, n;
        do { d = deci ? pioche([2, 4, 5, 8, 10, 20, 25, 40]) : pioche([3, 6, 7, 9, 12, 14, 15, 30]); n = nonNul(-30, 30); } while (pgcd(n, d) !== 1);
        if (deci) nb++;
        fr5.push(M(fr(n, d)));
      }
      return q("Décimal ou pas ?",
        "Ces fractions sont irréductibles : " + fr5.join(" ; ") + ". Combien sont des nombres décimaux ?",
        nb, "Une fraction irréductible est décimale quand son dénominateur ne contient que les facteurs premiers " + M(2) + " et " + M(5) + ".",
        "Les dénominateurs faits seulement de " + M(2) + " et de " + M(5) + " donnent un décimal ; un facteur " + M(3) + " ou " + M(7) + " donne une division qui ne s'arrête pas. Il y en a " + M(nb) + ".");
    },

    // ----- Irrationnels -----
    "irr-carre": function () {
      var a = ent(2, 9), b = pioche([2, 3, 5, 6, 7, 10, 11]);
      return q("Le carré d'une racine",
        "Calcule " + M("\\left(" + a + "\\sqrt{" + b + "}\\right)^2") + ".",
        a * a * b, "Élève chaque facteur au carré : " + M("(" + a + ")^2") + " et " + M("\\left(\\sqrt{" + b + "}\\right)^2 = " + b) + ".",
        M("\\left(" + a + "\\sqrt{" + b + "}\\right)^2 = " + a + "^2 \\times " + b + " = " + a * a + " \\times " + b + " = " + a * a * b) + " : le carré d'un irrationnel peut être un entier.");
    },
    "irr-simplifier": function () {
      var a = ent(2, 10), b = pioche([2, 3, 5, 6, 7]);
      return q("Simplifier une racine",
        "On écrit " + M("\\sqrt{" + a * a * b + "} = a\\sqrt{" + b + "}") + ", avec $a$ entier. Quelle est la valeur de $a$ ?",
        a, "Cherche le plus grand carré qui divise " + M(a * a * b) + " : " + M(a * a * b + " = " + a * a + " \\times " + b) + ".",
        M("\\sqrt{" + a * a * b + "} = \\sqrt{" + a * a + " \\times " + b + "} = \\sqrt{" + a * a + "} \\times \\sqrt{" + b + "} = " + a + "\\sqrt{" + b + "}") + ", donc $a = " + a + "$.");
    },
    "irr-compte": function () {
      var niv = [];
      for (var i = 0; i < 5; i++) niv.push(Math.random() < 0.45 ? 4 : ent(0, 3));
      var n = niv.filter(function (v) { return v === 4; }).length;
      return q("Chasse aux irrationnels",
        "Voici cinq nombres : " + liste(niv) + ". Combien sont irrationnels (réels, mais pas rationnels) ?",
        n, "Une fraction d'entiers est rationnelle. " + M("\\sqrt{n}") + " est irrationnel quand $n$ n'est pas un carré parfait ; " + M("\\pi") + " est irrationnel.",
        "Il y en a " + M(n) + " : " + niv.map(function (v) { return v === 4 ? "oui" : "non"; }).join(", ") + " (dans l'ordre de la liste).");
    },

    // ----- Droite graduée -----
    "dg-abscisse": function () {
      var s = pioche([0.1, 0.2, 0.25, 0.5, 2, 5]), o = borne(-10, 10), k = ent(2, 12), dr = Math.random() < 0.6, x = arr(o + (dr ? k : -k) * s);
      return q("Lire une abscisse",
        "Sur une droite graduée, deux graduations voisines sont espacées de " + M(f(s)) + ". Le point $A$ est sur la graduation d'abscisse " + M(f(o)) + ", et le point $B$ est " + M(k) + " graduations à " + (dr ? "droite" : "gauche") + " de $A$. Quelle est l'abscisse de $B$ ?",
        x, "Avance de " + M(k) + " fois " + M(f(s)) + (dr ? " vers la droite (on ajoute)." : " vers la gauche (on retire)."),
        M(f(o) + (dr ? " + " : " - ") + k + " \\times " + f(s) + " = " + f(x)) + ".");
    },
    "dg-milieu": function () {
      var a = borne(-15, 10), b = arr(a + borne(1, 20)), m = arr((a + b) / 2);
      return q("Le milieu",
        "Sur une droite graduée, $A$ a pour abscisse " + M(f(a)) + " et $B$ a pour abscisse " + M(f(b)) + ". Quelle est l'abscisse du milieu $I$ de " + M("[AB]") + " ?",
        m, "L'abscisse du milieu est la moyenne des deux abscisses : " + M("\\dfrac{a + b}{2}") + ".",
        M("\\dfrac{" + f(a) + " + " + p(b) + "}{2} = \\dfrac{" + f(arr(a + b)) + "}{2} = " + f(m)) + ".");
    },
    // La passerelle de la salle mesure 6 cases : la réponse est toujours 6.
    "dg-passerelle": function () {
      var s = pioche([0.1, 0.2, 0.25, 0.5, 2, 5, 10]), a = borne(-20, 20), b = arr(a + 6 * s);
      return q("La passerelle",
        "Sur une droite graduée de pas " + M(f(s)) + ", $A$ a pour abscisse " + M(f(a)) + " et $B$ a pour abscisse " + M(f(b)) + ". Combien de pas de " + M(f(s)) + " séparent $A$ de $B$ ? (La passerelle mesurera ce nombre de cases.)",
        6, "Calcule la distance " + M("AB") + ", puis divise par le pas " + M(f(s)) + ".",
        M("AB = " + f(b) + " - " + p(a) + " = " + f(arr(b - a))) + " et " + M(f(arr(b - a)) + " \\div " + f(s) + " = 6") + " : six pas.",
        { effet: "passerelle" });
    },

    // ----- Arrondis et encadrements -----
    "arr-arrondi": function () {
      var k = ent(0, 3), N, d = Math.pow(10, 5 - k), r, rem;
      do { N = ent(100000, 9999999); r = Math.floor(N / d); rem = N - r * d; } while (rem * 2 === d || N % 10 === 0);
      if (rem * 2 > d) r++;
      var nom = ["à l'unité", "au dixième", "au centième", "au millième"][k];
      return q("Arrondir",
        "Arrondis " + M(f(N / 1e5)) + " " + nom + ".",
        r / Math.pow(10, k), "Regarde le chiffre juste après celui " + ["des unités", "des dixièmes", "des centièmes", "des millièmes"][k] + " : de " + M(0) + " à " + M(4) + " on garde, de " + M(5) + " à " + M(9) + " on augmente de un.",
        "L'arrondi " + nom + " de " + M(f(N / 1e5)) + " est " + M(f(r / Math.pow(10, k))) + ".");
    },
    "arr-troncature": function () {
      var b = pioche([3, 6, 7, 9, 11, 13]), a;
      do { a = ent(1, 60); } while (pgcd(a, b) !== 1);
      var t = Math.floor(100 * a / b) / 100;
      return q("Valeur approchée par défaut",
        "Donne la valeur approchée par défaut de " + M(fr(a, b)) + " à " + M("10^{-2}") + " près (on garde deux chiffres après la virgule, sans arrondir).",
        t, "Pose la division de " + M(a) + " par " + M(b) + " et arrête-toi au chiffre des centièmes.",
        M(fr(a, b) + " = " + f(a / b).slice(0, f(a / b).indexOf("}") + 4) + "\\dots") + " donc " + M(f(t) + " \\leqslant " + fr(a, b) + " < " + f(arr(t + 0.01))) + ".");
    },
    "arr-encadrement": function () {
      var n;
      do { n = ent(2, 200); } while (Math.sqrt(n) === Math.floor(Math.sqrt(n)));
      var k = Math.floor(Math.sqrt(100 * n));
      while (k * k > 100 * n) k--;
      while ((k + 1) * (k + 1) <= 100 * n) k++;
      return q("Encadrer une racine",
        "On encadre " + M("\\sqrt{" + n + "}") + " à " + M("10^{-1}") + " près : " + M("a \\leqslant \\sqrt{" + n + "} < a + 0{,}1") + ", avec $a$ qui n'a qu'un chiffre après la virgule. Donne $a$.",
        k / 10, "Compare les carrés : " + M("a^2 \\leqslant " + n + " < (a + 0{,}1)^2") + ".",
        M(f(k / 10) + "^2 = " + f(k * k / 100) + " \\leqslant " + n) + " et " + M(f((k + 1) / 10) + "^2 = " + f((k + 1) * (k + 1) / 100) + " > " + n) + ", donc " + M("a = " + f(k / 10)) + ".");
    },

    // ----- Chiffres significatifs, écriture scientifique -----
    "cs-compte": function () {
      var L = ent(2, 5), D = String(ent(1, 9));
      for (var i = 1; i < L; i++) D += String(Math.random() < 0.3 ? 0 : ent(0, 9));
      var s;
      if (Math.random() < 0.5) { var z = ent(0, 3); s = "0{,}" + "0".repeat(z) + D; }
      else { var pos = ent(1, L - 1); s = D.slice(0, pos) + "{,}" + D.slice(pos); }
      return q("Chiffres significatifs",
        "Combien de chiffres significatifs compte le nombre " + M(s) + " ?",
        L, "Les zéros placés avant le premier chiffre non nul ne comptent pas ; tous les autres chiffres comptent, même les zéros de la fin.",
        "On compte à partir du premier chiffre non nul : " + M(D) + ", soit " + M(L) + " chiffres significatifs.");
    },
    "cs-sci": function () {
      var n = ent(-3, 6), m = ent(11, 999);
      if (m % 10 === 0) m++;
      var dig = String(m).length, x = arr(m / Math.pow(10, dig - 1) * Math.pow(10, n));
      var mant = f(arr(m / Math.pow(10, dig - 1)));
      return q("Écriture scientifique",
        "L'écriture scientifique de " + M(f(x)) + " est " + M(mant + " \\times 10^n") + ". Quelle est la valeur de $n$ ?",
        n, "Combien de rangs faut-il déplacer la virgule pour obtenir " + M(mant) + " ? Vers la gauche : $n$ positif ; vers la droite : $n$ négatif.",
        M(f(x) + " = " + mant + " \\times 10^{" + n + "}") + ".");
    },
    "cs-arrondi": function () {
      var s = pioche([2, 3]), L = ent(s + 1, 5), m, d, r, rem;
      do {
        m = ent(Math.pow(10, L - 1), Math.pow(10, L) - 1);
        d = Math.pow(10, L - s); r = Math.floor(m / d); rem = m - r * d;
      } while (rem * 2 === d || m % 10 === 0 || (rem * 2 > d && r + 1 === Math.pow(10, s)));
      if (rem * 2 > d) r++;
      var t = ent(Math.max(-4, -6 + (L - s)), 1), e = t - (L - s);
      var x = arr(m * Math.pow(10, e)), res = arr(r * Math.pow(10, t));
      if (t < 0) { x = m / Math.pow(10, -e); res = r / Math.pow(10, -t); }
      return q("Arrondir avec des chiffres significatifs",
        "Arrondis " + M(f(x)) + " avec " + M(s) + " chiffres significatifs.",
        res, "Repère le premier chiffre non nul, compte " + M(s) + " chiffres à partir de lui, puis regarde le chiffre suivant.",
        "Avec " + M(s) + " chiffres significatifs : " + M(f(x) + " \\approx " + f(res)) + ".");
    },

    // ----- Intervalles -----
    "int-plus-grand": function () {
      var a = borne(-20, 10), b = arr(a + borne(2, 15)), fg = Math.random() < 0.5, fd = Math.random() < 0.5, grand = Math.random() < 0.5;
      var lo = Number.isInteger(a) ? (fg ? a : a + 1) : Math.ceil(a), hi = Number.isInteger(b) ? (fd ? b : b - 1) : Math.floor(b);
      return q("Un entier de l'intervalle",
        "Quel est le plus " + (grand ? "grand" : "petit") + " entier qui appartient à l'intervalle " + M(iv(a, b, fg, fd)) + " ?",
        grand ? hi : lo, "Regarde le crochet " + (grand ? "de droite" : "de gauche") + " : tourné vers le nombre, il est compris ; tourné vers l'extérieur, il est exclu.",
        "Les entiers de " + M(iv(a, b, fg, fd)) + " vont de " + M(f(lo)) + " à " + M(f(hi)) + " : la réponse est " + M(f(grand ? hi : lo)) + ".");
    },
    "int-amplitude": function () {
      var a = borne(-30, 20), b = arr(a + borne(1, 25)), fg = Math.random() < 0.5, fd = Math.random() < 0.5;
      return q("La longueur d'un intervalle",
        "Quelle est la longueur (l'amplitude) de l'intervalle " + M(iv(a, b, fg, fd)) + " ?",
        arr(b - a), "La longueur est la différence des bornes : la plus grande moins la plus petite. Les crochets ne changent rien.",
        M(f(b) + " - " + p(a) + " = " + f(arr(b - a))) + ".");
    },
    "int-entiers": function () {
      var a = borne(-15, 10), b = arr(a + borne(2, 12)), fg = Math.random() < 0.5, fd = Math.random() < 0.5, n = nbEntiers(a, b, fg, fd);
      return q("Compter les entiers",
        "Combien d'entiers appartiennent à l'intervalle " + M(iv(a, b, fg, fd)) + " ?",
        n, "Trouve le plus petit et le plus grand entier de l'intervalle (attention aux crochets), puis compte de l'un à l'autre.",
        "Il y a " + M(n) + " entier" + (n > 1 ? "s" : "") + " dans " + M(iv(a, b, fg, fd)) + ".");
    },
    "int-ineq": function () {
      var a = pioche([2, 4, 5, 10, -2, -4, -5, -10]), b = ent(-20, 20), x0 = arr(ent(-60, 60) / pioche([1, 2, 4, 5, 10])), c = arr(a * x0 + b);
      var s = pioche(["\\leqslant", "<", "\\geqslant", ">"]);
      var vers = (s === "\\leqslant" || s === "<") === (a > 0);   // vrai : ]-∞ ; x0]
      return q("Inéquation et intervalle",
        "L'ensemble des solutions de " + M(O.pol([[a, "x"], [b, ""]]) + " " + s + " " + f(c)) + " est un intervalle. Donne sa borne finie.",
        x0, "Isole $x$ : retire " + M(f(b)) + ", puis divise par " + M(f(a)) + (a < 0 ? ". Diviser par un nombre négatif change le sens de l'inégalité !" : "."),
        M(f(a) + "x " + s + " " + f(arr(c - b))) + " donne " + M("x " + (a < 0 ? { "\\leqslant": "\\geqslant", "<": ">", "\\geqslant": "\\leqslant", ">": "<" }[s] : s) + " " + f(x0)) + ". " + M("S = " + (vers ? iv(-Infinity, x0, false, s.indexOf("slant") >= 0) : iv(x0, Infinity, s.indexOf("slant") >= 0, false))) + ".");
    },
    "int-double": function () {
      var a = pioche([2, 3, 4]), b = ent(-9, 9), c = ent(-20, 5), d = c + ent(6, 25), n = 0;
      for (var x = -50; x <= 50; x++) if (c < a * x + b && a * x + b <= d) n++;
      return q("Un encadrement",
        "Combien d'entiers $x$ vérifient " + M(f(c) + " < " + O.pol([[a, "x"], [b, ""]]) + " \\leqslant " + f(d)) + " ?",
        n, "Retire " + M(f(b)) + " aux trois membres, puis divise-les par " + M(a) + " : tu obtiens un intervalle pour $x$.",
        M(f(c) + " < " + O.pol([[a, "x"], [b, ""]]) + " \\leqslant " + f(d) + " \\iff " + qt(c - b, a) + " < x \\leqslant " + qt(d - b, a)) + " : il y a " + M(n) + " entier" + (n > 1 ? "s" : "") + ".");
    },
    "int-traduire": function () {
      var a = borne(-12, 12), lo = Math.random() < 0.5, st = Math.random() < 0.5, k = ent(1, 6);
      // x < a (ou x ≤ a, x > a, x ≥ a) : le plus petit / plus grand entier hors de l'intervalle borné par a
      var s = lo ? (st ? "<" : "\\leqslant") : (st ? ">" : "\\geqslant");
      var I = lo ? iv(-Infinity, a, false, !st) : iv(a, Infinity, !st, false);
      var rep = lo ? (Number.isInteger(a) ? (st ? a - 1 : a) : Math.floor(a)) : (Number.isInteger(a) ? (st ? a + 1 : a) : Math.ceil(a));
      return q("Traduire une inégalité",
        "Les réels $x$ tels que " + M("x " + s + " " + f(a)) + " forment l'intervalle " + M(I) + ". Quel est le plus " + (lo ? "grand" : "petit") + " entier de cet intervalle ?",
        rep, "Un crochet tourné vers l'extérieur exclut la borne : c'est le cas pour une inégalité stricte.",
        "Le plus " + (lo ? "grand" : "petit") + " entier de " + M(I) + " est " + M(f(rep)) + ".");
    },

    // ----- Intersection et réunion -----
    "iu-inter-borne": function () {
      var a = borne(-15, 5), c = arr(a + borne(1, 8)), b = arr(c + borne(1, 8)), d = arr(b + borne(1, 8));
      var g1 = Math.random() < 0.5, d1 = Math.random() < 0.5, g2 = Math.random() < 0.5, d2 = Math.random() < 0.5, inf = Math.random() < 0.5;
      return q("L'intersection",
        "On donne " + M("I = " + iv(a, b, g1, d1)) + " et " + M("J = " + iv(c, d, g2, d2)) + ". Donne la borne " + (inf ? "inférieure" : "supérieure") + " de " + M("I \\cap J") + ".",
        inf ? c : b, M("I \\cap J") + " contient les nombres qui sont **à la fois** dans $I$ et dans $J$. Dessine les deux intervalles sur une même droite.",
        M("I \\cap J = " + iv(c, b, g2, d1)) + " : la partie commune.");
    },
    "iu-inter-longueur": function () {
      var a = borne(-15, 5), c = arr(a + borne(1, 8)), b = arr(c + borne(1, 8)), d = arr(b + borne(1, 8));
      var dedans = Math.random() < 0.3;
      if (dedans) { var t = d; d = b; b = t; }   // J inclus dans I
      return q("La partie commune",
        "On donne " + M("I = " + iv(a, b, true, true)) + " et " + M("J = " + iv(c, d, false, true)) + ". Quelle est la longueur de " + M("I \\cap J") + " ?",
        arr(Math.min(b, d) - c), "Trouve d'abord " + M("I \\cap J") + " sur une droite graduée, puis fais la différence des bornes.",
        M("I \\cap J = " + iv(c, Math.min(b, d), false, true)) + ", de longueur " + M(f(Math.min(b, d)) + " - " + p(c) + " = " + f(arr(Math.min(b, d) - c))) + ".");
    },
    "iu-inter-entiers": function () {
      var a = borne(-12, 5), c = arr(a + borne(-3, 8)), b = arr(a + borne(3, 12)), d = arr(c + borne(2, 12));
      var g1 = Math.random() < 0.5, d1 = Math.random() < 0.5, g2 = Math.random() < 0.5, d2 = Math.random() < 0.5, n = 0;
      for (var x = -40; x <= 40; x++) if (dans(x, a, b, g1, d1) && dans(x, c, d, g2, d2)) n++;
      return q("Entiers en commun",
        "On donne " + M("I = " + iv(a, b, g1, d1)) + " et " + M("J = " + iv(c, d, g2, d2)) + ". Combien d'entiers appartiennent à " + M("I \\cap J") + " ?",
        n, "Un entier de " + M("I \\cap J") + " doit être dans $I$ **et** dans $J$. Liste les entiers de $I$, puis garde ceux de $J$.",
        "Il y en a " + M(n) + (n === 0 ? " : les deux intervalles n'ont aucun entier en commun." : "."));
    },
    "iu-union-entiers": function () {
      var a = borne(-12, 2), c = arr(a + borne(1, 6)), b = arr(c + borne(0, 5)), d = arr(Math.max(b, c) + borne(1, 6));
      var g1 = Math.random() < 0.5, d1 = Math.random() < 0.5, g2 = Math.random() < 0.5, d2 = Math.random() < 0.5, n = 0;
      for (var x = -40; x <= 40; x++) if (dans(x, a, b, g1, d1) || dans(x, c, d, g2, d2)) n++;
      return q("La réunion",
        "On donne " + M("I = " + iv(a, b, g1, d1)) + " et " + M("J = " + iv(c, d, g2, d2)) + ". Combien d'entiers appartiennent à " + M("I \\cup J") + " ?",
        n, M("I \\cup J") + " contient les nombres qui sont dans $I$ **ou** dans $J$ (ou les deux). Ne compte pas deux fois un entier commun.",
        "Il y en a " + M(n) + ".");
    },
    "iu-union-longueur": function () {
      var a = borne(-15, 0), b = arr(a + borne(1, 8)), c = arr(b + borne(1, 6)), d = arr(c + borne(1, 8));
      return q("Deux morceaux",
        "On donne " + M("I = " + iv(a, b, true, true)) + " et " + M("J = " + iv(c, d, true, false)) + ". La réunion " + M("I \\cup J") + " est faite de deux morceaux. Quelle est sa longueur totale ?",
        arr(b - a + d - c), "Les deux intervalles ne se touchent pas : additionne leurs deux longueurs.",
        M("(" + f(b) + " - " + p(a) + ") + (" + f(d) + " - " + p(c) + ") = " + f(arr(b - a)) + " + " + f(arr(d - c)) + " = " + f(arr(b - a + d - c))) + ".");
    },
    "iu-union-borne": function () {
      var a = borne(-15, 5), c = arr(a + borne(1, 8)), b = arr(c + borne(1, 8)), d = arr(b + borne(1, 8)), inf = Math.random() < 0.5;
      var g1 = Math.random() < 0.5, d2 = Math.random() < 0.5;
      return q("Recoller deux intervalles",
        "On donne " + M("I = " + iv(a, b, g1, true)) + " et " + M("J = " + iv(c, d, true, d2)) + ". La réunion " + M("I \\cup J") + " est un seul intervalle. Donne sa borne " + (inf ? "inférieure" : "supérieure") + ".",
        inf ? a : d, "Les deux intervalles se chevauchent : la réunion va du début du premier à la fin du second.",
        M("I \\cup J = " + iv(a, d, g1, d2)) + ".");
    },
    // La stèle d'Hermès : les horaires du dispensaire
    "iu-dispensaire": function () {
      var h1 = ent(7, 9), h2 = h1 + ent(3, 5), h3 = h2 + pioche([1, 1.5, 2]), h4 = arr(h3 + pioche([2.5, 3, 3.5, 4]));
      var x = arr(ent(2 * h1 - 1, 2 * h2 - 2) / 2), y = arr(ent(2 * h3 + 1, 2 * h4 + 2) / 2);
      var t = arr(Math.max(0, Math.min(h2, y) - Math.max(h1, x)) + Math.max(0, Math.min(h4, y) - Math.max(h3, x)));
      return q("Les horaires du dispensaire",
        "Le dispensaire est ouvert sur " + M(iv(h1, h2, true, true) + " \\cup " + iv(h3, h4, true, true)) + " (en heures). Tu es libre sur " + M(iv(x, y, true, true)) + ". Pendant combien d'heures le dispensaire est-il ouvert alors que tu es libre ? (Réponse décimale : 1 h 30 s'écrit 1,5.)",
        t, "Cherche l'intersection de " + M(iv(x, y, true, true)) + " avec chacun des deux morceaux, puis additionne les longueurs.",
        "Matin : " + M(iv(Math.max(h1, x), Math.min(h2, y), true, true)) + ", après-midi : " + M(iv(Math.max(h3, x), Math.min(h4, y), true, true)) + ". Au total " + M(f(t)) + " h.",
        { figure: "double" });
    },

    // ----- Valeur absolue et distance -----
    "abs-valeur": function () {
      var a = borne(-20, 20), b = borne(-20, 20), forme = ent(0, 2), r, txt;
      if (forme === 0) { r = Math.abs(a) - Math.abs(b); txt = "|" + f(a) + "| - |" + f(b) + "|"; }
      else if (forme === 1) { r = Math.abs(a - b); txt = "|" + f(a) + " - " + p(b) + "|"; }
      else { r = Math.abs(a) * 2 + Math.abs(b); txt = "2|" + f(a) + "| + |" + f(b) + "|"; }
      return q("Valeur absolue",
        "Calcule " + M(txt) + ".",
        arr(r), "La valeur absolue d'un nombre est sa distance à zéro : on enlève le signe moins. Calcule d'abord ce qu'il y a entre les barres.",
        M(txt + " = " + f(arr(r))) + ".");
    },
    "abs-distance": function () {
      var a = borne(-25, 15), b = borne(-25, 25);
      if (a === b) b = arr(b + 3);
      return q("Distance entre deux nombres",
        "Sur une droite graduée, $A$ a pour abscisse " + M(f(a)) + " et $B$ a pour abscisse " + M(f(b)) + ". Calcule la distance " + M("AB = |" + f(b) + " - " + p(a) + "|") + ".",
        arr(Math.abs(b - a)), "Fais la soustraction, puis prends la valeur absolue : une distance n'est jamais négative.",
        M("AB = |" + f(arr(b - a)) + "| = " + f(arr(Math.abs(b - a)))) + ".");
    },
    "abs-equation": function () {
      var a = borne(-15, 15), r = borne(1, 12), grand = Math.random() < 0.5;
      return q("Une équation avec |x − a|",
        "L'équation " + M("|x - " + p(a) + "| = " + f(r)) + " a deux solutions. Donne la plus " + (grand ? "grande" : "petite") + ".",
        arr(grand ? a + r : a - r), M("|x - " + p(a) + "|") + " est la distance entre $x$ et " + M(f(a)) + " : quels sont les deux nombres à la distance " + M(f(r)) + " de " + M(f(a)) + " ?",
        "Les solutions sont " + M(f(a) + " - " + f(r) + " = " + f(arr(a - r))) + " et " + M(f(a) + " + " + f(r) + " = " + f(arr(a + r))) + ".");
    },
    "abs-intervalle": function () {
      var a = borne(-15, 15), r = borne(1, 10), inf = Math.random() < 0.5, st = Math.random() < 0.4;
      return q("Traduire |x − a| ≤ r",
        "L'ensemble des réels $x$ tels que " + M("|x - " + p(a) + "| " + (st ? "<" : "\\leqslant") + " " + f(r)) + " est un intervalle. Donne sa borne " + (inf ? "inférieure" : "supérieure") + ".",
        arr(inf ? a - r : a + r), "Ce sont les nombres à une distance de " + M(f(a)) + " plus petite que " + M(f(r)) + " : de " + M(f(a) + " - " + f(r)) + " à " + M(f(a) + " + " + f(r)) + ".",
        "L'intervalle est " + M(iv(arr(a - r), arr(a + r), !st, !st)) + ", de centre " + M(f(a)) + " et de rayon " + M(f(r)) + ".");
    },
    "abs-centre": function () {
      var m = borne(-20, 10), n = arr(m + 2 * ent(1, 12) + pioche([0, 0, 1])), c = arr((m + n) / 2), r = arr((n - m) / 2), centre = Math.random() < 0.5;
      return q("Centre et rayon",
        "L'intervalle " + M(iv(m, n, true, true)) + " est l'ensemble des réels $x$ tels que " + M("|x - c| \\leqslant r") + ". Donne " + (centre ? "son centre $c$" : "son rayon $r$") + ".",
        centre ? c : r, centre ? "Le centre est le milieu des bornes : " + M("\\dfrac{m + n}{2}") + "." : "Le rayon est la moitié de la longueur : " + M("\\dfrac{n - m}{2}") + ".",
        M("c = \\dfrac{" + f(m) + " + " + p(n) + "}{2} = " + f(c)) + " et " + M("r = \\dfrac{" + f(n) + " - " + p(m) + "}{2} = " + f(r)) + ".");
    },
    "abs-entiers": function () {
      var a = ent(-15, 15), r = borne(1, 8), st = Math.random() < 0.5, n = 0;
      for (var x = -40; x <= 40; x++) if (st ? Math.abs(x - a) < r : Math.abs(x - a) <= r) n++;
      return q("Compter avec la distance",
        "Combien d'entiers $x$ vérifient " + M("|x - " + p(a) + "| " + (st ? "<" : "\\leqslant") + " " + f(r)) + " ?",
        n, "Traduis d'abord par un intervalle de centre " + M(f(a)) + " et de rayon " + M(f(r)) + ", en faisant attention aux bornes.",
        "C'est l'intervalle " + M(iv(arr(a - r), arr(a + r), !st, !st)) + ", qui contient " + M(n) + " entiers.");
    },

    // ----- Automatismes (stèles d'or) -----
    "auto-fraction": function () {
      var b = pioche([2, 4, 5, 10]), d = pioche([2, 4, 5, 10]), a, c, moins = Math.random() < 0.4;
      do { a = nonNul(-9, 9); c = nonNul(1, 9); } while (pgcd(a, b) !== 1 || pgcd(c, d) !== 1);
      return q("Fractions",
        "Calcule " + M(fr(a, b) + (moins ? " - " : " + ") + fr(c, d)) + " et donne le résultat en écriture décimale.",
        arr(a / b + (moins ? -c : c) / d), "Écris chaque fraction en écriture décimale, puis calcule.",
        M(f(arr(a / b)) + (moins ? " - " : " + ") + f(arr(c / d)) + " = " + f(arr(a / b + (moins ? -c : c) / d))) + ".");
    },
    "auto-pourcent": function () {
      var t = pioche([5, 10, 15, 20, 25, 30, 40, 50, 75]), N = ent(1, 30) * 20;
      return q("Pourcentage",
        "Calcule " + M(pct(t)) + " de " + M(N) + ".",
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
    "auto-puissance": function () {
      var a = nonNul(-9, 9), b = nonNul(-9, 9), c = nonNul(-9, 9);
      return q("Puissances de 10",
        "On écrit " + M("\\dfrac{10^{" + a + "} \\times 10^{" + b + "}}{10^{" + c + "}} = 10^n") + ". Quelle est la valeur de $n$ ?",
        a + b - c, "On ajoute les exposants pour un produit, on les soustrait pour un quotient.",
        M("n = " + a + " + " + p(b) + " - " + p(c) + " = " + (a + b - c)) + ".");
    },
    "auto-priorite": function () {
      var a = ent(-20, 20), b = nonNul(-9, 9), c = nonNul(-9, 9), d = ent(-20, 20);
      return q("Priorités",
        "Calcule " + M(f(a) + " - " + p(b) + " \\times " + p(c) + plus(d)) + ".",
        a - b * c + d, "La multiplication passe avant l'addition et la soustraction.",
        M(p(b) + " \\times " + p(c) + " = " + f(b * c)) + ", puis " + M(f(a) + " - " + p(b * c) + plus(d) + " = " + f(a - b * c + d)) + ".");
    },
    "auto-carre": function () {
      var a = ent(2, 12), b = ent(2, 12), s = Math.random() < 0.5;
      return q("Carrés et signes",
        "Calcule " + M((s ? "-" + a + "^2" : "(-" + a + ")^2") + " + (-" + b + ")^2") + ".",
        (s ? -a * a : a * a) + b * b, "Attention : " + M("-" + a + "^2 = -(" + a + "^2)") + " alors que " + M("(-" + a + ")^2 = " + a + "^2") + ".",
        M((s ? "-" + a + "^2" : "(-" + a + ")^2") + " = " + f(s ? -a * a : a * a)) + " et " + M("(-" + b + ")^2 = " + b * b) + ", donc le total vaut " + M(f((s ? -a * a : a * a) + b * b)) + ".");
    }
  };

  // ---------------------------------------------------------------
  //  Le boss : deux capteurs, une température
  // ---------------------------------------------------------------
  function boss() {
    var e1, e2, t1, t2;
    do {
      e1 = pioche([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]); e2 = pioche([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]);
      t1 = arr(ent(240, 300) / 10); t2 = arr(t1 + ent(1, 12) / 10);
    } while (!(t2 - e2 > t1 - e1 && t2 + e2 > t1 + e1 && t2 - e2 < t1 + e1 - 0.05));
    var lo = arr(Math.max(t1 - e1, t2 - e2)), hi = arr(Math.min(t1 + e1, t2 + e2));
    var lieu = pioche(["du lagon", "de la passe en S", "de la baie de Bouéni", "d'un bassin de la ferme aquacole", "de la plage de Moya"]);
    return {
      boss: "Le Cyclope des profondeurs",
      monstre: "cyclope",
      contexte: "Deux capteurs mesurent la température $x$ de l'eau " + lieu + ". Le capteur $A$ affiche " + M(f(t1)) + " °C à " + M(f(e1)) + " °C près : " + M("|x - " + f(t1) + "| \\leqslant " + f(e1)) + ". Le capteur $B$ affiche " + M(f(t2)) + " °C à " + M(f(e2)) + " °C près : " + M("|x - " + f(t2) + "| \\leqslant " + f(e2)) + ".",
      exercices: [
        q("Question 1 : le capteur A", "Selon le capteur $A$, $x$ appartient à un intervalle. Donne sa borne inférieure.", arr(t1 - e1),
          "C'est l'intervalle de centre " + M(f(t1)) + " et de rayon " + M(f(e1)) + ".",
          "Capteur $A$ : " + M("x \\in " + iv(arr(t1 - e1), arr(t1 + e1), true, true)) + "."),
        q("Question 2 : le capteur B", "Selon le capteur $B$, $x$ appartient à un intervalle. Donne sa borne supérieure.", arr(t2 + e2),
          "Centre " + M(f(t2)) + ", rayon " + M(f(e2)) + ".",
          "Capteur $B$ : " + M("x \\in " + iv(arr(t2 - e2), arr(t2 + e2), true, true)) + "."),
        q("Question 3 : les deux à la fois", "Les deux capteurs disent vrai : $x$ appartient à l'intersection des deux intervalles. Donne la borne inférieure de cette intersection.", lo,
          "Place les deux intervalles sur une même droite : l'intersection commence à la plus grande des deux bornes inférieures.",
          M(iv(arr(t1 - e1), arr(t1 + e1), true, true) + " \\cap " + iv(arr(t2 - e2), arr(t2 + e2), true, true) + " = " + iv(lo, hi, true, true)) + "."),
        q("Question 4 : la précision", "Quelle est la longueur de cette intersection, en °C ?", arr(hi - lo),
          "Fais la différence des bornes de " + M(iv(lo, hi, true, true)) + ".",
          M(f(hi) + " - " + f(lo) + " = " + f(arr(hi - lo))) + " : en croisant les deux capteurs, on connaît $x$ plus précisément qu'avec un seul."),
        q("Question 5 : la meilleure valeur", "On annonce le centre $c$ de l'intersection, avec un rayon $r$ : " + M("|x - c| \\leqslant r") + ". Donne $c$.", arr((lo + hi) / 2),
          "Le centre est le milieu des bornes : " + M("\\dfrac{" + f(lo) + " + " + f(hi) + "}{2}") + ".",
          M("c = \\dfrac{" + f(lo) + " + " + f(hi) + "}{2} = " + f(arr((lo + hi) / 2))) + " et " + M("r = " + f(arr((hi - lo) / 2))) + " : " + M("|x - " + f(arr((lo + hi) / 2)) + "| \\leqslant " + f(arr((hi - lo) / 2))) + ".")
      ]
    };
  }

  // ---------------------------------------------------------------
  //  Les leçons des stèles
  // ---------------------------------------------------------------
  var LECONS = {
    ensembles: {
      titre: "les ensembles de nombres",
      texte: "- $\\mathbb{N}$ : les **entiers naturels** $0, 1, 2, 3\\dots$\n" +
        "- $\\mathbb{Z}$ : les **entiers relatifs**, positifs ou négatifs.\n" +
        "- $\\mathbb{D}$ : les **décimaux**, qui s'écrivent avec un nombre fini de chiffres après la virgule.\n" +
        "- $\\mathbb{Q}$ : les **rationnels**, quotients $\\dfrac{a}{b}$ d'entiers.\n" +
        "- $\\mathbb{R}$ : les **réels**, toutes les abscisses d'une droite graduée.\n" +
        "Chaque ensemble est inclus dans le suivant : $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$. Pense à simplifier avant de classer.",
      exemple: "$\\dfrac{12}{4} = 3$ est dans les cinq ensembles ; $-\\sqrt{9} = -3$ est dans $\\mathbb{Z}$ mais pas dans $\\mathbb{N}$."
    },
    decimal: {
      titre: "décimal ou pas ?",
      texte: "Un nombre $x$ est **décimal** s'il existe un entier $k$ tel que $x \\times 10^k$ soit un entier : il a un nombre fini de chiffres après la virgule.\n" +
        "- Une fraction irréductible est décimale quand son dénominateur n'a que $2$ et $5$ comme facteurs premiers.\n" +
        "- $\\dfrac{1}{3} = 0{,}333\\dots$ n'est pas décimal : la division ne s'arrête jamais.",
      exemple: "$\\dfrac{7}{8} = 0{,}875$ est décimal ($8 = 2^3$), mais $\\dfrac{5}{6}$ ne l'est pas ($6 = 2 \\times 3$)."
    },
    irrationnels: {
      titre: "les nombres irrationnels",
      texte: "Un réel qui n'est pas rationnel est **irrationnel** : $\\sqrt{2}$, $\\sqrt{3}$, $\\pi$…\n" +
        "- $\\sqrt{n}$ est entier si $n$ est un carré parfait ($\\sqrt{49} = 7$), irrationnel sinon.\n" +
        "- Pour simplifier une racine, on fait sortir un carré : $\\sqrt{a^2 b} = a\\sqrt{b}$ (avec $a$ positif).\n" +
        "- $\\left(a\\sqrt{b}\\right)^2 = a^2 b$.",
      exemple: "$\\sqrt{50} = \\sqrt{25 \\times 2} = 5\\sqrt{2}$, et $\\left(5\\sqrt{2}\\right)^2 = 50$."
    },
    droite: {
      titre: "la droite graduée",
      texte: "Chaque réel est l'**abscisse** d'un point de la droite graduée.\n" +
        "- Repère d'abord le **pas** : l'écart entre deux graduations voisines.\n" +
        "- Avancer de $k$ graduations vers la droite, c'est ajouter $k$ fois le pas.\n" +
        "- Le milieu de $[AB]$ a pour abscisse $\\dfrac{a + b}{2}$, et la distance $AB$ vaut $b - a$ si $b > a$.",
      exemple: "Pas de $0{,}25$, $A$ en $1$ : trois graduations à droite, on est en $1 + 3 \\times 0{,}25 = 1{,}75$."
    },
    arrondi: {
      titre: "arrondir et encadrer",
      texte: "- **Arrondir** au dixième : on regarde le chiffre des centièmes ; de $0$ à $4$ on garde, de $5$ à $9$ on augmente le dixième de un.\n" +
        "- **Valeur approchée par défaut** à $10^{-2}$ près : on coupe après les centièmes (troncature).\n" +
        "- **Encadrer** $x$ à $10^{-1}$ près : $a \\leqslant x < a + 0{,}1$. Pour une racine, on compare les carrés.",
      exemple: "$\\dfrac{2}{3} = 0{,}666\\dots$ : arrondi au centième $0{,}67$, valeur par défaut $0{,}66$. Et $1{,}4 \\leqslant \\sqrt{2} < 1{,}5$ car $1{,}4^2 = 1{,}96$ et $1{,}5^2 = 2{,}25$."
    },
    chiffres: {
      titre: "chiffres significatifs",
      texte: "- Les **chiffres significatifs** commencent au premier chiffre non nul : $0{,}0305$ en a trois ($3$, $0$, $5$).\n" +
        "- Les zéros de la fin, après la virgule, comptent : $2{,}50$ en a trois.\n" +
        "- **Écriture scientifique** : $a \\times 10^n$ avec $1 \\leqslant a < 10$ et $n$ entier.\n" +
        "- Pour arrondir avec $3$ chiffres significatifs, on garde trois chiffres à partir du premier non nul.",
      exemple: "$0{,}004\\,567 = 4{,}567 \\times 10^{-3} \\approx 0{,}0046$ avec deux chiffres significatifs."
    },
    intervalles: {
      titre: "les intervalles",
      texte: "- $[a\\,;b]$ : les réels $x$ tels que $a \\leqslant x \\leqslant b$ ; les crochets tournés vers les nombres les **incluent**.\n" +
        "- $]a\\,;b[$ : $a < x < b$ ; les crochets tournés vers l'extérieur les **excluent**.\n" +
        "- $[a\\,;+\\infty[$ : $x \\geqslant a$. Du côté de l'infini, le crochet est toujours ouvert.\n" +
        "- La **longueur** de l'intervalle est $b - a$.",
      exemple: "$]-2\\,;3]$ contient $-1$, $0$, $1$, $2$ et $3$, mais pas $-2$ : cinq entiers, longueur $5$."
    },
    inequation: {
      titre: "inégalités et intervalles",
      texte: "Pour résoudre une inéquation, on isole $x$ comme pour une équation :\n" +
        "- ajouter ou retirer un nombre ne change pas le sens de l'inégalité ;\n" +
        "- multiplier ou diviser par un nombre **positif** non plus ;\n" +
        "- multiplier ou diviser par un nombre **négatif** **change le sens**.\n" +
        "On écrit ensuite les solutions sous forme d'intervalle.",
      exemple: "$-2x + 3 \\leqslant 9 \\iff -2x \\leqslant 6 \\iff x \\geqslant -3$ : $S = [-3\\,;+\\infty[$."
    },
    inter: {
      titre: "l'intersection",
      texte: "$I \\cap J$ (« $I$ inter $J$ ») contient les nombres qui sont **à la fois** dans $I$ et dans $J$.\n" +
        "- Dessine les deux intervalles sur une même droite, l'un au-dessus de l'autre : l'intersection est la partie où ils se superposent.\n" +
        "- Elle peut être vide : on note $\\varnothing$.",
      exemple: "$[1\\,;6] \\cap\\, ]4\\,;9] = \\,]4\\,;6]$."
    },
    union: {
      titre: "la réunion",
      texte: "$I \\cup J$ (« $I$ union $J$ ») contient les nombres qui sont dans $I$ **ou** dans $J$, ou dans les deux.\n" +
        "- Si les intervalles se chevauchent, la réunion est un seul intervalle.\n" +
        "- Sinon, elle reste en deux morceaux : on l'écrit avec $\\cup$.",
      exemple: "$[1\\,;6] \\cup [4\\,;9] = [1\\,;9]$, mais $[1\\,;2] \\cup [5\\,;7]$ reste en deux morceaux, de longueur totale $1 + 2 = 3$."
    },
    absolue: {
      titre: "valeur absolue et distance",
      texte: "- La **valeur absolue** $|x|$ est la distance entre $x$ et $0$ : $|-7| = 7$ et $|7| = 7$.\n" +
        "- La **distance** entre deux réels $a$ et $b$ est $|b - a|$ : c'est aussi $|a - b|$.\n" +
        "- $|x - a| = r$ (avec $r > 0$) a deux solutions : $a - r$ et $a + r$.",
      exemple: "La distance entre $-3$ et $5$ est $|5 - (-3)| = 8$."
    },
    intervalleAbs: {
      titre: "|x − a| ≤ r et les intervalles",
      texte: "$|x - a| \\leqslant r$ veut dire : $x$ est à une distance de $a$ inférieure ou égale à $r$.\n" +
        "- C'est l'intervalle $[a - r\\,;a + r]$, de **centre** $a$ et de **rayon** $r$.\n" +
        "- Avec $<$, les bornes sont exclues : $]a - r\\,;a + r[$.\n" +
        "- Réciproquement, $[m\\,;n]$ a pour centre $\\dfrac{m + n}{2}$ et pour rayon $\\dfrac{n - m}{2}$.",
      exemple: "$|x - 2| \\leqslant 3 \\iff x \\in [-1\\,;5]$ ; et $[4\\,;10]$ s'écrit $|x - 7| \\leqslant 3$."
    },
    automatismes: {
      titre: "les automatismes",
      texte: "Les stèles d'or entraînent les automatismes de Seconde : fractions, pourcentages, puissances de $10$, priorités, carrés. Calcule de tête, ou au brouillon.",
      exemple: "$(-3)^2 = 9$ mais $-3^2 = -9$."
    }
  };

  return O.temple({
    couleurs: {
      "--fond": "#1a1210", "--panneau": "#261a16", "--bordure": "#5a3a2e", "--texte": "#f3e9e2",
      "--texte-doux": "#c4a99a", "--or": "#f08a5d", "--or-sombre": "#b5532c", "--parchemin": "#f4ecdd"
    },
    accroche: "Seconde · Ensembles de nombres et intervalles. Chaque stèle t'apprend un morceau du chapitre, puis te met à l'épreuve : résous ses exercices pour ouvrir les portes du temple.",
    niveau: "Seconde",
    titre: "Ensembles de nombres et intervalles",
    introduction: "Bienvenue dans le temple des nombres. Chaque stèle t'enseigne d'abord une leçon, puis son gardien te met à l'épreuve, du plus simple au plus difficile. Au bout du temple, le Cyclope des profondeurs t'attend avec deux capteurs qui ne disent pas tout à fait la même chose.",
    conclusion: "Le Cyclope est vaincu : tu sais classer les nombres, arrondir, écrire un intervalle, croiser deux intervalles et traduire une distance. Ces outils te serviront dans tous les chapitres de l'année.",
    GEN: GEN, LECONS: LECONS, boss: boss,
    salles: [
      {
        nom: "La maison des nombres", notion: "Ensembles de nombres, nombres décimaux", fond: "temple", plan: "registre",
        athena: "Deux stèles gardent la porte : l'une près de toi, l'autre au-delà du précipice. Chacune t'apprend d'abord sa leçon.",
        guide: { nom: "Richard Dedekind (1831 – 1916)", portrait: "moderne",
          texte: "En 1872, j'ai enfin expliqué ce qu'est un nombre réel : une « coupure » qui sépare les rationnels en deux paquets. C'est grâce à ce genre d'idée que l'on sait aujourd'hui ranger les nombres dans des ensembles emboîtés, de $\\mathbb{N}$ jusqu'à $\\mathbb{R}$." },
        steles: [["decimal", ["dec-ecriture", "dec-puissance", "dec-compte"]], ["ensembles", ["ens-inclus", "ens-racine", "ens-compte"]]],
        bonus: [["automatismes", ["auto-priorite", "auto-pourcent", "auto-carre"]]]
      },
      {
        nom: "Le secret d'Hippase", notion: "Nombres irrationnels, droite graduée", fond: "mer", plan: "passerelle",
        athena: "Le gouffre est trop large pour sauter. La première stèle construira une passerelle : elle aura exactement la longueur que tu calculeras.",
        guide: { nom: "Hippase de Métaponte (Ve siècle av. J.-C.)", portrait: "grec",
          texte: "Chez les pythagoriciens, tout devait être rapport de nombres entiers. Mais la diagonale d'un carré de côté $1$ ne se laisse mesurer par aucune fraction : $\\sqrt{2}$ est irrationnel. La légende dit que j'ai payé cher d'avoir révélé ce secret." },
        steles: [["droite", ["dg-abscisse", "dg-milieu", "dg-passerelle"]], ["irrationnels", ["irr-carre", "irr-simplifier", "irr-compte"]]],
        bonus: [["automatismes", ["auto-fraction", "auto-carre", "auto-puissance"]]]
      },
      {
        nom: "La dîme de Stevin", notion: "Arrondis, encadrements, chiffres significatifs", fond: "bibliotheque", plan: "blocs",
        athena: "Grimpe de bloc en bloc jusqu'à la seconde stèle.",
        guide: { nom: "Simon Stevin (1548 – 1620)", portrait: "renaissance",
          texte: "Dans « La Disme » (1585), j'ai montré aux marchands et aux arpenteurs que l'on peut tout calculer avec des fractions de dénominateur $10$, $100$, $1\\,000$ : les nombres à virgule. Il fallait seulement apprendre à les arrondir et à les encadrer." },
        steles: [["chiffres", ["cs-compte", "cs-sci", "cs-arrondi"]], ["arrondi", ["arr-arrondi", "arr-troncature", "arr-encadrement"]]],
        bonus: [["automatismes", ["auto-puissance", "auto-coef", "auto-fraction"]]]
      },
      {
        nom: "Les intervalles de Bolzano", notion: "Intervalles, inéquations", fond: "jardin", plan: "dalle",
        athena: "Une dalle, deux stèles, et un précipice entre les deux.",
        guide: { nom: "Bernard Bolzano (1781 – 1848)", portrait: "eveque",
          texte: "Prêtre et mathématicien à Prague, j'ai démontré en 1817 qu'une courbe continue qui passe d'un côté à l'autre de l'axe le coupe forcément. Pour cela, je resserrais pas à pas un intervalle autour de la solution : $[a\\,;b]$, puis la moitié, puis encore la moitié…" },
        steles: [["intervalles", ["int-plus-grand", "int-amplitude", "int-entiers"]], ["inequation", ["int-traduire", "int-ineq", "int-double"]]],
        bonus: [["automatismes", ["auto-pourcent", "auto-priorite", "auto-coef"]]]
      },
      {
        nom: "Les ensembles de Cantor", notion: "Intersection et réunion d'intervalles", fond: "crepuscule", plan: "hermes",
        athena: "La seconde stèle est perchée en haut des marches. Une corniche cachée garde la stèle d'or : seule la stèle d'Hermès y mène.",
        guide: { nom: "Georg Cantor (1845 – 1918)", portrait: "moderne",
          texte: "J'ai fondé la théorie des ensembles : réunir, croiser, comparer des collections de nombres. J'ai même prouvé qu'il y a « plus » de réels que de rationnels, une idée qui a d'abord choqué beaucoup de mes collègues." },
        steles: [["union", ["iu-union-borne", "iu-union-longueur", "iu-union-entiers"]], ["inter", ["iu-inter-borne", "iu-inter-longueur", "iu-inter-entiers"]]],
        bonus: [["automatismes", ["auto-carre", "auto-fraction", "auto-pourcent"]]],
        acrobaties: ["iu-dispensaire"]
      },
      {
        nom: "Les barres de Weierstrass", notion: "Valeur absolue, distance, |x − a| ≤ r", fond: "nuit", plan: "marches",
        athena: "Dernière salle avant l'antre du Cyclope. La seconde stèle est tout en haut.",
        guide: { nom: "Karl Weierstrass (1815 – 1897)", portrait: "xixe",
          texte: "Professeur de lycée pendant quinze ans avant d'enseigner à Berlin, j'ai introduit en 1841 la notation $|x|$ pour la valeur absolue. Avec elle, « $x$ est proche de $a$ » s'écrit simplement $|x - a| < r$ : c'est la base de l'analyse moderne." },
        steles: [["intervalleAbs", ["abs-intervalle", "abs-centre", "abs-entiers"]], ["absolue", ["abs-valeur", "abs-distance", "abs-equation"]]],
        bonus: [["automatismes", ["auto-coef", "auto-puissance", "auto-priorite"]]]
      },
      {
        nom: "L'antre du Cyclope", notion: "Boss du chapitre : deux capteurs, une température", fond: "brumes", plan: "boss",
        athena: "Le Cyclope garde la sortie du temple. Pour le vaincre, résous son problème en cinq questions : tu as plus de temps pour chaque question.",
        guide: { nom: "Carl Friedrich Gauss (1777 – 1855)", portrait: "xixe",
          texte: "Toute mesure est entachée d'erreur. En arpentant le royaume de Hanovre et en suivant les planètes, j'ai appris à combiner plusieurs mesures imparfaites pour obtenir une valeur plus sûre. Le Cyclope va te demander de croiser deux capteurs." },
        steles: ["boss"],
        bonus: [["automatismes", ["auto-pourcent", "auto-fraction", "auto-carre"]]]
      }
    ]
  });
})();
