const bank={
 "catalog": [
  {
   "id": "x26",
   "concours": "X-ENS 2026",
   "title": "Cycles et unification",
   "category": "complet",
   "minutes": 120,
   "url": "https://www.majorant.net/ressources-concours/pc/x/2026-informatique-b/enonce.pdf",
   "questions": [
    {
     "id": "x26-1",
     "number": 1,
     "title": "État des dictionnaires",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Après l’initialisation ci-dessous, donner les deux dictionnaires <code>sortie</code> et <code>époque</code>. Aucune justification exigée.</p><pre class=\"given\"><code>sortie = {s: 0 for s in G}\népoque = {s: 0 for s in G}\ncompteur = 0\nprésent = 1\npp(&quot;a&quot;)</code></pre><p>Données de contrôle : sortie[a] = 4, sortie[X] = 0.</p>",
     "section": "I · Détection de cycles",
     "context": "<p>Graphe orienté sans cycle, stocké dans <code>G</code> (listes de successeurs dans l’ordre des étiquettes 0, 1, …). On note s ⇝ t l’accessibilité, chemin vide admis. Variables globales : <code>époque</code>, <code>sortie</code>, <code>présent</code>, <code>compteur</code>.</p><div class=\"table-scroll\"><table class=\"data-table\"><tr><th>Invariant</th><th>Condition</th></tr><tr><td>A0</td><td>Étiquettes sortantes consécutives à partir de 0</td></tr><tr><td>A1</td><td>G acyclique</td></tr><tr><td>A2</td><td>époque[s] ≤ présent</td></tr><tr><td>A3</td><td>s → t ⇒ époque[s] ≤ époque[t]</td></tr><tr><td>A4</td><td>s → t et même époque ⇒ sortie[s] ≥ sortie[t]</td></tr></table></div><pre class=\"given\"><code>G = {&#x27;a&#x27;:[&#x27;c&#x27;,&#x27;d&#x27;], &#x27;b&#x27;:[&#x27;d&#x27;,&#x27;c&#x27;], &#x27;c&#x27;:[&#x27;X&#x27;,&#x27;Y&#x27;],\n     &#x27;d&#x27;:[&#x27;Y&#x27;,&#x27;X&#x27;], &#x27;e&#x27;:[&#x27;W&#x27;,&#x27;Z&#x27;], &#x27;W&#x27;:[&#x27;Z&#x27;],\n     &#x27;X&#x27;:[], &#x27;Y&#x27;:[], &#x27;Z&#x27;:[]}</code></pre><pre class=\"given\"><code>def pp(s):\n    global compteur\n    époque[s] = présent\n    for t in G[s]:\n        if époque[t] != présent:\n            pp(t)\n    sortie[s] = compteur\n    compteur += 1</code></pre>"
    },
    {
     "id": "x26-2",
     "number": 2,
     "title": "Invariant après incrémentation",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Prouver que <code>présent += 1</code> rend toutes les époques des sommets différentes de la nouvelle valeur de présent.</p>",
     "section": "I · Détection de cycles",
     "context": "<p>Graphe orienté sans cycle, stocké dans <code>G</code> (listes de successeurs dans l’ordre des étiquettes 0, 1, …). On note s ⇝ t l’accessibilité, chemin vide admis. Variables globales : <code>époque</code>, <code>sortie</code>, <code>présent</code>, <code>compteur</code>.</p><div class=\"table-scroll\"><table class=\"data-table\"><tr><th>Invariant</th><th>Condition</th></tr><tr><td>A0</td><td>Étiquettes sortantes consécutives à partir de 0</td></tr><tr><td>A1</td><td>G acyclique</td></tr><tr><td>A2</td><td>époque[s] ≤ présent</td></tr><tr><td>A3</td><td>s → t ⇒ époque[s] ≤ époque[t]</td></tr><tr><td>A4</td><td>s → t et même époque ⇒ sortie[s] ≥ sortie[t]</td></tr></table></div><pre class=\"given\"><code>G = {&#x27;a&#x27;:[&#x27;c&#x27;,&#x27;d&#x27;], &#x27;b&#x27;:[&#x27;d&#x27;,&#x27;c&#x27;], &#x27;c&#x27;:[&#x27;X&#x27;,&#x27;Y&#x27;],\n     &#x27;d&#x27;:[&#x27;Y&#x27;,&#x27;X&#x27;], &#x27;e&#x27;:[&#x27;W&#x27;,&#x27;Z&#x27;], &#x27;W&#x27;:[&#x27;Z&#x27;],\n     &#x27;X&#x27;:[], &#x27;Y&#x27;:[], &#x27;Z&#x27;:[]}</code></pre><pre class=\"given\"><code>def pp(s):\n    global compteur\n    époque[s] = présent\n    for t in G[s]:\n        if époque[t] != présent:\n            pp(t)\n    sortie[s] = compteur\n    compteur += 1</code></pre>"
    },
    {
     "id": "x26-3",
     "number": 3,
     "title": "Propriété du parcours",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Après <code>présent += 1; pp(s)</code>, établir pour t ≠ s l’équivalence entre s ⇝ t et époque[t] = présent. Le parcours marque exactement les sommets visités.</p>",
     "section": "I · Détection de cycles",
     "context": "<p>Graphe orienté sans cycle, stocké dans <code>G</code> (listes de successeurs dans l’ordre des étiquettes 0, 1, …). On note s ⇝ t l’accessibilité, chemin vide admis. Variables globales : <code>époque</code>, <code>sortie</code>, <code>présent</code>, <code>compteur</code>.</p><div class=\"table-scroll\"><table class=\"data-table\"><tr><th>Invariant</th><th>Condition</th></tr><tr><td>A0</td><td>Étiquettes sortantes consécutives à partir de 0</td></tr><tr><td>A1</td><td>G acyclique</td></tr><tr><td>A2</td><td>époque[s] ≤ présent</td></tr><tr><td>A3</td><td>s → t ⇒ époque[s] ≤ époque[t]</td></tr><tr><td>A4</td><td>s → t et même époque ⇒ sortie[s] ≥ sortie[t]</td></tr></table></div><pre class=\"given\"><code>G = {&#x27;a&#x27;:[&#x27;c&#x27;,&#x27;d&#x27;], &#x27;b&#x27;:[&#x27;d&#x27;,&#x27;c&#x27;], &#x27;c&#x27;:[&#x27;X&#x27;,&#x27;Y&#x27;],\n     &#x27;d&#x27;:[&#x27;Y&#x27;,&#x27;X&#x27;], &#x27;e&#x27;:[&#x27;W&#x27;,&#x27;Z&#x27;], &#x27;W&#x27;:[&#x27;Z&#x27;],\n     &#x27;X&#x27;:[], &#x27;Y&#x27;:[], &#x27;Z&#x27;:[]}</code></pre><pre class=\"given\"><code>def pp(s):\n    global compteur\n    époque[s] = présent\n    for t in G[s]:\n        if époque[t] != présent:\n            pp(t)\n    sortie[s] = compteur\n    compteur += 1</code></pre>"
    },
    {
     "id": "x26-4",
     "number": 4,
     "title": "Propriété du parcours",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Après pp(s), établir sortie[u] ≥ sortie[v] pour tout arc u → v avec s ⇝ u.</p>",
     "section": "I · Détection de cycles",
     "context": "<p>Graphe orienté sans cycle, stocké dans <code>G</code> (listes de successeurs dans l’ordre des étiquettes 0, 1, …). On note s ⇝ t l’accessibilité, chemin vide admis. Variables globales : <code>époque</code>, <code>sortie</code>, <code>présent</code>, <code>compteur</code>.</p><div class=\"table-scroll\"><table class=\"data-table\"><tr><th>Invariant</th><th>Condition</th></tr><tr><td>A0</td><td>Étiquettes sortantes consécutives à partir de 0</td></tr><tr><td>A1</td><td>G acyclique</td></tr><tr><td>A2</td><td>époque[s] ≤ présent</td></tr><tr><td>A3</td><td>s → t ⇒ époque[s] ≤ époque[t]</td></tr><tr><td>A4</td><td>s → t et même époque ⇒ sortie[s] ≥ sortie[t]</td></tr></table></div><pre class=\"given\"><code>G = {&#x27;a&#x27;:[&#x27;c&#x27;,&#x27;d&#x27;], &#x27;b&#x27;:[&#x27;d&#x27;,&#x27;c&#x27;], &#x27;c&#x27;:[&#x27;X&#x27;,&#x27;Y&#x27;],\n     &#x27;d&#x27;:[&#x27;Y&#x27;,&#x27;X&#x27;], &#x27;e&#x27;:[&#x27;W&#x27;,&#x27;Z&#x27;], &#x27;W&#x27;:[&#x27;Z&#x27;],\n     &#x27;X&#x27;:[], &#x27;Y&#x27;:[], &#x27;Z&#x27;:[]}</code></pre><pre class=\"given\"><code>def pp(s):\n    global compteur\n    époque[s] = présent\n    for t in G[s]:\n        if époque[t] != présent:\n            pp(t)\n    sortie[s] = compteur\n    compteur += 1</code></pre>"
    },
    {
     "id": "x26-5",
     "number": 5,
     "title": "Correction de accessible",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Démontrer que accessible(s,t) caractérise exactement s ⇝ t.</p>",
     "section": "I · Détection de cycles",
     "context": "<p>Graphe orienté sans cycle, stocké dans <code>G</code> (listes de successeurs dans l’ordre des étiquettes 0, 1, …). On note s ⇝ t l’accessibilité, chemin vide admis. Variables globales : <code>époque</code>, <code>sortie</code>, <code>présent</code>, <code>compteur</code>.</p><div class=\"table-scroll\"><table class=\"data-table\"><tr><th>Invariant</th><th>Condition</th></tr><tr><td>A0</td><td>Étiquettes sortantes consécutives à partir de 0</td></tr><tr><td>A1</td><td>G acyclique</td></tr><tr><td>A2</td><td>époque[s] ≤ présent</td></tr><tr><td>A3</td><td>s → t ⇒ époque[s] ≤ époque[t]</td></tr><tr><td>A4</td><td>s → t et même époque ⇒ sortie[s] ≥ sortie[t]</td></tr></table></div><pre class=\"given\"><code>G = {&#x27;a&#x27;:[&#x27;c&#x27;,&#x27;d&#x27;], &#x27;b&#x27;:[&#x27;d&#x27;,&#x27;c&#x27;], &#x27;c&#x27;:[&#x27;X&#x27;,&#x27;Y&#x27;],\n     &#x27;d&#x27;:[&#x27;Y&#x27;,&#x27;X&#x27;], &#x27;e&#x27;:[&#x27;W&#x27;,&#x27;Z&#x27;], &#x27;W&#x27;:[&#x27;Z&#x27;],\n     &#x27;X&#x27;:[], &#x27;Y&#x27;:[], &#x27;Z&#x27;:[]}</code></pre><pre class=\"given\"><code>def pp(s):\n    global compteur\n    époque[s] = présent\n    for t in G[s]:\n        if époque[t] != présent:\n            pp(t)\n    sortie[s] = compteur\n    compteur += 1</code></pre><pre class=\"given\"><code>def accessible(s, t):\n    global présent, compteur\n    if époque[s] &gt; époque[t] or (époque[s] == époque[t] and sortie[s] &lt; sortie[t]):\n        return False\n    présent += 1\n    pp(s)\n    return époque[t] == présent\n\ndef lier(u, s):\n    if not accessible(s, u):\n        G[u].append(s)\n        return True\n    return False</code></pre>"
    },
    {
     "id": "x26-6",
     "number": 6,
     "title": "Invariants de accessible",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Vérifier la conservation de A2, A3 et A4 par accessible.</p>",
     "section": "I · Détection de cycles",
     "context": "<p>Graphe orienté sans cycle, stocké dans <code>G</code> (listes de successeurs dans l’ordre des étiquettes 0, 1, …). On note s ⇝ t l’accessibilité, chemin vide admis. Variables globales : <code>époque</code>, <code>sortie</code>, <code>présent</code>, <code>compteur</code>.</p><div class=\"table-scroll\"><table class=\"data-table\"><tr><th>Invariant</th><th>Condition</th></tr><tr><td>A0</td><td>Étiquettes sortantes consécutives à partir de 0</td></tr><tr><td>A1</td><td>G acyclique</td></tr><tr><td>A2</td><td>époque[s] ≤ présent</td></tr><tr><td>A3</td><td>s → t ⇒ époque[s] ≤ époque[t]</td></tr><tr><td>A4</td><td>s → t et même époque ⇒ sortie[s] ≥ sortie[t]</td></tr></table></div><pre class=\"given\"><code>G = {&#x27;a&#x27;:[&#x27;c&#x27;,&#x27;d&#x27;], &#x27;b&#x27;:[&#x27;d&#x27;,&#x27;c&#x27;], &#x27;c&#x27;:[&#x27;X&#x27;,&#x27;Y&#x27;],\n     &#x27;d&#x27;:[&#x27;Y&#x27;,&#x27;X&#x27;], &#x27;e&#x27;:[&#x27;W&#x27;,&#x27;Z&#x27;], &#x27;W&#x27;:[&#x27;Z&#x27;],\n     &#x27;X&#x27;:[], &#x27;Y&#x27;:[], &#x27;Z&#x27;:[]}</code></pre><pre class=\"given\"><code>def pp(s):\n    global compteur\n    époque[s] = présent\n    for t in G[s]:\n        if époque[t] != présent:\n            pp(t)\n    sortie[s] = compteur\n    compteur += 1</code></pre><pre class=\"given\"><code>def accessible(s, t):\n    global présent, compteur\n    if époque[s] &gt; époque[t] or (époque[s] == époque[t] and sortie[s] &lt; sortie[t]):\n        return False\n    présent += 1\n    pp(s)\n    return époque[t] == présent\n\ndef lier(u, s):\n    if not accessible(s, u):\n        G[u].append(s)\n        return True\n    return False</code></pre>"
    },
    {
     "id": "x26-7",
     "number": 7,
     "title": "Invariants de lier",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Vérifier la conservation de A1 à A4 par lier.</p>",
     "section": "I · Détection de cycles",
     "context": "<p>Graphe orienté sans cycle, stocké dans <code>G</code> (listes de successeurs dans l’ordre des étiquettes 0, 1, …). On note s ⇝ t l’accessibilité, chemin vide admis. Variables globales : <code>époque</code>, <code>sortie</code>, <code>présent</code>, <code>compteur</code>.</p><div class=\"table-scroll\"><table class=\"data-table\"><tr><th>Invariant</th><th>Condition</th></tr><tr><td>A0</td><td>Étiquettes sortantes consécutives à partir de 0</td></tr><tr><td>A1</td><td>G acyclique</td></tr><tr><td>A2</td><td>époque[s] ≤ présent</td></tr><tr><td>A3</td><td>s → t ⇒ époque[s] ≤ époque[t]</td></tr><tr><td>A4</td><td>s → t et même époque ⇒ sortie[s] ≥ sortie[t]</td></tr></table></div><pre class=\"given\"><code>G = {&#x27;a&#x27;:[&#x27;c&#x27;,&#x27;d&#x27;], &#x27;b&#x27;:[&#x27;d&#x27;,&#x27;c&#x27;], &#x27;c&#x27;:[&#x27;X&#x27;,&#x27;Y&#x27;],\n     &#x27;d&#x27;:[&#x27;Y&#x27;,&#x27;X&#x27;], &#x27;e&#x27;:[&#x27;W&#x27;,&#x27;Z&#x27;], &#x27;W&#x27;:[&#x27;Z&#x27;],\n     &#x27;X&#x27;:[], &#x27;Y&#x27;:[], &#x27;Z&#x27;:[]}</code></pre><pre class=\"given\"><code>def pp(s):\n    global compteur\n    époque[s] = présent\n    for t in G[s]:\n        if époque[t] != présent:\n            pp(t)\n    sortie[s] = compteur\n    compteur += 1</code></pre><pre class=\"given\"><code>def accessible(s, t):\n    global présent, compteur\n    if époque[s] &gt; époque[t] or (époque[s] == époque[t] and sortie[s] &lt; sortie[t]):\n        return False\n    présent += 1\n    pp(s)\n    return époque[t] == présent\n\ndef lier(u, s):\n    if not accessible(s, u):\n        G[u].append(s)\n        return True\n    return False</code></pre>"
    },
    {
     "id": "x26-8",
     "number": 8,
     "title": "Classification des sommets",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Classer les neuf sommets de G en libres, liés et internes.</p>",
     "section": "II · Unification",
     "context": "<p>A5 : degré sortant ≤ 2. Un sommet est libre, lié ou interne selon que son degré vaut 0, 1 ou 2. La forme normale est définie par la fonction ci-dessous.</p><pre class=\"given\"><code>G = {&#x27;a&#x27;:[&#x27;c&#x27;,&#x27;d&#x27;], &#x27;b&#x27;:[&#x27;d&#x27;,&#x27;c&#x27;], &#x27;c&#x27;:[&#x27;X&#x27;,&#x27;Y&#x27;],\n     &#x27;d&#x27;:[&#x27;Y&#x27;,&#x27;X&#x27;], &#x27;e&#x27;:[&#x27;W&#x27;,&#x27;Z&#x27;], &#x27;W&#x27;:[&#x27;Z&#x27;],\n     &#x27;X&#x27;:[], &#x27;Y&#x27;:[], &#x27;Z&#x27;:[]}</code></pre><pre class=\"given\"><code>def fn(s):\n    if not G[s]:\n        return s\n    if len(G[s]) == 1:\n        return fn(G[s][0])\n    return (fn(G[s][0]), fn(G[s][1]))</code></pre>"
    },
    {
     "id": "x26-9",
     "number": 9,
     "title": "Terminaison de fn",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Justifier la terminaison de fn en exhibant un entier N(s) strictement décroissant lors de chaque appel récursif.</p>",
     "section": "II · Unification",
     "context": "<p>A5 : degré sortant ≤ 2. Un sommet est libre, lié ou interne selon que son degré vaut 0, 1 ou 2. La forme normale est définie par la fonction ci-dessous.</p><pre class=\"given\"><code>G = {&#x27;a&#x27;:[&#x27;c&#x27;,&#x27;d&#x27;], &#x27;b&#x27;:[&#x27;d&#x27;,&#x27;c&#x27;], &#x27;c&#x27;:[&#x27;X&#x27;,&#x27;Y&#x27;],\n     &#x27;d&#x27;:[&#x27;Y&#x27;,&#x27;X&#x27;], &#x27;e&#x27;:[&#x27;W&#x27;,&#x27;Z&#x27;], &#x27;W&#x27;:[&#x27;Z&#x27;],\n     &#x27;X&#x27;:[], &#x27;Y&#x27;:[], &#x27;Z&#x27;:[]}</code></pre><pre class=\"given\"><code>def fn(s):\n    if not G[s]:\n        return s\n    if len(G[s]) == 1:\n        return fn(G[s][0])\n    return (fn(G[s][0]), fn(G[s][1]))</code></pre>"
    },
    {
     "id": "x26-10",
     "number": 10,
     "title": "Complexité de fn",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Construire une famille de graphes montrant que le pire cas de fn est au moins exponentiel en nombre de sommets.</p>",
     "section": "II · Unification",
     "context": "<p>A5 : degré sortant ≤ 2. Un sommet est libre, lié ou interne selon que son degré vaut 0, 1 ou 2. La forme normale est définie par la fonction ci-dessous.</p><pre class=\"given\"><code>G = {&#x27;a&#x27;:[&#x27;c&#x27;,&#x27;d&#x27;], &#x27;b&#x27;:[&#x27;d&#x27;,&#x27;c&#x27;], &#x27;c&#x27;:[&#x27;X&#x27;,&#x27;Y&#x27;],\n     &#x27;d&#x27;:[&#x27;Y&#x27;,&#x27;X&#x27;], &#x27;e&#x27;:[&#x27;W&#x27;,&#x27;Z&#x27;], &#x27;W&#x27;:[&#x27;Z&#x27;],\n     &#x27;X&#x27;:[], &#x27;Y&#x27;:[], &#x27;Z&#x27;:[]}</code></pre><pre class=\"given\"><code>def fn(s):\n    if not G[s]:\n        return s\n    if len(G[s]) == 1:\n        return fn(G[s][0])\n    return (fn(G[s][0]), fn(G[s][1]))</code></pre>"
    },
    {
     "id": "x26-11",
     "number": 11,
     "title": "Forme normale efficace",
     "kind": "python",
     "signature": "def fn_efficace(s):\n    pass",
     "hints": [
      "Quels sommets sont recalculés ?",
      "Associer une valeur calculée à chaque sommet.",
      "Utiliser un dictionnaire local à un appel de la fonction."
     ],
     "check": "Comparer avec le PDF : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": true,
     "statement": "<p>Calculer la même forme normale que fn(s), en temps linéaire en nombre de sommets.</p>",
     "section": "II · Unification",
     "context": "<p>A5 : degré sortant ≤ 2. Un sommet est libre, lié ou interne selon que son degré vaut 0, 1 ou 2. La forme normale est définie par la fonction ci-dessous.</p><pre class=\"given\"><code>G = {&#x27;a&#x27;:[&#x27;c&#x27;,&#x27;d&#x27;], &#x27;b&#x27;:[&#x27;d&#x27;,&#x27;c&#x27;], &#x27;c&#x27;:[&#x27;X&#x27;,&#x27;Y&#x27;],\n     &#x27;d&#x27;:[&#x27;Y&#x27;,&#x27;X&#x27;], &#x27;e&#x27;:[&#x27;W&#x27;,&#x27;Z&#x27;], &#x27;W&#x27;:[&#x27;Z&#x27;],\n     &#x27;X&#x27;:[], &#x27;Y&#x27;:[], &#x27;Z&#x27;:[]}</code></pre><pre class=\"given\"><code>def fn(s):\n    if not G[s]:\n        return s\n    if len(G[s]) == 1:\n        return fn(G[s][0])\n    return (fn(G[s][0]), fn(G[s][1]))</code></pre>"
    },
    {
     "id": "x26-12",
     "number": 12,
     "title": "Nombre de chemins",
     "kind": "python",
     "signature": "def taille(s):\n    pass",
     "hints": [
      "Que vaut le nombre pour un sommet libre ?",
      "Décomposer les chemins selon leur premier arc.",
      "Mémoriser les résultats des sommets déjà traités."
     ],
     "check": "Comparer avec le PDF : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": true,
     "statement": "<p>Calculer T(s), nombre de chemins de s à un sommet libre. Par convention un sommet libre contribue un chemin vide. Pour le graphe fourni T(a)=4, T(W)=1.</p>",
     "section": "II · Unification",
     "context": "<p>A5 : degré sortant ≤ 2. Un sommet est libre, lié ou interne selon que son degré vaut 0, 1 ou 2. La forme normale est définie par la fonction ci-dessous.</p><pre class=\"given\"><code>G = {&#x27;a&#x27;:[&#x27;c&#x27;,&#x27;d&#x27;], &#x27;b&#x27;:[&#x27;d&#x27;,&#x27;c&#x27;], &#x27;c&#x27;:[&#x27;X&#x27;,&#x27;Y&#x27;],\n     &#x27;d&#x27;:[&#x27;Y&#x27;,&#x27;X&#x27;], &#x27;e&#x27;:[&#x27;W&#x27;,&#x27;Z&#x27;], &#x27;W&#x27;:[&#x27;Z&#x27;],\n     &#x27;X&#x27;:[], &#x27;Y&#x27;:[], &#x27;Z&#x27;:[]}</code></pre><pre class=\"given\"><code>def fn(s):\n    if not G[s]:\n        return s\n    if len(G[s]) == 1:\n        return fn(G[s][0])\n    return (fn(G[s][0]), fn(G[s][1]))</code></pre>"
    },
    {
     "id": "x26-13",
     "number": 13,
     "title": "Absence de solution",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Une extension ajoute au plus un arc à chaque sommet initialement libre, sans créer de cycle. Résoudre un problème P signifie obtenir fn(s)=fn(t) pour chaque (s,t) de P. Prouver l’impossibilité de P={(c,X)} sur G.</p>",
     "section": "II · Unification",
     "context": "<p>A5 : degré sortant ≤ 2. Un sommet est libre, lié ou interne selon que son degré vaut 0, 1 ou 2. La forme normale est définie par la fonction ci-dessous.</p><pre class=\"given\"><code>G = {&#x27;a&#x27;:[&#x27;c&#x27;,&#x27;d&#x27;], &#x27;b&#x27;:[&#x27;d&#x27;,&#x27;c&#x27;], &#x27;c&#x27;:[&#x27;X&#x27;,&#x27;Y&#x27;],\n     &#x27;d&#x27;:[&#x27;Y&#x27;,&#x27;X&#x27;], &#x27;e&#x27;:[&#x27;W&#x27;,&#x27;Z&#x27;], &#x27;W&#x27;:[&#x27;Z&#x27;],\n     &#x27;X&#x27;:[], &#x27;Y&#x27;:[], &#x27;Z&#x27;:[]}</code></pre><pre class=\"given\"><code>def fn(s):\n    if not G[s]:\n        return s\n    if len(G[s]) == 1:\n        return fn(G[s][0])\n    return (fn(G[s][0]), fn(G[s][1]))</code></pre>"
    },
    {
     "id": "x26-14",
     "number": 14,
     "title": "Unification",
     "kind": "python",
     "signature": "def unif(P):\n    pass",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Vérifier la spécification, les cas limites et la complexité. Tests personnels uniquement pour cette question.",
     "auto": false,
     "statement": "<p>Compléter le cas manquant de unif(P), en utilisant lier(u,s). La fonction modifie G et renvoie un booléen indiquant si une extension solution existe. Les transformations admises sont : permutation des deux termes, remplacement d’un sommet lié par son successeur, décomposition de deux sommets internes, et liaison d’un sommet libre distinct à un sommet non lié.</p><pre class=\"given\"><code>def unif(P):\n    while P:\n        s, t = P.pop()\n        if len(G[s]) == 1:\n            P.append((G[s][0], t))\n        elif len(G[t]) == 1:\n            P.append((s, G[t][0]))\n        elif len(G[s]) == len(G[t]) == 2:\n            P.append((G[s][0], G[t][0]))\n            P.append((G[s][1], G[t][1]))\n        elif len(G[s]) == 0:\n            ...  # à compléter\n        else:\n            P.append((t, s))\n    return True</code></pre>",
     "section": "II · Unification",
     "context": "<p>A5 : degré sortant ≤ 2. Un sommet est libre, lié ou interne selon que son degré vaut 0, 1 ou 2. La forme normale est définie par la fonction ci-dessous.</p><pre class=\"given\"><code>G = {&#x27;a&#x27;:[&#x27;c&#x27;,&#x27;d&#x27;], &#x27;b&#x27;:[&#x27;d&#x27;,&#x27;c&#x27;], &#x27;c&#x27;:[&#x27;X&#x27;,&#x27;Y&#x27;],\n     &#x27;d&#x27;:[&#x27;Y&#x27;,&#x27;X&#x27;], &#x27;e&#x27;:[&#x27;W&#x27;,&#x27;Z&#x27;], &#x27;W&#x27;:[&#x27;Z&#x27;],\n     &#x27;X&#x27;:[], &#x27;Y&#x27;:[], &#x27;Z&#x27;:[]}</code></pre><pre class=\"given\"><code>def fn(s):\n    if not G[s]:\n        return s\n    if len(G[s]) == 1:\n        return fn(G[s][0])\n    return (fn(G[s][0]), fn(G[s][1]))</code></pre>"
    },
    {
     "id": "x26-15",
     "number": 15,
     "title": "Requête SQL : invariants",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Rédiger une requête SQL permettant de contrôler A3 et A4 à partir des deux tables.</p>",
     "section": "III · Représentation relationnelle",
     "context": "<p>A5 : degré sortant ≤ 2. Un sommet est libre, lié ou interne selon que son degré vaut 0, 1 ou 2. La forme normale est définie par la fonction ci-dessous.</p><pre class=\"given\"><code>G = {&#x27;a&#x27;:[&#x27;c&#x27;,&#x27;d&#x27;], &#x27;b&#x27;:[&#x27;d&#x27;,&#x27;c&#x27;], &#x27;c&#x27;:[&#x27;X&#x27;,&#x27;Y&#x27;],\n     &#x27;d&#x27;:[&#x27;Y&#x27;,&#x27;X&#x27;], &#x27;e&#x27;:[&#x27;W&#x27;,&#x27;Z&#x27;], &#x27;W&#x27;:[&#x27;Z&#x27;],\n     &#x27;X&#x27;:[], &#x27;Y&#x27;:[], &#x27;Z&#x27;:[]}</code></pre><pre class=\"given\"><code>def fn(s):\n    if not G[s]:\n        return s\n    if len(G[s]) == 1:\n        return fn(G[s][0])\n    return (fn(G[s][0]), fn(G[s][1]))</code></pre><div class=\"table-scroll\"><table class=\"data-table\"><tr><th>Table</th><th>Colonnes</th></tr><tr><td>sommets</td><td>id (PK), degré, sortie, époque</td></tr><tr><td>arcs</td><td>étiquette, source (FK), cible (FK)</td></tr></table></div><p>A3 et A4 : pour chaque arc s → t, époque[s] ≤ époque[t] ; si égalité des époques, sortie[s] ≥ sortie[t].</p>"
    },
    {
     "id": "x26-16",
     "number": 16,
     "title": "Requête SQL : formes normales",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Proposer une requête SQL qui retourne, si possible, deux sommets distincts ayant la même forme normale.</p>",
     "section": "III · Représentation relationnelle",
     "context": "<p>A5 : degré sortant ≤ 2. Un sommet est libre, lié ou interne selon que son degré vaut 0, 1 ou 2. La forme normale est définie par la fonction ci-dessous.</p><pre class=\"given\"><code>G = {&#x27;a&#x27;:[&#x27;c&#x27;,&#x27;d&#x27;], &#x27;b&#x27;:[&#x27;d&#x27;,&#x27;c&#x27;], &#x27;c&#x27;:[&#x27;X&#x27;,&#x27;Y&#x27;],\n     &#x27;d&#x27;:[&#x27;Y&#x27;,&#x27;X&#x27;], &#x27;e&#x27;:[&#x27;W&#x27;,&#x27;Z&#x27;], &#x27;W&#x27;:[&#x27;Z&#x27;],\n     &#x27;X&#x27;:[], &#x27;Y&#x27;:[], &#x27;Z&#x27;:[]}</code></pre><pre class=\"given\"><code>def fn(s):\n    if not G[s]:\n        return s\n    if len(G[s]) == 1:\n        return fn(G[s][0])\n    return (fn(G[s][0]), fn(G[s][1]))</code></pre><div class=\"table-scroll\"><table class=\"data-table\"><tr><th>Table</th><th>Colonnes</th></tr><tr><td>sommets</td><td>id (PK), degré, sortie, époque</td></tr><tr><td>arcs</td><td>étiquette, source (FK), cible (FK)</td></tr></table></div><p>A3 et A4 : pour chaque arc s → t, époque[s] ≤ époque[t] ; si égalité des époques, sortie[s] ≥ sortie[t].</p>"
    }
   ]
  },
  {
   "id": "x25",
   "concours": "X-ENS 2025",
   "title": "Jeu de Röckse",
   "category": "complet",
   "minutes": 120,
   "url": "https://www.doc-solus.fr/prepa/sci/adc/pdf/enonces.pdf/2025/MP_INFO_X_2_2025.enonce.pdf",
   "questions": [
    {
     "id": "x25-1",
     "number": 1,
     "title": "Poids du chemin",
     "kind": "python",
     "signature": "def poids(T, chemin):\n    pass",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec le PDF : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": true,
     "statement": "<p>Calculer le poids d’un chemin donné ; préciser la complexité.</p>",
     "section": "I · Sauts et chemins",
     "context": "<p>Plateau carré T de taille N : pénalités positives, gains négatifs. Départ (0,0), arrivée (N−1,N−1), objectif : minimiser la somme des valeurs des cases traversées, extrémités comprises. Un saut (di,dj) ajoute ces déplacements aux coordonnées. <code>sauts</code> contient les déplacements initiaux ; <code>bonus[(i,j)]</code> ajoute définitivement des sauts lorsqu’on atteint cette case. Les chemins sont des listes de couples. INFINI est une sentinelle supérieure aux coûts finis. Dans l’annale, seules les opérations usuelles explicitement autorisées sur listes et dictionnaires sont admises : len, indexation, affectation, append, concaténation, range, pop(0), appartenance, copie de liste et parcours. Justifier les complexités demandées.</p>"
    },
    {
     "id": "x25-2",
     "number": 2,
     "title": "Appliquer des sauts",
     "kind": "python",
     "signature": "def appliquer_sauts(i,j,sauts):\n    pass",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec le PDF : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": true,
     "statement": "<p>Appliquer dans l’ordre une liste de déplacements depuis (i,j), et retourner les coordonnées finales. On suppose le trajet dans la grille.</p>",
     "section": "I · Sauts et chemins",
     "context": "<p>Plateau carré T de taille N : pénalités positives, gains négatifs. Départ (0,0), arrivée (N−1,N−1), objectif : minimiser la somme des valeurs des cases traversées, extrémités comprises. Un saut (di,dj) ajoute ces déplacements aux coordonnées. <code>sauts</code> contient les déplacements initiaux ; <code>bonus[(i,j)]</code> ajoute définitivement des sauts lorsqu’on atteint cette case. Les chemins sont des listes de couples. INFINI est une sentinelle supérieure aux coûts finis. Dans l’annale, seules les opérations usuelles explicitement autorisées sur listes et dictionnaires sont admises : len, indexation, affectation, append, concaténation, range, pop(0), appartenance, copie de liste et parcours. Justifier les complexités demandées.</p>"
    },
    {
     "id": "x25-3",
     "number": 3,
     "title": "Validité des sauts",
     "kind": "python",
     "signature": "def sauts_corrects(sauts, bonus, chemin):\n    pass",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec le PDF : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": true,
     "statement": "<p>Vérifier que chaque déplacement du chemin appartient aux sauts autorisés au moment où il est joué. Les bonus sont cumulatifs. Retourner un booléen.</p>",
     "section": "I · Sauts et chemins",
     "context": "<p>Plateau carré T de taille N : pénalités positives, gains négatifs. Départ (0,0), arrivée (N−1,N−1), objectif : minimiser la somme des valeurs des cases traversées, extrémités comprises. Un saut (di,dj) ajoute ces déplacements aux coordonnées. <code>sauts</code> contient les déplacements initiaux ; <code>bonus[(i,j)]</code> ajoute définitivement des sauts lorsqu’on atteint cette case. Les chemins sont des listes de couples. INFINI est une sentinelle supérieure aux coûts finis. Dans l’annale, seules les opérations usuelles explicitement autorisées sur listes et dictionnaires sont admises : len, indexation, affectation, append, concaténation, range, pop(0), appartenance, copie de liste et parcours. Justifier les complexités demandées.</p>"
    },
    {
     "id": "x25-4",
     "number": 4,
     "title": "Sauts bien formés",
     "kind": "python",
     "signature": "def sauts_bien_formes(sauts,bonus):\n    pass",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Vérifier également la justification de complexité et les contraintes de l’énoncé.",
     "auto": true,
     "statement": "<p>Vérifier la positivité lexicographique de tous les sauts, initiaux et bonus : di &gt; 0 ou (di = 0 et dj &gt; 0).</p>",
     "section": "I · Sauts et chemins",
     "context": "<p>Plateau carré T de taille N : pénalités positives, gains négatifs. Départ (0,0), arrivée (N−1,N−1), objectif : minimiser la somme des valeurs des cases traversées, extrémités comprises. Un saut (di,dj) ajoute ces déplacements aux coordonnées. <code>sauts</code> contient les déplacements initiaux ; <code>bonus[(i,j)]</code> ajoute définitivement des sauts lorsqu’on atteint cette case. Les chemins sont des listes de couples. INFINI est une sentinelle supérieure aux coûts finis. Dans l’annale, seules les opérations usuelles explicitement autorisées sur listes et dictionnaires sont admises : len, indexation, affectation, append, concaténation, range, pop(0), appartenance, copie de liste et parcours. Justifier les complexités demandées.</p>"
    },
    {
     "id": "x25-5",
     "number": 5,
     "title": "Longueur maximale",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Déterminer la longueur maximale en sauts d’un trajet du départ à l’arrivée ; donner un ensemble de déplacements réalisant cette borne.</p>",
     "section": "II · Recherche exhaustive",
     "context": "<p>Plateau carré T de taille N : pénalités positives, gains négatifs. Départ (0,0), arrivée (N−1,N−1), objectif : minimiser la somme des valeurs des cases traversées, extrémités comprises. Un saut (di,dj) ajoute ces déplacements aux coordonnées. <code>sauts</code> contient les déplacements initiaux ; <code>bonus[(i,j)]</code> ajoute définitivement des sauts lorsqu’on atteint cette case. Les chemins sont des listes de couples. INFINI est une sentinelle supérieure aux coûts finis. Dans l’annale, seules les opérations usuelles explicitement autorisées sur listes et dictionnaires sont admises : len, indexation, affectation, append, concaténation, range, pop(0), appartenance, copie de liste et parcours. Justifier les complexités demandées.</p><p>Tous les sauts sont lexicographiquement positifs : di &gt; 0 ou di = 0 et dj &gt; 0. Horizon h = nombre maximal de sauts ; le chemin local peut finir avant l’arrivée.</p>"
    },
    {
     "id": "x25-6",
     "number": 6,
     "title": "Recherche exhaustive",
     "kind": "python",
     "signature": "def trouve_complet_rec(T,sauts,bonus,sauts_max,i,j):\n    pass\n\ndef trouve_complet(T,sauts,bonus,sauts_max):\n    pass",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Vérifier la spécification, les cas limites et la complexité. Tests personnels uniquement pour cette question.",
     "auto": false,
     "statement": "<p>Écrire la recherche exhaustive récursive depuis (i,j) avec au plus sauts_max déplacements, puis son appel depuis (0,0). Renvoyer (poids minimal, liste des sauts) ; analyser le coût.</p>",
     "section": "II · Recherche exhaustive",
     "context": "<p>Plateau carré T de taille N : pénalités positives, gains négatifs. Départ (0,0), arrivée (N−1,N−1), objectif : minimiser la somme des valeurs des cases traversées, extrémités comprises. Un saut (di,dj) ajoute ces déplacements aux coordonnées. <code>sauts</code> contient les déplacements initiaux ; <code>bonus[(i,j)]</code> ajoute définitivement des sauts lorsqu’on atteint cette case. Les chemins sont des listes de couples. INFINI est une sentinelle supérieure aux coûts finis. Dans l’annale, seules les opérations usuelles explicitement autorisées sur listes et dictionnaires sont admises : len, indexation, affectation, append, concaténation, range, pop(0), appartenance, copie de liste et parcours. Justifier les complexités demandées.</p><p>Tous les sauts sont lexicographiquement positifs : di &gt; 0 ou di = 0 et dj &gt; 0. Horizon h = nombre maximal de sauts ; le chemin local peut finir avant l’arrivée.</p>"
    },
    {
     "id": "x25-7",
     "number": 7,
     "title": "Mémoïsation",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Décrire une mémoïsation de la recherche précédente pour un horizon fixé. Donner une clé d’état suffisante et analyser la complexité.</p>",
     "section": "II · Recherche exhaustive",
     "context": "<p>Plateau carré T de taille N : pénalités positives, gains négatifs. Départ (0,0), arrivée (N−1,N−1), objectif : minimiser la somme des valeurs des cases traversées, extrémités comprises. Un saut (di,dj) ajoute ces déplacements aux coordonnées. <code>sauts</code> contient les déplacements initiaux ; <code>bonus[(i,j)]</code> ajoute définitivement des sauts lorsqu’on atteint cette case. Les chemins sont des listes de couples. INFINI est une sentinelle supérieure aux coûts finis. Dans l’annale, seules les opérations usuelles explicitement autorisées sur listes et dictionnaires sont admises : len, indexation, affectation, append, concaténation, range, pop(0), appartenance, copie de liste et parcours. Justifier les complexités demandées.</p><p>Tous les sauts sont lexicographiquement positifs : di &gt; 0 ou di = 0 et dj &gt; 0. Horizon h = nombre maximal de sauts ; le chemin local peut finir avant l’arrivée.</p>"
    },
    {
     "id": "x25-8",
     "number": 8,
     "title": "Recherche gloutonne : exemple",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Comparer les trajets gloutons pour k=2 puis k=3 à l’optimum sur la grille de l’annale. L’augmentation de k garantit-elle une amélioration ?</p><div class=\"table-scroll\"><table class=\"data-table\"><tr><th>i / j</th><th>0</th><th>1</th><th>2</th><th>3</th></tr><tr><td>0</td><td>2</td><td>-4</td><td>-6</td><td>0</td></tr><tr><td>1</td><td>1</td><td>-2</td><td>2</td><td>3</td></tr><tr><td>2</td><td>-2</td><td>2</td><td>-3</td><td>4</td></tr><tr><td>3</td><td>-1</td><td>4</td><td>-3</td><td>7</td></tr></table></div><p>Sauts : (0,1), (1,−1), (1,1) ; bonus en (1,2) : (1,0).</p>",
     "section": "III · Recherche gloutonne",
     "context": "<p>Plateau carré T de taille N : pénalités positives, gains négatifs. Départ (0,0), arrivée (N−1,N−1), objectif : minimiser la somme des valeurs des cases traversées, extrémités comprises. Un saut (di,dj) ajoute ces déplacements aux coordonnées. <code>sauts</code> contient les déplacements initiaux ; <code>bonus[(i,j)]</code> ajoute définitivement des sauts lorsqu’on atteint cette case. Les chemins sont des listes de couples. INFINI est une sentinelle supérieure aux coûts finis. Dans l’annale, seules les opérations usuelles explicitement autorisées sur listes et dictionnaires sont admises : len, indexation, affectation, append, concaténation, range, pop(0), appartenance, copie de liste et parcours. Justifier les complexités demandées.</p><p>À chaque étape, rechercher la meilleure suite locale de longueur au plus k, puis jouer cette suite et recommencer. En cas d’impossibilité, renvoyer (INFINI, []).</p>"
    },
    {
     "id": "x25-9",
     "number": 9,
     "title": "Recherche gloutonne",
     "kind": "python",
     "signature": "def trouve_glouton(T,sauts,bonus,k):\n    pass",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Vérifier la spécification, les cas limites et la complexité. Tests personnels uniquement pour cette question.",
     "auto": false,
     "statement": "<p>Implémenter la stratégie gloutonne avec horizon k. Renvoyer le coût et la liste des sauts, ou (INFINI,[]) si aucun progrès possible.</p>",
     "section": "III · Recherche gloutonne",
     "context": "<p>Plateau carré T de taille N : pénalités positives, gains négatifs. Départ (0,0), arrivée (N−1,N−1), objectif : minimiser la somme des valeurs des cases traversées, extrémités comprises. Un saut (di,dj) ajoute ces déplacements aux coordonnées. <code>sauts</code> contient les déplacements initiaux ; <code>bonus[(i,j)]</code> ajoute définitivement des sauts lorsqu’on atteint cette case. Les chemins sont des listes de couples. INFINI est une sentinelle supérieure aux coûts finis. Dans l’annale, seules les opérations usuelles explicitement autorisées sur listes et dictionnaires sont admises : len, indexation, affectation, append, concaténation, range, pop(0), appartenance, copie de liste et parcours. Justifier les complexités demandées.</p><p>À chaque étape, rechercher la meilleure suite locale de longueur au plus k, puis jouer cette suite et recommencer. En cas d’impossibilité, renvoyer (INFINI, []).</p>"
    },
    {
     "id": "x25-10",
     "number": 10,
     "title": "Encodage des bonus",
     "kind": "python",
     "signature": "def code_bonus(masque_bonus):\n    pass",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Vérifier également la justification de complexité et les contraintes de l’énoncé.",
     "auto": true,
     "statement": "<p>Convertir la liste de booléens en entier selon l’encodage indiqué.</p>",
     "section": "IV · Programmation dynamique",
     "context": "<p>Plateau carré T de taille N : pénalités positives, gains négatifs. Départ (0,0), arrivée (N−1,N−1), objectif : minimiser la somme des valeurs des cases traversées, extrémités comprises. Un saut (di,dj) ajoute ces déplacements aux coordonnées. <code>sauts</code> contient les déplacements initiaux ; <code>bonus[(i,j)]</code> ajoute définitivement des sauts lorsqu’on atteint cette case. Les chemins sont des listes de couples. INFINI est une sentinelle supérieure aux coûts finis. Dans l’annale, seules les opérations usuelles explicitement autorisées sur listes et dictionnaires sont admises : len, indexation, affectation, append, concaténation, range, pop(0), appartenance, copie de liste et parcours. Justifier les complexités demandées.</p><p>Un masque [b₀,…,bₙ₋₁] décrit les bonus déjà actifs ; b₀ est le bit de poids faible. <code>poids_opt[i][j][code]</code> est le coût optimal restant depuis (i,j), et <code>saut_opt[i][j][code]</code> mémorise le saut choisi et le nouveau code. Tous les sauts satisfont la positivité lexicographique.</p>"
    },
    {
     "id": "x25-11",
     "number": 11,
     "title": "Relation de récurrence",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Établir la récurrence de poids_opt pour une case ordinaire et une case bonus. Noter Γ les sauts initiaux et Δₖ les sauts du bonus k. Inclure les conditions au bord.</p>",
     "section": "IV · Programmation dynamique",
     "context": "<p>Plateau carré T de taille N : pénalités positives, gains négatifs. Départ (0,0), arrivée (N−1,N−1), objectif : minimiser la somme des valeurs des cases traversées, extrémités comprises. Un saut (di,dj) ajoute ces déplacements aux coordonnées. <code>sauts</code> contient les déplacements initiaux ; <code>bonus[(i,j)]</code> ajoute définitivement des sauts lorsqu’on atteint cette case. Les chemins sont des listes de couples. INFINI est une sentinelle supérieure aux coûts finis. Dans l’annale, seules les opérations usuelles explicitement autorisées sur listes et dictionnaires sont admises : len, indexation, affectation, append, concaténation, range, pop(0), appartenance, copie de liste et parcours. Justifier les complexités demandées.</p><p>Un masque [b₀,…,bₙ₋₁] décrit les bonus déjà actifs ; b₀ est le bit de poids faible. <code>poids_opt[i][j][code]</code> est le coût optimal restant depuis (i,j), et <code>saut_opt[i][j][code]</code> mémorise le saut choisi et le nouveau code. Tous les sauts satisfont la positivité lexicographique.</p>"
    },
    {
     "id": "x25-12",
     "number": 12,
     "title": "Combinaisons de bonus",
     "kind": "python",
     "signature": "def combinaisons_bonus(nb_bonus):\n    pass",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec le PDF : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": true,
     "statement": "<p>Énumérer tous les masques de bonus dans un ordre décroissant pour l’inclusion : commencer par tous actifs, puis obtenir les autres en désactivant un bonus, sans doublons.</p>",
     "section": "IV · Programmation dynamique",
     "context": "<p>Plateau carré T de taille N : pénalités positives, gains négatifs. Départ (0,0), arrivée (N−1,N−1), objectif : minimiser la somme des valeurs des cases traversées, extrémités comprises. Un saut (di,dj) ajoute ces déplacements aux coordonnées. <code>sauts</code> contient les déplacements initiaux ; <code>bonus[(i,j)]</code> ajoute définitivement des sauts lorsqu’on atteint cette case. Les chemins sont des listes de couples. INFINI est une sentinelle supérieure aux coûts finis. Dans l’annale, seules les opérations usuelles explicitement autorisées sur listes et dictionnaires sont admises : len, indexation, affectation, append, concaténation, range, pop(0), appartenance, copie de liste et parcours. Justifier les complexités demandées.</p><p>Un masque [b₀,…,bₙ₋₁] décrit les bonus déjà actifs ; b₀ est le bit de poids faible. <code>poids_opt[i][j][code]</code> est le coût optimal restant depuis (i,j), et <code>saut_opt[i][j][code]</code> mémorise le saut choisi et le nouveau code. Tous les sauts satisfont la positivité lexicographique.</p>"
    },
    {
     "id": "x25-13",
     "number": 13,
     "title": "Sauts possibles",
     "kind": "python",
     "signature": "def trouver_sauts_possibles(sauts, bonus_au_rang, masque_bonus):\n    pass",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec le PDF : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": true,
     "statement": "<p>À partir des sauts initiaux, de la liste des sauts de chaque bonus (bonus_au_rang[k]) et du masque, retourner la liste des déplacements autorisés.</p>",
     "section": "IV · Programmation dynamique",
     "context": "<p>Plateau carré T de taille N : pénalités positives, gains négatifs. Départ (0,0), arrivée (N−1,N−1), objectif : minimiser la somme des valeurs des cases traversées, extrémités comprises. Un saut (di,dj) ajoute ces déplacements aux coordonnées. <code>sauts</code> contient les déplacements initiaux ; <code>bonus[(i,j)]</code> ajoute définitivement des sauts lorsqu’on atteint cette case. Les chemins sont des listes de couples. INFINI est une sentinelle supérieure aux coûts finis. Dans l’annale, seules les opérations usuelles explicitement autorisées sur listes et dictionnaires sont admises : len, indexation, affectation, append, concaténation, range, pop(0), appartenance, copie de liste et parcours. Justifier les complexités demandées.</p><p>Un masque [b₀,…,bₙ₋₁] décrit les bonus déjà actifs ; b₀ est le bit de poids faible. <code>poids_opt[i][j][code]</code> est le coût optimal restant depuis (i,j), et <code>saut_opt[i][j][code]</code> mémorise le saut choisi et le nouveau code. Tous les sauts satisfont la positivité lexicographique.</p>"
    },
    {
     "id": "x25-14",
     "number": 14,
     "title": "Calcul des tableaux dynamiques",
     "kind": "python",
     "signature": "def trouve_dynamique(T,sauts,bonus):\n    pass",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Vérifier la spécification, les cas limites et la complexité. Tests personnels uniquement pour cette question.",
     "auto": false,
     "statement": "<p>Implémenter le remplissage des deux tableaux en respectant les dépendances entre états. Justifier la complexité. <strong>Adaptation :</strong> écrire la fonction entière plutôt que compléter les sept trous du sujet ; le retour est le couple de tableaux (comme dans le code original, malgré l’incohérence de son texte).</p><p>Les auxiliaires admis : ranger_bonus(bonus) → (bonus_au_rang, rang_du_bonus) ; ajouter_bonus(bonus,rang_du_bonus,i,j,bonus_actifs,code_bonus_actifs) → code après activation. Pour chaque état, le saut mémorisé est un triplet (di,dj,nouveau_code), (0,0,0) signale l’absence de saut.</p>",
     "section": "IV · Programmation dynamique",
     "context": "<p>Plateau carré T de taille N : pénalités positives, gains négatifs. Départ (0,0), arrivée (N−1,N−1), objectif : minimiser la somme des valeurs des cases traversées, extrémités comprises. Un saut (di,dj) ajoute ces déplacements aux coordonnées. <code>sauts</code> contient les déplacements initiaux ; <code>bonus[(i,j)]</code> ajoute définitivement des sauts lorsqu’on atteint cette case. Les chemins sont des listes de couples. INFINI est une sentinelle supérieure aux coûts finis. Dans l’annale, seules les opérations usuelles explicitement autorisées sur listes et dictionnaires sont admises : len, indexation, affectation, append, concaténation, range, pop(0), appartenance, copie de liste et parcours. Justifier les complexités demandées.</p><p>Un masque [b₀,…,bₙ₋₁] décrit les bonus déjà actifs ; b₀ est le bit de poids faible. <code>poids_opt[i][j][code]</code> est le coût optimal restant depuis (i,j), et <code>saut_opt[i][j][code]</code> mémorise le saut choisi et le nouveau code. Tous les sauts satisfont la positivité lexicographique.</p>"
    },
    {
     "id": "x25-15",
     "number": 15,
     "title": "Reconstruction du chemin",
     "kind": "python",
     "signature": "def solution_dynamique(saut_opt,N):\n    pass",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Vérifier la spécification, les cas limites et la complexité. Tests personnels uniquement pour cette question.",
     "auto": false,
     "statement": "<p>À partir du tableau saut_opt et de N, restituer un chemin optimal sous forme de liste de coordonnées. Renvoyer [] si l’arrivée est inaccessible.</p>",
     "section": "IV · Programmation dynamique",
     "context": "<p>Plateau carré T de taille N : pénalités positives, gains négatifs. Départ (0,0), arrivée (N−1,N−1), objectif : minimiser la somme des valeurs des cases traversées, extrémités comprises. Un saut (di,dj) ajoute ces déplacements aux coordonnées. <code>sauts</code> contient les déplacements initiaux ; <code>bonus[(i,j)]</code> ajoute définitivement des sauts lorsqu’on atteint cette case. Les chemins sont des listes de couples. INFINI est une sentinelle supérieure aux coûts finis. Dans l’annale, seules les opérations usuelles explicitement autorisées sur listes et dictionnaires sont admises : len, indexation, affectation, append, concaténation, range, pop(0), appartenance, copie de liste et parcours. Justifier les complexités demandées.</p><p>Un masque [b₀,…,bₙ₋₁] décrit les bonus déjà actifs ; b₀ est le bit de poids faible. <code>poids_opt[i][j][code]</code> est le coût optimal restant depuis (i,j), et <code>saut_opt[i][j][code]</code> mémorise le saut choisi et le nouveau code. Tous les sauts satisfont la positivité lexicographique.</p>"
    }
   ]
  },
  {
   "id": "x24",
   "concours": "X-ENS 2024",
   "title": "Logimage",
   "category": "complet",
   "minutes": 120,
   "url": "https://www.doc-solus.fr/prepa/sci/adc/pdf/enonces.pdf/2024/PSI_INFO_X_1_2024.enonce.pdf",
   "questions": [
    {
     "id": "x24-1",
     "number": 1,
     "title": "Nombre de cases noires",
     "kind": "python",
     "signature": "def cases_noires(cle_l):\n    pass",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Vérifier également la justification de complexité et les contraintes de l’énoncé.",
     "auto": true,
     "statement": "<p>Compter les cases noires imposées par l’ensemble des clés de lignes. Donner la complexité.</p>",
     "section": "I · Vérification",
     "context": "<p>Une clé [a,b,…] décrit les longueurs des blocs noirs successifs, séparés par au moins une case blanche. <code>cle_l</code>, <code>cle_c</code> : listes de clés par ligne et colonne. <code>sol[i][j]</code> vaut 0 (blanc) ou 1 (noir) ; dans une grille partielle <code>sol_p</code>, −1 signifie inconnu. Dimensions globales nl et nc.</p><p>Exemple illustratif : clé [2,1] sur six cases.</p><div class=\"grid-example\" style=\"--cols:6\"><span class=\"white\"></span><span class=\"black\"></span><span class=\"black\"></span><span class=\"white\"></span><span class=\"black\"></span><span class=\"white\"></span></div><p>Fonctions admises : init_sol(nl,nc,v) crée une grille uniforme ; copy_sol(sol) copie toutes les cases.</p>"
    },
    {
     "id": "x24-2",
     "number": 2,
     "title": "Compatibilité des clés",
     "kind": "python",
     "signature": "def compatibles(cle_l,cle_c):\n    pass",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Vérifier également la justification de complexité et les contraintes de l’énoncé.",
     "auto": true,
     "statement": "<p>Retourner True si les clés de lignes et de colonnes imposent le même total de cases noires.</p>",
     "section": "I · Vérification",
     "context": "<p>Une clé [a,b,…] décrit les longueurs des blocs noirs successifs, séparés par au moins une case blanche. <code>cle_l</code>, <code>cle_c</code> : listes de clés par ligne et colonne. <code>sol[i][j]</code> vaut 0 (blanc) ou 1 (noir) ; dans une grille partielle <code>sol_p</code>, −1 signifie inconnu. Dimensions globales nl et nc.</p><p>Exemple illustratif : clé [2,1] sur six cases.</p><div class=\"grid-example\" style=\"--cols:6\"><span class=\"white\"></span><span class=\"black\"></span><span class=\"black\"></span><span class=\"white\"></span><span class=\"black\"></span><span class=\"white\"></span></div><p>Fonctions admises : init_sol(nl,nc,v) crée une grille uniforme ; copy_sol(sol) copie toutes les cases.</p>"
    },
    {
     "id": "x24-3",
     "number": 3,
     "title": "Taille minimale",
     "kind": "python",
     "signature": "def taille_minimale(cles):\n    pass",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec le PDF : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": true,
     "statement": "<p>Pour une clé non vide, calculer la largeur minimale nécessaire à ses blocs.</p>",
     "section": "I · Vérification",
     "context": "<p>Une clé [a,b,…] décrit les longueurs des blocs noirs successifs, séparés par au moins une case blanche. <code>cle_l</code>, <code>cle_c</code> : listes de clés par ligne et colonne. <code>sol[i][j]</code> vaut 0 (blanc) ou 1 (noir) ; dans une grille partielle <code>sol_p</code>, −1 signifie inconnu. Dimensions globales nl et nc.</p><p>Exemple illustratif : clé [2,1] sur six cases.</p><div class=\"grid-example\" style=\"--cols:6\"><span class=\"white\"></span><span class=\"black\"></span><span class=\"black\"></span><span class=\"white\"></span><span class=\"black\"></span><span class=\"white\"></span></div><p>Fonctions admises : init_sol(nl,nc,v) crée une grille uniforme ; copy_sol(sol) copie toutes les cases.</p>"
    },
    {
     "id": "x24-4",
     "number": 4,
     "title": "Contre-exemples de vérification",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Sur une grille d’une seule ligne, nc≤5, produire deux exemples distincts faisant échouer le test de bloc et un exemple où la fonction donne une réponse incorrecte. Proposer une correction.</p><pre class=\"given\"><code>def verif_ligne(sol, cle_l, i):\n    i_bloc = taille = 0\n    for j in range(nc):\n        couleur_case = sol[i][j]\n        if couleur_case == 1:\n            taille += 1\n        if taille &gt; 0 and (couleur_case == 0 or j+1 == nc):\n            if i_bloc &lt; len(cle_l[i]) and taille == cle_l[i][i_bloc]:\n                taille = 0\n                i_bloc += 1\n            else:\n                return False\n    return True</code></pre>",
     "section": "I · Vérification",
     "context": "<p>Une clé [a,b,…] décrit les longueurs des blocs noirs successifs, séparés par au moins une case blanche. <code>cle_l</code>, <code>cle_c</code> : listes de clés par ligne et colonne. <code>sol[i][j]</code> vaut 0 (blanc) ou 1 (noir) ; dans une grille partielle <code>sol_p</code>, −1 signifie inconnu. Dimensions globales nl et nc.</p><p>Exemple illustratif : clé [2,1] sur six cases.</p><div class=\"grid-example\" style=\"--cols:6\"><span class=\"white\"></span><span class=\"black\"></span><span class=\"black\"></span><span class=\"white\"></span><span class=\"black\"></span><span class=\"white\"></span></div><p>Fonctions admises : init_sol(nl,nc,v) crée une grille uniforme ; copy_sol(sol) copie toutes les cases.</p>"
    },
    {
     "id": "x24-5",
     "number": 5,
     "title": "Indices de la grille",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Les n premières cases sont déterminées : k lignes complètes et ℓ cases de la ligne suivante. Exprimer k et ℓ en fonction de n et nc.</p>",
     "section": "II · Résolution systématique",
     "context": "<p>Une clé [a,b,…] décrit les longueurs des blocs noirs successifs, séparés par au moins une case blanche. <code>cle_l</code>, <code>cle_c</code> : listes de clés par ligne et colonne. <code>sol[i][j]</code> vaut 0 (blanc) ou 1 (noir) ; dans une grille partielle <code>sol_p</code>, −1 signifie inconnu. Dimensions globales nl et nc.</p><p>Exemple illustratif : clé [2,1] sur six cases.</p><div class=\"grid-example\" style=\"--cols:6\"><span class=\"white\"></span><span class=\"black\"></span><span class=\"black\"></span><span class=\"white\"></span><span class=\"black\"></span><span class=\"white\"></span></div><p>Fonctions admises : init_sol(nl,nc,v) crée une grille uniforme ; copy_sol(sol) copie toutes les cases.</p><p>verif(sol_p,cle_l,cle_c) teste la validité complète en O(nl × nc). Parcours des cases ligne par ligne, de gauche à droite.</p>"
    },
    {
     "id": "x24-6",
     "number": 6,
     "title": "Énumération des solutions",
     "kind": "python",
     "signature": "def liste_solutions(cle_l,cle_c):\n    pass",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Vérifier la spécification, les cas limites et la complexité. Tests personnels uniquement pour cette question.",
     "auto": false,
     "statement": "<p>Énumérer toutes les grilles valides avec une fonction récursive auxiliaire liste_solutions_aux(n,sol_p,liste) qui ajoute les solutions compatibles avec les n cases fixées. Justifier la complexité.</p>",
     "section": "II · Résolution systématique",
     "context": "<p>Une clé [a,b,…] décrit les longueurs des blocs noirs successifs, séparés par au moins une case blanche. <code>cle_l</code>, <code>cle_c</code> : listes de clés par ligne et colonne. <code>sol[i][j]</code> vaut 0 (blanc) ou 1 (noir) ; dans une grille partielle <code>sol_p</code>, −1 signifie inconnu. Dimensions globales nl et nc.</p><p>Exemple illustratif : clé [2,1] sur six cases.</p><div class=\"grid-example\" style=\"--cols:6\"><span class=\"white\"></span><span class=\"black\"></span><span class=\"black\"></span><span class=\"white\"></span><span class=\"black\"></span><span class=\"white\"></span></div><p>Fonctions admises : init_sol(nl,nc,v) crée une grille uniforme ; copy_sol(sol) copie toutes les cases.</p><p>verif(sol_p,cle_l,cle_c) teste la validité complète en O(nl × nc). Parcours des cases ligne par ligne, de gauche à droite.</p>"
    },
    {
     "id": "x24-7",
     "number": 7,
     "title": "Élagage",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Modifier l’exploration précédente pour couper une branche dès qu’une ligne ou colonne contient trop de cases noires.</p>",
     "section": "II · Résolution systématique",
     "context": "<p>Une clé [a,b,…] décrit les longueurs des blocs noirs successifs, séparés par au moins une case blanche. <code>cle_l</code>, <code>cle_c</code> : listes de clés par ligne et colonne. <code>sol[i][j]</code> vaut 0 (blanc) ou 1 (noir) ; dans une grille partielle <code>sol_p</code>, −1 signifie inconnu. Dimensions globales nl et nc.</p><p>Exemple illustratif : clé [2,1] sur six cases.</p><div class=\"grid-example\" style=\"--cols:6\"><span class=\"white\"></span><span class=\"black\"></span><span class=\"black\"></span><span class=\"white\"></span><span class=\"black\"></span><span class=\"white\"></span></div><p>Fonctions admises : init_sol(nl,nc,v) crée une grille uniforme ; copy_sol(sol) copie toutes les cases.</p><p>verif(sol_p,cle_l,cle_c) teste la validité complète en O(nl × nc). Parcours des cases ligne par ligne, de gauche à droite.</p>"
    },
    {
     "id": "x24-8",
     "number": 8,
     "title": "Conflits de placement",
     "kind": "python",
     "signature": "def conflit(c,s):\n    pass",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Vérifier la spécification, les cas limites et la complexité. Tests personnels uniquement pour cette question.",
     "auto": false,
     "statement": "<p>Renvoyer le plus petit indice de case en conflit avec le bloc commençant en c, ou nc si aucun. On suppose c+s≤nc. Coût O(s).</p>",
     "section": "III · Placement d’un bloc",
     "context": "<p>Une clé [a,b,…] décrit les longueurs des blocs noirs successifs, séparés par au moins une case blanche. <code>cle_l</code>, <code>cle_c</code> : listes de clés par ligne et colonne. <code>sol[i][j]</code> vaut 0 (blanc) ou 1 (noir) ; dans une grille partielle <code>sol_p</code>, −1 signifie inconnu. Dimensions globales nl et nc.</p><p>Exemple illustratif : clé [2,1] sur six cases.</p><div class=\"grid-example\" style=\"--cols:6\"><span class=\"white\"></span><span class=\"black\"></span><span class=\"black\"></span><span class=\"white\"></span><span class=\"black\"></span><span class=\"white\"></span></div><p>Fonctions admises : init_sol(nl,nc,v) crée une grille uniforme ; copy_sol(sol) copie toutes les cases.</p><p>Sur la ligne globale i_ligne, placer un bloc de taille s à partir de c. Conflits : case noire juste avant/après, case blanche à l’intérieur. Exemple : c=3, s=3 dans la ligne suivante.</p><div class=\"grid-example\" style=\"--cols:10\"><span class=\"unknown\">?</span><span class=\"unknown\">?</span><span class=\"white\"></span><span class=\"unknown\">?</span><span class=\"black\"></span><span class=\"unknown\">?</span><span class=\"unknown\">?</span><span class=\"unknown\">?</span><span class=\"unknown\">?</span><span class=\"unknown\">?</span></div>"
    },
    {
     "id": "x24-9",
     "number": 9,
     "title": "Placement d’un bloc",
     "kind": "python",
     "signature": "def prochain(c,s):\n    pass",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Vérifier la spécification, les cas limites et la complexité. Tests personnels uniquement pour cette question.",
     "auto": false,
     "statement": "<p>Trouver le premier départ valide ≥ c pour un bloc de taille s, ou −1. Coût O(nc) à justifier.</p>",
     "section": "III · Placement d’un bloc",
     "context": "<p>Une clé [a,b,…] décrit les longueurs des blocs noirs successifs, séparés par au moins une case blanche. <code>cle_l</code>, <code>cle_c</code> : listes de clés par ligne et colonne. <code>sol[i][j]</code> vaut 0 (blanc) ou 1 (noir) ; dans une grille partielle <code>sol_p</code>, −1 signifie inconnu. Dimensions globales nl et nc.</p><p>Exemple illustratif : clé [2,1] sur six cases.</p><div class=\"grid-example\" style=\"--cols:6\"><span class=\"white\"></span><span class=\"black\"></span><span class=\"black\"></span><span class=\"white\"></span><span class=\"black\"></span><span class=\"white\"></span></div><p>Fonctions admises : init_sol(nl,nc,v) crée une grille uniforme ; copy_sol(sol) copie toutes les cases.</p><p>Sur la ligne globale i_ligne, placer un bloc de taille s à partir de c. Conflits : case noire juste avant/après, case blanche à l’intérieur. Exemple : c=3, s=3 dans la ligne suivante.</p><div class=\"grid-example\" style=\"--cols:10\"><span class=\"unknown\">?</span><span class=\"unknown\">?</span><span class=\"white\"></span><span class=\"unknown\">?</span><span class=\"black\"></span><span class=\"unknown\">?</span><span class=\"unknown\">?</span><span class=\"unknown\">?</span><span class=\"unknown\">?</span><span class=\"unknown\">?</span></div>"
    },
    {
     "id": "x24-10",
     "number": 10,
     "title": "Calcul de matrice",
     "kind": "python",
     "signature": "def calcul_matrice(M):\n    pass",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Vérifier la spécification, les cas limites et la complexité. Tests personnels uniquement pour cette question.",
     "auto": false,
     "statement": "<p>Compléter M par programmation dynamique, sa première colonne étant déjà calculée. Justifier O(nc²).</p>",
     "section": "IV · Placement de tous les blocs",
     "context": "<p>Une clé [a,b,…] décrit les longueurs des blocs noirs successifs, séparés par au moins une case blanche. <code>cle_l</code>, <code>cle_c</code> : listes de clés par ligne et colonne. <code>sol[i][j]</code> vaut 0 (blanc) ou 1 (noir) ; dans une grille partielle <code>sol_p</code>, −1 signifie inconnu. Dimensions globales nl et nc.</p><p>Exemple illustratif : clé [2,1] sur six cases.</p><div class=\"grid-example\" style=\"--cols:6\"><span class=\"white\"></span><span class=\"black\"></span><span class=\"black\"></span><span class=\"white\"></span><span class=\"black\"></span><span class=\"white\"></span></div><p>Fonctions admises : init_sol(nl,nc,v) crée une grille uniforme ; copy_sol(sol) copie toutes les cases.</p><p>B = len(cle_l[i_ligne]). M[c][b] est le premier départ possible du bloc b lorsque les blocs 0…b occupent les cases 0…c en couvrant toutes les cases noires déjà fixées. −1 si impossible. Pour b&gt;0 et s=cle_l[i_ligne][b] : conserver M[c−1][b] si valide et case c non noire ; sinon essayer le départ c−s+1 si conflit(c−s+1,s)&gt;c et M[c−s−1][b−1]≥0, en respectant les bornes ; sinon −1.</p>"
    },
    {
     "id": "x24-11",
     "number": 11,
     "title": "Premier bloc",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Soit p la première case noire de la ligne (−1 si aucune). Expliquer son effet sur M[c][0] et adapter la récurrence au premier bloc.</p>",
     "section": "IV · Placement de tous les blocs",
     "context": "<p>Une clé [a,b,…] décrit les longueurs des blocs noirs successifs, séparés par au moins une case blanche. <code>cle_l</code>, <code>cle_c</code> : listes de clés par ligne et colonne. <code>sol[i][j]</code> vaut 0 (blanc) ou 1 (noir) ; dans une grille partielle <code>sol_p</code>, −1 signifie inconnu. Dimensions globales nl et nc.</p><p>Exemple illustratif : clé [2,1] sur six cases.</p><div class=\"grid-example\" style=\"--cols:6\"><span class=\"white\"></span><span class=\"black\"></span><span class=\"black\"></span><span class=\"white\"></span><span class=\"black\"></span><span class=\"white\"></span></div><p>Fonctions admises : init_sol(nl,nc,v) crée une grille uniforme ; copy_sol(sol) copie toutes les cases.</p><p>B = len(cle_l[i_ligne]). M[c][b] est le premier départ possible du bloc b lorsque les blocs 0…b occupent les cases 0…c en couvrant toutes les cases noires déjà fixées. −1 si impossible. Pour b&gt;0 et s=cle_l[i_ligne][b] : conserver M[c−1][b] si valide et case c non noire ; sinon essayer le départ c−s+1 si conflit(c−s+1,s)&gt;c et M[c−s−1][b−1]≥0, en respectant les bornes ; sinon −1.</p>"
    },
    {
     "id": "x24-12",
     "number": 12,
     "title": "Premières positions",
     "kind": "python",
     "signature": "def premiere_case(M):\n    pass",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Vérifier la spécification, les cas limites et la complexité. Tests personnels uniquement pour cette question.",
     "auto": false,
     "statement": "<p>À partir de M, retourner les premiers départs possibles de chaque bloc dans la ligne entière, ou [] si aucune solution. La remontée peut commencer par le dernier bloc.</p>",
     "section": "IV · Placement de tous les blocs",
     "context": "<p>Une clé [a,b,…] décrit les longueurs des blocs noirs successifs, séparés par au moins une case blanche. <code>cle_l</code>, <code>cle_c</code> : listes de clés par ligne et colonne. <code>sol[i][j]</code> vaut 0 (blanc) ou 1 (noir) ; dans une grille partielle <code>sol_p</code>, −1 signifie inconnu. Dimensions globales nl et nc.</p><p>Exemple illustratif : clé [2,1] sur six cases.</p><div class=\"grid-example\" style=\"--cols:6\"><span class=\"white\"></span><span class=\"black\"></span><span class=\"black\"></span><span class=\"white\"></span><span class=\"black\"></span><span class=\"white\"></span></div><p>Fonctions admises : init_sol(nl,nc,v) crée une grille uniforme ; copy_sol(sol) copie toutes les cases.</p><p>B = len(cle_l[i_ligne]). M[c][b] est le premier départ possible du bloc b lorsque les blocs 0…b occupent les cases 0…c en couvrant toutes les cases noires déjà fixées. −1 si impossible. Pour b&gt;0 et s=cle_l[i_ligne][b] : conserver M[c−1][b] si valide et case c non noire ; sinon essayer le départ c−s+1 si conflit(c−s+1,s)&gt;c et M[c−s−1][b−1]≥0, en respectant les bornes ; sinon −1.</p>"
    },
    {
     "id": "x24-13",
     "number": 13,
     "title": "Cases noires certaines",
     "kind": "python",
     "signature": "def remplissage(liste_pp,liste_dp):\n    pass",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Vérifier la spécification, les cas limites et la complexité. Tests personnels uniquement pour cette question.",
     "auto": false,
     "statement": "<p>Avec liste_pp et liste_dp (premiers et derniers départs possibles de chaque bloc), noircir les cases nécessairement couvertes par un bloc. Les listes sont non vides et une solution existe.</p>",
     "section": "IV · Placement de tous les blocs",
     "context": "<p>Une clé [a,b,…] décrit les longueurs des blocs noirs successifs, séparés par au moins une case blanche. <code>cle_l</code>, <code>cle_c</code> : listes de clés par ligne et colonne. <code>sol[i][j]</code> vaut 0 (blanc) ou 1 (noir) ; dans une grille partielle <code>sol_p</code>, −1 signifie inconnu. Dimensions globales nl et nc.</p><p>Exemple illustratif : clé [2,1] sur six cases.</p><div class=\"grid-example\" style=\"--cols:6\"><span class=\"white\"></span><span class=\"black\"></span><span class=\"black\"></span><span class=\"white\"></span><span class=\"black\"></span><span class=\"white\"></span></div><p>Fonctions admises : init_sol(nl,nc,v) crée une grille uniforme ; copy_sol(sol) copie toutes les cases.</p><p>B = len(cle_l[i_ligne]). M[c][b] est le premier départ possible du bloc b lorsque les blocs 0…b occupent les cases 0…c en couvrant toutes les cases noires déjà fixées. −1 si impossible. Pour b&gt;0 et s=cle_l[i_ligne][b] : conserver M[c−1][b] si valide et case c non noire ; sinon essayer le départ c−s+1 si conflit(c−s+1,s)&gt;c et M[c−s−1][b−1]≥0, en respectant les bornes ; sinon −1.</p>"
    },
    {
     "id": "x24-14",
     "number": 14,
     "title": "Cases blanches certaines",
     "kind": "python",
     "signature": "def cases_blanches(liste_pp,liste_dp):\n    pass",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Vérifier la spécification, les cas limites et la complexité. Tests personnels uniquement pour cette question.",
     "auto": false,
     "statement": "<p>Blanchir les cases ne pouvant appartenir à aucun bloc : comparer la taille maximale permise par les cases blanches voisines à la taille minimale des blocs dont l’intervalle de placement peut couvrir la case. Mêmes hypothèses que Q13.</p>",
     "section": "IV · Placement de tous les blocs",
     "context": "<p>Une clé [a,b,…] décrit les longueurs des blocs noirs successifs, séparés par au moins une case blanche. <code>cle_l</code>, <code>cle_c</code> : listes de clés par ligne et colonne. <code>sol[i][j]</code> vaut 0 (blanc) ou 1 (noir) ; dans une grille partielle <code>sol_p</code>, −1 signifie inconnu. Dimensions globales nl et nc.</p><p>Exemple illustratif : clé [2,1] sur six cases.</p><div class=\"grid-example\" style=\"--cols:6\"><span class=\"white\"></span><span class=\"black\"></span><span class=\"black\"></span><span class=\"white\"></span><span class=\"black\"></span><span class=\"white\"></span></div><p>Fonctions admises : init_sol(nl,nc,v) crée une grille uniforme ; copy_sol(sol) copie toutes les cases.</p><p>B = len(cle_l[i_ligne]). M[c][b] est le premier départ possible du bloc b lorsque les blocs 0…b occupent les cases 0…c en couvrant toutes les cases noires déjà fixées. −1 si impossible. Pour b&gt;0 et s=cle_l[i_ligne][b] : conserver M[c−1][b] si valide et case c non noire ; sinon essayer le départ c−s+1 si conflit(c−s+1,s)&gt;c et M[c−s−1][b−1]≥0, en respectant les bornes ; sinon −1.</p>"
    }
   ]
  },
  {
   "id": "m25",
   "concours": "Mines-Ponts 2025",
   "title": "Sac à dos",
   "category": "dp",
   "minutes": 30,
   "url": "https://sti.eduscol.education.fr/concours_examens/concours-cpge-2025-mines-ponts-epreuve-dinformatique-filieres-mp-pc-psi-autour-du",
   "questions": [
    {
     "id": "m25-12",
     "number": 12,
     "title": "Tableau de profits",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les dimensions.",
      "Faire une ligne par objet.",
      "Comparer les deux choix autorisés."
     ],
     "check": "Vérifier les quatre lignes du tableau et interpréter la dernière case.",
     "auto": false,
     "statement": "<p>Donner T après initialisation, puis chacune des trois lignes produites par la boucle extérieure. Indiquer le résultat retourné et son sens.</p>",
     "section": "5 · Résolution exacte par programmation dynamique",
     "context": "<p>Objet i : (ressource rᵢ, profit pᵢ). Choisir xᵢ ∈ {0,1} pour maximiser Σpᵢxᵢ sous Σrᵢxᵢ ≤ b. T[k][r] : meilleur profit avec les k premiers objets et capacité r.</p><div class=\"table-scroll\"><table class=\"data-table\"><tr><th>Objet i</th><th>Ressource</th><th>Profit</th></tr><tr><td>0</td><td>2</td><td>3</td></tr><tr><td>1</td><td>1</td><td>4</td></tr><tr><td>2</td><td>4</td><td>4</td></tr></table></div><p>Capacité b=5. Algorithme fourni, réécrit sans numéros de ligne :</p><pre class=\"given\"><code>def KPprogDynamique(obj,b):\n    n = len(obj)\n    T = [[0]*(b+1) for _ in range(n+1)]\n    for i in range(n):\n        poids, profit = obj[i]\n        for r in range(b+1):\n            T[i+1][r] = T[i][r]\n            if poids &lt;= r:\n                T[i+1][r] = max(T[i][r], profit + T[i][r-poids])\n    return T[n][b]</code></pre>"
    },
    {
     "id": "m25-13",
     "number": 13,
     "title": "Complexité temporelle",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Compter les boucles.",
      "Distinguer n et b.",
      "Distinguer valeur numérique de b et taille de son encodage."
     ],
     "check": "Justifier le coût par case et le nombre de cases. Préciser le caractère pseudo-polynomial.",
     "auto": false,
     "statement": "<p>Justifier la complexité temporelle asymptotique de KPprogDynamique en fonction de n et b.</p>",
     "section": "5 · Résolution exacte par programmation dynamique",
     "context": "<p>Objet i : (ressource rᵢ, profit pᵢ). Choisir xᵢ ∈ {0,1} pour maximiser Σpᵢxᵢ sous Σrᵢxᵢ ≤ b. T[k][r] : meilleur profit avec les k premiers objets et capacité r.</p><div class=\"table-scroll\"><table class=\"data-table\"><tr><th>Objet i</th><th>Ressource</th><th>Profit</th></tr><tr><td>0</td><td>2</td><td>3</td></tr><tr><td>1</td><td>1</td><td>4</td></tr><tr><td>2</td><td>4</td><td>4</td></tr></table></div><p>Capacité b=5. Algorithme fourni, réécrit sans numéros de ligne :</p><pre class=\"given\"><code>def KPprogDynamique(obj,b):\n    n = len(obj)\n    T = [[0]*(b+1) for _ in range(n+1)]\n    for i in range(n):\n        poids, profit = obj[i]\n        for r in range(b+1):\n            T[i+1][r] = T[i][r]\n            if poids &lt;= r:\n                T[i+1][r] = max(T[i][r], profit + T[i][r-poids])\n    return T[n][b]</code></pre>"
    },
    {
     "id": "m25-14",
     "number": 14,
     "title": "Remontée du tableau",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Partir de la dernière case.",
      "Comparer les valeurs sur deux lignes successives.",
      "Suivre les mises à jour de S, k et r."
     ],
     "check": "Tracer chaque itération de la boucle extérieure. Justifier le coût de la remontée.",
     "auto": false,
     "statement": "<p>On remplace le retour de la fonction par la remontée ci-dessous. Donner S, k, r après chaque tour de la boucle extérieure ; la complexité est-elle modifiée ?</p><pre class=\"given\"><code>S = [0]*n\nk, r = n-1, b\nwhile r &gt; 0 and k &gt;= 0 and T[k+1][r] != 0:\n    while k &gt; 0 and T[k+1][r] == T[k][r]:\n        k -= 1\n    S[k] = 1\n    r -= obj[k][0]\n    k -= 1\nreturn S, T[n][b]</code></pre>",
     "section": "5 · Résolution exacte par programmation dynamique",
     "context": "<p>Objet i : (ressource rᵢ, profit pᵢ). Choisir xᵢ ∈ {0,1} pour maximiser Σpᵢxᵢ sous Σrᵢxᵢ ≤ b. T[k][r] : meilleur profit avec les k premiers objets et capacité r.</p><div class=\"table-scroll\"><table class=\"data-table\"><tr><th>Objet i</th><th>Ressource</th><th>Profit</th></tr><tr><td>0</td><td>2</td><td>3</td></tr><tr><td>1</td><td>1</td><td>4</td></tr><tr><td>2</td><td>4</td><td>4</td></tr></table></div><p>Capacité b=5. Algorithme fourni, réécrit sans numéros de ligne :</p><pre class=\"given\"><code>def KPprogDynamique(obj,b):\n    n = len(obj)\n    T = [[0]*(b+1) for _ in range(n+1)]\n    for i in range(n):\n        poids, profit = obj[i]\n        for r in range(b+1):\n            T[i+1][r] = T[i][r]\n            if poids &lt;= r:\n                T[i+1][r] = max(T[i][r], profit + T[i][r-poids])\n    return T[n][b]</code></pre>"
    }
   ]
  },
  {
   "id": "m23",
   "concours": "Mines-Ponts 2023",
   "title": "Justification de texte",
   "category": "dp",
   "minutes": 50,
   "url": "https://egpc.fr/psi/informatique/mines-ponts-2023-informatique-commune",
   "questions": [
    {
     "id": "m23-21",
     "number": 21,
     "title": "Principe du glouton",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Expliquer la stratégie gloutonne suivante et son caractère glouton.</p><pre class=\"given\"><code>def glouton(lmots,L):\n    lignes, ligne = [], []\n    l = 0\n    for c in lmots:\n        if l+c &gt; L:\n            lignes.append(ligne)\n            ligne, l = [c], c+1\n        else:\n            ligne.append(c)\n            l += c+1\n    lignes.append(ligne)\n    return lignes</code></pre>",
     "section": "VI · Justification d’un paragraphe",
     "context": "<p>On dispose de n mots, de longueurs lmots[i], et d’une largeur L. Au moins un espace entre mots. Le coût d’une ligne i…j (inclus) est le carré de l’espace inutilisé, ou +∞ si la ligne dépasse L.</p><div class=\"formula\">cout(i,j) = (L − (j−i) − Σ<sub>k=i</sub><sup>j</sup> lmots[k])²</div><pre class=\"given\"><code>def cout(i,j,lmots,L):\n    r = sum(lmots[i:j+1]) + j-i\n    return float(&#x27;inf&#x27;) if r &gt; L else (L-r)**2</code></pre>"
    },
    {
     "id": "m23-22",
     "number": 22,
     "title": "Comparaison des coûts",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Pour lmots=[2,4,2,6,6] et L=10, calculer le coût de chaque ligne (indiquer i,j), puis comparer les coûts totaux des deux découpages.</p><div class=\"table-scroll\"><table class=\"data-table\"><tr><th>A</th><th>B</th></tr><tr><td>ut enim ad</td><td>ut enim</td></tr><tr><td>minima</td><td>ad minima</td></tr><tr><td>veniam</td><td>veniam</td></tr></table></div>",
     "section": "VI · Justification d’un paragraphe",
     "context": "<p>On dispose de n mots, de longueurs lmots[i], et d’une largeur L. Au moins un espace entre mots. Le coût d’une ligne i…j (inclus) est le carré de l’espace inutilisé, ou +∞ si la ligne dépasse L.</p><div class=\"formula\">cout(i,j) = (L − (j−i) − Σ<sub>k=i</sub><sup>j</sup> lmots[k])²</div><pre class=\"given\"><code>def cout(i,j,lmots,L):\n    r = sum(lmots[i:j+1]) + j-i\n    return float(&#x27;inf&#x27;) if r &gt; L else (L-r)**2</code></pre>"
    },
    {
     "id": "m23-23",
     "number": 23,
     "title": "Mémoïsation",
     "kind": "python",
     "signature": "def progd_memo(i,lmots,L,memo):\n    pass",
     "hints": [
      "Quel argument identifie le sous-problème ?",
      "Vérifier le cache avant tout calcul.",
      "Enregistrer la valeur optimale avant de la renvoyer."
     ],
     "check": "Comparer avec le PDF : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": true,
     "statement": "<p>La relation de Bellman est d(i)=min(cout(i,j−1)+d(j)), i&lt;j≤n, d(n)=0. Transformer la recherche récursive naïve en fonction mémoïsée. Le dictionnaire memo est initialisé à {n:0} par l’appelant.</p><pre class=\"given\"><code>def algo_recursif(i,lmots,L):\n    if i == len(lmots):\n        return 0\n    return min(algo_recursif(j,lmots,L)+cout(i,j-1,lmots,L)\n               for j in range(i+1,len(lmots)+1))</code></pre>",
     "section": "VI · Justification d’un paragraphe",
     "context": "<p>On dispose de n mots, de longueurs lmots[i], et d’une largeur L. Au moins un espace entre mots. Le coût d’une ligne i…j (inclus) est le carré de l’espace inutilisé, ou +∞ si la ligne dépasse L.</p><div class=\"formula\">cout(i,j) = (L − (j−i) − Σ<sub>k=i</sub><sup>j</sup> lmots[k])²</div><pre class=\"given\"><code>def cout(i,j,lmots,L):\n    r = sum(lmots[i:j+1]) + j-i\n    return float(&#x27;inf&#x27;) if r &gt; L else (L-r)**2</code></pre>"
    },
    {
     "id": "m23-24",
     "number": 24,
     "title": "Complexités comparées",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Comparer les complexités temporelles asymptotiques de la récursion naïve de Q23 et de l’algorithme ascendant ci-dessous, en nombre d’additions/soustractions en fonction de n. Conclure.</p><pre class=\"given\"><code>def progd_bashaut(lmots,L):\n    n = len(lmots)\n    M = [0]*(n+1)\n    for i in range(n-1,-1,-1):\n        M[i] = min(M[j]+cout(i,j-1,lmots,L)\n                   for j in range(i+1,n+1))\n    return M[0]</code></pre>",
     "section": "VI · Justification d’un paragraphe",
     "context": "<p>On dispose de n mots, de longueurs lmots[i], et d’une largeur L. Au moins un espace entre mots. Le coût d’une ligne i…j (inclus) est le carré de l’espace inutilisé, ou +∞ si la ligne dépasse L.</p><div class=\"formula\">cout(i,j) = (L − (j−i) − Σ<sub>k=i</sub><sup>j</sup> lmots[k])²</div><pre class=\"given\"><code>def cout(i,j,lmots,L):\n    r = sum(lmots[i:j+1]) + j-i\n    return float(&#x27;inf&#x27;) if r &gt; L else (L-r)**2</code></pre>"
    },
    {
     "id": "m23-25",
     "number": 25,
     "title": "Reconstruction des lignes",
     "kind": "python",
     "signature": "def lignes(mots,t,L):\n    pass",
     "hints": [
      "Que représente t[i] ?",
      "Partir du premier mot.",
      "Faire évoluer l’indice jusqu’à la fin du texte."
     ],
     "check": "Comparer avec le PDF : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": true,
     "statement": "<p>Le calcul ascendant mémorise dans t[i] l’indice j exclusif de fin de la ligne optimale commençant en i. À partir de mots et t, reconstruire la liste des lignes (listes de mots).</p><pre class=\"given\"><code>mots = [&quot;Ut&quot;,&quot;enim&quot;,&quot;ad&quot;,&quot;minima&quot;,&quot;veniam&quot;]\nt = [2,3,4,4,5]\nL = 10</code></pre><p>Le résultat attendu est un découpage en trois lignes : « Ut enim », « ad minima », « veniam ». Note : le code original de calcul du coût en Q25 contient un retour M[-1] au lieu de M[0] ; t reste exploitable.</p>",
     "section": "VI · Justification d’un paragraphe",
     "context": "<p>On dispose de n mots, de longueurs lmots[i], et d’une largeur L. Au moins un espace entre mots. Le coût d’une ligne i…j (inclus) est le carré de l’espace inutilisé, ou +∞ si la ligne dépasse L.</p><div class=\"formula\">cout(i,j) = (L − (j−i) − Σ<sub>k=i</sub><sup>j</sup> lmots[k])²</div><pre class=\"given\"><code>def cout(i,j,lmots,L):\n    r = sum(lmots[i:j+1]) + j-i\n    return float(&#x27;inf&#x27;) if r &gt; L else (L-r)**2</code></pre>"
    },
    {
     "id": "m23-26",
     "number": 26,
     "title": "Formatage",
     "kind": "python",
     "signature": "def formatage(lignesdemots,L):\n    pass",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec le PDF : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": true,
     "statement": "<p>Produire une chaîne avec retours à la ligne et répartition aussi égale que possible des espaces entre les mots. Chaque ligne de plusieurs mots a exactement L caractères ; une ligne d’un seul mot reste inchangée.</p>",
     "section": "VI · Justification d’un paragraphe",
     "context": "<p>On dispose de n mots, de longueurs lmots[i], et d’une largeur L. Au moins un espace entre mots. Le coût d’une ligne i…j (inclus) est le carré de l’espace inutilisé, ou +∞ si la ligne dépasse L.</p><div class=\"formula\">cout(i,j) = (L − (j−i) − Σ<sub>k=i</sub><sup>j</sup> lmots[k])²</div><pre class=\"given\"><code>def cout(i,j,lmots,L):\n    r = sum(lmots[i:j+1]) + j-i\n    return float(&#x27;inf&#x27;) if r &gt; L else (L-r)**2</code></pre>"
    }
   ]
  },
  {
   "id": "m24",
   "concours": "Mines-Ponts 2024",
   "title": "Viterbi",
   "category": "dp",
   "minutes": 55,
   "url": "https://sti.eduscol.education.fr/concours_examens/concours-cpge-2024-mines-ponts-epreuve-dinformatique-filieres-mp-pc-psi",
   "questions": [
    {
     "id": "m24-22",
     "number": 22,
     "title": "Lien avec les plus courts chemins",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Transformer la maximisation du produit en un problème de plus court chemin à poids positifs ; citer un algorithme applicable.</p>",
     "section": "2.3 · Stratégie de programmation dynamique",
     "context": "<p>N observations Obs[j], K états possibles à chaque instant. P[k][i] est la probabilité de transition k→i ; E[o][i] est la probabilité d’observer o sachant l’état i. Un chemin est pondéré par le produit des probabilités d’émission et de transition. On maximise ce produit.</p>"
    },
    {
     "id": "m24-23",
     "number": 23,
     "title": "Tableaux Viterbi",
     "kind": "python",
     "signature": "def construireTableauViterbi(Obs,P,E,K,N):\n    pass",
     "hints": [
      "Identifier les dimensions.",
      "Calculer les colonnes dans l’ordre des observations.",
      "Enregistrer à la fois la valeur optimale et un prédécesseur optimal."
     ],
     "check": "Comparer avec le PDF : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": true,
     "statement": "<p>Construire les matrices T et argT de dimensions K×N. T[i][j] est la probabilité maximale d’atteindre l’état i à l’instant j, argT[i][j] un prédécesseur optimal.</p><div class=\"formula\">T[i][0] = E[Obs[0]][i] ; argT[i][0] = −1<br>T[i][j] = max<sub>k</sub> (T[k][j−1] × P[k][i] × E[Obs[j]][i])<br>argT[i][j] = argmax<sub>k</sub> (T[k][j−1] × P[k][i] × E[Obs[j]][i])</div><p>La fonction initialiserViterbi(E,Obs0,K,N) est admise : elle initialise les deux tableaux à zéro, puis remplit la première colonne selon les formules.</p>",
     "section": "2.3 · Stratégie de programmation dynamique",
     "context": "<p>N observations Obs[j], K états possibles à chaque instant. P[k][i] est la probabilité de transition k→i ; E[o][i] est la probabilité d’observer o sachant l’état i. Un chemin est pondéré par le produit des probabilités d’émission et de transition. On maximise ce produit.</p>"
    },
    {
     "id": "m24-24",
     "number": 24,
     "title": "Séquence optimale",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Retrouver la séquence d’états la plus probable à partir des deux matrices suivantes.</p><p>T — probabilités</p><div class=\"table-scroll\"><table class=\"data-table\"><tr><th>i / j</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr><tr><td>0</td><td>0.1</td><td>0.084</td><td>0.018</td><td>0.00053</td><td>0.00021</td><td>8.9e-05</td><td>8.7e-05</td><td>1.8e-05</td></tr><tr><td>1</td><td>0.1</td><td>0.036</td><td>0.0054</td><td>0.00041</td><td>0.0011</td><td>0.00031</td><td>2.5e-05</td><td>3.5e-06</td></tr><tr><td>2</td><td>0.6</td><td>0.09</td><td>0.014</td><td>0.0053</td><td>0.00026</td><td>2.2e-05</td><td>1.9e-05</td><td>1.3e-05</td></tr></table></div><p>argT — prédécesseurs</p><div class=\"table-scroll\"><table class=\"data-table\"><tr><th>i / j</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr><tr><td>0</td><td>-1</td><td>2</td><td>0</td><td>0</td><td>2</td><td>1</td><td>1</td><td>0</td></tr><tr><td>1</td><td>-1</td><td>2</td><td>2</td><td>2</td><td>2</td><td>1</td><td>1</td><td>0</td></tr><tr><td>2</td><td>-1</td><td>2</td><td>0</td><td>0</td><td>2</td><td>1</td><td>1</td><td>0</td></tr></table></div>",
     "section": "2.3 · Stratégie de programmation dynamique",
     "context": "<p>N observations Obs[j], K états possibles à chaque instant. P[k][i] est la probabilité de transition k→i ; E[o][i] est la probabilité d’observer o sachant l’état i. Un chemin est pondéré par le produit des probabilités d’émission et de transition. On maximise ce produit.</p>"
    },
    {
     "id": "m24-25",
     "number": 25,
     "title": "Complexités temporelle et spatiale",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec l’énoncé : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": false,
     "statement": "<p>Donner les complexités temporelle et spatiale de la programmation dynamique en fonction de K et N.</p>",
     "section": "2.3 · Stratégie de programmation dynamique",
     "context": "<p>N observations Obs[j], K états possibles à chaque instant. P[k][i] est la probabilité de transition k→i ; E[o][i] est la probabilité d’observer o sachant l’état i. Un chemin est pondéré par le produit des probabilités d’émission et de transition. On maximise ce produit.</p>"
    }
   ]
  },
  {
   "id": "x23",
   "concours": "X-ENS 2023",
   "title": "Distance d’édition",
   "category": "dp",
   "minutes": 75,
   "url": "https://www.doc-solus.fr/prepa/sci/adc/pdf/enonces.pdf/2023/PC_INFO_X_1_2023.enonce.pdf",
   "questions": [
    {
     "id": "x23-8",
     "number": 8,
     "title": "Poids du différentiel",
     "kind": "python",
     "signature": "def poids(diff):\n    pass",
     "hints": [
      "Identifier les données et le résultat demandé.",
      "Isoler les cas limites et les invariants.",
      "Vérifier la méthode sur un petit exemple avant de généraliser."
     ],
     "check": "Comparer avec le PDF : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": true,
     "statement": "<p>Calculer le poids d’un différentiel et donner la complexité.</p>",
     "section": "II · Distance d’édition",
     "context": "<p>Les textes sont des listes de caractères. Dans l’annale, utiliser les opérations élémentaires sur listes et dictionnaires (indexation, len, égalité, tranches, append, pop, range) et justifier les coûts de copie. Une tranche tr représente le remplacement d’un sous-texte avant par un sous-texte après, avec leurs positions dans les deux textes. Les fonctions tranche(a,u,b,v), avant(tr), après(tr), début_avant(tr), début_après(tr), fin_avant(tr), fin_après(tr) sont admises.</p><pre class=\"given\"><code># représentation d’une tranche\ntr = {&#x27;début_avant&#x27;: a, &#x27;avant&#x27;: u,\n      &#x27;début_après&#x27;: b, &#x27;après&#x27;: v}</code></pre><p>Un différentiel est une liste de tranches non vides, ordonnées et strictement séparées dans chacun des textes ; avant et après d’une tranche n’ont aucun caractère commun. Entre les tranches (ainsi qu’avant la première et après la dernière), les sous-textes sont identiques. Le poids est la somme des longueurs de tous les sous-textes modifiés. Seules insertion et suppression coûtent 1 ; pas de substitution à coût 1.</p>"
    },
    {
     "id": "x23-9",
     "number": 9,
     "title": "Relation de récurrence",
     "kind": "texte",
     "signature": "",
     "hints": [
      "Considérer les préfixes.",
      "Distinguer les caractères terminaux égaux et différents.",
      "Énumérer les opérations autorisées, sans substitution directe."
     ],
     "check": "Justifier la récurrence, les cas initiaux et le fait que la substitution ne coûte pas une seule opération.",
     "auto": false,
     "statement": "<p>M[i][j] est la distance entre les préfixes texte1[:i] et texte2[:j]. Établir et justifier une récurrence pour M[i+1][j+1] utilisant les trois cases voisines et les deux caractères correspondants. Préciser les bords.</p>",
     "section": "II · Distance d’édition",
     "context": "<p>Les textes sont des listes de caractères. Dans l’annale, utiliser les opérations élémentaires sur listes et dictionnaires (indexation, len, égalité, tranches, append, pop, range) et justifier les coûts de copie. Une tranche tr représente le remplacement d’un sous-texte avant par un sous-texte après, avec leurs positions dans les deux textes. Les fonctions tranche(a,u,b,v), avant(tr), après(tr), début_avant(tr), début_après(tr), fin_avant(tr), fin_après(tr) sont admises.</p><pre class=\"given\"><code># représentation d’une tranche\ntr = {&#x27;début_avant&#x27;: a, &#x27;avant&#x27;: u,\n      &#x27;début_après&#x27;: b, &#x27;après&#x27;: v}</code></pre><p>Un différentiel est une liste de tranches non vides, ordonnées et strictement séparées dans chacun des textes ; avant et après d’une tranche n’ont aucun caractère commun. Entre les tranches (ainsi qu’avant la première et après la dernière), les sous-textes sont identiques. Le poids est la somme des longueurs de tous les sous-textes modifiés. Seules insertion et suppression coûtent 1 ; pas de substitution à coût 1.</p>"
    },
    {
     "id": "x23-10",
     "number": 10,
     "title": "Matrice de distance",
     "kind": "python",
     "signature": "def levenshtein(texte1,texte2):\n    pass",
     "hints": [
      "Que représentent la première ligne et colonne ?",
      "Remplir les préfixes par tailles croissantes.",
      "Vérifier les trois transitions sur un exemple."
     ],
     "check": "Comparer avec le PDF : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": true,
     "statement": "<p>Renvoyer la matrice complète M de distance entre préfixes, avec une complexité polynomiale à préciser.</p>",
     "section": "II · Distance d’édition",
     "context": "<p>Les textes sont des listes de caractères. Dans l’annale, utiliser les opérations élémentaires sur listes et dictionnaires (indexation, len, égalité, tranches, append, pop, range) et justifier les coûts de copie. Une tranche tr représente le remplacement d’un sous-texte avant par un sous-texte après, avec leurs positions dans les deux textes. Les fonctions tranche(a,u,b,v), avant(tr), après(tr), début_avant(tr), début_après(tr), fin_avant(tr), fin_après(tr) sont admises.</p><pre class=\"given\"><code># représentation d’une tranche\ntr = {&#x27;début_avant&#x27;: a, &#x27;avant&#x27;: u,\n      &#x27;début_après&#x27;: b, &#x27;après&#x27;: v}</code></pre><p>Un différentiel est une liste de tranches non vides, ordonnées et strictement séparées dans chacun des textes ; avant et après d’une tranche n’ont aucun caractère commun. Entre les tranches (ainsi qu’avant la première et après la dernière), les sous-textes sont identiques. Le poids est la somme des longueurs de tous les sous-textes modifiés. Seules insertion et suppression coûtent 1 ; pas de substitution à coût 1.</p>"
    },
    {
     "id": "x23-11",
     "number": 11,
     "title": "Reconstruction du différentiel",
     "kind": "python",
     "signature": "def différentiel(texte1,texte2,M):\n    pass",
     "hints": [
      "Partir de la case finale.",
      "Suivre une transition compatible avec la valeur optimale.",
      "Regrouper les opérations consécutives en tranches et inverser l’ordre final."
     ],
     "check": "Comparer avec le PDF : hypothèses, résultat, justification, cas limites et complexité. Autoévaluation uniquement.",
     "auto": true,
     "statement": "<p>À partir de M, construire un différentiel valide de poids minimal. Justifier la validité et la complexité O(len(texte1)+len(texte2)).</p><p>Exemple de données pour tester : texte1=list(\"ABC DCEF\".replace(\" \",\"\")), texte2=list(\"UABCCXYZ\"). Les dimensions de M incluent les préfixes vides.</p>",
     "section": "II · Distance d’édition",
     "context": "<p>Les textes sont des listes de caractères. Dans l’annale, utiliser les opérations élémentaires sur listes et dictionnaires (indexation, len, égalité, tranches, append, pop, range) et justifier les coûts de copie. Une tranche tr représente le remplacement d’un sous-texte avant par un sous-texte après, avec leurs positions dans les deux textes. Les fonctions tranche(a,u,b,v), avant(tr), après(tr), début_avant(tr), début_après(tr), fin_avant(tr), fin_après(tr) sont admises.</p><pre class=\"given\"><code># représentation d’une tranche\ntr = {&#x27;début_avant&#x27;: a, &#x27;avant&#x27;: u,\n      &#x27;début_après&#x27;: b, &#x27;après&#x27;: v}</code></pre><p>Un différentiel est une liste de tranches non vides, ordonnées et strictement séparées dans chacun des textes ; avant et après d’une tranche n’ont aucun caractère commun. Entre les tranches (ainsi qu’avant la première et après la dernière), les sous-textes sont identiques. Le poids est la somme des longueurs de tous les sous-textes modifiés. Seules insertion et suppression coûtent 1 ; pas de substitution à coût 1.</p>"
    }
   ]
  },
  {
   "id": "c22",
   "concours": "Centrale 2022",
   "title": "Circuits de Formule 1",
   "category": "extrait",
   "minutes": 35,
   "url": "https://www.doc-solus.fr/prepa/sci/adc/pdf/enonces.pdf/2022/PC_INFO_CENTRALE_1_2022.enonce.pdf",
   "questions": [
    {
     "id": "c22-1",
     "number": 1,
     "title": "Longueur du circuit",
     "section": "Circuits de Formule 1 · Extrait",
     "statement": "<p>Écrire longueur(c,d) pour calculer en mètres la distance parcourue.</p>",
     "context": "<p>Une liste code un circuit. A avance de d mètres, G et D tournent de 90° à gauche ou à droite sans avancer. Par exemple, <code>[\"A\",\"G\",\"A\",\"D\"]</code> comporte deux portions droites.</p>",
     "signature": "def longueur(c,d):\n    pass",
     "kind": "python",
     "auto": true,
     "hints": [
      "Reprends la définition dans le contexte.",
      "Simule un petit exemple à la main.",
      "Chaque A ajoute d"
     ],
     "check": "Chaque A ajoute d. Autre méthode, accumuler d dans une boucle pour chaque A. Temps linéaire et espace constant."
    },
    {
     "id": "c22-2",
     "number": 2,
     "title": "Virages consécutifs",
     "section": "Circuits de Formule 1 · Extrait",
     "statement": "<p>Appliquer représentation_minimale à [\"A\",\"A\",\"G\",\"D\",\"G\",\"G\",\"G\",\"A\"]. Que mesure nbG ?</p>",
     "context": "<p>Une liste code un circuit. A avance de d mètres, G et D tournent de 90° à gauche ou à droite sans avancer. Par exemple, <code>[\"A\",\"G\",\"A\",\"D\"]</code> comporte deux portions droites.</p><pre class=\"given\">def représentation_minimale(c):\n    virages = [[],[\"G\"],[\"G\",\"G\"],[\"D\"]]\n    nbG = 0\n    res = []\n    for a in c:\n        if a == \"A\":\n            res.extend(virages[nbG])\n            nbG = 0\n            res.append(\"A\")\n        elif a == \"G\":\n            nbG = (nbG + 1) % 4\n        else:\n            nbG = (nbG - 1) % 4\n    res.extend(virages[nbG])\n    return res</pre>",
     "signature": "",
     "kind": "texte",
     "auto": false,
     "hints": [
      "Reprends la définition dans le contexte.",
      "Simule un petit exemple à la main.",
      "Un tour vaut quatre quarts"
     ],
     "check": "Un tour vaut quatre quarts. Le solde vaut 3 modulo 4, soit D. Résultat : [\"A\",\"A\",\"D\",\"A\"]."
    },
    {
     "id": "c22-3",
     "number": 3,
     "title": "Représentation minimale",
     "section": "Circuits de Formule 1 · Extrait",
     "statement": "<p>Expliquer en quelques lignes le rôle de la fonction proposée.</p>",
     "context": "<p>Une liste code un circuit. A avance de d mètres, G et D tournent de 90° à gauche ou à droite sans avancer. Par exemple, <code>[\"A\",\"G\",\"A\",\"D\"]</code> comporte deux portions droites.</p><pre class=\"given\">def représentation_minimale(c):\n    virages = [[],[\"G\"],[\"G\",\"G\"],[\"D\"]]\n    nbG = 0\n    res = []\n    for a in c:\n        if a == \"A\":\n            res.extend(virages[nbG])\n            nbG = 0\n            res.append(\"A\")\n        elif a == \"G\":\n            nbG = (nbG + 1) % 4\n        else:\n            nbG = (nbG - 1) % 4\n    res.extend(virages[nbG])\n    return res</pre>",
     "signature": "",
     "kind": "texte",
     "auto": false,
     "hints": [
      "Reprends la définition dans le contexte.",
      "Simule un petit exemple à la main.",
      "Entre deux avancées, additionner les rotations modulo 4"
     ],
     "check": "Entre deux avancées, additionner les rotations modulo 4. Les quatre orientations se codent par rien, G, GG et D. Chaque bloc utilise ainsi le minimum de virages sans changer le déplacement."
    },
    {
     "id": "c22-4",
     "number": 4,
     "title": "Demi-tour",
     "section": "Circuits de Formule 1 · Extrait",
     "statement": "<p>Détecter un demi-tour dans la représentation minimale.</p>",
     "context": "<p>Une liste code un circuit. A avance de d mètres, G et D tournent de 90° à gauche ou à droite sans avancer. Par exemple, <code>[\"A\",\"G\",\"A\",\"D\"]</code> comporte deux portions droites.</p><pre class=\"given\">def représentation_minimale(c):\n    virages = [[],[\"G\"],[\"G\",\"G\"],[\"D\"]]\n    nbG = 0\n    res = []\n    for a in c:\n        if a == \"A\":\n            res.extend(virages[nbG])\n            nbG = 0\n            res.append(\"A\")\n        elif a == \"G\":\n            nbG = (nbG + 1) % 4\n        else:\n            nbG = (nbG - 1) % 4\n    res.extend(virages[nbG])\n    return res</pre>",
     "signature": "def contient_demi_tour(c):\n    pass",
     "kind": "python",
     "auto": true,
     "hints": [
      "Reprends la définition dans le contexte.",
      "Simule un petit exemple à la main.",
      "Un demi-tour équivaut à deux quarts modulo quatre"
     ],
     "check": "Un demi-tour équivaut à deux quarts modulo quatre. Une autre solution consiste à chercher deux G consécutifs après réduction."
    }
   ]
  },
  {
   "id": "i24",
   "concours": "CCINP 2024",
   "title": "Awalé · filière PC",
   "category": "extrait",
   "minutes": 30,
   "url": "https://www.concours-commun-inp.fr/_resource/annales%20%C3%A9crits/2024/PC/2024_PC5IN.pdf",
   "questions": [
    {
     "id": "i24-4",
     "number": 4,
     "title": "Joueur actif",
     "section": "Awalé · filière PC · Extrait",
     "statement": "<p>Justifier la parité du tour du premier joueur et renvoyer un booléen.</p>",
     "context": "<p>Le jeu est un dictionnaire. Le joueur 1 commence au tour 0. Le joueur actif possède les six premières cases. Le stock initial est de 48 graines.<pre class=\"given\">jeu = {\"joueur1\":\"Alice\", \"joueur2\":\"Bob\",\n       \"score\":[0,0], \"n\":0, \"plateau\":[4]*12}</pre></p>",
     "signature": "def tour_joueur1(jeu):\n    pass",
     "kind": "python",
     "auto": true,
     "hints": [
      "Reprends la définition dans le contexte.",
      "Simule un petit exemple à la main.",
      "Le tour initial est pair"
     ],
     "check": "Le tour initial est pair. Chaque paire de coups redonne la main au premier joueur. On peut aussi tester le bit de poids faible."
    },
    {
     "id": "i24-5",
     "number": 5,
     "title": "Rotation du plateau",
     "section": "Awalé · filière PC · Extrait",
     "statement": "<p>Échanger les deux moitiés du plateau dans le dictionnaire, sans renvoyer de valeur.</p>",
     "context": "<p>Le jeu est un dictionnaire. Le joueur 1 commence au tour 0. Le joueur actif possède les six premières cases. Le stock initial est de 48 graines.<pre class=\"given\">jeu = {\"joueur1\":\"Alice\", \"joueur2\":\"Bob\",\n       \"score\":[0,0], \"n\":0, \"plateau\":[4]*12}</pre></p>",
     "signature": "def tourner_plateau(jeu):\n    pass",
     "kind": "python",
     "auto": true,
     "hints": [
      "Reprends la définition dans le contexte.",
      "Simule un petit exemple à la main.",
      "Découper à l’indice 6"
     ],
     "check": "Découper à l’indice 6. Autre méthode, échanger chaque case i avec i+6 pour i allant de 0 à 5."
    },
    {
     "id": "i24-6",
     "number": 6,
     "title": "Codage des graines",
     "section": "Awalé · filière PC · Extrait",
     "statement": "<p>Donner un majorant du nombre de graines dans une case et la taille du codage binaire correspondant.</p>",
     "context": "<p>Le jeu est un dictionnaire. Le joueur 1 commence au tour 0. Le joueur actif possède les six premières cases. Le stock initial est de 48 graines.<pre class=\"given\">jeu = {\"joueur1\":\"Alice\", \"joueur2\":\"Bob\",\n       \"score\":[0,0], \"n\":0, \"plateau\":[4]*12}</pre></p>",
     "signature": "",
     "kind": "texte",
     "auto": false,
     "hints": [
      "Reprends la définition dans le contexte.",
      "Simule un petit exemple à la main.",
      "Le stock total est de 48"
     ],
     "check": "Le stock total est de 48. Il faut représenter les entiers de 0 à 48, donc 49 valeurs. Cinq bits offrent 32 codes et six en offrent 64."
    },
    {
     "id": "i24-7",
     "number": 7,
     "title": "Copie profonde",
     "section": "Awalé · filière PC · Extrait",
     "statement": "<p>Copier le jeu sans partager ses listes et sans utiliser deepcopy.</p>",
     "context": "<p>Le jeu est un dictionnaire. Le joueur 1 commence au tour 0. Le joueur actif possède les six premières cases. Le stock initial est de 48 graines.<pre class=\"given\">jeu = {\"joueur1\":\"Alice\", \"joueur2\":\"Bob\",\n       \"score\":[0,0], \"n\":0, \"plateau\":[4]*12}</pre></p>",
     "signature": "def copie(jeu):\n    pass",
     "kind": "python",
     "auto": true,
     "hints": [
      "Reprends la définition dans le contexte.",
      "Simule un petit exemple à la main.",
      "Les nombres et chaînes sont immuables"
     ],
     "check": "Les nombres et chaînes sont immuables. Autre méthode, copier le dictionnaire puis remplacer score et plateau par des copies indépendantes."
    }
   ]
  },
  {
   "id": "m22",
   "concours": "Mines-Ponts 2022",
   "title": "Aimantation et dichotomie",
   "category": "extrait",
   "minutes": 35,
   "url": "https://groupe-reussite.fr/ressources/wp-content/uploads/Annales/mines/info/mp-pc-psi/mines-info-2022-sujet.pdf",
   "questions": [
    {
     "id": "m22-1",
     "number": 1,
     "title": "Imports ciblés",
     "section": "Aimantation et dichotomie · Extrait",
     "statement": "<p>Importer uniquement exp et tanh depuis math, puis randrange et random depuis random.</p>",
     "context": "<p>L’aimantation réduite vérifie m = tanh(m/t), avec t strictement positif. On cherche une racine d’une fonction continue sur un intervalle où elle est unique. Pour la dichotomie, supposer que les valeurs aux bornes sont de signes opposés ou nulles.</p>",
     "signature": "",
     "kind": "python",
     "auto": true,
     "hints": [
      "Reprends la définition dans le contexte.",
      "Simule un petit exemple à la main.",
      "Utiliser from … import pour obtenir directement les quatre noms"
     ],
     "check": "Utiliser from … import pour obtenir directement les quatre noms. Les tests contrôlent leur identité, vérifie aussi la restriction sur les imports."
    },
    {
     "id": "m22-2",
     "number": 2,
     "title": "Équation réduite",
     "section": "Aimantation et dichotomie · Extrait",
     "statement": "<p>Exprimer le problème sous la forme f(x,t)=0. Pour les tests, choisir le signe x − tanh(x/t).</p>",
     "context": "<p>L’aimantation réduite vérifie m = tanh(m/t), avec t strictement positif. On cherche une racine d’une fonction continue sur un intervalle où elle est unique. Pour la dichotomie, supposer que les valeurs aux bornes sont de signes opposés ou nulles.</p>",
     "signature": "def f(x,t):\n    pass",
     "kind": "python",
     "auto": true,
     "hints": [
      "Reprends la définition dans le contexte.",
      "Simule un petit exemple à la main.",
      "Soustraire le membre de droite"
     ],
     "check": "Soustraire le membre de droite. L’opposé a les mêmes racines mais les tests utilisent la convention annoncée."
    },
    {
     "id": "m22-3",
     "number": 3,
     "title": "Recherche par dichotomie",
     "section": "Aimantation et dichotomie · Extrait",
     "statement": "<p>Calculer une racine à eps près sur [a,b] pour t fixé, avec eps positif.</p>",
     "context": "<p>L’aimantation réduite vérifie m = tanh(m/t), avec t strictement positif. On cherche une racine d’une fonction continue sur un intervalle où elle est unique. Pour la dichotomie, supposer que les valeurs aux bornes sont de signes opposés ou nulles.</p>",
     "signature": "def dicho(f,t,a,b,eps):\n    pass",
     "kind": "python",
     "auto": true,
     "hints": [
      "Reprends la définition dans le contexte.",
      "Simule un petit exemple à la main.",
      "Conserver un intervalle contenant un changement de signe"
     ],
     "check": "Conserver un intervalle contenant un changement de signe. Après chaque division par deux, le milieu est à une demi-largeur au plus de la racine. Variante récursive possible avec une pile logarithmique."
    },
    {
     "id": "m22-4",
     "number": 4,
     "title": "Coût de la recherche",
     "section": "Aimantation et dichotomie · Extrait",
     "statement": "<p>Exprimer la complexité temporelle en fonction de a, b et eps.</p>",
     "context": "<p>L’aimantation réduite vérifie m = tanh(m/t), avec t strictement positif. On cherche une racine d’une fonction continue sur un intervalle où elle est unique. Pour la dichotomie, supposer que les valeurs aux bornes sont de signes opposés ou nulles.</p>",
     "signature": "",
     "kind": "texte",
     "auto": false,
     "hints": [
      "Reprends la définition dans le contexte.",
      "Simule un petit exemple à la main.",
      "Après k tours la largeur vaut (b−a)/2ᵏ"
     ],
     "check": "Après k tours la largeur vaut (b−a)/2ᵏ. Résoudre cette inégalité pour atteindre 2 eps donne un coût en O(1 + log⁺((b−a)/eps)) si f est de coût constant."
    }
   ]
  },
  {
   "id": "x22",
   "concours": "X-ENS 2022",
   "title": "Profils de grottes",
   "category": "extrait",
   "minutes": 45,
   "url": "https://www.doc-solus.fr/prepa/sci/adc/pdf/enonces.pdf/2022/PC_INFO_X_1_2022.enonce.pdf",
   "questions": [
    {
     "id": "x22-1",
     "number": 1,
     "title": "Rebroussements",
     "section": "Profils de grottes · Extrait",
     "statement": "<p>Vérifier qu’aucun pas n’annule immédiatement le précédent, parois incluses.</p>",
     "context": "<p>Depuis (0,0), avancer par pas unitaires H, B, G, D. L’abscisse augmente vers la droite, l’ordonnée vers le bas. Le profil contient un D. Les parois prolongent le trajet par B à gauche et H à droite. Pas de dictionnaire ni d’ensemble.</p>",
     "signature": "def est_sans_rebroussement(g):\n    pass",
     "kind": "python",
     "auto": true,
     "hints": [
      "Reprends la définition dans le contexte.",
      "Simule un petit exemple à la main.",
      "Garder la dernière direction, initialement B"
     ],
     "check": "Garder la dernière direction, initialement B. Autre méthode, parcourir les paires voisines de la liste augmentée des deux parois."
    },
    {
     "id": "x22-2",
     "number": 2,
     "title": "Vallées",
     "section": "Profils de grottes · Extrait",
     "statement": "<p>Reconnaître un profil sans rebroussement, sans G, descendant ou horizontal puis montant ou horizontal.</p>",
     "context": "<p>Depuis (0,0), avancer par pas unitaires H, B, G, D. L’abscisse augmente vers la droite, l’ordonnée vers le bas. Le profil contient un D. Les parois prolongent le trajet par B à gauche et H à droite. Pas de dictionnaire ni d’ensemble.</p>",
     "signature": "def est_une_vallee(g):\n    pass",
     "kind": "python",
     "auto": true,
     "hints": [
      "Reprends la définition dans le contexte.",
      "Simule un petit exemple à la main.",
      "Mémoriser le premier H et refuser tout B ultérieur"
     ],
     "check": "Mémoriser le premier H et refuser tout B ultérieur. On peut aussi chercher une coupure entre deux phases et vérifier les rebroussements séparément."
    },
    {
     "id": "x22-3",
     "number": 3,
     "title": "Point voisin",
     "section": "Profils de grottes · Extrait",
     "statement": "<p>Calculer les coordonnées obtenues après un seul pas d depuis (x,y).</p>",
     "context": "<p>Depuis (0,0), avancer par pas unitaires H, B, G, D. L’abscisse augmente vers la droite, l’ordonnée vers le bas. Le profil contient un D. Les parois prolongent le trajet par B à gauche et H à droite. Pas de dictionnaire ni d’ensemble.</p>",
     "signature": "def voisin(x,y,d):\n    pass",
     "kind": "python",
     "auto": true,
     "hints": [
      "Reprends la définition dans le contexte.",
      "Simule un petit exemple à la main.",
      "Une seule coordonnée varie de 1"
     ],
     "check": "Une seule coordonnée varie de 1. Une suite de quatre conditions explicites donne le même résultat en temps constant."
    },
    {
     "id": "x22-4",
     "number": 4,
     "title": "Sommets du profil",
     "section": "Profils de grottes · Extrait",
     "statement": "<p>Construire la liste de tous les points visités, origine et arrivée comprises.</p>",
     "context": "<p>Depuis (0,0), avancer par pas unitaires H, B, G, D. L’abscisse augmente vers la droite, l’ordonnée vers le bas. Le profil contient un D. Les parois prolongent le trajet par B à gauche et H à droite. Pas de dictionnaire ni d’ensemble.</p>",
     "signature": "def liste_des_points(g):\n    pass",
     "kind": "python",
     "auto": true,
     "hints": [
      "Reprends la définition dans le contexte.",
      "Simule un petit exemple à la main.",
      "Initialiser avec l’origine puis ajouter le voisin du dernier point"
     ],
     "check": "Initialiser avec l’origine puis ajouter le voisin du dernier point. Variante, mettre à jour deux coordonnées locales. Les n+1 points demandent un espace linéaire."
    }
   ]
  }
 ],
 "tests": {
  "x26-11": [
   [
    "Graphe de l’énoncé",
    "assert fn_efficace('a')==(('X','Y'),('Y','X'))"
   ],
   [
    "Sommet libre",
    "assert fn_efficace('X')=='X'"
   ],
   [
    "Chaîne",
    "G={'x':['y'],'y':['z'],'z':[]}; assert fn_efficace('x')=='z'"
   ],
   [
    "Partage répété",
    "G={0:[]}; G.update({i:[i-1,i-1] for i in range(1,28)}); r=fn_efficace(27); assert isinstance(r,tuple) and r[0]==r[1]"
   ]
  ],
  "x26-12": [
   [
    "Graphe de l’énoncé",
    "assert taille('a')==4"
   ],
   [
    "Sommet libre",
    "assert taille('X')==1"
   ],
   [
    "Grand graphe",
    "G={0:[]}; G.update({i:[i-1,i-1] for i in range(1,35)}); assert taille(34)==2**34"
   ]
  ],
  "x25-1": [
   [
    "poids([[2, -4], [3, 7]], [(0, 0), (0, 1), (1, 1)])",
    "assert poids([[2, -4], [3, 7]], [(0, 0), (0, 1), (1, 1)]) == 5, \"résultat différent de la référence\""
   ],
   [
    "poids([[0]], [(0, 0)])",
    "assert poids([[0]], [(0, 0)]) == 0, \"résultat différent de la référence\""
   ],
   [
    "poids([[1, -9], [-2, 3]], [(0, 0), (1, 0), (1, 1)])",
    "assert poids([[1, -9], [-2, 3]], [(0, 0), (1, 0), (1, 1)]) == 2, \"résultat différent de la référence\""
   ]
  ],
  "x25-2": [
   [
    "appliquer_sauts(0, 0, [(0, 1), (1, -1)])",
    "assert appliquer_sauts(0, 0, [(0, 1), (1, -1)]) == (1, 0), \"résultat différent de la référence\""
   ],
   [
    "appliquer_sauts(2, 3, [])",
    "assert appliquer_sauts(2, 3, []) == (2, 3), \"résultat différent de la référence\""
   ],
   [
    "appliquer_sauts(0, 0, [(1, 1), (1, 1)])",
    "assert appliquer_sauts(0, 0, [(1, 1), (1, 1)]) == (2, 2), \"résultat différent de la référence\""
   ]
  ],
  "x25-3": [
   [
    "sauts_corrects([(0, 1)], {(0, 1): [(1, 0)]}, [(0, 0), (0, 1), (1, 1)])",
    "assert sauts_corrects([(0, 1)], {(0, 1): [(1, 0)]}, [(0, 0), (0, 1), (1, 1)]) == True, \"résultat différent de la référence\""
   ],
   [
    "sauts_corrects([(0, 1)], {}, [(0, 0), (1, 0)])",
    "assert sauts_corrects([(0, 1)], {}, [(0, 0), (1, 0)]) == False, \"résultat différent de la référence\""
   ],
   [
    "sauts_corrects([(0, 1)], {}, [(0, 0)])",
    "assert sauts_corrects([(0, 1)], {}, [(0, 0)]) == True, \"résultat différent de la référence\""
   ]
  ],
  "x25-12": [
   [
    "0 bonus",
    "r=combinaisons_bonus(0); assert len(r)==2**0 and len(set(map(tuple,r)))==len(r) and all(len(m)==0 and all(type(v)==bool for v in m) for m in r); pos={tuple(m):i for i,m in enumerate(r)}\nfor m in r:\n for i,v in enumerate(m):\n  if v:\n   a=m[:]; a[i]=False; assert pos[tuple(m)]<pos[tuple(a)]"
   ],
   [
    "1 bonus",
    "r=combinaisons_bonus(1); assert len(r)==2**1 and len(set(map(tuple,r)))==len(r) and all(len(m)==1 and all(type(v)==bool for v in m) for m in r); pos={tuple(m):i for i,m in enumerate(r)}\nfor m in r:\n for i,v in enumerate(m):\n  if v:\n   a=m[:]; a[i]=False; assert pos[tuple(m)]<pos[tuple(a)]"
   ],
   [
    "3 bonus",
    "r=combinaisons_bonus(3); assert len(r)==2**3 and len(set(map(tuple,r)))==len(r) and all(len(m)==3 and all(type(v)==bool for v in m) for m in r); pos={tuple(m):i for i,m in enumerate(r)}\nfor m in r:\n for i,v in enumerate(m):\n  if v:\n   a=m[:]; a[i]=False; assert pos[tuple(m)]<pos[tuple(a)]"
   ],
   [
    "6 bonus",
    "r=combinaisons_bonus(6); assert len(r)==2**6 and len(set(map(tuple,r)))==len(r) and all(len(m)==6 and all(type(v)==bool for v in m) for m in r); pos={tuple(m):i for i,m in enumerate(r)}\nfor m in r:\n for i,v in enumerate(m):\n  if v:\n   a=m[:]; a[i]=False; assert pos[tuple(m)]<pos[tuple(a)]"
   ]
  ],
  "x25-13": [
   [
    "Bonus activé",
    "assert set(trouver_sauts_possibles([(0,1)],[[(1,0)],[(1,1)]],[True,False]))=={(0,1),(1,0)}"
   ],
   [
    "Aucun bonus",
    "assert set(trouver_sauts_possibles([(0,1)],[],[]))=={(0,1)}"
   ]
  ],
  "x24-3": [
   [
    "taille_minimale([3, 5, 2],)",
    "assert taille_minimale([3, 5, 2],) == 12, \"résultat différent de la référence\""
   ],
   [
    "taille_minimale([1],)",
    "assert taille_minimale([1],) == 1, \"résultat différent de la référence\""
   ],
   [
    "taille_minimale([1, 1, 1],)",
    "assert taille_minimale([1, 1, 1],) == 5, \"résultat différent de la référence\""
   ],
   [
    "taille_minimale([7, 2],)",
    "assert taille_minimale([7, 2],) == 10, \"résultat différent de la référence\""
   ]
  ],
  "m23-23": [
   [
    "Cas 1",
    "memo={5:0}; assert progd_memo(0,[2, 4, 2, 6, 6],10,memo)==26; assert 0 in memo"
   ],
   [
    "Cas 2",
    "memo={0:0}; assert progd_memo(0,[],10,memo)==0; assert 0 in memo"
   ],
   [
    "Cas 3",
    "memo={3:0}; assert progd_memo(1,[2, 2, 2],4,memo)==8; assert 1 in memo"
   ],
   [
    "Cas 4",
    "memo={70:0}; assert progd_memo(0,[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],8,memo)==34; assert 0 in memo"
   ],
   [
    "Cas 5",
    "memo={9:0}; assert progd_memo(0,[4, 3, 5, 3, 2, 4, 1, 3, 4],8,memo)==17; assert 0 in memo"
   ],
   [
    "Cas 6",
    "memo={9:0}; assert progd_memo(0,[3, 4, 5, 2, 5, 1, 5, 2, 4],8,memo)==11; assert 0 in memo"
   ],
   [
    "Cas 7",
    "memo={9:0}; assert progd_memo(0,[3, 2, 3, 2, 1, 5, 2, 1, 5],8,memo)==5; assert 0 in memo"
   ],
   [
    "Cas 8",
    "memo={9:0}; assert progd_memo(0,[3, 4, 1, 1, 1, 5, 2, 1, 4],8,memo)==13; assert 0 in memo"
   ],
   [
    "Cas 9",
    "memo={9:0}; assert progd_memo(0,[4, 1, 4, 2, 5, 3, 5, 5, 2],8,memo)==48; assert 0 in memo"
   ],
   [
    "Cas 10",
    "memo={9:0}; assert progd_memo(0,[1, 5, 2, 5, 1, 4, 5, 4, 5],8,memo)==39; assert 0 in memo"
   ],
   [
    "Cas 11",
    "memo={9:0}; assert progd_memo(0,[4, 4, 5, 4, 5, 1, 1, 2, 3],8,memo)==58; assert 0 in memo"
   ],
   [
    "Cas 12",
    "memo={9:0}; assert progd_memo(0,[3, 3, 4, 3, 1, 3, 2, 3, 3],8,memo)==2; assert 0 in memo"
   ]
  ],
  "m23-25": [
   [
    "lignes(['Ut', 'enim', 'ad', 'minima', 'veniam'], [2, 3, 4, 4, 5], 10)",
    "assert lignes(['Ut', 'enim', 'ad', 'minima', 'veniam'], [2, 3, 4, 4, 5], 10) == [['Ut', 'enim'], ['ad', 'minima'], ['veniam']], \"résultat différent de la référence\""
   ],
   [
    "lignes([], [], 5)",
    "assert lignes([], [], 5) == [], \"résultat différent de la référence\""
   ],
   [
    "lignes(['a', 'b', 'c'], [1, 3, 3], 4)",
    "assert lignes(['a', 'b', 'c'], [1, 3, 3], 4) == [['a'], ['b', 'c']], \"résultat différent de la référence\""
   ],
   [
    "lignes(['abc'], [1], 5)",
    "assert lignes(['abc'], [1], 5) == [['abc']], \"résultat différent de la référence\""
   ]
  ],
  "m23-26": [
   [
    "Exemple",
    "assert formatage([['Ut','enim'],['ad','minima'],['veniam']],10)=='Ut    enim\\nad  minima\\nveniam'"
   ],
   [
    "Répartition équitable",
    "import re; r=formatage([['a','b','c']],8); assert r.split()==['a','b','c'] and len(r)==8; g=[len(x) for x in re.findall(r' +',r)]; assert max(g)-min(g)<=1"
   ],
   [
    "Un mot",
    "assert formatage([['abc']],10)=='abc'"
   ]
  ],
  "m24-23": [
   [
    "K=1, N=1",
    "Obs=[1]; P=[[0.37126603358500077]]; E=[[0.5732297585167517], [0.7650819979608962], [0.1794084685157482]]; K=1; N=1; T,A=construireTableauViterbi(Obs,P,E,K,N)\nassert len(T)==len(A)==K and all(len(r)==N for r in T+A)\nfor i in range(K):\n assert abs(T[i][0]-E[Obs[0]][i])<1e-10 and A[i][0]==-1\n for j in range(1,N):\n  vals=[T[k][j-1]*P[k][i]*E[Obs[j]][i] for k in range(K)]\n  assert abs(T[i][j]-max(vals))<1e-10 and 0<=A[i][j]<K and abs(vals[A[i][j]]-max(vals))<1e-10"
   ],
   [
    "K=2, N=2",
    "Obs=[2, 1]; P=[[0.8225676183334251, 0.43015437597568906], [0.5189973043333064, 0.2221679514322754]]; E=[[0.4272430542370935, 0.38824612054530716], [0.7719185770100979, 0.10261317903768796], [0.549971366082435, 0.17804952768967286]]; K=2; N=2; T,A=construireTableauViterbi(Obs,P,E,K,N)\nassert len(T)==len(A)==K and all(len(r)==N for r in T+A)\nfor i in range(K):\n assert abs(T[i][0]-E[Obs[0]][i])<1e-10 and A[i][0]==-1\n for j in range(1,N):\n  vals=[T[k][j-1]*P[k][i]*E[Obs[j]][i] for k in range(K)]\n  assert abs(T[i][j]-max(vals))<1e-10 and 0<=A[i][j]<K and abs(vals[A[i][j]]-max(vals))<1e-10"
   ],
   [
    "K=3, N=3",
    "Obs=[0, 1, 1]; P=[[0.03684608961256153, 0.2765476293735186, 0.34417848737588375], [0.6369296366414156, 0.05205881978584803, 0.45926203853119574], [0.20879343405112338, 0.2818957973691134, 0.4762624330591243]]; E=[[0.958748101111798, 0.4810245054953721, 0.9558918773273261], [0.1675630022937611, 0.924249742544119, 0.3641927777372398], [0.1892322806003539, 0.7485277743628934, 0.9120418921628111]]; K=3; N=3; T,A=construireTableauViterbi(Obs,P,E,K,N)\nassert len(T)==len(A)==K and all(len(r)==N for r in T+A)\nfor i in range(K):\n assert abs(T[i][0]-E[Obs[0]][i])<1e-10 and A[i][0]==-1\n for j in range(1,N):\n  vals=[T[k][j-1]*P[k][i]*E[Obs[j]][i] for k in range(K)]\n  assert abs(T[i][j]-max(vals))<1e-10 and 0<=A[i][j]<K and abs(vals[A[i][j]]-max(vals))<1e-10"
   ],
   [
    "K=4, N=4",
    "Obs=[2, 1, 2, 1]; P=[[0.1795400101064646, 0.794945947890206, 0.5014066326619904, 0.2475557298889539], [0.11605849850039973, 0.3609521686918671, 0.546562295433875, 0.1548066439025816], [0.9275070825402172, 0.881965777184085, 0.6685875194665363, 0.2794404375509252], [0.11810738764341333, 0.7841749752107045, 0.5022017544313407, 0.48974759598824635]]; E=[[0.3537368272444462, 0.6845310028394863, 0.44483096073805095, 0.7388153237264428], [0.44879704930872744, 0.6168838878957152, 0.0459963402025777, 0.33000115263390284], [0.8621634506819547, 0.6402315474746479, 0.44509850222390723, 0.7921069280361347]]; K=4; N=4; T,A=construireTableauViterbi(Obs,P,E,K,N)\nassert len(T)==len(A)==K and all(len(r)==N for r in T+A)\nfor i in range(K):\n assert abs(T[i][0]-E[Obs[0]][i])<1e-10 and A[i][0]==-1\n for j in range(1,N):\n  vals=[T[k][j-1]*P[k][i]*E[Obs[j]][i] for k in range(K)]\n  assert abs(T[i][j]-max(vals))<1e-10 and 0<=A[i][j]<K and abs(vals[A[i][j]]-max(vals))<1e-10"
   ],
   [
    "K=1, N=5",
    "Obs=[1, 1, 0, 0, 0]; P=[[0.02851727368902357]]; E=[[0.0036920658804827644], [0.027259537068991424], [0.5580205759885685]]; K=1; N=5; T,A=construireTableauViterbi(Obs,P,E,K,N)\nassert len(T)==len(A)==K and all(len(r)==N for r in T+A)\nfor i in range(K):\n assert abs(T[i][0]-E[Obs[0]][i])<1e-10 and A[i][0]==-1\n for j in range(1,N):\n  vals=[T[k][j-1]*P[k][i]*E[Obs[j]][i] for k in range(K)]\n  assert abs(T[i][j]-max(vals))<1e-10 and 0<=A[i][j]<K and abs(vals[A[i][j]]-max(vals))<1e-10"
   ],
   [
    "K=2, N=6",
    "Obs=[0, 2, 2, 1, 1, 2]; P=[[0.43527899288960326, 0.9794775475471323], [0.559931781666012, 0.6247386687904641]]; E=[[0.919934108379581, 0.9619876985096575], [0.7604342925489292, 0.4176558064756952], [0.5884354419475211, 0.9009615734571986]]; K=2; N=6; T,A=construireTableauViterbi(Obs,P,E,K,N)\nassert len(T)==len(A)==K and all(len(r)==N for r in T+A)\nfor i in range(K):\n assert abs(T[i][0]-E[Obs[0]][i])<1e-10 and A[i][0]==-1\n for j in range(1,N):\n  vals=[T[k][j-1]*P[k][i]*E[Obs[j]][i] for k in range(K)]\n  assert abs(T[i][j]-max(vals))<1e-10 and 0<=A[i][j]<K and abs(vals[A[i][j]]-max(vals))<1e-10"
   ],
   [
    "K=3, N=1",
    "Obs=[0]; P=[[0.735835316665764, 0.5633272391626525, 0.017112014359287886], [0.7101313185350905, 0.9038063290036856, 0.7977312806094494], [0.8974765917136619, 0.9105102525314144, 0.5349338144076542]]; E=[[0.7891161659884908, 0.379471337738705, 0.09829380147370492], [0.35316918931110286, 0.3121132200263218, 0.9340234234405675], [0.689112534273982, 0.5416127330938206, 0.6221084267730591]]; K=3; N=1; T,A=construireTableauViterbi(Obs,P,E,K,N)\nassert len(T)==len(A)==K and all(len(r)==N for r in T+A)\nfor i in range(K):\n assert abs(T[i][0]-E[Obs[0]][i])<1e-10 and A[i][0]==-1\n for j in range(1,N):\n  vals=[T[k][j-1]*P[k][i]*E[Obs[j]][i] for k in range(K)]\n  assert abs(T[i][j]-max(vals))<1e-10 and 0<=A[i][j]<K and abs(vals[A[i][j]]-max(vals))<1e-10"
   ],
   [
    "K=4, N=2",
    "Obs=[2, 1]; P=[[0.21191451351534507, 0.599002649639688, 0.6791215866368786, 0.5806831065249379], [0.07173214410902784, 0.3557589301734654, 0.08235536281228673, 0.33246808604753486], [0.6865317083190193, 0.7207171344196595, 0.3105954430682317, 0.17971296429356176], [0.6784133736744012, 0.6371371294163661, 0.4360230368793345, 0.17579716466173745]]; E=[[0.2091570681916386, 0.6229917216575823, 0.48537066712505683, 0.056666014100585804], [0.5942091818248112, 0.4569553005572007, 0.8842866147119506, 0.09687566715327012], [0.2243342102149457, 0.9638787013315481, 0.3664845323539745, 0.8487850740651447]]; K=4; N=2; T,A=construireTableauViterbi(Obs,P,E,K,N)\nassert len(T)==len(A)==K and all(len(r)==N for r in T+A)\nfor i in range(K):\n assert abs(T[i][0]-E[Obs[0]][i])<1e-10 and A[i][0]==-1\n for j in range(1,N):\n  vals=[T[k][j-1]*P[k][i]*E[Obs[j]][i] for k in range(K)]\n  assert abs(T[i][j]-max(vals))<1e-10 and 0<=A[i][j]<K and abs(vals[A[i][j]]-max(vals))<1e-10"
   ],
   [
    "K=1, N=3",
    "Obs=[1, 0, 2]; P=[[0.2960538359014665]]; E=[[0.5164008805070923], [0.1466942466872524], [0.9026861913360219]]; K=1; N=3; T,A=construireTableauViterbi(Obs,P,E,K,N)\nassert len(T)==len(A)==K and all(len(r)==N for r in T+A)\nfor i in range(K):\n assert abs(T[i][0]-E[Obs[0]][i])<1e-10 and A[i][0]==-1\n for j in range(1,N):\n  vals=[T[k][j-1]*P[k][i]*E[Obs[j]][i] for k in range(K)]\n  assert abs(T[i][j]-max(vals))<1e-10 and 0<=A[i][j]<K and abs(vals[A[i][j]]-max(vals))<1e-10"
   ],
   [
    "K=2, N=4",
    "Obs=[1, 2, 2, 1]; P=[[0.4646301447514719, 0.606530312455373], [0.8428773262055269, 0.2498762939883139]]; E=[[0.45963197041630244, 0.8548198569509322], [0.8316700069031133, 0.22750489717378353], [0.5379903964613614, 0.7612978129973421]]; K=2; N=4; T,A=construireTableauViterbi(Obs,P,E,K,N)\nassert len(T)==len(A)==K and all(len(r)==N for r in T+A)\nfor i in range(K):\n assert abs(T[i][0]-E[Obs[0]][i])<1e-10 and A[i][0]==-1\n for j in range(1,N):\n  vals=[T[k][j-1]*P[k][i]*E[Obs[j]][i] for k in range(K)]\n  assert abs(T[i][j]-max(vals))<1e-10 and 0<=A[i][j]<K and abs(vals[A[i][j]]-max(vals))<1e-10"
   ]
  ],
  "x23-8": [
   [
    "Vide",
    "assert poids([])==0"
   ],
   [
    "Insertion",
    "assert poids([tranche(0,[],0,['a','b'])])==2"
   ],
   [
    "Plusieurs tranches",
    "assert poids([tranche(0,['a'],0,['b','c']),tranche(3,['d'],4,[])])==4"
   ]
  ],
  "x23-10": [
   [
    "levenshtein([], [])",
    "assert levenshtein([], []) == [[0]], \"résultat différent de la référence\""
   ],
   [
    "levenshtein([], ['a', 'b', 'c'])",
    "assert levenshtein([], ['a', 'b', 'c']) == [[0, 1, 2, 3]], \"résultat différent de la référence\""
   ],
   [
    "levenshtein(['a', 'b', 'c'], [])",
    "assert levenshtein(['a', 'b', 'c'], []) == [[0], [1], [2], [3]], \"résultat différent de la référence\""
   ],
   [
    "levenshtein(['a', 'b', 'c'], ['a', 'b', 'c'])",
    "assert levenshtein(['a', 'b', 'c'], ['a', 'b', 'c']) == [[0, 1, 2, 3], [1, 0, 1, 2], [2, 1, 0, 1], [3, 2, 1, 0]], \"résultat différent de la référence\""
   ],
   [
    "levenshtein(['a'], ['b'])",
    "assert levenshtein(['a'], ['b']) == [[0, 1], [1, 2]], \"résultat différent de la référence\""
   ],
   [
    "levenshtein(['a', 'b'], ['b', 'a'])",
    "assert levenshtein(['a', 'b'], ['b', 'a']) == [[0, 1, 2], [1, 2, 1], [2, 1, 2]], \"résultat différent de la référence\""
   ],
   [
    "levenshtein(['b', 'a', 'n', 'a', 'n', 'a'], ['a', 'n', 'a', 'n', 'a', 's'])",
    "assert levenshtein(['b', 'a', 'n', 'a', 'n', 'a'], ['a', 'n', 'a', 'n', 'a', 's']) == [[0, 1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5, 6, 7], [2, 1, 2, 3, 4, 5, 6], [3, 2, 1, 2, 3, 4, 5], [4, 3, 2, 1, 2, 3, 4], [5, 4, 3, 2, 1, 2, 3], [6, 5, 4, 3, 2, 1, 2]], \"résultat différent de la référence\""
   ],
   [
    "levenshtein(['b', 'c', 'b', 'c', 'b', 'c', 'a', 'b', 'b', 'a', 'a', 'a'], ['b', 'a', 'a', 'c', 'a', 'c', 'b', 'b', 'c', 'c', 'a', 'a', 'b', 'c', 'b'])",
    "assert levenshtein(['b', 'c', 'b', 'c', 'b', 'c', 'a', 'b', 'b', 'a', 'a', 'a'], ['b', 'a', 'a', 'c', 'a', 'c', 'b', 'b', 'c', 'c', 'a', 'a', 'b', 'c', 'b']) == [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], [1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], [2, 1, 2, 3, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [3, 2, 3, 4, 3, 4, 5, 4, 5, 6, 7, 8, 9, 10, 11, 12], [4, 3, 4, 5, 4, 5, 4, 5, 6, 5, 6, 7, 8, 9, 10, 11], [5, 4, 5, 6, 5, 6, 5, 4, 5, 6, 7, 8, 9, 8, 9, 10], [6, 5, 6, 7, 6, 7, 6, 5, 6, 5, 6, 7, 8, 9, 8, 9], [7, 6, 5, 6, 7, 6, 7, 6, 7, 6, 7, 6, 7, 8, 9, 10], [8, 7, 6, 7, 8, 7, 8, 7, 6, 7, 8, 7, 8, 7, 8, 9], [9, 8, 7, 8, 9, 8, 9, 8, 7, 8, 9, 8, 9, 8, 9, 8], [10, 9, 8, 7, 8, 9, 10, 9, 8, 9, 10, 9, 8, 9, 10, 9], [11, 10, 9, 8, 9, 8, 9, 10, 9, 10, 11, 10, 9, 10, 11, 10], [12, 11, 10, 9, 10, 9, 10, 11, 10, 11, 12, 11, 10, 11, 12, 11]], \"résultat différent de la référence\""
   ],
   [
    "levenshtein(['c', 'b', 'b', 'a', 'b', 'b', 'b', 'b', 'c', 'a', 'a', 'a'], ['c', 'b', 'a', 'c', 'c', 'c', 'b', 'c', 'a', 'a', 'c', 'c', 'a', 'c', 'a'])",
    "assert levenshtein(['c', 'b', 'b', 'a', 'b', 'b', 'b', 'b', 'c', 'a', 'a', 'a'], ['c', 'b', 'a', 'c', 'c', 'c', 'b', 'c', 'a', 'a', 'c', 'c', 'a', 'c', 'a']) == [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], [1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], [2, 1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [3, 2, 1, 2, 3, 4, 5, 4, 5, 6, 7, 8, 9, 10, 11, 12], [4, 3, 2, 1, 2, 3, 4, 5, 6, 5, 6, 7, 8, 9, 10, 11], [5, 4, 3, 2, 3, 4, 5, 4, 5, 6, 7, 8, 9, 10, 11, 12], [6, 5, 4, 3, 4, 5, 6, 5, 6, 7, 8, 9, 10, 11, 12, 13], [7, 6, 5, 4, 5, 6, 7, 6, 7, 8, 9, 10, 11, 12, 13, 14], [8, 7, 6, 5, 6, 7, 8, 7, 8, 9, 10, 11, 12, 13, 14, 15], [9, 8, 7, 6, 5, 6, 7, 8, 7, 8, 9, 10, 11, 12, 13, 14], [10, 9, 8, 7, 6, 7, 8, 9, 8, 7, 8, 9, 10, 11, 12, 13], [11, 10, 9, 8, 7, 8, 9, 10, 9, 8, 7, 8, 9, 10, 11, 12], [12, 11, 10, 9, 8, 9, 10, 11, 10, 9, 8, 9, 10, 9, 10, 11]], \"résultat différent de la référence\""
   ],
   [
    "levenshtein(['a', 'a', 'a', 'a', 'c', 'a', 'a', 'a', 'a', 'c', 'b', 'a'], ['c', 'b', 'b', 'b', 'b', 'c', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'c', 'a'])",
    "assert levenshtein(['a', 'a', 'a', 'a', 'c', 'a', 'a', 'a', 'a', 'c', 'b', 'a'], ['c', 'b', 'b', 'b', 'b', 'c', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'c', 'a']) == [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 14], [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 15], [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 16], [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 17], [5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18], [6, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 17], [7, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 18], [8, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 19], [9, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 20], [10, 9, 10, 11, 12, 13, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21], [11, 10, 9, 10, 11, 12, 13, 12, 13, 14, 15, 16, 17, 18, 19, 20], [12, 11, 10, 11, 12, 13, 14, 13, 14, 15, 16, 17, 18, 19, 20, 19]], \"résultat différent de la référence\""
   ],
   [
    "levenshtein(['c', 'b', 'c', 'c', 'c', 'c', 'b', 'b', 'b', 'c', 'c', 'a'], ['a', 'a', 'a', 'a', 'a', 'a', 'a', 'c', 'b', 'c', 'c', 'c', 'c', 'a', 'a'])",
    "assert levenshtein(['c', 'b', 'c', 'c', 'c', 'c', 'b', 'b', 'b', 'c', 'c', 'a'], ['a', 'a', 'a', 'a', 'a', 'a', 'a', 'c', 'b', 'c', 'c', 'c', 'c', 'a', 'a']) == [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], [1, 2, 3, 4, 5, 6, 7, 8, 7, 8, 9, 10, 11, 12, 13, 14], [2, 3, 4, 5, 6, 7, 8, 9, 8, 7, 8, 9, 10, 11, 12, 13], [3, 4, 5, 6, 7, 8, 9, 10, 9, 8, 7, 8, 9, 10, 11, 12], [4, 5, 6, 7, 8, 9, 10, 11, 10, 9, 8, 7, 8, 9, 10, 11], [5, 6, 7, 8, 9, 10, 11, 12, 11, 10, 9, 8, 7, 8, 9, 10], [6, 7, 8, 9, 10, 11, 12, 13, 12, 11, 10, 9, 8, 7, 8, 9], [7, 8, 9, 10, 11, 12, 13, 14, 13, 12, 11, 10, 9, 8, 9, 10], [8, 9, 10, 11, 12, 13, 14, 15, 14, 13, 12, 11, 10, 9, 10, 11], [9, 10, 11, 12, 13, 14, 15, 16, 15, 14, 13, 12, 11, 10, 11, 12], [10, 11, 12, 13, 14, 15, 16, 17, 16, 15, 14, 13, 12, 11, 12, 13], [11, 12, 13, 14, 15, 16, 17, 18, 17, 16, 15, 14, 13, 12, 13, 14], [12, 11, 12, 13, 14, 15, 16, 17, 18, 17, 16, 15, 14, 13, 12, 13]], \"résultat différent de la référence\""
   ],
   [
    "levenshtein(['c', 'b', 'a', 'c', 'b', 'b', 'a', 'a', 'a', 'b', 'c', 'c'], ['c', 'c', 'b', 'a', 'c', 'b', 'c', 'a', 'a', 'b', 'c', 'c', 'c', 'b', 'b'])",
    "assert levenshtein(['c', 'b', 'a', 'c', 'b', 'b', 'a', 'a', 'a', 'b', 'c', 'c'], ['c', 'c', 'b', 'a', 'c', 'b', 'c', 'a', 'a', 'b', 'c', 'c', 'c', 'b', 'b']) == [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], [1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], [2, 1, 2, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [3, 2, 3, 2, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], [4, 3, 2, 3, 2, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], [5, 4, 3, 2, 3, 2, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], [6, 5, 4, 3, 4, 3, 2, 3, 4, 5, 4, 5, 6, 7, 8, 9], [7, 6, 5, 4, 3, 4, 3, 4, 3, 4, 5, 6, 7, 8, 9, 10], [8, 7, 6, 5, 4, 5, 4, 5, 4, 3, 4, 5, 6, 7, 8, 9], [9, 8, 7, 6, 5, 6, 5, 6, 5, 4, 5, 6, 7, 8, 9, 10], [10, 9, 8, 7, 6, 7, 6, 7, 6, 5, 4, 5, 6, 7, 8, 9], [11, 10, 9, 8, 7, 6, 7, 6, 7, 6, 5, 4, 5, 6, 7, 8], [12, 11, 10, 9, 8, 7, 8, 7, 8, 7, 6, 5, 4, 5, 6, 7]], \"résultat différent de la référence\""
   ],
   [
    "levenshtein(['c', 'c', 'b', 'a', 'b', 'b', 'b', 'a', 'b', 'b', 'a', 'b'], ['c', 'c', 'a', 'b', 'a', 'c', 'b', 'a', 'b', 'b', 'b', 'b', 'a', 'b', 'c'])",
    "assert levenshtein(['c', 'c', 'b', 'a', 'b', 'b', 'b', 'a', 'b', 'b', 'a', 'b'], ['c', 'c', 'a', 'b', 'a', 'c', 'b', 'a', 'b', 'b', 'b', 'b', 'a', 'b', 'c']) == [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], [1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], [2, 1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [3, 2, 1, 2, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], [4, 3, 2, 1, 2, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], [5, 4, 3, 2, 1, 2, 3, 2, 3, 4, 5, 6, 7, 8, 9, 10], [6, 5, 4, 3, 2, 3, 4, 3, 4, 3, 4, 5, 6, 7, 8, 9], [7, 6, 5, 4, 3, 4, 5, 4, 5, 4, 3, 4, 5, 6, 7, 8], [8, 7, 6, 5, 4, 3, 4, 5, 4, 5, 4, 5, 6, 5, 6, 7], [9, 8, 7, 6, 5, 4, 5, 4, 5, 4, 5, 4, 5, 6, 5, 6], [10, 9, 8, 7, 6, 5, 6, 5, 6, 5, 4, 5, 4, 5, 6, 7], [11, 10, 9, 8, 7, 6, 7, 6, 5, 6, 5, 6, 5, 4, 5, 6], [12, 11, 10, 9, 8, 7, 8, 7, 6, 5, 6, 5, 6, 5, 4, 5]], \"résultat différent de la référence\""
   ],
   [
    "levenshtein(['a', 'b', 'b', 'a', 'b', 'a', 'a', 'b', 'b', 'c', 'a', 'a'], ['b', 'b', 'b', 'b', 'a', 'c', 'a', 'a', 'c', 'c', 'c', 'a', 'b', 'a', 'c'])",
    "assert levenshtein(['a', 'b', 'b', 'a', 'b', 'a', 'a', 'b', 'b', 'c', 'a', 'a'], ['b', 'b', 'b', 'b', 'a', 'c', 'a', 'a', 'c', 'c', 'c', 'a', 'b', 'a', 'c']) == [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], [1, 2, 3, 4, 5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], [2, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 11, 12, 13], [3, 2, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], [4, 3, 2, 3, 4, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [5, 4, 3, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 10, 11, 12], [6, 5, 4, 3, 4, 3, 4, 5, 6, 7, 8, 9, 10, 11, 10, 11], [7, 6, 5, 4, 5, 4, 5, 4, 5, 6, 7, 8, 9, 10, 11, 12], [8, 7, 6, 5, 4, 5, 6, 5, 6, 7, 8, 9, 10, 9, 10, 11], [9, 8, 7, 6, 5, 6, 7, 6, 7, 8, 9, 10, 11, 10, 11, 12], [10, 9, 8, 7, 6, 7, 6, 7, 8, 7, 8, 9, 10, 11, 12, 11], [11, 10, 9, 8, 7, 6, 7, 6, 7, 8, 9, 10, 9, 10, 11, 12], [12, 11, 10, 9, 8, 7, 8, 7, 6, 7, 8, 9, 10, 11, 10, 11]], \"résultat différent de la référence\""
   ],
   [
    "levenshtein(['a', 'a', 'b', 'b', 'b', 'b', 'c', 'b', 'c', 'b', 'b', 'b'], ['c', 'c', 'a', 'b', 'c', 'b', 'b', 'b', 'c', 'b', 'a', 'a', 'c', 'c', 'b'])",
    "assert levenshtein(['a', 'a', 'b', 'b', 'b', 'b', 'c', 'b', 'c', 'b', 'b', 'b'], ['c', 'c', 'a', 'b', 'c', 'b', 'b', 'b', 'c', 'b', 'a', 'a', 'c', 'c', 'b']) == [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], [1, 2, 3, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], [2, 3, 4, 3, 4, 5, 6, 7, 8, 9, 10, 9, 10, 11, 12, 13], [3, 4, 5, 4, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 12], [4, 5, 6, 5, 4, 5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [5, 6, 7, 6, 5, 6, 5, 4, 5, 6, 7, 8, 9, 10, 11, 12], [6, 7, 8, 7, 6, 7, 6, 5, 4, 5, 6, 7, 8, 9, 10, 11], [7, 6, 7, 8, 7, 6, 7, 6, 5, 4, 5, 6, 7, 8, 9, 10], [8, 7, 8, 9, 8, 7, 6, 7, 6, 5, 4, 5, 6, 7, 8, 9], [9, 8, 7, 8, 9, 8, 7, 8, 7, 6, 5, 6, 7, 6, 7, 8], [10, 9, 8, 9, 8, 9, 8, 7, 8, 7, 6, 7, 8, 7, 8, 7], [11, 10, 9, 10, 9, 10, 9, 8, 7, 8, 7, 8, 9, 8, 9, 8], [12, 11, 10, 11, 10, 11, 10, 9, 8, 9, 8, 9, 10, 9, 10, 9]], \"résultat différent de la référence\""
   ]
  ],
  "x23-11": [
   [
    "'' → ''",
    "a=[];b=[];M=[[0]];d=différentiel(a,b,M); i=j=0; w=0\nfor k,t in enumerate(d):\n x,y= début_avant(t),début_après(t);u,v=avant(t),après(t)\n assert i<=x<=len(a) and j<=y<=len(b) and (k==0 or (i<x and j<y))\n assert a[i:x]==b[j:y] and a[x:x+len(u)]==u and b[y:y+len(v)]==v and (u or v) and not set(u)&set(v)\n i=x+len(u);j=y+len(v);w+=len(u)+len(v)\nassert a[i:]==b[j:] and w==M[-1][-1]"
   ],
   [
    "'' → 'abc'",
    "a=[];b=['a', 'b', 'c'];M=[[0, 1, 2, 3]];d=différentiel(a,b,M); i=j=0; w=0\nfor k,t in enumerate(d):\n x,y= début_avant(t),début_après(t);u,v=avant(t),après(t)\n assert i<=x<=len(a) and j<=y<=len(b) and (k==0 or (i<x and j<y))\n assert a[i:x]==b[j:y] and a[x:x+len(u)]==u and b[y:y+len(v)]==v and (u or v) and not set(u)&set(v)\n i=x+len(u);j=y+len(v);w+=len(u)+len(v)\nassert a[i:]==b[j:] and w==M[-1][-1]"
   ],
   [
    "'abc' → ''",
    "a=['a', 'b', 'c'];b=[];M=[[0], [1], [2], [3]];d=différentiel(a,b,M); i=j=0; w=0\nfor k,t in enumerate(d):\n x,y= début_avant(t),début_après(t);u,v=avant(t),après(t)\n assert i<=x<=len(a) and j<=y<=len(b) and (k==0 or (i<x and j<y))\n assert a[i:x]==b[j:y] and a[x:x+len(u)]==u and b[y:y+len(v)]==v and (u or v) and not set(u)&set(v)\n i=x+len(u);j=y+len(v);w+=len(u)+len(v)\nassert a[i:]==b[j:] and w==M[-1][-1]"
   ],
   [
    "'abc' → 'abc'",
    "a=['a', 'b', 'c'];b=['a', 'b', 'c'];M=[[0, 1, 2, 3], [1, 0, 1, 2], [2, 1, 0, 1], [3, 2, 1, 0]];d=différentiel(a,b,M); i=j=0; w=0\nfor k,t in enumerate(d):\n x,y= début_avant(t),début_après(t);u,v=avant(t),après(t)\n assert i<=x<=len(a) and j<=y<=len(b) and (k==0 or (i<x and j<y))\n assert a[i:x]==b[j:y] and a[x:x+len(u)]==u and b[y:y+len(v)]==v and (u or v) and not set(u)&set(v)\n i=x+len(u);j=y+len(v);w+=len(u)+len(v)\nassert a[i:]==b[j:] and w==M[-1][-1]"
   ],
   [
    "'a' → 'b'",
    "a=['a'];b=['b'];M=[[0, 1], [1, 2]];d=différentiel(a,b,M); i=j=0; w=0\nfor k,t in enumerate(d):\n x,y= début_avant(t),début_après(t);u,v=avant(t),après(t)\n assert i<=x<=len(a) and j<=y<=len(b) and (k==0 or (i<x and j<y))\n assert a[i:x]==b[j:y] and a[x:x+len(u)]==u and b[y:y+len(v)]==v and (u or v) and not set(u)&set(v)\n i=x+len(u);j=y+len(v);w+=len(u)+len(v)\nassert a[i:]==b[j:] and w==M[-1][-1]"
   ],
   [
    "'ab' → 'ba'",
    "a=['a', 'b'];b=['b', 'a'];M=[[0, 1, 2], [1, 2, 1], [2, 1, 2]];d=différentiel(a,b,M); i=j=0; w=0\nfor k,t in enumerate(d):\n x,y= début_avant(t),début_après(t);u,v=avant(t),après(t)\n assert i<=x<=len(a) and j<=y<=len(b) and (k==0 or (i<x and j<y))\n assert a[i:x]==b[j:y] and a[x:x+len(u)]==u and b[y:y+len(v)]==v and (u or v) and not set(u)&set(v)\n i=x+len(u);j=y+len(v);w+=len(u)+len(v)\nassert a[i:]==b[j:] and w==M[-1][-1]"
   ],
   [
    "'banana' → 'ananas'",
    "a=['b', 'a', 'n', 'a', 'n', 'a'];b=['a', 'n', 'a', 'n', 'a', 's'];M=[[0, 1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5, 6, 7], [2, 1, 2, 3, 4, 5, 6], [3, 2, 1, 2, 3, 4, 5], [4, 3, 2, 1, 2, 3, 4], [5, 4, 3, 2, 1, 2, 3], [6, 5, 4, 3, 2, 1, 2]];d=différentiel(a,b,M); i=j=0; w=0\nfor k,t in enumerate(d):\n x,y= début_avant(t),début_après(t);u,v=avant(t),après(t)\n assert i<=x<=len(a) and j<=y<=len(b) and (k==0 or (i<x and j<y))\n assert a[i:x]==b[j:y] and a[x:x+len(u)]==u and b[y:y+len(v)]==v and (u or v) and not set(u)&set(v)\n i=x+len(u);j=y+len(v);w+=len(u)+len(v)\nassert a[i:]==b[j:] and w==M[-1][-1]"
   ],
   [
    "'bcbcbcabbaaa' → 'baacacbbccaabcb'",
    "a=['b', 'c', 'b', 'c', 'b', 'c', 'a', 'b', 'b', 'a', 'a', 'a'];b=['b', 'a', 'a', 'c', 'a', 'c', 'b', 'b', 'c', 'c', 'a', 'a', 'b', 'c', 'b'];M=[[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], [1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], [2, 1, 2, 3, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [3, 2, 3, 4, 3, 4, 5, 4, 5, 6, 7, 8, 9, 10, 11, 12], [4, 3, 4, 5, 4, 5, 4, 5, 6, 5, 6, 7, 8, 9, 10, 11], [5, 4, 5, 6, 5, 6, 5, 4, 5, 6, 7, 8, 9, 8, 9, 10], [6, 5, 6, 7, 6, 7, 6, 5, 6, 5, 6, 7, 8, 9, 8, 9], [7, 6, 5, 6, 7, 6, 7, 6, 7, 6, 7, 6, 7, 8, 9, 10], [8, 7, 6, 7, 8, 7, 8, 7, 6, 7, 8, 7, 8, 7, 8, 9], [9, 8, 7, 8, 9, 8, 9, 8, 7, 8, 9, 8, 9, 8, 9, 8], [10, 9, 8, 7, 8, 9, 10, 9, 8, 9, 10, 9, 8, 9, 10, 9], [11, 10, 9, 8, 9, 8, 9, 10, 9, 10, 11, 10, 9, 10, 11, 10], [12, 11, 10, 9, 10, 9, 10, 11, 10, 11, 12, 11, 10, 11, 12, 11]];d=différentiel(a,b,M); i=j=0; w=0\nfor k,t in enumerate(d):\n x,y= début_avant(t),début_après(t);u,v=avant(t),après(t)\n assert i<=x<=len(a) and j<=y<=len(b) and (k==0 or (i<x and j<y))\n assert a[i:x]==b[j:y] and a[x:x+len(u)]==u and b[y:y+len(v)]==v and (u or v) and not set(u)&set(v)\n i=x+len(u);j=y+len(v);w+=len(u)+len(v)\nassert a[i:]==b[j:] and w==M[-1][-1]"
   ],
   [
    "'cbbabbbbcaaa' → 'cbacccbcaaccaca'",
    "a=['c', 'b', 'b', 'a', 'b', 'b', 'b', 'b', 'c', 'a', 'a', 'a'];b=['c', 'b', 'a', 'c', 'c', 'c', 'b', 'c', 'a', 'a', 'c', 'c', 'a', 'c', 'a'];M=[[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], [1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], [2, 1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [3, 2, 1, 2, 3, 4, 5, 4, 5, 6, 7, 8, 9, 10, 11, 12], [4, 3, 2, 1, 2, 3, 4, 5, 6, 5, 6, 7, 8, 9, 10, 11], [5, 4, 3, 2, 3, 4, 5, 4, 5, 6, 7, 8, 9, 10, 11, 12], [6, 5, 4, 3, 4, 5, 6, 5, 6, 7, 8, 9, 10, 11, 12, 13], [7, 6, 5, 4, 5, 6, 7, 6, 7, 8, 9, 10, 11, 12, 13, 14], [8, 7, 6, 5, 6, 7, 8, 7, 8, 9, 10, 11, 12, 13, 14, 15], [9, 8, 7, 6, 5, 6, 7, 8, 7, 8, 9, 10, 11, 12, 13, 14], [10, 9, 8, 7, 6, 7, 8, 9, 8, 7, 8, 9, 10, 11, 12, 13], [11, 10, 9, 8, 7, 8, 9, 10, 9, 8, 7, 8, 9, 10, 11, 12], [12, 11, 10, 9, 8, 9, 10, 11, 10, 9, 8, 9, 10, 9, 10, 11]];d=différentiel(a,b,M); i=j=0; w=0\nfor k,t in enumerate(d):\n x,y= début_avant(t),début_après(t);u,v=avant(t),après(t)\n assert i<=x<=len(a) and j<=y<=len(b) and (k==0 or (i<x and j<y))\n assert a[i:x]==b[j:y] and a[x:x+len(u)]==u and b[y:y+len(v)]==v and (u or v) and not set(u)&set(v)\n i=x+len(u);j=y+len(v);w+=len(u)+len(v)\nassert a[i:]==b[j:] and w==M[-1][-1]"
   ],
   [
    "'aaaacaaaacba' → 'cbbbbcbbbbbbbca'",
    "a=['a', 'a', 'a', 'a', 'c', 'a', 'a', 'a', 'a', 'c', 'b', 'a'];b=['c', 'b', 'b', 'b', 'b', 'c', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'c', 'a'];M=[[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 14], [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 15], [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 16], [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 17], [5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18], [6, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 17], [7, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 18], [8, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 19], [9, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 20], [10, 9, 10, 11, 12, 13, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21], [11, 10, 9, 10, 11, 12, 13, 12, 13, 14, 15, 16, 17, 18, 19, 20], [12, 11, 10, 11, 12, 13, 14, 13, 14, 15, 16, 17, 18, 19, 20, 19]];d=différentiel(a,b,M); i=j=0; w=0\nfor k,t in enumerate(d):\n x,y= début_avant(t),début_après(t);u,v=avant(t),après(t)\n assert i<=x<=len(a) and j<=y<=len(b) and (k==0 or (i<x and j<y))\n assert a[i:x]==b[j:y] and a[x:x+len(u)]==u and b[y:y+len(v)]==v and (u or v) and not set(u)&set(v)\n i=x+len(u);j=y+len(v);w+=len(u)+len(v)\nassert a[i:]==b[j:] and w==M[-1][-1]"
   ],
   [
    "'cbccccbbbcca' → 'aaaaaaacbccccaa'",
    "a=['c', 'b', 'c', 'c', 'c', 'c', 'b', 'b', 'b', 'c', 'c', 'a'];b=['a', 'a', 'a', 'a', 'a', 'a', 'a', 'c', 'b', 'c', 'c', 'c', 'c', 'a', 'a'];M=[[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], [1, 2, 3, 4, 5, 6, 7, 8, 7, 8, 9, 10, 11, 12, 13, 14], [2, 3, 4, 5, 6, 7, 8, 9, 8, 7, 8, 9, 10, 11, 12, 13], [3, 4, 5, 6, 7, 8, 9, 10, 9, 8, 7, 8, 9, 10, 11, 12], [4, 5, 6, 7, 8, 9, 10, 11, 10, 9, 8, 7, 8, 9, 10, 11], [5, 6, 7, 8, 9, 10, 11, 12, 11, 10, 9, 8, 7, 8, 9, 10], [6, 7, 8, 9, 10, 11, 12, 13, 12, 11, 10, 9, 8, 7, 8, 9], [7, 8, 9, 10, 11, 12, 13, 14, 13, 12, 11, 10, 9, 8, 9, 10], [8, 9, 10, 11, 12, 13, 14, 15, 14, 13, 12, 11, 10, 9, 10, 11], [9, 10, 11, 12, 13, 14, 15, 16, 15, 14, 13, 12, 11, 10, 11, 12], [10, 11, 12, 13, 14, 15, 16, 17, 16, 15, 14, 13, 12, 11, 12, 13], [11, 12, 13, 14, 15, 16, 17, 18, 17, 16, 15, 14, 13, 12, 13, 14], [12, 11, 12, 13, 14, 15, 16, 17, 18, 17, 16, 15, 14, 13, 12, 13]];d=différentiel(a,b,M); i=j=0; w=0\nfor k,t in enumerate(d):\n x,y= début_avant(t),début_après(t);u,v=avant(t),après(t)\n assert i<=x<=len(a) and j<=y<=len(b) and (k==0 or (i<x and j<y))\n assert a[i:x]==b[j:y] and a[x:x+len(u)]==u and b[y:y+len(v)]==v and (u or v) and not set(u)&set(v)\n i=x+len(u);j=y+len(v);w+=len(u)+len(v)\nassert a[i:]==b[j:] and w==M[-1][-1]"
   ],
   [
    "'cbacbbaaabcc' → 'ccbacbcaabcccbb'",
    "a=['c', 'b', 'a', 'c', 'b', 'b', 'a', 'a', 'a', 'b', 'c', 'c'];b=['c', 'c', 'b', 'a', 'c', 'b', 'c', 'a', 'a', 'b', 'c', 'c', 'c', 'b', 'b'];M=[[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], [1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], [2, 1, 2, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [3, 2, 3, 2, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], [4, 3, 2, 3, 2, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], [5, 4, 3, 2, 3, 2, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], [6, 5, 4, 3, 4, 3, 2, 3, 4, 5, 4, 5, 6, 7, 8, 9], [7, 6, 5, 4, 3, 4, 3, 4, 3, 4, 5, 6, 7, 8, 9, 10], [8, 7, 6, 5, 4, 5, 4, 5, 4, 3, 4, 5, 6, 7, 8, 9], [9, 8, 7, 6, 5, 6, 5, 6, 5, 4, 5, 6, 7, 8, 9, 10], [10, 9, 8, 7, 6, 7, 6, 7, 6, 5, 4, 5, 6, 7, 8, 9], [11, 10, 9, 8, 7, 6, 7, 6, 7, 6, 5, 4, 5, 6, 7, 8], [12, 11, 10, 9, 8, 7, 8, 7, 8, 7, 6, 5, 4, 5, 6, 7]];d=différentiel(a,b,M); i=j=0; w=0\nfor k,t in enumerate(d):\n x,y= début_avant(t),début_après(t);u,v=avant(t),après(t)\n assert i<=x<=len(a) and j<=y<=len(b) and (k==0 or (i<x and j<y))\n assert a[i:x]==b[j:y] and a[x:x+len(u)]==u and b[y:y+len(v)]==v and (u or v) and not set(u)&set(v)\n i=x+len(u);j=y+len(v);w+=len(u)+len(v)\nassert a[i:]==b[j:] and w==M[-1][-1]"
   ],
   [
    "'ccbabbbabbab' → 'ccabacbabbbbabc'",
    "a=['c', 'c', 'b', 'a', 'b', 'b', 'b', 'a', 'b', 'b', 'a', 'b'];b=['c', 'c', 'a', 'b', 'a', 'c', 'b', 'a', 'b', 'b', 'b', 'b', 'a', 'b', 'c'];M=[[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], [1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], [2, 1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [3, 2, 1, 2, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], [4, 3, 2, 1, 2, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], [5, 4, 3, 2, 1, 2, 3, 2, 3, 4, 5, 6, 7, 8, 9, 10], [6, 5, 4, 3, 2, 3, 4, 3, 4, 3, 4, 5, 6, 7, 8, 9], [7, 6, 5, 4, 3, 4, 5, 4, 5, 4, 3, 4, 5, 6, 7, 8], [8, 7, 6, 5, 4, 3, 4, 5, 4, 5, 4, 5, 6, 5, 6, 7], [9, 8, 7, 6, 5, 4, 5, 4, 5, 4, 5, 4, 5, 6, 5, 6], [10, 9, 8, 7, 6, 5, 6, 5, 6, 5, 4, 5, 4, 5, 6, 7], [11, 10, 9, 8, 7, 6, 7, 6, 5, 6, 5, 6, 5, 4, 5, 6], [12, 11, 10, 9, 8, 7, 8, 7, 6, 5, 6, 5, 6, 5, 4, 5]];d=différentiel(a,b,M); i=j=0; w=0\nfor k,t in enumerate(d):\n x,y= début_avant(t),début_après(t);u,v=avant(t),après(t)\n assert i<=x<=len(a) and j<=y<=len(b) and (k==0 or (i<x and j<y))\n assert a[i:x]==b[j:y] and a[x:x+len(u)]==u and b[y:y+len(v)]==v and (u or v) and not set(u)&set(v)\n i=x+len(u);j=y+len(v);w+=len(u)+len(v)\nassert a[i:]==b[j:] and w==M[-1][-1]"
   ],
   [
    "'abbabaabbcaa' → 'bbbbacaacccabac'",
    "a=['a', 'b', 'b', 'a', 'b', 'a', 'a', 'b', 'b', 'c', 'a', 'a'];b=['b', 'b', 'b', 'b', 'a', 'c', 'a', 'a', 'c', 'c', 'c', 'a', 'b', 'a', 'c'];M=[[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], [1, 2, 3, 4, 5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], [2, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 11, 12, 13], [3, 2, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], [4, 3, 2, 3, 4, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [5, 4, 3, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 10, 11, 12], [6, 5, 4, 3, 4, 3, 4, 5, 6, 7, 8, 9, 10, 11, 10, 11], [7, 6, 5, 4, 5, 4, 5, 4, 5, 6, 7, 8, 9, 10, 11, 12], [8, 7, 6, 5, 4, 5, 6, 5, 6, 7, 8, 9, 10, 9, 10, 11], [9, 8, 7, 6, 5, 6, 7, 6, 7, 8, 9, 10, 11, 10, 11, 12], [10, 9, 8, 7, 6, 7, 6, 7, 8, 7, 8, 9, 10, 11, 12, 11], [11, 10, 9, 8, 7, 6, 7, 6, 7, 8, 9, 10, 9, 10, 11, 12], [12, 11, 10, 9, 8, 7, 8, 7, 6, 7, 8, 9, 10, 11, 10, 11]];d=différentiel(a,b,M); i=j=0; w=0\nfor k,t in enumerate(d):\n x,y= début_avant(t),début_après(t);u,v=avant(t),après(t)\n assert i<=x<=len(a) and j<=y<=len(b) and (k==0 or (i<x and j<y))\n assert a[i:x]==b[j:y] and a[x:x+len(u)]==u and b[y:y+len(v)]==v and (u or v) and not set(u)&set(v)\n i=x+len(u);j=y+len(v);w+=len(u)+len(v)\nassert a[i:]==b[j:] and w==M[-1][-1]"
   ],
   [
    "'aabbbbcbcbbb' → 'ccabcbbbcbaaccb'",
    "a=['a', 'a', 'b', 'b', 'b', 'b', 'c', 'b', 'c', 'b', 'b', 'b'];b=['c', 'c', 'a', 'b', 'c', 'b', 'b', 'b', 'c', 'b', 'a', 'a', 'c', 'c', 'b'];M=[[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], [1, 2, 3, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], [2, 3, 4, 3, 4, 5, 6, 7, 8, 9, 10, 9, 10, 11, 12, 13], [3, 4, 5, 4, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 12], [4, 5, 6, 5, 4, 5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [5, 6, 7, 6, 5, 6, 5, 4, 5, 6, 7, 8, 9, 10, 11, 12], [6, 7, 8, 7, 6, 7, 6, 5, 4, 5, 6, 7, 8, 9, 10, 11], [7, 6, 7, 8, 7, 6, 7, 6, 5, 4, 5, 6, 7, 8, 9, 10], [8, 7, 8, 9, 8, 7, 6, 7, 6, 5, 4, 5, 6, 7, 8, 9], [9, 8, 7, 8, 9, 8, 7, 8, 7, 6, 5, 6, 7, 6, 7, 8], [10, 9, 8, 9, 8, 9, 8, 7, 8, 7, 6, 7, 8, 7, 8, 7], [11, 10, 9, 10, 9, 10, 9, 8, 7, 8, 7, 8, 9, 8, 9, 8], [12, 11, 10, 11, 10, 11, 10, 9, 8, 9, 8, 9, 10, 9, 10, 9]];d=différentiel(a,b,M); i=j=0; w=0\nfor k,t in enumerate(d):\n x,y= début_avant(t),début_après(t);u,v=avant(t),après(t)\n assert i<=x<=len(a) and j<=y<=len(b) and (k==0 or (i<x and j<y))\n assert a[i:x]==b[j:y] and a[x:x+len(u)]==u and b[y:y+len(v)]==v and (u or v) and not set(u)&set(v)\n i=x+len(u);j=y+len(v);w+=len(u)+len(v)\nassert a[i:]==b[j:] and w==M[-1][-1]"
   ]
  ],
  "x24-1": [
   [
    "cases_noires([],)",
    "assert cases_noires([],) == 0, \"résultat différent de la référence\""
   ],
   [
    "cases_noires([[], [2, 3], [1]],)",
    "assert cases_noires([[], [2, 3], [1]],) == 6, \"résultat différent de la référence\""
   ],
   [
    "cases_noires([[1], [5], [2, 1]],)",
    "assert cases_noires([[1], [5], [2, 1]],) == 9, \"résultat différent de la référence\""
   ]
  ],
  "x24-2": [
   [
    "compatibles([[2], [1]], [[1, 1], [1]])",
    "assert compatibles([[2], [1]], [[1, 1], [1]]) == True, \"résultat différent de la référence\""
   ],
   [
    "compatibles([[1]], [[2]])",
    "assert compatibles([[1]], [[2]]) == False, \"résultat différent de la référence\""
   ],
   [
    "compatibles([], [])",
    "assert compatibles([], []) == True, \"résultat différent de la référence\""
   ]
  ],
  "x25-4": [
   [
    "sauts_bien_formes([(1, -3), (0, 1)], {})",
    "assert sauts_bien_formes([(1, -3), (0, 1)], {}) == True, \"résultat différent de la référence\""
   ],
   [
    "sauts_bien_formes([(0, 0)], {})",
    "assert sauts_bien_formes([(0, 0)], {}) == False, \"résultat différent de la référence\""
   ],
   [
    "sauts_bien_formes([(1, 0)], {(1, 1): [(-1, 4)]})",
    "assert sauts_bien_formes([(1, 0)], {(1, 1): [(-1, 4)]}) == False, \"résultat différent de la référence\""
   ],
   [
    "sauts_bien_formes([], {})",
    "assert sauts_bien_formes([], {}) == True, \"résultat différent de la référence\""
   ]
  ],
  "x25-10": [
   [
    "code_bonus([],)",
    "assert code_bonus([],) == 0, \"résultat différent de la référence\""
   ],
   [
    "code_bonus([True, False],)",
    "assert code_bonus([True, False],) == 1, \"résultat différent de la référence\""
   ],
   [
    "code_bonus([False, True, True],)",
    "assert code_bonus([False, True, True],) == 6, \"résultat différent de la référence\""
   ],
   [
    "code_bonus([True, True, True, True, True, True, True, True, True, True, True, True, True, True, True, True, True, True, True, True],)",
    "assert code_bonus([True, True, True, True, True, True, True, True, True, True, True, True, True, True, True, True, True, True, True, True],) == 1048575, \"résultat différent de la référence\""
   ]
  ],
  "c22-1": [
   [
    "Cas 1",
    "assert longueur([],2)==0"
   ],
   [
    "Cas 2",
    "assert longueur([\"A\",\"G\",\"A\"],7)==14"
   ],
   [
    "Cas 3",
    "assert longueur([\"D\",\"G\"],4)==0"
   ]
  ],
  "c22-4": [
   [
    "Cas 1",
    "assert contient_demi_tour(list(\"ADDA\"))==True"
   ],
   [
    "Cas 2",
    "assert contient_demi_tour(list(\"GGGA\"))==False"
   ],
   [
    "Cas 3",
    "assert contient_demi_tour(list(\"AGG\"))==True"
   ]
  ],
  "i24-4": [
   [
    "Cas 1",
    "assert tour_joueur1(dict(n=0,score=[0,0],plateau=[4]*12,joueur1=\"A\",joueur2=\"B\")) is True"
   ],
   [
    "Cas 2",
    "assert tour_joueur1(dict(n=1,score=[0,0],plateau=[4]*12,joueur1=\"A\",joueur2=\"B\")) is False"
   ],
   [
    "Cas 3",
    "assert tour_joueur1(dict(n=18,score=[0,0],plateau=[4]*12,joueur1=\"A\",joueur2=\"B\")) is True"
   ]
  ],
  "i24-5": [
   [
    "Cas 1",
    "j=dict(n=0,plateau=list(range(12)),score=[0,0],joueur1=\"A\",joueur2=\"B\");assert tourner_plateau(j)==None;assert j[\"plateau\"]==list(range(6,12))+list(range(6))"
   ],
   [
    "Cas 2",
    "j=dict(n=0,plateau=[4]*12,score=[0,0],joueur1=\"A\",joueur2=\"B\");tourner_plateau(j);assert j[\"plateau\"]==[4]*12"
   ]
  ],
  "i24-7": [
   [
    "Cas 1",
    "j=dict(n=1,score=[1,2],plateau=[3]*12,joueur1=\"A\",joueur2=\"B\");a=copie(j);assert a==j;assert a is not j;assert a[\"score\"] is not j[\"score\"];assert a[\"plateau\"] is not j[\"plateau\"]"
   ]
  ],
  "m22-1": [
   [
    "Cas 1",
    "import math as m, random as r;assert (exp,tanh,randrange,random)==(m.exp,m.tanh,r.randrange,r.random)"
   ]
  ],
  "m22-2": [
   [
    "Cas 1",
    "assert f(0,1)==0"
   ],
   [
    "Cas 2",
    "assert abs(f(1,2)-(1-tanh(.5)))<1e-10"
   ]
  ],
  "m22-3": [
   [
    "Cas 1",
    "assert abs(dicho(lambda x,t:x*x-t,2,0,2,1e-6)-2**.5)<=1e-6"
   ],
   [
    "Cas 2",
    "assert abs(dicho(lambda x,t:t-x,3,0,4,.001)-3)<=.001"
   ],
   [
    "Cas 3",
    "assert abs(dicho(lambda x,t:x,0,0,1,.001))<=.001"
   ]
  ],
  "x22-1": [
   [
    "Cas 1",
    "assert est_sans_rebroussement(list(\"D\"))==True"
   ],
   [
    "Cas 2",
    "assert est_sans_rebroussement(list(\"HD\"))==False"
   ],
   [
    "Cas 3",
    "assert est_sans_rebroussement(list(\"DB\"))==False"
   ],
   [
    "Cas 4",
    "assert est_sans_rebroussement(list(\"BDH\"))==True"
   ],
   [
    "Cas 5",
    "assert est_sans_rebroussement(list(\"DGD\"))==False"
   ]
  ],
  "x22-2": [
   [
    "Cas 1",
    "assert est_une_vallee(list(\"BDH\"))==True"
   ],
   [
    "Cas 2",
    "assert est_une_vallee(list(\"DHDBDH\"))==False"
   ],
   [
    "Cas 3",
    "assert est_une_vallee(list(\"BDGH\"))==False"
   ],
   [
    "Cas 4",
    "assert est_une_vallee(list(\"BHD\"))==False"
   ]
  ],
  "x22-3": [
   [
    "Cas 1",
    "assert voisin(2,3,H)==(2, 2)"
   ],
   [
    "Cas 2",
    "assert voisin(2,3,B)==(2, 4)"
   ],
   [
    "Cas 3",
    "assert voisin(2,3,G)==(1, 3)"
   ],
   [
    "Cas 4",
    "assert voisin(2,3,D)==(3, 3)"
   ]
  ],
  "x22-4": [
   [
    "Cas 1",
    "assert liste_des_points([D])==[(0,0),(1,0)]"
   ],
   [
    "Cas 2",
    "assert liste_des_points([B,D,H])==[(0,0),(0,1),(1,1),(1,0)]"
   ]
  ]
 },
 "pre": {
  "x26-11": "G = {'a':['c','d'], 'b':['d','c'], 'c':['X','Y'],\n     'd':['Y','X'], 'e':['W','Z'], 'W':['Z'],\n     'X':[], 'Y':[], 'Z':[]}\ndef fn(s):\n    if not G[s]:\n        return s\n    if len(G[s]) == 1:\n        return fn(G[s][0])\n    return (fn(G[s][0]), fn(G[s][1]))\ndef pp(s):\n    global compteur\n    époque[s] = présent\n    for t in G[s]:\n        if époque[t] != présent:\n            pp(t)\n    sortie[s] = compteur\n    compteur += 1\ndef accessible(s, t):\n    global présent, compteur\n    if époque[s] > époque[t] or (époque[s] == époque[t] and sortie[s] < sortie[t]):\n        return False\n    présent += 1\n    pp(s)\n    return époque[t] == présent\n\ndef lier(u, s):\n    if not accessible(s, u):\n        G[u].append(s)\n        return True\n    return False\népoque={s:0 for s in G}; sortie={s:0 for s in G}; présent=compteur=0",
  "x26-12": "G = {'a':['c','d'], 'b':['d','c'], 'c':['X','Y'],\n     'd':['Y','X'], 'e':['W','Z'], 'W':['Z'],\n     'X':[], 'Y':[], 'Z':[]}\ndef fn(s):\n    if not G[s]:\n        return s\n    if len(G[s]) == 1:\n        return fn(G[s][0])\n    return (fn(G[s][0]), fn(G[s][1]))\ndef pp(s):\n    global compteur\n    époque[s] = présent\n    for t in G[s]:\n        if époque[t] != présent:\n            pp(t)\n    sortie[s] = compteur\n    compteur += 1\ndef accessible(s, t):\n    global présent, compteur\n    if époque[s] > époque[t] or (époque[s] == époque[t] and sortie[s] < sortie[t]):\n        return False\n    présent += 1\n    pp(s)\n    return époque[t] == présent\n\ndef lier(u, s):\n    if not accessible(s, u):\n        G[u].append(s)\n        return True\n    return False\népoque={s:0 for s in G}; sortie={s:0 for s in G}; présent=compteur=0",
  "m23-23": "def cout(i,j,lmots,L):\n    r=sum(lmots[i:j+1])+j-i\n    return float(\"inf\") if r>L else (L-r)**2",
  "x23-8": "def tranche(a,b,c,d):\n    return {\"début_avant\":a,\"avant\":b,\"début_après\":c,\"après\":d}\ndef avant(tr): return tr[\"avant\"]\ndef après(tr): return tr[\"après\"]\ndef début_avant(tr): return tr[\"début_avant\"]\ndef début_après(tr): return tr[\"début_après\"]\ndef fin_avant(tr): return début_avant(tr)+len(avant(tr))\ndef fin_après(tr): return début_après(tr)+len(après(tr))",
  "x23-11": "def tranche(a,b,c,d):\n    return {\"début_avant\":a,\"avant\":b,\"début_après\":c,\"après\":d}\ndef avant(tr): return tr[\"avant\"]\ndef après(tr): return tr[\"après\"]\ndef début_avant(tr): return tr[\"début_avant\"]\ndef début_après(tr): return tr[\"début_après\"]\ndef fin_avant(tr): return début_avant(tr)+len(avant(tr))\ndef fin_après(tr): return début_après(tr)+len(après(tr))",
  "x26-14": "G = {'a':['c','d'], 'b':['d','c'], 'c':['X','Y'],\n     'd':['Y','X'], 'e':['W','Z'], 'W':['Z'],\n     'X':[], 'Y':[], 'Z':[]}\ndef fn(s):\n    if not G[s]:\n        return s\n    if len(G[s]) == 1:\n        return fn(G[s][0])\n    return (fn(G[s][0]), fn(G[s][1]))\ndef pp(s):\n    global compteur\n    époque[s] = présent\n    for t in G[s]:\n        if époque[t] != présent:\n            pp(t)\n    sortie[s] = compteur\n    compteur += 1\ndef accessible(s, t):\n    global présent, compteur\n    if époque[s] > époque[t] or (époque[s] == époque[t] and sortie[s] < sortie[t]):\n        return False\n    présent += 1\n    pp(s)\n    return époque[t] == présent\n\ndef lier(u, s):\n    if not accessible(s, u):\n        G[u].append(s)\n        return True\n    return False\népoque={s:0 for s in G}; sortie={s:0 for s in G}; présent=compteur=0",
  "x25-1": "INFINI=float(\"inf\")\n",
  "x25-2": "INFINI=float(\"inf\")\n",
  "x25-3": "INFINI=float(\"inf\")\n",
  "x25-4": "INFINI=float(\"inf\")\n",
  "x25-5": "INFINI=float(\"inf\")\n",
  "x25-6": "INFINI=float(\"inf\")\n",
  "x25-7": "INFINI=float(\"inf\")\n",
  "x25-8": "INFINI=float(\"inf\")\n",
  "x25-9": "INFINI=float(\"inf\")\n",
  "x25-10": "INFINI=float(\"inf\")\n",
  "x25-11": "INFINI=float(\"inf\")\n",
  "x25-12": "INFINI=float(\"inf\")\n",
  "x25-13": "INFINI=float(\"inf\")\n",
  "x25-14": "INFINI=float(\"inf\")\n\ndef ranger_bonus(bonus):\n    return list(bonus.values()), {p:i for i,p in enumerate(bonus)}\ndef ajouter_bonus(bonus,rang_du_bonus,i,j,bonus_actifs,code_bonus_actifs):\n    return code_bonus_actifs | (1 << rang_du_bonus[(i,j)]) if (i,j) in bonus else code_bonus_actifs\n",
  "x25-15": "INFINI=float(\"inf\")\n",
  "x24-1": "\nnl,nc=1,10\ni_ligne=0\nsol_p=[[-1,-1,0,-1,1,-1,-1,-1,-1,-1]]\ncle_l=[[1,2,3]]\ncle_c=[[] for _ in range(nc)]\ndef init_sol(nl,nc,v): return [[v]*nc for _ in range(nl)]\ndef copy_sol(sol): return [r[:] for r in sol]\ndef _cles(ligne):\n    r=[]; c=0\n    for v in ligne+[0]:\n        if v==1: c+=1\n        elif c: r.append(c); c=0\n    return r\ndef verif(sol_p,cle_l,cle_c):\n    return all(v in (0,1) for row in sol_p for v in row) and [_cles(row) for row in sol_p]==cle_l and [_cles(list(col)) for col in zip(*sol_p)]==cle_c\n\n",
  "x24-2": "\nnl,nc=1,10\ni_ligne=0\nsol_p=[[-1,-1,0,-1,1,-1,-1,-1,-1,-1]]\ncle_l=[[1,2,3]]\ncle_c=[[] for _ in range(nc)]\ndef init_sol(nl,nc,v): return [[v]*nc for _ in range(nl)]\ndef copy_sol(sol): return [r[:] for r in sol]\ndef _cles(ligne):\n    r=[]; c=0\n    for v in ligne+[0]:\n        if v==1: c+=1\n        elif c: r.append(c); c=0\n    return r\ndef verif(sol_p,cle_l,cle_c):\n    return all(v in (0,1) for row in sol_p for v in row) and [_cles(row) for row in sol_p]==cle_l and [_cles(list(col)) for col in zip(*sol_p)]==cle_c\n\n",
  "x24-3": "\nnl,nc=1,10\ni_ligne=0\nsol_p=[[-1,-1,0,-1,1,-1,-1,-1,-1,-1]]\ncle_l=[[1,2,3]]\ncle_c=[[] for _ in range(nc)]\ndef init_sol(nl,nc,v): return [[v]*nc for _ in range(nl)]\ndef copy_sol(sol): return [r[:] for r in sol]\ndef _cles(ligne):\n    r=[]; c=0\n    for v in ligne+[0]:\n        if v==1: c+=1\n        elif c: r.append(c); c=0\n    return r\ndef verif(sol_p,cle_l,cle_c):\n    return all(v in (0,1) for row in sol_p for v in row) and [_cles(row) for row in sol_p]==cle_l and [_cles(list(col)) for col in zip(*sol_p)]==cle_c\n\n",
  "x24-4": "\nnl,nc=1,10\ni_ligne=0\nsol_p=[[-1,-1,0,-1,1,-1,-1,-1,-1,-1]]\ncle_l=[[1,2,3]]\ncle_c=[[] for _ in range(nc)]\ndef init_sol(nl,nc,v): return [[v]*nc for _ in range(nl)]\ndef copy_sol(sol): return [r[:] for r in sol]\ndef _cles(ligne):\n    r=[]; c=0\n    for v in ligne+[0]:\n        if v==1: c+=1\n        elif c: r.append(c); c=0\n    return r\ndef verif(sol_p,cle_l,cle_c):\n    return all(v in (0,1) for row in sol_p for v in row) and [_cles(row) for row in sol_p]==cle_l and [_cles(list(col)) for col in zip(*sol_p)]==cle_c\n\n",
  "x24-5": "\nnl,nc=1,10\ni_ligne=0\nsol_p=[[-1,-1,0,-1,1,-1,-1,-1,-1,-1]]\ncle_l=[[1,2,3]]\ncle_c=[[] for _ in range(nc)]\ndef init_sol(nl,nc,v): return [[v]*nc for _ in range(nl)]\ndef copy_sol(sol): return [r[:] for r in sol]\ndef _cles(ligne):\n    r=[]; c=0\n    for v in ligne+[0]:\n        if v==1: c+=1\n        elif c: r.append(c); c=0\n    return r\ndef verif(sol_p,cle_l,cle_c):\n    return all(v in (0,1) for row in sol_p for v in row) and [_cles(row) for row in sol_p]==cle_l and [_cles(list(col)) for col in zip(*sol_p)]==cle_c\n\n",
  "x24-6": "\nnl,nc=1,10\ni_ligne=0\nsol_p=[[-1,-1,0,-1,1,-1,-1,-1,-1,-1]]\ncle_l=[[1,2,3]]\ncle_c=[[] for _ in range(nc)]\ndef init_sol(nl,nc,v): return [[v]*nc for _ in range(nl)]\ndef copy_sol(sol): return [r[:] for r in sol]\ndef _cles(ligne):\n    r=[]; c=0\n    for v in ligne+[0]:\n        if v==1: c+=1\n        elif c: r.append(c); c=0\n    return r\ndef verif(sol_p,cle_l,cle_c):\n    return all(v in (0,1) for row in sol_p for v in row) and [_cles(row) for row in sol_p]==cle_l and [_cles(list(col)) for col in zip(*sol_p)]==cle_c\n\n",
  "x24-7": "\nnl,nc=1,10\ni_ligne=0\nsol_p=[[-1,-1,0,-1,1,-1,-1,-1,-1,-1]]\ncle_l=[[1,2,3]]\ncle_c=[[] for _ in range(nc)]\ndef init_sol(nl,nc,v): return [[v]*nc for _ in range(nl)]\ndef copy_sol(sol): return [r[:] for r in sol]\ndef _cles(ligne):\n    r=[]; c=0\n    for v in ligne+[0]:\n        if v==1: c+=1\n        elif c: r.append(c); c=0\n    return r\ndef verif(sol_p,cle_l,cle_c):\n    return all(v in (0,1) for row in sol_p for v in row) and [_cles(row) for row in sol_p]==cle_l and [_cles(list(col)) for col in zip(*sol_p)]==cle_c\n\n",
  "x24-8": "\nnl,nc=1,10\ni_ligne=0\nsol_p=[[-1,-1,0,-1,1,-1,-1,-1,-1,-1]]\ncle_l=[[1,2,3]]\ncle_c=[[] for _ in range(nc)]\ndef init_sol(nl,nc,v): return [[v]*nc for _ in range(nl)]\ndef copy_sol(sol): return [r[:] for r in sol]\ndef _cles(ligne):\n    r=[]; c=0\n    for v in ligne+[0]:\n        if v==1: c+=1\n        elif c: r.append(c); c=0\n    return r\ndef verif(sol_p,cle_l,cle_c):\n    return all(v in (0,1) for row in sol_p for v in row) and [_cles(row) for row in sol_p]==cle_l and [_cles(list(col)) for col in zip(*sol_p)]==cle_c\n\n",
  "x24-9": "\nnl,nc=1,10\ni_ligne=0\nsol_p=[[-1,-1,0,-1,1,-1,-1,-1,-1,-1]]\ncle_l=[[1,2,3]]\ncle_c=[[] for _ in range(nc)]\ndef init_sol(nl,nc,v): return [[v]*nc for _ in range(nl)]\ndef copy_sol(sol): return [r[:] for r in sol]\ndef _cles(ligne):\n    r=[]; c=0\n    for v in ligne+[0]:\n        if v==1: c+=1\n        elif c: r.append(c); c=0\n    return r\ndef verif(sol_p,cle_l,cle_c):\n    return all(v in (0,1) for row in sol_p for v in row) and [_cles(row) for row in sol_p]==cle_l and [_cles(list(col)) for col in zip(*sol_p)]==cle_c\n\n",
  "x24-10": "\nnl,nc=1,10\ni_ligne=0\nsol_p=[[-1,-1,0,-1,1,-1,-1,-1,-1,-1]]\ncle_l=[[1,2,3]]\ncle_c=[[] for _ in range(nc)]\ndef init_sol(nl,nc,v): return [[v]*nc for _ in range(nl)]\ndef copy_sol(sol): return [r[:] for r in sol]\ndef _cles(ligne):\n    r=[]; c=0\n    for v in ligne+[0]:\n        if v==1: c+=1\n        elif c: r.append(c); c=0\n    return r\ndef verif(sol_p,cle_l,cle_c):\n    return all(v in (0,1) for row in sol_p for v in row) and [_cles(row) for row in sol_p]==cle_l and [_cles(list(col)) for col in zip(*sol_p)]==cle_c\n\n",
  "x24-11": "\nnl,nc=1,10\ni_ligne=0\nsol_p=[[-1,-1,0,-1,1,-1,-1,-1,-1,-1]]\ncle_l=[[1,2,3]]\ncle_c=[[] for _ in range(nc)]\ndef init_sol(nl,nc,v): return [[v]*nc for _ in range(nl)]\ndef copy_sol(sol): return [r[:] for r in sol]\ndef _cles(ligne):\n    r=[]; c=0\n    for v in ligne+[0]:\n        if v==1: c+=1\n        elif c: r.append(c); c=0\n    return r\ndef verif(sol_p,cle_l,cle_c):\n    return all(v in (0,1) for row in sol_p for v in row) and [_cles(row) for row in sol_p]==cle_l and [_cles(list(col)) for col in zip(*sol_p)]==cle_c\n\n",
  "x24-12": "\nnl,nc=1,10\ni_ligne=0\nsol_p=[[-1,-1,0,-1,1,-1,-1,-1,-1,-1]]\ncle_l=[[1,2,3]]\ncle_c=[[] for _ in range(nc)]\ndef init_sol(nl,nc,v): return [[v]*nc for _ in range(nl)]\ndef copy_sol(sol): return [r[:] for r in sol]\ndef _cles(ligne):\n    r=[]; c=0\n    for v in ligne+[0]:\n        if v==1: c+=1\n        elif c: r.append(c); c=0\n    return r\ndef verif(sol_p,cle_l,cle_c):\n    return all(v in (0,1) for row in sol_p for v in row) and [_cles(row) for row in sol_p]==cle_l and [_cles(list(col)) for col in zip(*sol_p)]==cle_c\n\n",
  "x24-13": "\nnl,nc=1,10\ni_ligne=0\nsol_p=[[-1,-1,0,-1,1,-1,-1,-1,-1,-1]]\ncle_l=[[1,2,3]]\ncle_c=[[] for _ in range(nc)]\ndef init_sol(nl,nc,v): return [[v]*nc for _ in range(nl)]\ndef copy_sol(sol): return [r[:] for r in sol]\ndef _cles(ligne):\n    r=[]; c=0\n    for v in ligne+[0]:\n        if v==1: c+=1\n        elif c: r.append(c); c=0\n    return r\ndef verif(sol_p,cle_l,cle_c):\n    return all(v in (0,1) for row in sol_p for v in row) and [_cles(row) for row in sol_p]==cle_l and [_cles(list(col)) for col in zip(*sol_p)]==cle_c\n\n",
  "x24-14": "\nnl,nc=1,10\ni_ligne=0\nsol_p=[[-1,-1,0,-1,1,-1,-1,-1,-1,-1]]\ncle_l=[[1,2,3]]\ncle_c=[[] for _ in range(nc)]\ndef init_sol(nl,nc,v): return [[v]*nc for _ in range(nl)]\ndef copy_sol(sol): return [r[:] for r in sol]\ndef _cles(ligne):\n    r=[]; c=0\n    for v in ligne+[0]:\n        if v==1: c+=1\n        elif c: r.append(c); c=0\n    return r\ndef verif(sol_p,cle_l,cle_c):\n    return all(v in (0,1) for row in sol_p for v in row) and [_cles(row) for row in sol_p]==cle_l and [_cles(list(col)) for col in zip(*sol_p)]==cle_c\n\n",
  "m24-23": "def initialiserViterbi(E,Obs0,K,N):\n    T=[[0]*N for _ in range(K)]; A=[[0]*N for _ in range(K)]\n    for i in range(K): T[i][0]=E[Obs0][i]; A[i][0]=-1\n    return T,A",
  "m22-1": "",
  "m22-2": "from math import tanh",
  "m22-3": "from math import tanh",
  "m22-4": "from math import tanh",
  "x22-1": "H,B,G,D=\"HBGD\"",
  "x22-2": "H,B,G,D=\"HBGD\"",
  "x22-3": "H,B,G,D=\"HBGD\"",
  "x22-4": "H,B,G,D=\"HBGD\"\ndef voisin(x,y,d):\n    return x+(d==D)-(d==G), y+(d==B)-(d==H)"
 },
 "ref": {
  "x26-11": "def fn_efficace(s):\n    memo={}\n    def f(u):\n        if u not in memo:\n            a=G[u]\n            memo[u]=u if not a else f(a[0]) if len(a)==1 else (f(a[0]),f(a[1]))\n        return memo[u]\n    return f(s)",
  "x26-12": "def taille(s):\n    memo={}\n    def f(u):\n        if u not in memo: memo[u]=sum(f(v) for v in G[u]) if G[u] else 1\n        return memo[u]\n    return f(s)",
  "x25-1": "def poids(T, chemin):\n    return sum(T[i][j] for i,j in chemin)",
  "x25-2": "def appliquer_sauts(i,j,sauts):\n    for di,dj in sauts: i,j=i+di,j+dj\n    return i,j",
  "x25-3": "def sauts_corrects(sauts,bonus,chemin):\n    actifs=list(sauts)\n    for (i,j),(k,l) in zip(chemin,chemin[1:]):\n        actifs+=bonus.get((i,j),[])\n        if (k-i,l-j) not in actifs: return False\n    return True",
  "x25-12": "def combinaisons_bonus(nb_bonus):\n    res=[[True]*nb_bonus]\n    for m in res:\n        for i,v in enumerate(m):\n            if v:\n                a=m[:];a[i]=False\n                if a not in res:res.append(a)\n    return res",
  "x25-13": "def trouver_sauts_possibles(sauts,bonus_au_rang,masque_bonus):\n    r=sauts[:]\n    for i,b in enumerate(masque_bonus):\n        if b:r+=bonus_au_rang[i]\n    return r",
  "x24-3": "def taille_minimale(cles):\n    return sum(cles)+len(cles)-1",
  "m23-23": "def progd_memo(i,lmots,L,memo):\n    if i not in memo:\n        memo[i]=min(progd_memo(j,lmots,L,memo)+cout(i,j-1,lmots,L) for j in range(i+1,len(lmots)+1))\n    return memo[i]",
  "m23-25": "def lignes(mots,t,L):\n    r=[];i=0\n    while i<len(mots):\n        r.append(mots[i:t[i]]);i=t[i]\n    return r",
  "m23-26": "def formatage(lignesdemots,L):\n    r=[]\n    for mots in lignesdemots:\n        if len(mots)<=1:r.append(\"\".join(mots));continue\n        q,p=divmod(L-sum(map(len,mots)),len(mots)-1)\n        r.append(\"\".join(m+\" \"*(q+(i<p)) for i,m in enumerate(mots[:-1]))+mots[-1])\n    return \"\\n\".join(r)",
  "m24-23": "def construireTableauViterbi(Obs,P,E,K,N):\n    T=[[0.0]*N for _ in range(K)]; A=[[0]*N for _ in range(K)]\n    for i in range(K): T[i][0]=E[Obs[0]][i]; A[i][0]=-1\n    for j in range(1,N):\n        for i in range(K):\n            best=-1\n            for k in range(K):\n                v=T[k][j-1]*P[k][i]*E[Obs[j]][i]\n                if v>best: best=v; A[i][j]=k\n            T[i][j]=best\n    return T,A",
  "x23-8": "def poids(diff):\n    return sum(len(avant(t))+len(après(t)) for t in diff)",
  "x23-10": "def levenshtein(texte1,texte2):\n    n,m=len(texte1),len(texte2);M=[[0]*(m+1) for _ in range(n+1)]\n    for i in range(n+1):M[i][0]=i\n    for j in range(m+1):M[0][j]=j\n    for i in range(1,n+1):\n        for j in range(1,m+1):\n            M[i][j]=min(M[i-1][j]+1,M[i][j-1]+1,M[i-1][j-1]+(0 if texte1[i-1]==texte2[j-1] else 2))\n    return M",
  "x23-11": "def différentiel(texte1,texte2,M):\n    i,j=len(texte1),len(texte2);r=[];a=[];b=[]\n    while i or j:\n        if i and j and texte1[i-1]==texte2[j-1] and M[i][j]==M[i-1][j-1]:\n            if a or b:r.append(tranche(i,a[::-1],j,b[::-1]));a=[];b=[]\n            i-=1;j-=1\n        elif i and M[i][j]==M[i-1][j]+1:i-=1;a.append(texte1[i])\n        else:j-=1;b.append(texte2[j])\n    if a or b:r.append(tranche(i,a[::-1],j,b[::-1]))\n    return r[::-1]",
  "x24-1": "def cases_noires(cle_l):\n    return sum(sum(r) for r in cle_l)",
  "x24-2": "def compatibles(cle_l,cle_c):\n    return sum(sum(r) for r in cle_l)==sum(sum(r) for r in cle_c)",
  "x25-4": "def sauts_bien_formes(sauts,bonus):\n    for di,dj in sauts+[x for r in bonus.values() for x in r]:\n        if not (di>0 or di==0 and dj>0): return False\n    return True",
  "x25-10": "def code_bonus(masque_bonus):\n    return sum(2**i for i,b in enumerate(masque_bonus) if b)",
  "c22-1": "def longueur(c,d):\n    return c.count(\"A\")*d",
  "c22-4": "def contient_demi_tour(c):\n    a=0\n    for d in c+[\"A\"]:\n        if d==\"A\":\n            if a%4==2: return True\n            a=0\n        else: a+=1 if d==\"G\" else -1\n    return False",
  "i24-4": "def tour_joueur1(jeu):\n    return jeu[\"n\"]%2==0",
  "i24-5": "def tourner_plateau(jeu):\n    p=jeu[\"plateau\"]\n    jeu[\"plateau\"]=p[6:]+p[:6]",
  "i24-7": "def copie(jeu):\n    return {k:v.copy() if isinstance(v,list) else v for k,v in jeu.items()}",
  "m22-1": "from math import exp, tanh\nfrom random import randrange, random",
  "m22-2": "def f(x,t):\n    return x-tanh(x/t)",
  "m22-3": "def dicho(f,t,a,b,eps):\n    if f(a,t)==0: return a\n    if f(b,t)==0: return b\n    while b-a>2*eps:\n        m=(a+b)/2\n        if f(a,t)*f(m,t)<=0: b=m\n        else: a=m\n    return (a+b)/2",
  "x22-1": "def est_sans_rebroussement(g):\n    p=B\n    for d in g+[H]:\n        if (p,d) in [(B,H),(H,B),(G,D),(D,G)]: return False\n        p=d\n    return True",
  "x22-2": "def est_une_vallee(g):\n    monte=False\n    p=B\n    for d in g:\n        if d==G or (monte and d==B) or (p==B and d==H):return False\n        if d==H:monte=True\n        p=d\n    return p!=B",
  "x22-3": "def voisin(x,y,d):\n    return x+(d==D)-(d==G), y+(d==B)-(d==H)",
  "x22-4": "def liste_des_points(g):\n    p=[(0,0)]\n    for d in g:p.append(voisin(*p[-1],d))\n    return p"
 }
};