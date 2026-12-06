/*
  CHAPITRE : Première spécialité — Second degré 1 : forme factorisée
  -------------------------------------------------------------------
  Chapitre 2 de la progression spiralée 2026-2027 (programme de Première 2026).
  L'identifiant « premiere-second-degre » est gardé pour conserver la progression des élèves.
  Forme canonique, discriminant et courbe de x ↦ f(x − m) : chapitre 5 (data/premiere/second-degre-2.js).
  Mêmes règles d'écriture que data/seconde/fonctions.js (formules entre $...$, antislash doublé,
  **gras**, "- " pour une puce). Dans les formules, la virgule décimale s'écrit {,} : $0{,}35$.
  Les corrigés du Drive sont réservés au professeur (Pronote) : ils ne sont pas liés ici.
  Figures : "parabole-factorisee", "jardin-allee", "sd-cours-…", "sd-qcm-…", "sd-meth-…" (fragment 031). Générateurs : sd- et s2-.
*/
window.CHAPITRES = window.CHAPITRES || {};
window.CHAPITRES["premiere-second-degre"] = {
  niveau: "Première spécialité",
  numero: 2,
  titre: "Second degré 1 : forme factorisée",
  accroche: "Une parabole qui coupe l'axe en deux racines : les lire, étudier le signe, factoriser sans calcul et retrouver la fonction, du jardin créole à son allée.",

  playlist: "https://www.youtube.com/playlist?list=PLNiZpXHauJZw",
  // Le temple du chapitre dans le jeu Les Salles, intégré à l'onglet Cours (les-salles/chapitres/premiere-second-degre.js)
  jeu: "premiere-second-degre",
  drive: "https://drive.google.com/drive/folders/1Jw7zQe-wQDLffgycdEJuUw56iU26NGsM",
  pdfs: [
    {
      titre: "Dossier élève : forme factorisée",
      url: "https://drive.google.com/file/d/1Zk2BClkgiNdGVu8luXXi_gnIAdd_CrBk/view"
    },
    {
      titre: "Énoncés des 4 exercices corrigés en vidéo",
      url: "https://drive.google.com/file/d/13EQuWAGkNRVNSXuhjc-z1atSD5OfTD5m/view"
    },
    {
      titre: "Livret élève : formes développée, canonique et factorisée (chapitres 2 et 5)",
      url: "https://drive.google.com/file/d/1rryaVPvC2IRRHjYga5P2UGewdiqDGhs8/view"
    }
  ],
  liens: [],

  /* ---------- 1. CAPSULE DE COURS ---------- */
  cours: [
    {
      titre: "Fonction du second degré sous forme factorisée",
      figure: "sd-cours-paraboles",
      video: { titre: "Vidéo de ton prof : second degré, forme factorisée (cours complet)", youtube: "https://youtu.be/i6Dpx1ZPsNA" },
      texte:
        "Une **fonction polynôme du second degré** est définie sur $\\mathbb{R}$ par $f(x) = ax^2 + bx + c$ avec $a \\neq 0$ : c'est la **forme développée**. Sa courbe est une **parabole**, tournée vers le haut si $a > 0$, vers le bas si $a < 0$ (schéma).\n\n" +
        "Quand elle s'annule en $x_1$ et $x_2$, elle s'écrit aussi $f(x) = a(x - x_1)(x - x_2)$ : c'est la **forme factorisée**.\n\n" +
        "- $x_1$ et $x_2$ sont les **racines** de $f$ : les solutions de $f(x) = 0$, abscisses des points d'intersection de la parabole avec l'axe des abscisses.\n" +
        "- Elles se lisent directement : dans $(x + 3)$, la racine est $-3$.\n" +
        "- Le coefficient $a$ est le même dans les deux formes.",
      exemple: {
        enonce: "$f(x) = 2(x - 1)(x + 3)$. Donne les racines de $f$ et sa forme développée.",
        solution: "Racines : $1$ et $-3$ (produit nul).\n\n$f(x) = 2(x^2 + 3x - x - 3) = 2(x^2 + 2x - 3) = 2x^2 + 4x - 6$. Contrôle : $f(0) = -6$ dans les deux formes."
      }
    },
    {
      titre: "Signe d'une forme factorisée",
      figure: "parabole-factorisee",
      video: { titre: "Vidéo de ton prof : signe d'une forme factorisée et inéquations (exercice corrigé)", youtube: "https://youtu.be/1l52uktEkmI" },
      texte:
        "On reprend le **tableau de signes** de Seconde : une ligne par facteur, puis la règle des signes.\n\n" +
        "Résultat à retenir, avec $x_1 < x_2$ :\n" +
        "- $a(x - x_1)(x - x_2)$ est **du signe de $a$ à l'extérieur** des racines ;\n" +
        "- **du signe contraire de $a$ entre** les racines ;\n" +
        "- nul en $x_1$ et en $x_2$.\n\n" +
        "Sur la parabole : avec $a > 0$, la courbe est sous l'axe entre les racines.",
      exemple: {
        enonce: "Résoudre $-2(x - 1)(x - 5) > 0$.",
        solution: "Racines $1$ et $5$, $a = -2 < 0$ : négatif à l'extérieur, **positif entre** les racines. $S = \\,]1\\,;5[$."
      }
    },
    {
      titre: "Somme et produit des racines",
      figure: "sd-cours-trouver-a",
      video: { titre: "Vidéo d'Yvan Monka : déterminer une fonction à partir de ses racines", youtube: "https://youtu.be/JiokX41_2nw" },
      texte:
        "En développant $a(x - x_1)(x - x_2) = ax^2 - a(x_1 + x_2)x + ax_1x_2$ et en comparant avec $ax^2 + bx + c$ :\n\n" +
        "$x_1 + x_2 = -\\dfrac{b}{a}$ et $x_1 x_2 = \\dfrac{c}{a}$.\n\n" +
        "- Réciproquement, deux nombres de somme $s$ et de produit $p$ sont les racines de $x^2 - sx + p$.\n" +
        "- **Fonctions qui s'annulent en deux réels donnés** $x_1$ et $x_2$ : ce sont les $f(x) = a(x - x_1)(x - x_2)$, avec $a \\neq 0$. Un point supplémentaire de la courbe donne $a$.",
      exemple: {
        enonce: "Trouver la fonction du second degré qui s'annule en $-1$ et $4$ et vérifie $f(0) = 8$.",
        solution: "$f(x) = a(x + 1)(x - 4)$ et $f(0) = a \\times 1 \\times (-4) = -4a = 8$, donc $a = -2$ : $f(x) = -2(x + 1)(x - 4)$."
      }
    },
    {
      titre: "Factoriser directement",
      video: { titre: "Vidéo de ton prof : factoriser pour résoudre une inéquation (exercice corrigé)", youtube: "https://youtu.be/VJ7VP4E7EMs" },
      texte:
        "Avant tout calcul, on cherche une factorisation **directe** :\n" +
        "- **coefficient de $x$ nul** : $3x^2 - 12 = 3(x^2 - 4) = 3(x - 2)(x + 2)$ ;\n" +
        "- **pas de terme constant** : $x^2 - 7x = x(x - 7)$ ;\n" +
        "- **identité remarquable** : $4x^2 + 12x + 9 = (2x + 3)^2$ ;\n" +
        "- **racine évidente** ($1$, $-1$, $2$…) : si $f(1) = 0$, le produit des racines $\\dfrac{c}{a}$ donne l'autre ;\n" +
        "- **somme et produit** : $x^2 + x - 12$, deux nombres de somme $-1$ et de produit $-12$ : $3$ et $-4$.\n\n" +
        "Les cas qui résistent seront traités au chapitre 5 avec le discriminant.",
      exemple: {
        enonce: "Factoriser $3x^2 - 7x + 4$.",
        solution: "$3 - 7 + 4 = 0$ : $1$ est racine évidente. Le produit des racines vaut $\\dfrac{4}{3}$, donc l'autre racine est $\\dfrac{4}{3}$.\n\n$3x^2 - 7x + 4 = 3(x - 1)\\left(x - \\dfrac{4}{3}\\right) = (x - 1)(3x - 4)$."
      }
    },
    {
      titre: "Identité ou équation ? Statut des lettres",
      video: { titre: "Vidéo de ton prof : identité ou équation, paramètre m (exercice corrigé)", youtube: "https://youtu.be/Be5bAeUQH6Y" },
      texte:
        "Une égalité n'a pas toujours le même statut :\n" +
        "- une **identité** est vraie **pour tout** $x$ : $(x - 3)(x + 3) = x^2 - 9$. Ici $x$ est une **variable** ;\n" +
        "- une **équation** n'est vraie que pour certaines valeurs de l'**inconnue** : $x^2 - 9 = 0$ ;\n" +
        "- un **paramètre** est une lettre fixée qui peut prendre plusieurs valeurs : dans $x^2 - m = 0$, le nombre de solutions dépend de $m$.\n\n" +
        "Pour montrer qu'une égalité n'est **pas** une identité, un **contre-exemple** suffit.",
      exemple: {
        enonce: "« $(x + 2)^2 = x^2 + 4$ » est-elle une identité ?",
        solution: "Non : pour $x = 1$, on trouve $9$ à gauche et $5$ à droite. Le développement correct est $x^2 + 4x + 4$."
      }
    },
    {
      titre: "Modéliser : l'allée du jardin",
      figure: "jardin-allee",
      video: { titre: "Vidéo de Galilée : exprimer une aire en fonction de x", youtube: "https://youtu.be/w29IvxvTBEg" },
      texte:
        "Un jardin créole de $10$ m sur $6$ m est bordé d'une allée de largeur $x$ m. Le grand rectangle mesure $10 + 2x$ sur $6 + 2x$.\n\n" +
        "Aire de l'allée : $A(x) = (10 + 2x)(6 + 2x) - 60 = 4x^2 + 32x = 4x(x + 8)$.\n\n" +
        "La forme factorisée donne les racines ($0$ et $-8$) et le signe ; la forme développée sert à calculer des valeurs.",
      exemple: {
        enonce: "Quelle est l'aire de l'allée pour une largeur de $1{,}5$ m ?",
        solution: "$A(1{,}5) = 4 \\times 1{,}5 \\times 9{,}5 = 57$ m²."
      }
    },
    {
      titre: "Python : tester si un nombre est racine",
      video: { titre: "Vidéo d'Yvan Monka : créer une liste en compréhension en Python", youtube: "https://youtu.be/TzVQgK6RSXc" },
      texte:
        "Un nombre $x$ est racine de $ax^2 + bx + c$ quand $ax^2 + bx + c = 0$ :\n\n" +
        "```python\ndef est_racine(a, b, c, x):\n    return a * x**2 + b * x + c == 0\n```\n\n" +
        "On peut s'en servir pour chercher une racine évidente parmi les entiers de $-10$ à $10$ :\n\n" +
        "```python\ndef racines_entieres(a, b, c):\n    return [x for x in range(-10, 11) if est_racine(a, b, c, x)]\n```",
      exemple: {
        enonce: "Que renvoie $\\texttt{racines\\_entieres(1, 1, -12)}$ ?",
        solution: "$x^2 + x - 12 = (x - 3)(x + 4)$ : la fonction renvoie $\\texttt{[-4, 3]}$."
      }
    }
  ],

  videos: [
    { titre: "Exercice 1 · Lire a et les racines, puis développer", type: "Application", youtube: "https://youtu.be/yEZnFMhQHJ8" },
    { titre: "Exercice 2 · Identité ou équation, paramètre m", type: "Raisonnement", youtube: "https://youtu.be/Be5bAeUQH6Y" },
    { titre: "Exercice 3 · Signe d'une forme factorisée et inéquations", type: "Méthode", youtube: "https://youtu.be/1l52uktEkmI" },
    { titre: "Exercice 4 · Factoriser pour résoudre une inéquation", type: "Synthèse", youtube: "https://youtu.be/VJ7VP4E7EMs" }
  ],

  /* ---------- 2. EXERCICES INTERACTIFS ---------- */
  exercices: [
    { type: "sd-racines", titre: "Lire les racines", etape: "Forme factorisée", nb: 5 },
    { type: "sd-developper", titre: "Développer une forme factorisée", etape: "Forme factorisée", nb: 5 },
    { type: "s2-statut", titre: "Identité ou équation ?", etape: "Forme factorisée", nb: 4 },
    { type: "sd-inequation", titre: "Signe et inéquation sous forme factorisée", etape: "Signe", nb: 5 },
    { type: "sd-somme-produit", titre: "Racines par somme et produit", etape: "Factoriser", nb: 5 },
    { type: "s2-factoriser", titre: "Factoriser sans discriminant", etape: "Factoriser", nb: 5 },
    { type: "sd-trouver-a", titre: "Retrouver la fonction", etape: "Factoriser", nb: 4 },
    { type: "s2-jardin", titre: "L'allée du jardin créole", etape: "Modéliser", nb: 3 },
    { type: "s2-python", titre: "Python : racines et listes", etape: "Modéliser", nb: 3 }
  ],

  /* ---------- 3. QCM DE RÉVISION ---------- */
  qcm: [
    {
      question: "Quelles sont les racines de $f(x) = 3(x - 2)(x + 5)$ ?",
      choix: ["$2$ et $-5$", "$-2$ et $5$", "$3$, $2$ et $-5$", "$6$ et $-15$"],
      bonne: 0,
      explication: "Produit nul : $x - 2 = 0$ ou $x + 5 = 0$. Le coefficient $3$ ne s'annule jamais."
    },
    {
      question: "La forme développée de $-3(x + 2)(x - 1)$ est :",
      choix: ["$-3x^2 - 3x + 6$", "$-3x^2 + 3x - 6$", "$-3x^2 - 3x - 6$", "$3x^2 + 3x - 6$"],
      bonne: 0,
      explication: "$(x + 2)(x - 1) = x^2 + x - 2$, puis on multiplie par $-3$ : $-3x^2 - 3x + 6$."
    },
    {
      question: "Les racines de $x^2 - x - 12$ sont…",
      choix: ["$3$ et $-4$", "$-3$ et $4$", "$2$ et $-6$", "$-2$ et $6$"],
      bonne: 1,
      explication: "Somme $1$ et produit $-12$ : $-3 + 4 = 1$ et $-3 \\times 4 = -12$."
    },
    {
      question: "Quelle fonction a pour racines $-1$ et $4$ et vérifie $f(0) = 8$ ?",
      choix: ["$f(x) = (x + 1)(x - 4)$", "$f(x) = -2(x + 1)(x - 4)$", "$f(x) = 2(x + 1)(x - 4)$", "$f(x) = -2(x - 1)(x + 4)$"],
      bonne: 1,
      explication: "$f(x) = a(x + 1)(x - 4)$ et $f(0) = -4a = 8$, donc $a = -2$."
    },
    {
      question: "$f(x) = -2(x - 1)(x - 5)$. Sur quel ensemble a-t-on $f(x) > 0$ ?",
      choix: ["$]-\\infty\\,;1[ \\cup ]5\\,;+\\infty[$", "$]1\\,;5[$", "$[1\\,;5]$", "$]-\\infty\\,;5[$"],
      bonne: 1,
      explication: "$a < 0$ : négatif à l'extérieur des racines, **positif entre** elles."
    },
    {
      question: "Pour résoudre $x^2 = 7x$, quelle est la bonne méthode ?",
      choix: ["Diviser par $x$ : $x = 7$", "Écrire $x(x - 7) = 0$ : $x = 0$ ou $x = 7$", "Prendre la racine : $x = \\sqrt{7x}$", "Il n'y a pas de solution"],
      bonne: 1,
      explication: "Diviser par $x$ fait perdre la solution $x = 0$. On factorise et on applique le produit nul."
    },
    {
      question: "Quelle est une forme factorisée de $9x^2 - 25$ ?",
      choix: ["$(9x - 25)(9x + 25)$", "$(3x - 5)^2$", "$(3x - 5)(3x + 5)$", "$9(x - 5)(x + 5)$"],
      bonne: 2,
      explication: "$a^2 - b^2 = (a - b)(a + b)$ avec $a = 3x$ et $b = 5$."
    },
    {
      question: "$1$ est racine de $2x^2 + 3x - 5$. L'autre racine est :",
      choix: ["$-\\dfrac{5}{2}$", "$\\dfrac{5}{2}$", "$-5$", "$5$"],
      bonne: 0,
      explication: "Le produit des racines vaut $\\dfrac{c}{a} = -\\dfrac{5}{2}$ ; avec $x_1 = 1$, on a $x_2 = -\\dfrac{5}{2}$."
    },
    {
      question: "« $(x + 1)^2 = x^2 + 1$ » est :",
      choix: ["fausse en général (contre-exemple $x = 1$)", "une identité", "vraie pour tout $x$ positif", "une identité remarquable"],
      bonne: 0,
      explication: "Pour $x = 1$ : $4 \\neq 2$. Il manque le double produit $2x$."
    },
    {
      question: "Dans l'équation $x^2 - m = 0$, la lettre $m$ est :",
      choix: ["un paramètre", "l'inconnue", "une variable muette", "une racine"],
      bonne: 0,
      explication: "On résout en $x$ ; $m$ est fixé mais peut prendre plusieurs valeurs : le nombre de solutions dépend de $m$."
    },
    { question: "La parabole de $f(x) = -0{,}5(x - 2)(x + 4)$ est :", choix: ["tournée vers le bas, et coupe l'axe des abscisses en $2$ et $-4$", "tournée vers le haut, et coupe l'axe des abscisses en $2$ et $-4$", "tournée vers le bas, et coupe l'axe des abscisses en $-2$ et $4$", "tournée vers le haut, et coupe l'axe des abscisses en $-2$ et $4$"], bonne: 0, explication: "$a = -0{,}5 < 0$ : parabole tournée vers le bas. Les racines annulent les parenthèses : $x = 2$ et $x = -4$." },
    { question: "$f(x) = 2(x - 3)(x + 1)$. Combien vaut $f(0)$ ?", choix: ["$-6$", "$-3$", "$6$", "$-2$"], bonne: 0, explication: "$f(0) = 2 \\times (-3) \\times 1 = -6$. C'est aussi le terme constant $c$ de la forme développée." },
    { question: "Les racines de $f(x) = (2x - 3)(x + 4)$ sont :", choix: ["$\\dfrac{3}{2}$ et $-4$", "$3$ et $-4$", "$-\\dfrac{3}{2}$ et $4$", "$\\dfrac{2}{3}$ et $-4$"], bonne: 0, explication: "$2x - 3 = 0 \\iff x = \\dfrac{3}{2}$ et $x + 4 = 0 \\iff x = -4$." },
    { question: "$f(x) = 3(x + 2)(x - 4)$. L'ensemble des solutions de $f(x) \\leqslant 0$ est :", choix: ["$[-2\\,;4]$", "$]-2\\,;4[$", "$]-\\infty\\,;-2] \\cup [4\\,;+\\infty[$", "$[-4\\,;2]$"], bonne: 0, explication: "$a = 3 > 0$ : $f(x)$ est négatif entre les racines $-2$ et $4$. Inégalité large : les racines sont incluses." },
    { question: "$f(x) = -(x - 1)(x - 6)$. Pour $x = 10$, le nombre $f(x)$ est :", choix: ["négatif", "positif", "nul", "impossible à déterminer sans calcul"], bonne: 0, explication: "$10$ est à l'extérieur des racines $1$ et $6$ : $f(x)$ y a le signe de $a = -1$. En effet $f(10) = -9 \\times 4 = -36$." },
    { question: "Les racines de $2x^2 - 6x + 4$ ont pour somme et pour produit :", choix: ["somme $3$ et produit $2$", "somme $-3$ et produit $2$", "somme $6$ et produit $4$", "somme $-6$ et produit $4$"], bonne: 0, explication: "$x_1 + x_2 = -\\dfrac{b}{a} = \\dfrac{6}{2} = 3$ et $x_1 x_2 = \\dfrac{c}{a} = \\dfrac{4}{2} = 2$. Ce sont $1$ et $2$." },
    { question: "Deux nombres ont pour somme $7$ et pour produit $10$. Ce sont les racines de :", choix: ["$x^2 - 7x + 10$", "$x^2 + 7x + 10$", "$x^2 - 10x + 7$", "$x^2 + 7x - 10$"], bonne: 0, explication: "Deux nombres de somme $s$ et de produit $p$ sont les racines de $x^2 - sx + p$. Ici $2$ et $5$ : $(x - 2)(x - 5) = x^2 - 7x + 10$." },
    { question: "Une forme factorisée de $5x^2 + 15x$ est :", choix: ["$5x(x + 3)$", "$5x(x + 15)$", "$5(x^2 + 3)$", "$(x + 5)(x + 3)$"], bonne: 0, explication: "Pas de terme constant : on met $5x$ en facteur, $5x^2 + 15x = 5x(x + 3)$. Les racines sont $0$ et $-3$." },
    { question: "Une forme factorisée de $x^2 - 10x + 25$ est :", choix: ["$(x - 5)^2$", "$(x + 5)^2$", "$(x - 5)(x + 5)$", "$(x - 25)^2$"], bonne: 0, explication: "Identité remarquable $a^2 - 2ab + b^2 = (a - b)^2$ avec $a = x$ et $b = 5$ : $2 \\times x \\times 5 = 10x$." },
    { question: "$-1$ est racine de $x^2 + 4x + 3$. L'autre racine est :", choix: ["$-3$", "$3$", "$-4$", "$4$"], bonne: 0, explication: "Le produit des racines vaut $\\dfrac{c}{a} = 3$ : $-1 \\times x_2 = 3$, donc $x_2 = -3$. Vérification : $x^2 + 4x + 3 = (x + 1)(x + 3)$." },
    { question: "$f$ est du second degré, s'annule en $1$ et en $3$, et $f(0) = 6$. Alors $f(x)$ est égal à :", choix: ["$2(x - 1)(x - 3)$", "$6(x - 1)(x - 3)$", "$-2(x - 1)(x - 3)$", "$2(x + 1)(x + 3)$"], bonne: 0, explication: "$f(x) = a(x - 1)(x - 3)$ et $f(0) = a \\times (-1) \\times (-3) = 3a = 6$, donc $a = 2$." },
    { question: "Pour montrer que « $(x - 3)^2 = x^2 - 9$ » n'est pas une identité, il suffit :", choix: ["de trouver une valeur de $x$ qui la rend fausse, par exemple $x = 0$", "de vérifier qu'elle est vraie pour $x = 3$", "de résoudre l'équation $x^2 - 9 = 0$", "de regarder deux courbes à la calculatrice"], bonne: 0, explication: "Pour $x = 0$ : $9$ à gauche, $-9$ à droite. Un contre-exemple suffit ; un exemple où elle est vraie ne prouve rien." },
    { question: "Dans « $(x - 3)(x + 3) = x^2 - 9$ pour tout réel $x$ », la lettre $x$ est :", choix: ["une variable : l'égalité est une identité", "une inconnue : l'égalité est une équation", "un paramètre", "une racine"], bonne: 0, explication: "L'égalité est vraie pour toutes les valeurs de $x$ : c'est une identité, et $x$ y joue le rôle d'une variable." },
    { question: "Que renvoie $\\texttt{est\\_racine(1, -5, 6, 2)}$, avec la fonction Python du cours ?", choix: ["$\\texttt{True}$", "$\\texttt{False}$", "$\\texttt{0}$", "$\\texttt{2}$"], bonne: 0, explication: "$2^2 - 5 \\times 2 + 6 = 4 - 10 + 6 = 0$ : le test $\\texttt{== 0}$ est vrai, $2$ est racine de $x^2 - 5x + 6$." },
    { question: "La parabole ci-dessous représente une fonction $f$ du second degré. Quelle est son expression ?", figure: "sd-qcm-parabole", choix: ["$f(x) = -(x + 2)(x - 3)$", "$f(x) = (x + 2)(x - 3)$", "$f(x) = -(x - 2)(x + 3)$", "$f(x) = (x - 2)(x + 3)$"], bonne: 0, explication: "On lit les racines sur l'axe des abscisses : $-2$ et $3$, d'où les facteurs $(x + 2)$ et $(x - 3)$. La parabole est tournée vers le bas : $a < 0$. Vérification : $f(0) = -(2)(-3) = 6$, comme sur la figure." },
    { question: "D'après la courbe de $f$ ci-dessous, quel est l'ensemble des solutions de $f(x) < 0$ ?", figure: "sd-qcm-signe", choix: ["$]-1\\,;4[$", "$]-\\infty\\,;-1[ \\cup ]4\\,;+\\infty[$", "$[-1\\,;4]$", "$]-2\\,;3[$"], bonne: 0, explication: "$f(x) < 0$ quand la courbe est **sous** l'axe des abscisses : entre les racines $-1$ et $4$, bornes exclues puisque l'inégalité est stricte." },
    { question: "Le tableau de signes ci-dessous est celui de :", figure: "sd-qcm-tabsigne", choix: ["$2(x - 1)(x + 3)$", "$-2(x - 1)(x + 3)$", "$2(x + 1)(x - 3)$", "$(1 - x)(x + 3)$"], bonne: 0, explication: "Les facteurs s'annulent en $-3$ et en $1$ : ce sont $(x + 3)$ et $(x - 1)$. Le produit est positif à l'extérieur des racines, donc le coefficient est positif : c'est $2(x - 1)(x + 3)$." },
    { question: "La parabole de $f(x) = a(x + 1)(x - 4)$ passe par le point $(0\\,;8)$ (figure). Que vaut $a$ ?", figure: "sd-cours-trouver-a", choix: ["$-2$", "$2$", "$8$", "$-4$"], bonne: 0, explication: "$f(0) = a \\times 1 \\times (-4) = -4a$, et $f(0) = 8$, donc $a = -2$. Cohérent avec la figure : la parabole est tournée vers le bas." }
  ],

  /* ---------- 4. FICHE MÉTHODE ---------- */
  methode: [
    {
      titre: "Passer de la forme factorisée à la forme développée",
      etapes: [
        "Développer d'abord le produit des deux parenthèses (double distributivité).",
        "Réduire, **puis** multiplier chaque terme par $a$.",
        "Contrôler : le coefficient de $x^2$ vaut $a$ et le terme constant vaut $f(0)$."
      ],
      exemple: "$-3(x + 2)(x - 1) = -3(x^2 + x - 2) = -3x^2 - 3x + 6$."
    },
    {
      titre: "Étudier le signe d'une forme factorisée",
      figure: "sd-meth-tabsigne",
      etapes: [
        "Lire les racines $x_1 < x_2$ et le signe de $a$.",
        "Signe de $a$ à l'extérieur des racines, signe contraire entre, $0$ en chaque racine.",
        "Résoudre l'inéquation : choisir les intervalles, crochets fermés aux racines seulement si l'inégalité est large."
      ],
      exemple: "$2(x + 1)(x - 3) \\leqslant 0$ : $a > 0$, négatif entre les racines, $S = [-1\\,;3]$."
    },
    {
      titre: "Factoriser sans discriminant",
      etapes: [
        "Facteur commun ($x$ en facteur s'il n'y a pas de constante).",
        "Identité remarquable ($a^2 - b^2$, carré parfait).",
        "Racine évidente : tester $1$, $-1$, $2$… puis utiliser le produit $\\dfrac{c}{a}$.",
        "Vérifier en développant."
      ],
      exemple: "$x^2 - 5x + 4$ : racine évidente $1$, produit $4$, donc $(x - 1)(x - 4)$."
    },
    {
      titre: "Déterminer une fonction connaissant ses racines",
      figure: "sd-meth-trouver-a",
      etapes: [
        "Écrire $f(x) = a(x - x_1)(x - x_2)$ avec $a$ inconnu.",
        "Utiliser le point connu $(x_0\\,;y_0)$ : $f(x_0) = y_0$.",
        "Résoudre l'équation du premier degré obtenue pour trouver $a$."
      ],
      exemple: "Racines $-2$ et $3$, $f(4) = -5$ : $a \\times 6 \\times 1 = -5$, donc $a = -\\dfrac{5}{6}$."
    }
  ],
  erreurs: [
    "Lire la racine $3$ dans $(x + 3)$ : on cherche ce qui annule la parenthèse, donc $-3$.",
    "Oublier le coefficient $a$ en développant, ou le multiplier avant d'avoir développé.",
    "Diviser une équation par $x$ et perdre la solution $x = 0$.",
    "Oublier le signe de $a$ dans un tableau de signes : avec $a < 0$, tout s'inverse.",
    "Inclure les racines dans la solution d'une inéquation stricte.",
    "Écrire $(x + 2)^2 = x^2 + 4$ : il manque le double produit."
  ]
};
