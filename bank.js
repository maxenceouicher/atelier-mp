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
   "category": "complet",
   "minutes": 180,
   "url": "https://www.doc-solus.fr/prepa/sci/adc/pdf/enonces.pdf/2022/PC_INFO_CENTRALE_1_2022.enonce.pdf",
   "questions": [
    {
     "id": "c22-1",
     "number": 1,
     "title": "Longueur du circuit",
     "section": "I · Circuit à pas fixe",
     "statement": "<p>Écrire une fonction d’entête </p><pre class=\"given\"><code>def longueur1(c:[str], d:int) -&gt; int:</code></pre><p> qui prend en paramètres c, une liste représentant un circuit, et d la longueur, en mètres, des portions de ligne droite utilisées et renvoie la longueur totale du circuit en mètres.</p>",
     "context": "<img src=\"annales/c22-s6.png\" alt=\"départ Figure 1 Circuit correspondant à la liste [&quot;A&quot;, &quot;G&quot;, &quot;A&quot;, &quot;G&quot;, &quot;A&quot;, &quot;D&quot;, &quot;A&quot;, &quot;G&quot;, &quot;A&quot;, &quot;G&quot;, &quot;A&quot;, &quot;A&quot;, &quot;G&quot;, &quot;A&quot;] I.A – Validité de la représentation d’un circuit\" loading=\"lazy\" width=\"1012\" height=\"294\" style=\"width:719px\"><p>Une liste code un circuit. A avance de d mètres, G et D tournent de 90° à gauche ou à droite sans avancer. Par exemple, <code>[\"A\",\"G\",\"A\",\"D\"]</code> comporte deux portions droites.</p><p>Le bouton « Voir la Q1 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p><p>Les tests acceptent aussi l’ancien nom de fonction sans le chiffre 1.</p>",
     "signature": "def longueur1(c,d):\n    pass",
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
     "section": "I · Circuit à pas fixe",
     "statement": "<p>Donner la valeur de l’expression représentation_minimale([&quot;A&quot;, &quot;A&quot;, &quot;G&quot;, &quot;D&quot;, &quot;G&quot;, &quot;G&quot;, &quot;G&quot;, &quot;A&quot;]) où représentation_minimale est la fonction définie en figure 2. Que représente la variable nbg ?</p><img src=\"annales/c22-s7.png\" alt=\"Figure ou programme associé à la question 2\" loading=\"lazy\" width=\"628\" height=\"465\" style=\"width:446px\">",
     "context": "<p>Une liste code un circuit. A avance de d mètres, G et D tournent de 90° à gauche ou à droite sans avancer. Par exemple, <code>[\"A\",\"G\",\"A\",\"D\"]</code> comporte deux portions droites.</p><pre class=\"given\">def représentation_minimale(c):\n    virages = [[],[\"G\"],[\"G\",\"G\"],[\"D\"]]\n    nbG = 0\n    res = []\n    for a in c:\n        if a == \"A\":\n            res.extend(virages[nbG])\n            nbG = 0\n            res.append(\"A\")\n        elif a == \"G\":\n            nbG = (nbG + 1) % 4\n        else:\n            nbG = (nbG - 1) % 4\n    res.extend(virages[nbG])\n    return res</pre><p>Le bouton « Voir la Q2 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>",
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
     "section": "I · Circuit à pas fixe",
     "statement": "<p>Expliquer en quelques lignes le but de la fonction représentation_minimale.</p>",
     "context": "<p>Une liste code un circuit. A avance de d mètres, G et D tournent de 90° à gauche ou à droite sans avancer. Par exemple, <code>[\"A\",\"G\",\"A\",\"D\"]</code> comporte deux portions droites.</p><pre class=\"given\">def représentation_minimale(c):\n    virages = [[],[\"G\"],[\"G\",\"G\"],[\"D\"]]\n    nbG = 0\n    res = []\n    for a in c:\n        if a == \"A\":\n            res.extend(virages[nbG])\n            nbG = 0\n            res.append(\"A\")\n        elif a == \"G\":\n            nbG = (nbG + 1) % 4\n        else:\n            nbG = (nbG - 1) % 4\n    res.extend(virages[nbG])\n    return res</pre><p>Le bouton « Voir la Q3 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>",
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
     "section": "I · Circuit à pas fixe",
     "statement": "<p>Toutes les voitures sur un circuit automobile roulent dans le même sens. Ainsi, un demi-tour (deux virages à droite ou deux virages à gauche) n’est pas envisageable. Écrire une fonction d’entête </p><pre class=\"given\"><code>def contient_demi_tour1(c:[str]) -&gt; bool:</code></pre><p> qui prend en paramètre une représentation d’un circuit et renvoie True si le circuit c comporte un demi-tour et False s’il n’en contient pas.</p>",
     "context": "<p>Une liste code un circuit. A avance de d mètres, G et D tournent de 90° à gauche ou à droite sans avancer. Par exemple, <code>[\"A\",\"G\",\"A\",\"D\"]</code> comporte deux portions droites.</p><pre class=\"given\">def représentation_minimale(c):\n    virages = [[],[\"G\"],[\"G\",\"G\"],[\"D\"]]\n    nbG = 0\n    res = []\n    for a in c:\n        if a == \"A\":\n            res.extend(virages[nbG])\n            nbG = 0\n            res.append(\"A\")\n        elif a == \"G\":\n            nbG = (nbG + 1) % 4\n        else:\n            nbG = (nbG - 1) % 4\n    res.extend(virages[nbG])\n    return res</pre><p>Le bouton « Voir la Q4 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p><p>Les tests acceptent aussi l’ancien nom de fonction sans le chiffre 1.</p>",
     "signature": "def contient_demi_tour1(c):\n    pass",
     "kind": "python",
     "auto": true,
     "hints": [
      "Reprends la définition dans le contexte.",
      "Simule un petit exemple à la main.",
      "Un demi-tour équivaut à deux quarts modulo quatre"
     ],
     "check": "Un demi-tour équivaut à deux quarts modulo quatre. Une autre solution consiste à chercher deux G consécutifs après réduction."
    },
    {
     "id": "c22-5",
     "number": 5,
     "kind": "python",
     "signature": "def est_fermé1(c):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "I · Circuit à pas fixe",
     "title": "Fermeture du circuit",
     "statement": "<p>Écrire une fonction d’entête </p><pre class=\"given\"><code>def est_fermé1(c:[str]) -&gt; bool:</code></pre><p> qui détermine si le circuit c est fermé, autrement dit, si une voiture qui le parcourt revient à la fin du circuit à son point de départ dans la même orientation qu’au début.</p>",
     "context": "<p>Le bouton « Voir la Q5 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "c22-6",
     "number": 6,
     "kind": "python",
     "signature": "def circuit_convenable1(c):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "I · Circuit à pas fixe",
     "title": "Circuit sans croisement",
     "statement": "<p>Il faut éviter qu’une partie de la trajectoire en croise ou se superpose à une autre, même en imaginant un tunnel ou un pont, cela rendrait la sécurité des pilotes très difficile à assurer. Écrire une fonction d’entête </p><pre class=\"given\"><code>def circuit_convenable1(c:[str]) -&gt; bool:</code></pre><p> qui détermine si le circuit c, fourni dans une représentation de longueur minimale, respecte les critères attendus : il est fermé et ne comporte pas de demi-tour, ni de sections qui se superposent ou se croisent. On pourra remarquer, en le justifiant, que, dans la modélisation utilisée, les croisements éventuels ont forcément lieu à une extrémité d’un élément de ligne droite.</p>",
     "context": "<p>Le bouton « Voir la Q6 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "c22-7",
     "number": 7,
     "kind": "python",
     "signature": "def dessine_circuit1(c,d):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "I · Circuit à pas fixe",
     "title": "Tracé à pas fixe",
     "statement": "<p>En utilisant la bibliothèque turtle, dont une description figure en fin de sujet, écrire une fonction d’entête </p><pre class=\"given\"><code>def dessine_circuit1(c:[str], d:int) -&gt; None:</code></pre><p> qui prend en paramètre la représentation d’un circuit convenable et la longueur, en pixels, d’un segment de ligne droite et dessine le circuit correspondant à l’écran.</p>",
     "context": "<img src=\"annales/c22-s8.png\" alt=\"I.B – Tracé d’un circuit\" loading=\"lazy\" width=\"318\" height=\"18\" style=\"width:226px\"><p>Le bouton « Voir la Q7 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p><p>Rédaction du code possible ici. Le moteur intégré ne fournit pas Turtle ni NumPy.</p>"
    },
    {
     "id": "c22-8",
     "number": 8,
     "kind": "python",
     "signature": "def élément_valide2(e):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "II · Modélisation géométrique",
     "title": "Validation d’un élément",
     "statement": "<p>Écrire une fonction d’entête </p><pre class=\"given\"><code>def élément_valide2(e) -&gt; bool:</code></pre><p> qui prend en paramètre un objet quelconque et détermine s’il peut figurer dans une liste représentant un circuit, autrement dit s’il s’agit d’un entier strictement positif ou d’un tuple de deux entiers de valeurs compatibles avec les spécifications de la modélisation. Dans toute la suite du sujet, on considère que les représentations des circuits utilisées respectent la forme attendue.</p>",
     "context": "<p>II Modélisation plus réaliste d’un circuit</p><img src=\"annales/c22-s9.png\" alt=\"Afin de représenter un circuit de manière plus réaliste, la modélisation précédente est enrichie en considérant que les virages sont des arcs de cercle. Un virage est désormais modélisé par un tuple de deux entiers (r, α) dans lequel le premier élément désigne le rayon du virage en mètres (entier strictement positif) et le second son angle en degrés (dans l’intervalle ]−360, 360[). L’angle est orienté dans le sens trigonométrique, un angle positif désigne un virage à gauche et un angle négatif un virage à droite (figure 3). De plus, une ligne droite est désormais représentée par un entier correspondant à sa longueur en mètres (entier strictement positif). Un exemple de circuit de ce type est donné figure 4. r r α α Figure 3 Représentation d’un virage départ Figure 4 Circuit correspondant à la liste [30, (10, 180), 40, (10, -90), (5, 90), 40, (10, 90), 15, (10, 90), 65]\" loading=\"lazy\" width=\"1157\" height=\"770\" style=\"width:821px\"><p>Dans toute la suite du sujet, nous utiliserons cette nouvelle modélisation pour représenter un circuit. Cette modélisation reste toutefois imparfaite. Dans la réalité, les virages ne sont pas des arcs de cercle, leur rayon de courbure varie tout au long du virage. De plus un circuit n’est pas forcément plan et certains circuits proposent des virages relevés qui autorisent des vitesses plus élevées.</p><img src=\"annales/c22-s10.png\" alt=\"II.A – Validation\" loading=\"lazy\" width=\"226\" height=\"18\" style=\"width:160px\"><p>Le bouton « Voir la Q8 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "c22-9",
     "number": 9,
     "kind": "python",
     "signature": "def dessine_circuit2(c,échelle):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "II · Modélisation géométrique",
     "title": "Tracé avec virages",
     "statement": "<p>En utilisant le module turtle, écrire une fonction d’entête </p><pre class=\"given\"><code>def dessine_circuit2(c:list, échelle:float) -&gt; None:</code></pre><p> qui trace à l’écran le circuit représenté par la liste c à l’échelle échelle exprimée en pixels par mètre.</p>",
     "context": "<img src=\"annales/c22-s11.png\" alt=\"II.B – Première méthode de tracé à l’écran\" loading=\"lazy\" width=\"538\" height=\"18\" style=\"width:382px\"><p>Le bouton « Voir la Q9 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p><p>Rédaction du code possible ici. Le moteur intégré ne fournit pas Turtle ni NumPy.</p>"
    },
    {
     "id": "c22-10",
     "number": 10,
     "kind": "python",
     "signature": "def matrot(t):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "II · Modélisation géométrique",
     "title": "Matrice de rotation",
     "statement": "<p>Écrire une fonction d’entête </p><pre class=\"given\"><code>def matrot(t:int) -&gt; np.ndarray:</code></pre><p> qui prend en paramètre un angle exprimé en degrés et renvoie un tableau numpy correspondant à la matrice de la rotation plane de centre O et d’angle t.</p>",
     "context": "<img src=\"annales/c22-s12.png\" alt=\"II.C – Tracé pixel par pixel\" loading=\"lazy\" width=\"348\" height=\"22\" style=\"width:247px\"><p>Dans cette sous-partie, on réalise le tracé d’un circuit sous forme matricielle, pixel par pixel.</p><img src=\"annales/c22-s13.png\" alt=\"On représente l’écran par un tableau d’entiers à deux dimensions. Chaque élément du tableau représente un pixel, 0 désigne un pixel noir et 1 un pixel blanc. L’élément d’indice (0, 0) correspond au pixel situé en bas à gauche. Le premier indice correspond à la colonne du pixel, le second à sa ligne.\" loading=\"lazy\" width=\"1157\" height=\"80\" style=\"width:821px\"><p>On dispose des deux fonctions d’entête</p><img src=\"annales/c22-s14.png\" alt=\"def ligne(s:np.ndarray, début:np.ndarray, fin:np.ndarray) -&gt; None: def arc(s:np.ndarray, début:np.ndarray, centre:np.ndarray, angle:int) -&gt; None: qui prennent en paramètre un tableau à deux dimensions s représentant l’écran et le modifient pour tracer, en noir, respectivement une ligne droite entre les pixels dont les cordonnées (colonne, ligne) sont données par les vecteurs début et fin et un arc de cercle d’angle angle degrés, commençant au pixel début et dont le centre est situé au point de coordonnées centre dans le système de coordonnées de l’écran d’unité un pixel. Si l’angle est\" loading=\"lazy\" width=\"1157\" height=\"172\" style=\"width:821px\"><p>positif, l’arc est tracé dans le sens trigonométrique, sinon, il est tracé dans le sens horaire. Si les tracés demandés sortent de l’écran, seules les parties visibles sont dessinées sans produire d’erreur.</p><p>Le bouton « Voir la Q10 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p><p>Rédaction du code possible ici. Le moteur intégré ne fournit pas Turtle ni NumPy.</p>"
    },
    {
     "id": "c22-11",
     "number": 11,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "II · Modélisation géométrique",
     "title": "Centre de courbure",
     "statement": "<p>La figure 5 présente un extrait de programme Python. En s’appuyant sur la figure 3, préciser la signification et la nature des paramètres de la fonction cc et de son résultat. Un schéma explicitant le principe de la fonction sera apprécié.</p><img src=\"annales/c22-s15.png\" alt=\"Figure ou programme associé à la question 11\" loading=\"lazy\" width=\"835\" height=\"235\" style=\"width:593px\">",
     "context": "<p>Le bouton « Voir la Q11 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "c22-12",
     "number": 12,
     "kind": "python",
     "signature": "def dessine_circuit3(s,c,échelle):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "II · Modélisation géométrique",
     "title": "Tracé sur un tableau",
     "statement": "<p>Écrire une fonction d’entête </p><pre class=\"given\"><code>def dessine_circuit3(s:np.ndarray, c:list, échelle:float) -&gt; None:</code></pre><p> qui prend en paramètres un tableau s représentant l’écran de l’ordinateur et le modifie pour tracer, en partant du centre de l’écran, le circuit représenté par la liste c à raison de échelle pixels par mètre.</p>",
     "context": "<p>Le bouton « Voir la Q12 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p><p>Rédaction du code possible ici. Le moteur intégré ne fournit pas Turtle ni NumPy.</p>"
    },
    {
     "id": "c22-13",
     "number": 13,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Temps de parcours",
     "title": "Départ arrêté",
     "statement": "<p>La voiture est à l’arrêt au début d’une ligne droite. Le pilote démarre et accélère au maximum, exprimer le temps nécessaire pour atteindre la vitesse maximale. Faire l’application numérique.</p>",
     "context": "<img src=\"annales/c22-s16.png\" alt=\"III Le parcours d’une voiture Cette partie s’intéresse au parcours par une voiture de course d’un circuit, tel qu’il a été modélisé dans la partie précédente. La voiture considérée est capable d’une accélération maximale notée amax, d’un freinage maximal (accélération négative) noté fmax et d’une vitesse maximale vmax. Nous supposons que la voiture peut produire son accélération maximale et son freinage maximal instantanément et les maintenir de manière continue tant que sa vitesse reste dans l’intervalle [0, vmax]. Dans le modèle utilisé où les virages sont des arcs de cercle, le rayon du virage détermine une vitesse recommandée pour prendre ce virage. Par ailleurs, indépendamment de la vitesse d’entrée dans un virage, on suppose que les virages sont toujours parcourus à vitesse constante. Pour toutes les applications numériques, on prendra les valeurs amax = 10 m⋅s–2, fmax = –20 m⋅s–2 et vmax = 100 m⋅s–1 = 360 km⋅h–1.\" loading=\"lazy\" width=\"1157\" height=\"329\" style=\"width:821px\"><p>III.A – Formules de calcul des vitesses et temps de parcours</p><img src=\"annales/c22-s17.png\" alt=\"III.A.1)\" loading=\"lazy\" width=\"91\" height=\"24\" style=\"width:65px\"><p>Le bouton « Voir la Q13 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "c22-14",
     "number": 14,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Temps de parcours",
     "title": "Temps d’accélération",
     "statement": "<p>Exprimer le temps minimal nécessaire à une voiture qui roule en ligne droite à la vitesse v1 pour passer à la vitesse v2. Distinguer les cas v1 &gt; v2 et v1 &lt; v2. Faire l’application numérique pour v1 = 300 km⋅h⁻¹ et v2 = 120 km⋅h⁻¹.</p>",
     "context": "<p>Le bouton « Voir la Q14 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "c22-15",
     "number": 15,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Temps de parcours",
     "title": "Distance d’accélération",
     "statement": "<p>Montrer que la distance minimale nécessaire à une voiture qui roule en ligne droite à la vitesse v1 pour passer à la vitesse v2 &gt; v1 s’écrit d = (v₂² − v₁²) / (2 aₘₐₓ).</p>",
     "context": "<p>Le bouton « Voir la Q15 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "c22-16",
     "number": 16,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Temps de parcours",
     "title": "Distance de freinage",
     "statement": "<p>Exprimer la distance minimale nécessaire à une voiture qui roule en ligne droite à la vitesse v1 pour passer à la vitesse v2 &lt; v1. Faire l’application numérique pour v1 = 300 km⋅h⁻¹ et v2 = 120 km⋅h⁻¹.</p>",
     "context": "<p>Le bouton « Voir la Q16 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "c22-17",
     "number": 17,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Temps de parcours",
     "title": "Seuil de vitesse maximale",
     "statement": "<p>Exprimer dmin, la longueur minimale de la ligne droite pour que la vitesse vmax soit atteinte.</p>",
     "context": "<img src=\"annales/c22-s18.png\" alt=\"III.A.2) On s’intéresse maintenant au temps de parcours d’une ligne droite de longueur dentre un virage d’où l’on sort à la vitesse v1 et un virage qu’on doit prendre à la vitesse v2. Afin de parcourir la ligne droite le plus rapidement possible, le pilote accélère au maximum jusqu’au moment où il lui faut freiner pour arriver à l’entrée du virage à la vitesse v2.\" loading=\"lazy\" width=\"1157\" height=\"145\" style=\"width:821px\"><p>Le bouton « Voir la Q17 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "c22-18",
     "number": 18,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Temps de parcours",
     "title": "Ligne droite longue",
     "statement": "<p>Si la longueur de la ligne droite est supérieure au seuil calculé à la question précédente (d⩾dmin), exprimer le temps minimal nécessaire pour parcourir la ligne droite.</p>",
     "context": "<p>Le bouton « Voir la Q18 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "c22-19",
     "number": 19,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Temps de parcours",
     "title": "Ligne droite courte",
     "statement": "<p>Exprimer, en fonction de v3 et des autres données du problème, le temps minimal nécessaire pour traverser une telle ligne droite.</p>",
     "context": "<img src=\"annales/c22-s19.png\" alt=\"Si d&lt; dmin, on note alors v3 la vitesse maximale atteinte dans la ligne droite. On ne demande pas de calculer cette vitesse.\" loading=\"lazy\" width=\"1156\" height=\"47\" style=\"width:821px\"><p>Le bouton « Voir la Q19 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "c22-20",
     "number": 20,
     "kind": "python",
     "signature": "def vitesses_entrée_max(c,vf):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Temps de parcours",
     "title": "Vitesses d’entrée",
     "statement": "<p>Écrire une fonction d’entête </p><pre class=\"given\"><code>def vitesses_entrée_max(c:list, vf:float) -&gt; [float]:</code></pre><p> qui prend en paramètre la représentation d’un circuit et la vitesse maximale (en mètres par seconde) à respecter à la fin du circuit et qui calcule, pour chacun de ses éléments (lignes droites et virages), la vitesse maximale à l’entrée de l’élément de façon à ne jamais dépasser la vitesse recommandée dans les virages qui suivent ni la vitesse vf en fin de circuit.</p>",
     "context": "<img src=\"annales/c22-s20.png\" alt=\"III.B – Implantation en Python Les instructions suivantes sont exécutées au début du programme Python, ainsi toutes les fonctions ont accès aux trois constantes AMAX, FMAX et VMAX correspondant respectivement aux valeurs maximales de l’accélération, du freinage et de la vitesse de la voiture considérée. AMAX = 10 # accélération maximale en m/s2 FMAX = -20 # freinage maximal en m/s2 VMAX = 100 # vitesse maximale en m/s\" loading=\"lazy\" width=\"1160\" height=\"227\" style=\"width:824px\"><p>On dispose par ailleurs des fonctions d’entête</p><img src=\"annales/c22-s21.png\" alt=\"def vr(r:int) -&gt; float: def vmax_droite(d:int, v1:float, v2:float) -&gt; float: La fonction vr calcule la vitesse recommandée, en mètres par seconde, pour un virage de rayon r exprimé en mètres. La fonction vmax_droite détermine la vitesse maximale, en mètres par seconde, que l’on peut atteindre sur une ligne droite de longueur d (exprimée en mètres) dans laquelle on entre à la vitesse v1 et dont on sort à la vitesse v2 (exprimées en mètres par seconde) ; le résultat de cette fonction est toujours inférieur ou égal à la valeur de VMAX. Ces deux fonction s’exécutent en temps constant. III.B.1) Temps pour un tour\" loading=\"lazy\" width=\"1157\" height=\"235\" style=\"width:821px\"><p>Pour un circuit donné, on cherche d’abord à déterminer la vitesse maximale possible à l’entrée de chaque virage. Cette vitesse peut être inférieure à la vitesse recommandée pour un virage car il faut tenir compte d’un éventuel virage ultérieur plus serré, sans ligne droite de longueur suffisante pour freiner. Dans ce cas, il faut réduire la vitesse en amont afin de ne pas dépasser la vitesse recommandée dans le virage serré.</p><p>Le bouton « Voir la Q20 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "c22-21",
     "number": 21,
     "kind": "python",
     "signature": "def temps_droite(d,v1,v2):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Temps de parcours",
     "title": "Temps sur une ligne droite",
     "statement": "<p>Écrire une fonction d’entête </p><pre class=\"given\"><code>def temps_droite(d:int, v1:float, v2:float) -&gt; (float, float):</code></pre><p> qui prend en paramètre la longueur d’une ligne droite, la vitesse de la voiture à l’entrée de cette ligne droite et la vitesse maximale souhaitée à sa sortie et qui calcule le temps minimal nécessaire pour parcourir cette ligne droite et la vitesse effectivement atteinte à l’extrémité de la ligne droite. S’il n’est pas possible de sortir de la ligne droite avec une vitesse inférieure ou égale à v2, cette fonction lève l’exception ValueError.</p>",
     "context": "<p>Le bouton « Voir la Q21 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "c22-22",
     "number": 22,
     "kind": "python",
     "signature": "def temps_tour(c,v0,vf):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Temps de parcours",
     "title": "Durée d’un tour",
     "statement": "<p>Écrire une fonction d’entête </p><pre class=\"given\"><code>def temps_tour(c:list, v0:float, vf:float) -&gt; float:</code></pre><p> qui prend en paramètre un circuit, la vitesse à l’entrée du circuit et la vitesse maximale autorisée à la fin du tour et qui calcule le temps minimal, en secondes, pour effectuer un tour de ce circuit, sans jamais dépasser la vitesse recommandée de chaque virage ni la vitesse finale maximale passée en paramètre.</p>",
     "context": "<p>Le bouton « Voir la Q22 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "c22-23",
     "number": 23,
     "kind": "python",
     "signature": "def temps_course(c,n):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Temps de parcours",
     "title": "Temps de course",
     "statement": "<p>Écrire une fonction d’entête </p><pre class=\"given\"><code>def temps_course(c:list, n:int) -&gt; float:</code></pre><p> qui calcule le temps minimal (en secondes) nécessaire pour effectuer une course de n tours du circuit c sans jamais dépasser la vitesse recommandée de chaque virage. Le départ est donné à l’arrêt, les lignes de départ et d’arrivée sont confondues et la vitesse sur la ligne d’arrivée à l’issue du dernier tour n’est pas limitée.</p>",
     "context": "<img src=\"annales/c22-s22.png\" alt=\"III.B.2) Temps de course\" loading=\"lazy\" width=\"302\" height=\"24\" style=\"width:214px\"><p>Un grand prix de formule 1 est une course d’environ 300 km, ce qui représente entre 40 et 80 tours de circuit suivant la longueur de celui-ci. Au moment du départ les voitures sont à l’arrêt sur la grille de départ. Comme les tours de circuit s’enchainent, il convient d’anticiper à la fin d’un tour la vitesse pour débuter le tour suivant, afin d’être sûr de ne pas dépasser la vitesse d’entrée maximale du premier virage. Cependant, à la fin du dernier tour, les pilotes n’ont pas à négocier de prochain virage et disposent après la ligne d’arrivée d’un dégagement suffisant pour ralentir quelle que soit leur vitesse. La vitesse à la fin du dernier tour n’est donc pas limitée.</p><p>Le bouton « Voir la Q23 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "c22-24",
     "number": 24,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Temps de parcours",
     "title": "Complexité du calcul",
     "statement": "<p>Déterminer la complexité temporelle asymptotique dans le pire des cas de la fonction temps_course en fonction de n et du nombre de segments du circuit c (longueur de la liste).</p>",
     "context": "<p>Le bouton « Voir la Q24 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "c22-25",
     "number": 25,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "IV · Résultats et statistiques",
     "title": "Clé primaire des pilotes",
     "statement": "<p>Pourquoi avoir utilisé la colonne pi_id comme clef primaire de la table pilote et pas la colonne pi_nom ?</p>",
     "context": "<img src=\"annales/c22-s23.png\" alt=\"IV Gestion des résultats\" loading=\"lazy\" width=\"425\" height=\"26\" style=\"width:302px\"><p>Depuis la création du championnat du monde de formule 1 en 1950, la fédération internationale de l’automobile (FIA) conserve l’ensemble des résultats des différents grands prix. Ces différentes informations sont stockées dans une base de données relationnelle dont un modèle physique simplifié est schématisé figure 6.</p><img src=\"annales/c22-s24.png\" alt=\"GrandPrix Circuit Pilote integer integer integer gp_id ci_id pi_id date varchar(80) varchar(80) gp_date ci_nom pi_nom integer ci_pays varchar(80) pi_prenom varchar(80) ci_id integer gp_nbt Participation Tour Constructeur integer integer integer pa_id pa_id co_id integer integer varchar(80) gp_id to_num co_nom integer real co_pays varchar(80) pi_id to_temps integer co_id pa_cla integer Figure 6 Structure physique simplifiée de la base de données du championnat du monde de formule 1\" loading=\"lazy\" width=\"1086\" height=\"582\" style=\"width:771px\"><p>Cette base comporte les six tables listées ci-dessous avec la description de leurs colonnes :</p><img src=\"annales/c22-s25.png\" alt=\"— la table Circuit de circuits utilisés pour le championnat du monde de formule 1 ci_id identifiant (entier arbitraire) du circuit (clef primaire) • ci_nom nom du circuit (généralement le nom de la ville ou de la région dans laquelle il se trouve) • ci_pays pays dans lequel se trouve le circuit • — la table GrandPrix des courses comptant pour le championnat du monde gp_id identifiant (entier arbitraire) du grand prix (clef primaire) • gp_date date de la course • ci_id circuit sur lequel s’est déroulé la course • gp_nbt nombre de tours de circuit • — la table Pilote des pilotes de formule 1 pi_id identifiant (entier arbitraire) du pilote (clef primaire) • pi_nom nom de famille du pilote • pi_prenom prénom du pilote • — la table Constructeur des écuries de formule 1 co_id identifiant (entier arbitraire) de l’écurie (clef primaire) • co_nom nom de l’écurie • co_pays pays d’origine de l’écurie • — la table Participation des participants (couple pilote, constructeur) pour une course donnée pa_id identifiant (entier arbitraire) de la participation (clef primaire) • gp_id la course • pi_id le pilote • co_id le constructeur • pa_cla le classement à l’arrivée de ce participant ou NULL s’il n’a pas terminé la course ou a été disqualifié • — la table Tour des temps mis par un participant pour chaque tour de course, de clef primaire (pa_id, to_num) pa_id identifiant (entier arbitraire) de la participation • to_num numéro du tour (de 1 à gp_nbt) • to_temps le temps (en secondes) pour le tour correspondant •\" loading=\"lazy\" width=\"1156\" height=\"913\" style=\"width:821px\"><p>Le bouton « Voir la Q25 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "c22-26",
     "number": 26,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "IV · Résultats et statistiques",
     "title": "Taille de la table Tour",
     "statement": "<p>Estimer le nombre de lignes de la table Tour.</p>",
     "context": "<p>Le bouton « Voir la Q26 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "c22-27",
     "number": 27,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "IV · Résultats et statistiques",
     "title": "Grands Prix de France",
     "statement": "<p>Écrire une requête SQL qui liste, par ordre chronologique, la date et le nom du circuit de toutes les courses qui se sont déroulées en France (ci_pays = &#x27;France&#x27;).</p>",
     "context": "<p>Le bouton « Voir la Q27 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "c22-28",
     "number": 28,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "IV · Résultats et statistiques",
     "title": "Vainqueurs en 2021",
     "statement": "<p>Écrire une requête SQL qui liste, pour chaque course de l’année 2021, le nom du circuit, le nom du pilote gagnant et son temps de course.</p>",
     "context": "<p>Le bouton « Voir la Q28 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "c22-29",
     "number": 29,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "IV · Résultats et statistiques",
     "title": "Interprétation de la requête",
     "statement": "<p>Expliquer le résultat de la requête suivante</p><img src=\"annales/c22-s26.png\" alt=\"Figure ou programme associé à la question 29\" loading=\"lazy\" width=\"951\" height=\"423\" style=\"width:675px\">",
     "context": "<p>Le bouton « Voir la Q29 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    }
   ]
  },
  {
   "id": "i24",
   "concours": "CCINP 2024",
   "title": "Awalé · filière PC",
   "category": "complet",
   "minutes": 180,
   "url": "https://www.concours-commun-inp.fr/_resource/annales%20%C3%A9crits/2024/PC/2024_PC5IN.pdf",
   "questions": [
    {
     "id": "i24-1",
     "number": 1,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "I · Règles de l’awalé",
     "title": "Coups autorisés",
     "statement": "<p>Indiquer, en justifiant, les indices des cases qu’Alice peut choisir de jouer.</p>",
     "context": "<img src=\"annales/i24-s1.png\" alt=\"Le jeu de l’awalé\" loading=\"lazy\" width=\"322\" height=\"39\" style=\"width:229px\"><p>Les fonctions seront définies avec leur signature dans le sujet :</p><p>ma_fonction(arg1:type1, arg2:type2) →type3. Cette notation permet de définir une fonction qui se nomme ma_fonction qui prend deux arguments en entrée arg1 de type type1 et arg2 de type type2. Cette fonction renvoie une valeur de type type3. Il ne faut pas recopier les signatures des fonctions dans le Document Réponse (DR), il faut écrire directement :</p><img src=\"annales/i24-s2.png\" alt=\"def ma_fonction ( arg1 , arg2 ) : # l i s t e d ’ i n s t r u c t i o n s Partie I - Présentation et règles\" loading=\"lazy\" width=\"837\" height=\"188\" style=\"width:594px\"><p>Le sujet porte sur l’étude de l’awalé, un jeu de stratégie très ancien qui fait partie des jeux de semailles. En effet, à son origine, il était pratiqué à l’aide de graines qui étaient semées dans deux rangées de 6 trous creusés dans un plateau en bois ou à même le sol. Ce jeu est très répandu en Afrique et à partir du XVIIe siècle des indices de sa pratique sont également trouvés en Amérique du Sud et en Asie.</p><img src=\"annales/i24-s3.png\" alt=\"Figure 1 - Plateau d’awalé en bois\" loading=\"lazy\" width=\"632\" height=\"381\" style=\"width:449px\"><p>Les règles de ce jeu sont particulièrement simples et s’apprennent rapidement. Il en existe plusieurs variantes mais ce sujet n’en exposera qu’une seule. L’awalé se joue à deux. À tour de rôle, les joueurs prennent les graines situées dans un trou de leur rangée pour ensuite les déplacer dans les autres trous. Des graines peuvent ensuite être récoltées pour que les joueurs se constituent une réserve personnelle.</p><img src=\"annales/i24-s4.png\" alt=\"I.1 - But du jeu\" loading=\"lazy\" width=\"194\" height=\"27\" style=\"width:138px\"><p>L’objectif est de récolter plus de graines que son adversaire. Au départ, le plateau est composé de 2 rangées de 6 trous contenant chacun 4 graines comme le montre la figure 2. Le jeu s’arrête si l’un des joueurs obtient dans sa réserve personnelle à côté du plateau plus de la moitié des graines en jeu, c’est-à-dire au moins 25 graines ou jusqu’à une situation empêchant le gain de nouvelles graines.</p><img src=\"annales/i24-s5.png\" alt=\"I.2 - Déroulement de la partie\" loading=\"lazy\" width=\"390\" height=\"27\" style=\"width:277px\"><p>Les 2 participants jouent à tour de rôle. Les joueurs sont appelés par la suite Alice et Bob; Alice joue en premier. Les joueurs sont face à face. La rangée de 6 trous située juste devant le joueur est appelée son camp.</p><img src=\"annales/i24-s6.png\" alt=\"Bob Alice Figure 2 - Situation de départ\" loading=\"lazy\" width=\"579\" height=\"354\" style=\"width:411px\"><p>Chaque coup consiste à choisir une case non vide de son camp, à prendre toutes les graines de cette case en main et à les semer à raison d’une graine par case en suivant le sens direct, c’est-à-dire le sens inverse des aiguilles d’une montre (figure 3). On ne sème jamais de graine dans la case d’origine choisie. En effet, si la case de départ choisie contient plus de 11 graines, le joueur va semer sur un tour de plateau complet et revenir à la case d’origine des graines; il faut alors sauter cette case pour continuer de semer les graines dans les autres cases. À la fin de son tour de jeu, la case de départ choisie par le joueur est nécessairement vide.</p><img src=\"annales/i24-s7.png\" alt=\"Bob Alice Figure 3 - Situation obtenue après qu’Alice ait semé la case d’indice 3\" loading=\"lazy\" width=\"890\" height=\"351\" style=\"width:632px\"><p>Une règle fondamentale de l’awalé est l’interdiction d’affamer son adversaire (règle de la famine). Lorsqu’un joueur n’a plus de graines dans son camp, son adversaire est obligé de jouer un coup qui lui en apporte au moins une. Par ailleurs, il est interdit de jouer un coup qui ôte, après récolte, toutes les graines du camp adverse.</p><p>Une fois qu’un joueur a terminé de semer, il peut récolter les graines du plateau de jeu (en respectant la règle précédente). La récolte consiste à retirer les graines du plateau pour les stocker dans sa réserve personnelle sur la table à côté du plateau de jeu. Le joueur récolte les graines disponibles après son tour de semence, en commençant par la dernière case dans laquelle il a semé et sous les conditions suivantes :</p><p>- la case appartient au camp adverse (condition 1); - cette case contient exactement 2 ou 3 graines (condition 2); - s’il vient de ramasser les graines de la case, le joueur doit continuer la récolte dans le sens inverse de la semence, si la case respecte les deux premières conditions; - il est interdit d’affamer son adversaire, on ne peut donc pas prendre toutes les graines du camp adverse. Si la phase de récolte se termine ainsi, alors la récolte est annulée (condition 3 liée à la règle de la famine).</p><img src=\"annales/i24-s8.png\" alt=\"I.3 - Conditions de fin\" loading=\"lazy\" width=\"288\" height=\"22\" style=\"width:204px\"><p>La partie s’arrête sous certaines conditions :</p><p>- un joueur obtient au moins 25 graines dans sa réserve; - 3 graines ou moins restent sur le plateau; - un joueur est dans l’incapacité de jouer car aucun coup ne permet de respecter les différentes règles.</p><p>À la fin de la partie, chaque joueur ramasse les graines de son camp pour les transférer dans sa réserve personnelle. Le décompte des points peut alors se faire. Le joueur ayant obtenu au moins 25 graines est alors déclaré vainqueur. Une situation de nullité est possible si les deux joueurs obtiennent autant de graines chacun à la fin de la partie.</p><img src=\"annales/i24-s9.png\" alt=\"I.4 - Compréhension des règles Bob Alice Figure 4 - Exemple de situation - Alice doit jouer\" loading=\"lazy\" width=\"885\" height=\"428\" style=\"width:628px\"><p>On considère la situation de jeu indiquée par la figure 4. C’est au tour d’Alice de jouer.</p><p>Le bouton « Voir la Q1 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "i24-2",
     "number": 2,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "I · Règles de l’awalé",
     "title": "Plateaux après un coup",
     "statement": "<p>Sur le DR, pour chacun des choix de cases possibles, renseigner la situation possible du plateau de jeu après le coup d’Alice (c’est-à-dire après avoir semé et récolté les graines). Indiquer également le gain éventuel pour chaque coup possible de la figure 4.</p><img src=\"annales/i24-s27.png\" alt=\"Support de réponse pour la question 2\" loading=\"lazy\" width=\"1250\" height=\"844\" style=\"width:888px\">",
     "context": "<p>Le bouton « Voir la Q2 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "i24-3",
     "number": 3,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "I · Règles de l’awalé",
     "title": "Deux situations de jeu",
     "statement": "<p>Pour chacune des deux situations de jeu de la figure 5, donner et justifier la situation du plateau après le tour de jeu d’Alice.</p><img src=\"annales/i24-s28.png\" alt=\"Support de réponse pour la question 3\" loading=\"lazy\" width=\"1158\" height=\"480\" style=\"width:822px\">",
     "context": "<p>On considère les deux situations de jeu indiquées par la figure 5. C’est au tour d’Alice de jouer.</p><img src=\"annales/i24-s10.png\" alt=\"Bob Bob Alice Alice Figure 5 - Autres exemples de situation - Alice doit jouer\" loading=\"lazy\" width=\"1069\" height=\"330\" style=\"width:759px\"><p>Le bouton « Voir la Q3 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "i24-4",
     "number": 4,
     "title": "Joueur actif",
     "section": "II · Structure du jeu",
     "statement": "<p>Donner la parité de jeu[&#x27;n&#x27;] lorsque c’est au tour du joueur1 de jouer. Écrire une fonction tour_joueur1(jeu:dict) →bool qui renvoie True si c’est le tour de jeu du joueur1 et False sinon.</p>",
     "context": "<p>Partie II - Programmation de la structure de jeu</p><p>Cette partie aborde la modélisation et la structure du jeu dans le langage Python.</p><img src=\"annales/i24-s11.png\" alt=\"II.1 - Représentation du jeu\" loading=\"lazy\" width=\"363\" height=\"27\" style=\"width:258px\"><p>Le choix d’un dictionnaire a été fait pour stocker l’ensemble des données du jeu. De plus, l’appel de la fonction intialisation(nom_joueur1:str,nom_joueur2:str) →dict permet de créer la structure du jeu dans les conditions de départ.</p><img src=\"annales/i24-s12.png\" alt=\"def i n i t i a l i s a t i o n ( nom_joueur1 , nom_joueur2 ) : jeu = { } jeu [ ’ joueur1 ’ ] = nom_joueur1 # Nom du premier joueur jeu [ ’ joueur2 ’ ] = nom_joueur2 # Nom du second joueur jeu [ ’ score ’ ] = [ 0 ,0 ] # Réserve du joueur1 , puis du joueur2 jeu [ ’n ’ ] = 0 # Nombre de tours dé j à ef f ect u és jeu [ ’ plateau ’ ] = [4]*12 # Plateau de jeu i n i t i a l return jeu\" loading=\"lazy\" width=\"1104\" height=\"261\" style=\"width:784px\"><p>Le compteur de tours détermine le tour de jeu des joueurs et commence donc à zéro. Le joueur1 commence la partie. Le plateau de jeu est séparé en deux parties égales. Les six premières cases correspondent à celles du joueur dont c’est le tour; les six dernières cases sont celles de l’adversaire. À la fin d’un tour de jeu, il faut échanger les deux ensembles de six cases. Ainsi les cases d’indices 0 à 5 correspondent toujours à celles du joueur dont c’est le tour (joueur actif) et les cases d’indices 6 à 11 à celles de son adversaire. L’argument jeu:dict fait référence à un dictionnaire représentant le jeu de structure identique à celui renvoyé par initialisation.</p><p>Le jeu est un dictionnaire. Le joueur 1 commence au tour 0. Le joueur actif possède les six premières cases. Le stock initial est de 48 graines.<pre class=\"given\">jeu = {\"joueur1\":\"Alice\", \"joueur2\":\"Bob\",\n       \"score\":[0,0], \"n\":0, \"plateau\":[4]*12}</pre></p><p>Le bouton « Voir la Q4 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>",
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
     "section": "II · Structure du jeu",
     "statement": "<p>Écrire une fonction tourner_plateau(jeu:dict) →None qui modifie l’entrée ”plateau” du dictionnaire jeu en échangeant les cases d’indices 0 à 5 avec celles de 6 à 11 (figure 6).</p><img src=\"annales/i24-s13.png\" alt=\"Figure ou programme associé à la question 5\" loading=\"lazy\" width=\"1069\" height=\"362\" style=\"width:759px\"><img src=\"annales/i24-s29.png\" alt=\"Support de réponse pour la question 5\" loading=\"lazy\" width=\"1245\" height=\"531\" style=\"width:884px\">",
     "context": "<p>Le jeu est un dictionnaire. Le joueur 1 commence au tour 0. Le joueur actif possède les six premières cases. Le stock initial est de 48 graines.<pre class=\"given\">jeu = {\"joueur1\":\"Alice\", \"joueur2\":\"Bob\",\n       \"score\":[0,0], \"n\":0, \"plateau\":[4]*12}</pre></p><p>Le bouton « Voir la Q5 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>",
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
     "section": "II · Structure du jeu",
     "statement": "<p>Donner le maximum de graines que peut contenir une case. Déterminer alors le nombre de bits nécessaires pour coder les entiers représentants le nombre de graines par case.</p>",
     "context": "<p>Le jeu est un dictionnaire. Le joueur 1 commence au tour 0. Le joueur actif possède les six premières cases. Le stock initial est de 48 graines.<pre class=\"given\">jeu = {\"joueur1\":\"Alice\", \"joueur2\":\"Bob\",\n       \"score\":[0,0], \"n\":0, \"plateau\":[4]*12}</pre></p><p>Le bouton « Voir la Q6 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>",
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
     "section": "II · Structure du jeu",
     "statement": "<p>Écrire une fonction copie(jeu:dict) →dict qui renvoie une copie profonde de la structure de dictionnaire retenue. Il est interdit d’utiliser la fonction deepcopy du module copy. L’opérateur copy des listes est autorisé.</p>",
     "context": "<p>Dans la suite du sujet, nous aurons besoin d’une fonction permettant de copier le jeu (dictionnaire) en entier dont certains éléments sont des listes.</p><p>Le jeu est un dictionnaire. Le joueur 1 commence au tour 0. Le joueur actif possède les six premières cases. Le stock initial est de 48 graines.<pre class=\"given\">jeu = {\"joueur1\":\"Alice\", \"joueur2\":\"Bob\",\n       \"score\":[0,0], \"n\":0, \"plateau\":[4]*12}</pre></p><p>Le bouton « Voir la Q7 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>",
     "signature": "def copie(jeu):\n    pass",
     "kind": "python",
     "auto": true,
     "hints": [
      "Reprends la définition dans le contexte.",
      "Simule un petit exemple à la main.",
      "Les nombres et chaînes sont immuables"
     ],
     "check": "Les nombres et chaînes sont immuables. Autre méthode, copier le dictionnaire puis remplacer score et plateau par des copies indépendantes."
    },
    {
     "id": "i24-8",
     "number": 8,
     "kind": "python",
     "signature": "def deplacer_graines(plateau,case):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "II · Structure du jeu",
     "title": "Semer les graines",
     "statement": "<p>Proposer une fonction deplacer_graines(plateau:[int],case:int) →int modifiant en place l’argument plateau. On rappelle que l’on ne sème pas de graine dans la case choisie en début du tour.</p>",
     "context": "<p>Le déroulement d’un jeu d’awalé entre deux joueurs ”humains” a la structure suivante :</p><img src=\"annales/i24-s14.png\" alt=\"def 1 awale_jcj ( nom_joueur1 , nom_joueur2 ) : 2 jeu = i n i t i a l i s a t i o n ( nom_joueur1 , nom_joueur2 ) 3 jeu_continue = True while 4 jeu_continue : 5 a f f i c h e ( jeu [ ’ plateau ’ ] ) case_choisie = int ( input ( ” Choisir une case 6 : ” ) ) 7 jeu_continue = tour_jeu ( jeu , case_choisie ) return gagnant ( jeu ) 8\" loading=\"lazy\" width=\"914\" height=\"261\" style=\"width:649px\"><p>Remarque : la fonction input permet de récupérer une chaîne de caractères fournie par le joueur dans la console. La fonction affiche permet d’afficher le plateau de jeu à l’écran. Dans le code proposé, nous considérons que le joueur ne commet pas d’erreur de frappe et rentre toujours dans la console l’indice de la case choisie.</p><p>II.2 - Programmation d’un tour de jeu</p><p>Une fois la case de début de tour choisie par le joueur, un tour de jeu a la structure suivante : 1. tester si la case où l’on prend les graines est valide ou non (les conditions de validité sont explicitées ensuite); 2. si le choix est valide, semer les graines puis récolter des graines. On incrémente alors le nombre de tours, on ajoute au score du joueur le nombre de graines récoltées et on échange les deux parties du plateau; 3. tester si la partie est finie ou non (les conditions sont décrites dans la première partie). Les pré-conditions des fonctions de cette partie et de la partie suivante sont répertoriées ci-dessous :</p><p>- l’argument jeu:dict fait référence à un dictionnaire représentant le jeu comme présenté au début de cette partie; - l’argument plateau:[int] fait référence à une structure de données similaire à ce que contient jeu[’plateau’]; - l’argument case:int fait référence à un entier compris entre 0 inclus et 12 exclu.</p><p>On s’intéresse tout d’abord à l’étape 2 de manière à écrire deux fonctions :</p><p>- deplacer_graines(plateau:[int], case:int) →int; - ramasser_graines(plateau:[int], case:int) →int. La fonction deplacer_graines(plateau:[int], case:int) →int prend comme argument le plateau de jeu ayant la structure choisie précédemment et la case non vide où le joueur actuel prend les graines. Cette fonction réalise la prise des graines de la case choisie et les sème une par une dans le sens direct (sens inverse des aiguilles d’une montre). Elle renvoie l’indice de la case où la dernière graine a été semée.</p><p>Le bouton « Voir la Q8 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "i24-9",
     "number": 9,
     "kind": "python",
     "signature": "def case_ramassable(plateau,case):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "II · Structure du jeu",
     "title": "Case ramassable",
     "statement": "<p>Écrire une fonction auxiliaire case_ramassable(plateau:[int], case:int) →bool qui renverra True si le joueur dont c’est le tour a le droit de ramasser les graines de la case proposée et False sinon. On ne testera pas la question de la famine pour simplifier le problème. Pour rappel, le joueur peut ramasser le contenu de la case si : - la case appartient au camp de l’adversaire, soit toujours dans la deuxième moitié du plateau; - la case contient 2 ou 3 graines.</p>",
     "context": "<p>Le bouton « Voir la Q9 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "i24-10",
     "number": 10,
     "kind": "python",
     "signature": "def ramasser_graines(plateau,case):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "II · Structure du jeu",
     "title": "Récolte récursive",
     "statement": "<p>Écrire la fonction ramasser_graines(plateau:[int], case:int) →int. On demande que la fonction ramasser_graines soit une fonction récursive. Cette fonction utilisera la fonction précédente case_ramassable et devra modifier le plateau en place et renvoyer le résultat de la récolte des graines.</p>",
     "context": "<p>La fonction ramasser_graines(plateau:[int], case:int) →int prend comme argument le plateau de jeu après déplacement des graines et l’indice de la case où la dernière graine a été semée. Cette fonction procède au ramassage des graines.</p><p>Si le joueur peut ramasser le contenu de la case, alors il ramasse le contenu et passe à la case précédente puis ramasse les graines de cette case si ces mêmes conditions sont respectées et ainsi de suite. Pour simplifier, la fonction ramasser_graines ne testera pas la condition de famine citée précédemment. Elle renverra le nombre de graines récoltées (c’est-à-dire le nombre de points gagnés).</p><p>Le bouton « Voir la Q10 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "i24-11",
     "number": 11,
     "kind": "python",
     "signature": "def test_famine(plateau,case):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "II · Structure du jeu",
     "title": "Règle de famine",
     "statement": "<p>Écrire une fonction test_famine(plateau:[int], case:int) →bool qui vérifie que la case case choisie vérifie la condition 3 (renvoie True si la condition 3 est vérifiée et False sinon). Il n’est pas nécessaire qu’elle vérifie les deux conditions 1 et 2. Il est possible d’utiliser les fonctions demandées précédemment quelle que soit leur implémentation. Remarque : les arguments d’entrée ne doivent pas être modifiés par la fonction.</p>",
     "context": "<p>Il faut vérifier à chaque tour de jeu si le choix d’une case est autorisé ou non. Si c’est un joueur humain qui joue, son choix peut se porter sur une case ”interdite”, c’est-à-dire dont il ne peut pas prendre les graines. Si c’est un joueur virtuel, celui-ci doit pouvoir faire la liste des cases ”acceptables”. Une case est ”acceptable” si :</p><p>- condition 1 : elle est du côté du joueur dont c’est le tour; - condition 2 : elle est non vide; - condition 3 : à la fin du tour de jeu, les cases de l’adversaire ne sont pas complètement vides (condition de famine).</p><p>Le bouton « Voir la Q11 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "i24-12",
     "number": 12,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "II · Structure du jeu",
     "title": "Validité d’une case",
     "statement": "<p>On propose ci-dessous une fonction qui vérifie que la case choisie vérifie bien les trois conditions précédentes, connaissant l’état actuel du jeu (le plateau). Compléter la condition de valeur test afin de déterminer si la case est acceptable ou non.</p><img src=\"annales/i24-s15.png\" alt=\"Figure ou programme associé à la question 12\" loading=\"lazy\" width=\"1024\" height=\"228\" style=\"width:727px\">",
     "context": "<p>Le bouton « Voir la Q12 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "i24-13",
     "number": 13,
     "kind": "python",
     "signature": "def cases_possibles(jeu):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "II · Structure du jeu",
     "title": "Liste des coups possibles",
     "statement": "<p>Écrire la fonction cases_possibles(jeu:dict) →[int] qui renvoie la liste des indices de toutes les cases jouables par le joueur actif. Le dictionnaire jeu ainsi que sa clé plateau ne devront pas être modifiés.</p>",
     "context": "<p>Le bouton « Voir la Q13 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "i24-14",
     "number": 14,
     "kind": "python",
     "signature": "def tour_suivant(jeu):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "II · Structure du jeu",
     "title": "Poursuite de la partie",
     "statement": "<p>Écrire une fonction tour_suivant(jeu:dict) →bool. Cette fonction renvoie True si le jeu peut continuer et False sinon.</p>",
     "context": "<p>Après un tour, il faut vérifier si le jeu est terminé ou si les joueurs peuvent continuer à jouer. Le jeu se termine si l’une des conditions suivantes est vérifiée :</p><p>- un des joueurs possède plus de la moitié des graines (soit au moins 25); - le nombre de tours joués est supérieur ou égal à 100 (pour éviter un jeu infini lorsqu’il y a peu de graines); - il reste 3 graines ou moins sur le plateau; - le joueur qui va jouer ne possède plus de case jouable. On suppose que le plateau a été échangé avant de faire les tests, donc le joueur qui doit jouer a ses graines dans les cases d’indices 0 à 5.</p><p>Le bouton « Voir la Q14 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "i24-15",
     "number": 15,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "II · Structure du jeu",
     "title": "Déroulement d’un tour",
     "statement": "<p>Donner l’instruction 1, l’instruction 2, la condition 1 et l’instruction 3 permettant à la fonction de répondre à la description précédente.</p><img src=\"annales/i24-s16.png\" alt=\"def tour_jeu ( jeu , case ) : plateau = jeu [ ’ plateau ’ ] i f test_case ( plateau , case ) : # La case jouée est acceptable # I n s t r u c t i o n 1 : deplacer les graines # I n s t r u c t i o n 2 : ramasser les graines ” ” ” Pour augmenter le score , i l faut savoir qui joue grâce à la p a r i t é du nombre de tours ” ” ” i f # Condition 1 : jeu [ ’ score ’ ] [ 0 ] = jeu [ ’ score ’ ] [ 0 ] + graines_gagnees else : jeu [ ’ score ’ ] [ 1 ] = jeu [ ’ score ’ ] [ 1 ] + graines_gagnees # I n s t r u c t i o n 3 # On i n c r émente le nombre de tours tourner_plateau ( jeu ) # Echanger les plateaux return tour_suivant ( jeu ) else : print ( ” La case choisie n ’ est pas valable ” ) return True\" loading=\"lazy\" width=\"1103\" height=\"553\" style=\"width:783px\">",
     "context": "<p>Le bouton « Voir la Q15 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "i24-16",
     "number": 16,
     "kind": "python",
     "signature": "def gagnant(jeu):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "II · Structure du jeu",
     "title": "Désigner le gagnant",
     "statement": "<p>Écrire la fonction gagnant(jeu:dict) →str prenant comme argument le dictionnaire jeu contenant l’état actuel du jeu. La fonction doit procéder au ramassage des graines de chaque côté du plateau et les affecter au score, puis renvoyer le nom du joueur qui a gagné, c’est-à-dire qui a le plus de graines à la fin du jeu. S’il y a match nul, la fonction devra renvoyer la chaîne de caractère ”égalité”.</p>",
     "context": "<img src=\"annales/i24-s16.png\" alt=\"def tour_jeu ( jeu , case ) : plateau = jeu [ ’ plateau ’ ] i f test_case ( plateau , case ) : # La case jouée est acceptable # I n s t r u c t i o n 1 : deplacer les graines # I n s t r u c t i o n 2 : ramasser les graines ” ” ” Pour augmenter le score , i l faut savoir qui joue grâce à la p a r i t é du nombre de tours ” ” ” i f # Condition 1 : jeu [ ’ score ’ ] [ 0 ] = jeu [ ’ score ’ ] [ 0 ] + graines_gagnees else : jeu [ ’ score ’ ] [ 1 ] = jeu [ ’ score ’ ] [ 1 ] + graines_gagnees # I n s t r u c t i o n 3 # On i n c r émente le nombre de tours tourner_plateau ( jeu ) # Echanger les plateaux return tour_suivant ( jeu ) else : print ( ” La case choisie n ’ est pas valable ” ) return True\" loading=\"lazy\" width=\"1103\" height=\"553\" style=\"width:783px\"><p>Le bouton « Voir la Q16 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "i24-17",
     "number": 17,
     "kind": "python",
     "signature": "def gain(jeu,case):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Intelligence artificielle",
     "title": "Gain d’un coup",
     "statement": "<p>Grâce aux fonctions proposées précédemment et en s’inspirant de la fonction tour_jeu, écrire une fonction gain(jeu:dict, case:int) →int,dict qui renvoie le nombre de graines gagnées et un nouveau dictionnaire contenant l’état du jeu après le coup (toutes les grandeurs seront mises à jour). On considère que la case est valide, ce n’est pas la peine de le vérifier ici. Remarque : les arguments d’entrée ne doivent pas être modifiés par la fonction.</p>",
     "context": "<p>Partie III - Programmation de l’Intelligence Artificielle (IA)</p><p>Cette partie aborde la programmation de l’Intelligence Artificielle (IA) si l’on désire jouer contre l’ordinateur. La structure du déroulement du jeu reste la même que précédemment, seul le choix de la case de jeu est différent. Il s’agit ici de programmer l’IA de manière à ce qu’elle choisisse la meilleure case pour elle. Nous allons pour cela utiliser un algorithme MinMax ou plus précisément sa version appelée Negamax.</p><img src=\"annales/i24-s17.png\" alt=\"III.1 - Arbre des configurations\" loading=\"lazy\" width=\"411\" height=\"27\" style=\"width:292px\"><p>On peut décrire l’ensemble des configurations possibles du plateau par un arbre orienté où chaque nœud correspond à un état du jeu (il peut donc être représenté par le dictionnaire jeu). Chaque arête orientée correspond à un tour de jeu. Un arbre est un graphe qui ne possède pas de cycle.</p><p>On rappelle le rôle des fonctions utiles créées dans les parties précédentes :</p><p>- copie(jeu:dict) →dict : réalise la copie profonde du dictionnaire jeu passé en argument; - deplacer_graines(plateau:[int], case:int) →int : réalise le déplacement des graines sur le plateau depuis la case choisie et renvoie la case (entier) où la dernière graine a été déposée; - ramasser_graines(plateau:[int], case:int) →int : réalise le ramassage des graines sur le plateau depuis la case où la dernière graine a été déposée et renvoie le nombre de graines récoltées (nombre de points gagnés); - tour_suivant(jeu:dict) →bool : teste si la configuration de jeu permet de continuer, renvoie True si c’est le cas et False sinon; - test_case(plateau:[int], case:int) →bool : teste si le joueur dont c’est le tour a le droit de jouer la case choisie, renvoie True si c’est le cas et False sinon; - cases_possibles(jeu:dict) →[int] : renvoie la liste des cases jouables par le joueur actif.</p><p>Le grand nombre de possibilités de coups rend impossible la description complète de l’arbre. Pour choisir le coup à jouer, l’IA ne va parcourir l’arbre que sur une profondeur choisie à l’avance à partir de la configuration de jeu au moment où c’est à elle de jouer. Lors du parcours, il est important de déterminer trois caractéristiques :</p><p>- est-ce que le nœud est une feuille, c’est-à-dire une configuration où le jeu se termine? La fonction tour_suivant(jeu:dict) écrite dans la partie précédente sert à cet effet; - combien d’enfants possèdent un nœud, c’est-à-dire, quels coups sont possibles à partir d’une configuration de jeu? - quel est le nombre de graines gagnées quand on passe d’un nœud à un autre?</p><p>Le bouton « Voir la Q17 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "i24-18",
     "number": 18,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Intelligence artificielle",
     "title": "Arbre de jeu",
     "statement": "<p>Compléter le reste de l’arbre du DR. Donner la case à jouer avec cette profondeur de recherche pour optimiser le gain d’Alice.</p><img src=\"annales/i24-s30.png\" alt=\"Support de réponse pour la question 18\" loading=\"lazy\" width=\"1244\" height=\"1567\" style=\"width:883px\">",
     "context": "<img src=\"annales/i24-s18.png\" alt=\"III.2 - Algorithme MinMax\" loading=\"lazy\" width=\"336\" height=\"27\" style=\"width:239px\"><p>L’algorithme MinMax est un algorithme de théorie des jeux consistant à minimiser la perte maximale pour des jeux à deux joueurs. Le principe de l’algorithme est de visiter l’arbre sur une profondeur donnée et de remonter une ”valeur de jeu” estimée pour chaque coup possible par une fonction d’utilité. Pour un nœud donné :</p><p>- si c’est au joueur dont c’est le tour de jeu, on remonte la valeur de jeu maximale (la plus favorable au joueur); - si c’est à l’adversaire dont c’est le tour de jeu, on remonte la valeur de jeu minimale (la plus favorable à l’adversaire).</p><p>La valeur de jeu est calculée récursivement à partir des valeurs de jeu remontées depuis les nœuds enfants. Le calcul dépend du jeu considéré.</p><p>Le jeu d’awalé se prête particulièrement bien à une variante de l’algorithme appelée Negamax car la façon d’évaluer la valeur de jeu est symétrique par rapport à 0 entre le joueur et l’adversaire. Ainsi, au lieu de différencier le cas ”Joueur” et ”Adversaire”, il suffit à chaque nœud p dont les enfants sont notés pi de remarquer que :</p><img src=\"annales/i24-s19.png\" alt=\"(−NegaMax(pi)). min (NegaMax(pi)) = max i i\" loading=\"lazy\" width=\"510\" height=\"39\" style=\"width:362px\"><p>Comment est estimée la valeur de jeu dans le cas de l’awalé?</p><img src=\"annales/i24-s20.png\" alt=\"Le cas de l’awalé est assez simple car la valeur de jeu est assez évidente : il s’agit de la différence de graines gagnées par chaque camp, positive si le joueur en ramasse plus et négative si c’est l’adversaire. Pour la calculer, on procéde de cette manière : - si le nœud est une feuille, on connaît alors qui est le gagnant. On va donc tester qui est le gagnant et : - si c’est le joueur actif, on renvoie une valeur de jeu très grande (500) qui ne pourra être dépassée que par une autre configuration gagnante; - si c’est l’adversaire, on renvoie une valeur de jeu très petite (−500) qui sera for- cément dépassée par une autre configuration non perdante; - si l’on a atteint la profondeur maximale fixée, il n’y a pas de gain supplémentaire, donc cette valeur est nulle NegaAwale(pterm) = 0; - sinon, pour chaque nœud enfant pi, on calcule le gain gi (nombre de graines ramas- sées) pour passer du nœud p au nœud pi, puis on lui retranche la valeur de jeu cal- culée au nœud pi . La valeur de jeu renvoyée par NegaAwale(p) correspond alors au maximum des différences, soit NegaAwale(p) = max (gi −NegaAwale(pi)). i\" loading=\"lazy\" width=\"1156\" height=\"529\" style=\"width:821px\"><p>Pour la question suivante, on choisit une profondeur de 2 et pour faciliter la lecture du plateau, le plateau n’a pas été inversé entre deux tours de jeu. On donne dans le DR un arbre indiquant la valeur du gain G obtenue en passant d’un nœud supérieur à un nœud inférieur, puis la valeur de jeu VJ du nœud inférieur, égale à NegaAwale(p). On suppose que, pour le sommet (a), Bob vient tout juste de jouer.</p><p>À titre d’exemple, la branche de gauche, où Alice joue sa deuxième case, a été remplie :</p><p>- en appliquant les règles de jeu, on obtient facilement que le gain de (a) vers (b) vaut 4, le gain de (b) vers (c) vaut 4 et le gain de (b) vers (d) vaut 0; - les valeurs de jeu de (c) et (d) sont nulles car on a atteint la profondeur de 2; - enfin la valeur de jeu de (b) est égale au max(4 −0; 0 −0) = 4.</p><p>Le bouton « Voir la Q18 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "i24-19",
     "number": 19,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Intelligence artificielle",
     "title": "Compléter NegaAwale",
     "statement": "<p>Compléter les lignes Condition 1, Condition 2, Instruction 1 et Instruction 2 de la fonction NegaAwale proposée pour réaliser l’algorithme MinMax.</p>",
     "context": "<img src=\"annales/i24-s21.png\" alt=\"On propose la fonction NegaAwale (jeu:dict, profondeur_max:int, profondeur: int) →int incomplète suivante. Cette fonction applique l’algorithme NegaMax décrit précédemment. La fonction max_vals sera explicitée plus tard, c’est elle qui permet la détermination du maximum et du coup à jouer. def NegaAwale ( jeu , profondeur_max , profondeur ) : i f : # Condition 1 i f ( tour_joueur1 ( jeu ) and gagnant ( jeu ) == jeu [ ’ joueur1 ’ ] ) or ( not ( tour_joueur1 ( jeu ) ) and gagnant ( jeu ) == jeu [ ’ joueur2 ’ ] ) : return 500 e l i f ( tour_joueur1 ( jeu ) and gagnant ( jeu ) == jeu [ ’ joueur2 ’ ] ) or ( not ( tour_joueur1 ( jeu ) ) and gagnant ( jeu ) == jeu [ ’ joueur1 ’ ] ) : return −500 else : # E g a l i t é return 0 e l i f : # Condition 2 return 0 else : choix_cases = cases_possibles ( jeu ) vals_jeu = [ ] for case in choix_cases : # I n s t r u c t i o n 1 : Dé termination du gain et du nouveau jeu # I n s t r u c t i o n 2 : Remontée de la valeur de jeu du noeud enfant vals_jeu . append ( [ case , g−p ] ) return max_vals ( vals_jeu , profondeur )\" loading=\"lazy\" width=\"1164\" height=\"829\" style=\"width:826px\"><p>Le bouton « Voir la Q19 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "i24-20",
     "number": 20,
     "kind": "python",
     "signature": "def max_vals(vals_jeu,profondeur):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Intelligence artificielle",
     "title": "Choix du meilleur coup",
     "statement": "<p>Proposer une fonction max_vals(vals_jeu:list, profondeur:int) →int qui réalise ce qui est demandé précédemment. On supposera pour simplifier qu’en cas de maximum multiple, c’est le premier maximum trouvé qui est conservé.</p>",
     "context": "<p>La fonction max_vals ne doit pas se contenter de renvoyer la valeur de jeu maximale parmi les valeurs estimées. En effet, ce n’est pas la valeur de jeu maximale qu’on recherche mais l’indice de la case correspondant à celle-ci. On doit donc distinguer deux cas :</p><p>- soit le nœud père est le nœud de départ : dans ce cas, on renvoie l’indice (un entier) de la case correspondant à la valeur de jeu maximale; - soit le nœud père est un nœud intermédiaire : dans ce cas, on renvoie la valeur de jeu maximale (un entier).</p><p>Le bouton « Voir la Q20 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "i24-21",
     "number": 21,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Intelligence artificielle",
     "title": "Deux joueurs artificiels",
     "statement": "<p>Indiquer le numéro de la (ou des) ligne(s) qui doit (ou doivent) être modifiée(s) pour une partie entre deux joueurs IA et proposer une modification en prenant une profondeur maximale de 6.</p>",
     "context": "<p>On rappelle le programme de jeu dans le cas d’une partie entre deux joueurs humains :</p><img src=\"annales/i24-s22.png\" alt=\"def 1 awale_jcj ( nom_joueur1 , nom_joueur2 ) 2 jeu = i n i t i a l i s a t i o n ( nom_joueur1 , nom_joueur2 ) 3 jeu_continue = True while 4 jeu_continue : 5 a f f i c h e ( jeu [ ’ plateau ’ ] ) case_choisie = int ( input ( ” Choisir une case 6 : ” ) ) 7 jeu_continue = tour_jeu ( jeu , case_choisie ) return gagnant ( jeu ) 8\" loading=\"lazy\" width=\"914\" height=\"261\" style=\"width:649px\"><p>Le bouton « Voir la Q21 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "i24-22",
     "number": 22,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Base de données",
     "title": "Joueurs classés",
     "statement": "<p>Écrire une requête SQL permettant d’extraire les identifiants des joueurs ayant un niveau strictement supérieur au score 1900.</p>",
     "context": "<img src=\"annales/i24-s23.png\" alt=\"III.3 - Bibliothèque d’ouverture\" loading=\"lazy\" width=\"410\" height=\"27\" style=\"width:291px\"><p>Afin d’améliorer l’efficacité de l’IA, il est possible pour les premiers coups d’effectuer une recherche dans une base de données relationnelle. En effet, l’exploration en profondeur de l’ensemble des coups possibles est très coûteuse et on préfère s’appuyer sur l’historique des parties pour déterminer les configurations du plateau qui seront les plus avantageuses.</p><p>La base de données contient des informations sur chaque joueur, ainsi que les parties effectuées entre les joueurs.</p><img src=\"annales/i24-s24.png\" alt=\"Joueur id_Joueur nom prenom niveau naissance 18571 Martin Jean 2048 23/02/1958 18572 Dupond Marie 2103 03/01/1972 18573 Develion Théo 1857 05/10/2004 Partie id_Partie id_joueur1 id_joueur2 resultat jour jeu 1 1547 1568 0.5 08/01/2001 ’egai...’ 2 1204 3 0 12/07/1998 ’egaj...’ 3 4 2 1 15/07/2018 ’egbi...’\" loading=\"lazy\" width=\"897\" height=\"417\" style=\"width:637px\"><p>La table Joueur contient les attributs suivants :</p><p>- id_Joueur : identifiant d’un joueur (entier, clé primaire); - nom : nom du joueur (chaîne de caractères); - prenom : prénom du joueur (chaîne de caractères); - niveau : niveau maximal atteint par le joueur au cours de sa carrière (entier); - naissance : date de naissance du joueur (date).</p><p>La table Partie contient les attributs suivants :</p><p>- id_Partie : identifiant de la partie (entier, clé primaire); - id_joueur1 : identifiant du joueur débutant la partie (entier); - id_joueur2 : identifiant du second joueur (entier); - resultat : 1 est une victoire du joueur1, 0.5 une égalité et 0 une victoire du joueur2 (flottant); - jour : date du jour de la partie (date); - jeu : liste des coups successifs de la partie, sans inversion du plateau, stockée sous forme d’une chaîne de caractères. ’egai...’ signifie que le joueur1 a joué la 5e case (d’indice 4) représentée par la lettre ’e’, puis le joueur2 a joué la 7e case (d’indice 6) représentée par la lettre ’g’, puis le joueur1 a joué la 1re case et le joueur2 a répondu par la 9e case et ainsi de suite.</p><p>Remarque : l’opérateur LIKE est utilisé pour comparer des chaînes de caractères dans la clause WHERE des requêtes SQL. Ce mot-clé permet d’effectuer une recherche sur un modèle particulier. Il est par exemple possible de rechercher les enregistrements dont la valeur d’une colonne commence par telle ou telle lettre. Le caractère _ (underscore) représente n’importe quel caractère, mais un seul caractère uniquement alors que le caractère pourcentage % peut être remplacé par un nombre quelconque (et possiblement nul) de caractères. Par exemple parmi une recherche dans les communes de France, nom LIKE ’_ff%f%’ ne renvoie que Offendorf alors que remplacer le _ par un % renvoie Pfaffenhoffen et Staffelfelden en plus de Offendorf.</p><p>Le bouton « Voir la Q22 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "i24-23",
     "number": 23,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Base de données",
     "title": "Pourcentage de victoires",
     "statement": "<p>Écrire une requête SQL permettant de déterminer le pourcentage de victoires du joueur1 pour les parties où la case d’indice 0 a été jouée en premier.</p>",
     "context": "<p>Le bouton « Voir la Q23 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "i24-24",
     "number": 24,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Base de données",
     "title": "Les trois meilleurs joueurs",
     "statement": "<p>Écrire une requête SQL permettant d’afficher le nom et le prénom des 3 joueurs ayant le niveau le plus élevé.</p>",
     "context": "<p>Le bouton « Voir la Q24 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "i24-25",
     "number": 25,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Base de données",
     "title": "Cent victoires",
     "statement": "<p>Écrire une requête SQL permettant de déterminer les joueurs ayant plus de cent victoires lorsqu’ils commencent la partie. La requête doit renvoyer le nom, le prénom et le nombre de victoires de ces joueurs classés par ordre décroissant du nombre de victoires.</p>",
     "context": "<p>Le bouton « Voir la Q25 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    }
   ]
  },
  {
   "id": "m22",
   "concours": "Mines-Ponts 2022",
   "title": "Aimantation et dichotomie",
   "category": "complet",
   "minutes": 120,
   "url": "https://groupe-reussite.fr/ressources/wp-content/uploads/Annales/mines/info/mp-pc-psi/mines-info-2022-sujet.pdf",
   "questions": [
    {
     "id": "m22-1",
     "number": 1,
     "title": "Imports ciblés",
     "section": "I · Transition magnétique",
     "statement": "<p>Écrire les instructions nécessaires pour importer exclusivement les fonctions exponentielle (exp) et tangente hyperbolique (tanh) du module math, ainsi que les fonctions randrange et random du module random. Ces fonctions seront ainsi utilisables dans tous les programmes que vous écrirez ultérieurement.</p>",
     "context": "<p>Partie I : Transition paramagnétique/ferromagnétique sans champ magnétique extérieur</p><p>La théorie des matériaux indique que, dans un matériau ferromagnétique, l’aimantation volumique moyenne du matériau est donnée par :</p><img src=\"annales/m22-s3.png\" alt=\"\u0012 μB \u0013 (1) M = Nμ tanh kBT où N est le nombre d’atomes par unité de volume, B est la valeur du champ magnétique à l’intérieur du matériau, μ le moment magnétique des atomes ou des ions, kB la constante de Boltzmann, T la température et tanh : x 7→exp(x)−exp(−x) exp(x)+exp(−x) la fonction tangente hyperbolique. On considère une situation sans champ magnétique extérieur. Le champ magnétique local à l’in- térieur du matériau ferromagnétique est donc celui crée par la matériau lui-même. On admet que ce champ magnétique est proportionnel à l’aimantation moyenne dans le matériau (B = λM), et on \u0011 \u0010 μλM . obtient alors : M = Nμ tanh kBT kBT En introduisant l’aimantation réduite m = M T Nμ et la température réduite t = Nμ2λ = , l’équation TC 1 devient : m = tanh(m/t) (2) Cette équation d’inconnue m ne possède pas de solution analytique : si on veut connaître une approxi- mation de l’aimantation moyenne dans le matériau, il est donc nécessaire de la résoudre numériquement par une méthode de recherche de zéro.\" loading=\"lazy\" width=\"1157\" height=\"655\" style=\"width:821px\"><p>L’aimantation réduite vérifie m = tanh(m/t), avec t strictement positif. On cherche une racine d’une fonction continue sur un intervalle où elle est unique. Pour la dichotomie, supposer que les valeurs aux bornes sont de signes opposés ou nulles.</p><p>Le bouton « Voir la Q1 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>",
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
     "section": "I · Transition magnétique",
     "statement": "<p>A partir de l’équation 2, indiquer une équation f(x, t) = 0, d’inconnue x que l’on doit résoudre et écrire en Python la définition de la fonction f correspondante (paramètres x et t, valeur renvoyée f(x, t)).</p>",
     "context": "<p>L’aimantation réduite vérifie m = tanh(m/t), avec t strictement positif. On cherche une racine d’une fonction continue sur un intervalle où elle est unique. Pour la dichotomie, supposer que les valeurs aux bornes sont de signes opposés ou nulles.</p><p>Le bouton « Voir la Q2 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>",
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
     "section": "I · Transition magnétique",
     "statement": "<p>Écrire une fonction dicho(f, t, a, b, eps) qui calcule une valeur approchée à eps près du zéro d’une fonction f(m, t) de variable x et de paramètre t fixé sur un intervalle [a, b]. On supposera pour simplifier que la fonction dont on recherche le zéro est continue et s’annule une fois et une seule sur l’intervalle [a, b].</p>",
     "context": "<p>L’aimantation réduite vérifie m = tanh(m/t), avec t strictement positif. On cherche une racine d’une fonction continue sur un intervalle où elle est unique. Pour la dichotomie, supposer que les valeurs aux bornes sont de signes opposés ou nulles.</p><p>Le bouton « Voir la Q3 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>",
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
     "section": "I · Transition magnétique",
     "statement": "<p>Établir l’expression de la complexité temporelle asymptotique de la fonction dicho en fonction de a, b et eps.</p>",
     "context": "<p>L’aimantation réduite vérifie m = tanh(m/t), avec t strictement positif. On cherche une racine d’une fonction continue sur un intervalle où elle est unique. Pour la dichotomie, supposer que les valeurs aux bornes sont de signes opposés ou nulles.</p><p>Le bouton « Voir la Q4 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>",
     "signature": "",
     "kind": "texte",
     "auto": false,
     "hints": [
      "Reprends la définition dans le contexte.",
      "Simule un petit exemple à la main.",
      "Après k tours la largeur vaut (b−a)/2ᵏ"
     ],
     "check": "Après k tours la largeur vaut (b−a)/2ᵏ. Résoudre cette inégalité pour atteindre 2 eps donne un coût en O(1 + log⁺((b−a)/eps)) si f est de coût constant."
    },
    {
     "id": "m22-5",
     "number": 5,
     "kind": "python",
     "signature": "def construction_liste_m(t1,t2):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "I · Transition magnétique",
     "title": "Courbe d’aimantation",
     "statement": "<p>En utilisant la fonction dicho, écrire une fonction construction_liste_m(t1, t2) qui construit et retourne une liste de 500 solutions de l’équation (1), pour t variant linéairement de t1 à t2 (bornes incluses). On cherchera les valeurs de m à 10⁻⁶ près avec un intervalle de recherche initial m ∈[0.001, 1].</p>",
     "context": "<img src=\"annales/m22-s4.png\" alt=\"Une étude mathématique simple permet de prouver que l’équation m = tanh(m/t) n’a de solution m &gt; 0 que pour 0 &lt; t &lt; 1, ce qui revient à dire que le matériau ne possède une aimantation non nulle que pour une température inférieure à la température de Curie. On admet ainsi que si t ⩾1 alors m = 0. De plus, pour t &lt; 1, on admet que la solution m = 0 ne doit pas être prise en compte car elle correspond à une solution instable.\" loading=\"lazy\" width=\"1156\" height=\"155\" style=\"width:821px\"><p>Le bouton « Voir la Q5 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "m22-6",
     "number": 6,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "II · Matériaux et SQL",
     "title": "Température de Curie",
     "statement": "<p>Écrire une requête permettant d’obtenir le nom de tous les matériaux qui ont une température de Curie strictement inférieure à 500 kelvins. Un client potentiel souhaite acheter 4,5 kilogrammes de nickel (d’identifiant 8713, que l’on pourra utiliser directement dans les requêtes) et sélectionner le fournisseur le moins cher.</p>",
     "context": "<img src=\"annales/m22-s5.png\" alt=\"En traçant l’aimantation m en fonction de la température t, on obtient le graphe de la figure 1 permettant de visualiser les domaines ferromagnétique (t &lt; 1) et paramagnétique (t ⩾1). Figure 1 – aimantation réduite m en fonction de la température réduite t\" loading=\"lazy\" width=\"1155\" height=\"578\" style=\"width:820px\"><p>Partie II : Recherche dans une base de données de matériaux magnétiques</p><p>Il existe des bases de données contenant les propriétés de nombreux matériaux, dont des propriétés magnétiques. Dans cette partie, on donne un modèle simplifié d’une telle base, et on souhaite effectuer quelques requêtes sur celle-ci. La base de données possède la structure suivante :</p><img src=\"annales/m22-s6.png\" alt=\"— La table materiaux contient un champ id_materiau, clé primaire de la table de valeur entière, un champ nom de type chaîne de caractères pour le nom du matériau et un champ t_curie de valeur entière pour la température de Curie du matériau en kelvin. id_materiau nom t_curie 4534 cobalt 1 388 1254 dioxyde de chrome 386 8713 nickel 627 8284 YIG 560 · · · · · · · · · — La table fournisseurs, contenant un champ id_fournisseur, clé primaire de type entier qui précise le code de chaque fournisseur, et un champ nom_fournisseur de type chaîne de caractères pour le nom du fournisseur. id_fournisseur nom_fournisseur 145 Worldwide Materials 13 Materials Company · · · · · · — La table prix qui contient un champ id_prix, clef primaire de type entier, un champ id_mat dont les valeurs sont incluses dans l’ensemble des valeurs de la clé id_materiau de la table materiaux, un champ id_four dont les valeurs sont incluses dans l’ensemble des valeurs de la clé id_fournisseur de la table fournisseurs, et un champ prix_kg de type flottant qui précise le prix au kg que ce fournisseur propose pour ce matériau, en euros. Un fournisseur qui ne propose pas un matériau donné n’a pas d’entrée correspondante dans cette table. id_prix id_mat id_four prix_kg 1 4567 145 50.40 2 8671 13 1357.30 3 1763 145 52.75 · · · · · · · · · · · ·\" loading=\"lazy\" width=\"1131\" height=\"1009\" style=\"width:803px\"><p>Les requêtes demandées dans cette partie sont à écrire en langage SQL.</p><p>Le bouton « Voir la Q6 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "m22-7",
     "number": 7,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "II · Matériaux et SQL",
     "title": "Fournisseurs de nickel",
     "statement": "<p>Écrire une requête permettant d’obtenir les noms de tous les fournisseurs proposant du nickel et le prix proposé par chacun pour 4,5 kilogrammes de nickel.</p>",
     "context": "<p>Le bouton « Voir la Q7 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "m22-8",
     "number": 8,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "II · Matériaux et SQL",
     "title": "Prix minimal",
     "statement": "<p>Modifier ou compléter la requête précédente afin d’obtenir le nom du fournisseur de nickel le moins cher ainsi que le prix à payer chez ce fournisseur pour ces 4,5 kilogrammes de nickel. En cas d’égalité du prix optimal entre plusieurs fournisseurs, on obtiendra les noms de tous les fournisseurs possibles.</p>",
     "context": "<p>Le bouton « Voir la Q8 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "m22-9",
     "number": 9,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "II · Matériaux et SQL",
     "title": "Prix moyen",
     "statement": "<p>Écrire une requête permettant d’obtenir le nom de tous les matériaux et le prix moyen pour un kilogramme de chacun de ces matériaux (la moyenne étant calculée pour tous les fournisseurs proposant ce matériau), en se limitant aux prix moyens strictement inférieurs à 50 euros par kilogramme.</p>",
     "context": "<p>Le bouton « Voir la Q9 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "m22-10",
     "number": 10,
     "kind": "python",
     "signature": "def initialisation():\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Modèle microscopique",
     "title": "Initialiser les spins",
     "statement": "<p>Écrire une fonction initialisation() renvoyant une liste d’initialisation des domaines contenant n spins de valeur 1 comme sur la figure 2.</p>",
     "context": "<p>Partie III : Modèle microscopique d’un matériau magnétique</p><p>Pour étudier l’effet du champ magnétique sur un matériau magnétique, on adopte une modélisation microscopique. On modélise les atomes par des sites portant chacun une grandeur physique, nommée spin, dont il n’est pas nécessaire de connaître les propriétés.</p><img src=\"annales/m22-s7.png\" alt=\"L’échantillon modélisé est une zone carrée à deux dimensions possédant h spins régulièrement répartis dans chaque direction, donc formant une grille carrée de n = h2 spins. Chaque spin ne possède que deux états down ou up, ce que l’on modélise par une variable si ∈{−1, +1}. Figure 2 – Modèle des spins dans un matériau ferromagnétique Pour implémenter cette configuration de spins décrivant l’état microscopique du matériau, on choisit de travailler sur une liste s, contenant n entiers, chacun valant −1 ou 1. On notera le choix d’implémentation adoptée, qui impose de travailler sur une simple liste de n éléments pour mo- déliser une grille de taille n = h × h, dans l’ordre suivant : première ligne puis deuxième ligne , etc.\" loading=\"lazy\" width=\"1157\" height=\"799\" style=\"width:821px\"><img src=\"annales/m22-s8.png\" alt=\"Un domaine d’aimantation uniforme (cf. figure 2) sera donc représenté par une liste contenant n fois 1 ([1,1,1,....1]). Le début du programme, outre les imports de module Python déjà réalisés à la question 1, est défini par : 1 h = 100 2 n = h**2\" loading=\"lazy\" width=\"1171\" height=\"211\" style=\"width:831px\"><p>ce qui définit deux variables globales utilisables dans tout le programme.</p><p>Le bouton « Voir la Q10 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "m22-11",
     "number": 11,
     "kind": "python",
     "signature": "def initialisation_anti():\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Modèle microscopique",
     "title": "Ordre antiferromagnétique",
     "statement": "<p>Écrire une fonction initialisation_anti() renvoyant une liste s d’initialisation des domaines contenant h spins en largeur et h en hauteur en alternant les 1 et −1 comme sur la figure 3.</p>",
     "context": "<img src=\"annales/m22-s9.png\" alt=\"L’antiferromagnétisme est une propriété de certains milieux magnétiques. Contrairement aux ma- tériaux ferromagnétiques, dans les matériaux antiferromagnétiques, l’interaction d’échange entre les atomes voisins conduit à un alignement antiparallèle des moments magnétiques atomiques (cf. figure 3). L’aimantation totale du matériau est alors nulle (on se limite au cas où h est pair). Figure 3 – Modèle des spins d’un matériau antiferromagnétique\" loading=\"lazy\" width=\"1157\" height=\"644\" style=\"width:821px\"><p>Le bouton « Voir la Q11 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "m22-12",
     "number": 12,
     "kind": "python",
     "signature": "def repliement(s):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Modèle microscopique",
     "title": "Repliement en grille",
     "statement": "<p>Pour afficher l’état global du matériau, il est nécessaire de convertir la liste s utilisée en un tableau de taille h × h représenté par une liste de listes. Écrire une fonction repliement(s) qui prend en argument la liste de spins s et qui renvoie une liste de h listes de taille h représentant le domaine. Attention : dans la suite, l’utilisation de la fonction repliement n’est pas autorisée : on travaille exclusivement sur une liste unidimensionnelle s.</p>",
     "context": "<p>Le bouton « Voir la Q12 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "m22-13",
     "number": 13,
     "kind": "python",
     "signature": "def liste_voisins(i):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Modèle microscopique",
     "title": "Voisinage périodique",
     "statement": "<p>Définir une fonction liste_voisins(i) qui renvoie la liste des indices des plus proches voisins du spin si d’indice i dans la liste s (dans l’ordre gauche, droite, dessous, dessus). On pourra utilement utiliser les opérations % et // de Python, qui renvoient le reste et le quotient de la division euclidienne.</p>",
     "context": "<p>Dans la modélisation adoptée (sans champ magnétique extérieur), l’énergie d’une configuration, définie par l’ensemble des valeurs de tous les spins, est donnée par :</p><img src=\"annales/m22-s10.png\" alt=\"E = −J X X (3) sisj 2 i j∈Vi avec Vi l’ensemble des voisins du spin i. On suppose que seuls les quatre spins situés juste au dessus, en dessous, à gauche et à droite de si sont capables d’interagir avec lui. J est nommée intégrale d’échange et modélise l’interaction entre deux spins voisins. Pour sim- plifier, on considérera dans les programmes que J = 1. Malgré le caractère fini de l’échantillon, on peut utiliser une modélisation très utile pour faire comme s’il était infini en utilisant les conditions aux limites périodiques. Lorsque l’on considère un spin dans la colonne située la plus à droite (resp. gauche), il ne possède pas de plus proche voisin à droite (resp. gauche) : on convient de lui en affecter un, qui sera situé sur la même ligne complètement à gauche (resp. droite) de l’échantillon . De même, le plus proche voisin manquant d’un spin situé sur la première (resp. dernière) ligne sera situé sur la dernière (resp. première) ligne de l’échantillon (voir la figure 4). Figure 4 – Voisinage d’un spin (les voisins des spins sur les cases noires sont indiqués en gris)\" loading=\"lazy\" width=\"1157\" height=\"959\" style=\"width:821px\"><p>Le bouton « Voir la Q13 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "m22-14",
     "number": 14,
     "kind": "python",
     "signature": "def energie(s):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Modèle microscopique",
     "title": "Énergie totale",
     "statement": "<p>Définir la fonction energie(s) qui calcule l’énergie d’une configuration s donnée (cf. équation 3).</p>",
     "context": "<p>Le bouton « Voir la Q14 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "m22-15",
     "number": 15,
     "kind": "python",
     "signature": "def test_boltzmann(delta_e,T):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Modèle microscopique",
     "title": "Test de Boltzmann",
     "statement": "<p>Définir une fonction test_boltzmann(delta_e, T) qui renvoie True si le spin change de signe, et False sinon.</p>",
     "context": "<p>Pour trouver une configuration stable pour les spins, il faut faire évoluer la liste vers une situation d’équilibre conformément aux principes de la physique statistique. On adopte une méthode probabiliste connue sous le nom de méthode de Monte-Carlo, dont le principe de fonctionnement est le suivant. À chaque étape :</p><p>• on choisit un spin au hasard dans l’échantillon,</p><img src=\"annales/m22-s11.png\" alt=\"• on calcule la variation d’énergie ∆E qui résulterait d’un changement d’orientation de ce spin, • si ∆E ⩽0, ce spin change de signe, • si ∆E &gt; 0, ce spin change de signe avec la probabilité donnée par la loi de Boltzmann : \u0012−∆E \u0013 p = exp . kBT Dans la suite, ∆E et kBT seront désignées par les variables delta_e et T correspondantes dans le programme.\" loading=\"lazy\" width=\"1118\" height=\"285\" style=\"width:794px\"><p>Le bouton « Voir la Q15 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "m22-16",
     "number": 16,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Modèle microscopique",
     "title": "Variation d’énergie",
     "statement": "<p>Juste après avoir sélectionné au hasard l’indice i d’un spin de la liste s à basculer éventuellement, pour évaluer l’écart d’énergie delta_e entre les deux configurations avant/après, on propose deux solutions sous forme des fonctions calcul_delta_e1 et calcul_delta_e2 :</p><img src=\"annales/m22-s12.png\" alt=\"Figure ou programme associé à la question 16\" loading=\"lazy\" width=\"1106\" height=\"426\" style=\"width:785px\">",
     "context": "<p>Le bouton « Voir la Q16 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "m22-17",
     "number": 17,
     "kind": "python",
     "signature": "def monte_carlo(s,T,n_tests):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Modèle microscopique",
     "title": "Simulation de Monte-Carlo",
     "statement": "<p>En utilisant la fonction test_boltzmann, définir une fonction monte_carlo(s, T, n_tests) qui applique la méthode de Monte-Carlo et qui modifie la liste s où l’on a choisi successivement n_test spins au hasard, que l’on modifie éventuellement suivant les règles indiquées dans les explications.</p>",
     "context": "<p>Le bouton « Voir la Q17 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "m22-18",
     "number": 18,
     "kind": "python",
     "signature": "def aimantation_moyenne(n_tests,T):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Modèle microscopique",
     "title": "Aimantation moyenne",
     "statement": "<p>Écrire la fonction aimantation_moyenne(n_tests, T) qui : • initialise une liste des spins (avec la fonction initialisation par exemple), • la fait évoluer en effectuant n_tests tests de Boltzmann et les inversions éventuelles qui en découlent, • calcule et renvoie l’aimantation moyenne de la configuration à la température T (définie ici comme la somme des valeurs des spins divisée par le nombre total de spins).</p>",
     "context": "<p>Le bouton « Voir la Q18 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "m22-19",
     "number": 19,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Modèle microscopique",
     "title": "Coût de la simulation",
     "statement": "<p>Évaluer la complexité asymptotique de la fonction aimantation_moyenne(n_tests, T) en fonction de n, nombre de spins dans le système, et de n_tests.</p>",
     "context": "<p>Le bouton « Voir la Q19 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "m22-20",
     "number": 20,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Modèle microscopique",
     "title": "Interactions à longue portée",
     "statement": "<p>Cette complexité asymptotique serait-elle modifiée si on avait voulu prendre en compte toutes les interactions entre deux spins quelconques dans le système, et plus seulement entre les plus proches voisins ? Justifier.</p>",
     "context": "<p>Le bouton « Voir la Q20 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "m22-21",
     "number": 21,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Modèle microscopique",
     "title": "Influence de la température",
     "statement": "<p>Indiquer l’influence de l’augmentation de la température sur le comportement du matériau ferromagnétique.</p>",
     "context": "<img src=\"annales/m22-s13.png\" alt=\"On réalise plusieurs simulations en faisant varier la température T autour de la température de Curie (ici TC=2,269 compte-tenu du choix des valeurs de J et kB). On représente alors les spins orientés vers le haut par une case foncée et les spins orientés vers le bas par une case claire. On obtient les résultats de la figure 5. Figure 5 – Évolution du domaine en fonction de la température T\" loading=\"lazy\" width=\"1156\" height=\"721\" style=\"width:821px\"><p>Le bouton « Voir la Q21 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "m22-22",
     "number": 22,
     "kind": "python",
     "signature": "def explorer_voisinage(s,i,weiss,num):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "IV · Domaines de Weiss",
     "title": "Parcours récursif",
     "statement": "<p>Écrire le code de la fonction récursive explorer_voisinage(s, i, weiss, num) conforme à la description ci-dessus.</p>",
     "context": "<p>Partie IV : Exploration des domaines de Weiss</p><p>Une observation microscopique des matériaux magnétiques nous apprend que les zones magnétiques du matériau sont organisées en domaines, nommés domaines de Weiss. Dans un domaine de Weiss donné, tous les spins ont la même valeur.</p><img src=\"annales/m22-s14.png\" alt=\"Figure 6 – Représentation des domaines de Weiss On souhaite dans la suite décrire les différents domaines de Weiss afin, par exemple, de les colorier d’une manière différente. Pour cela, on va construire une liste, nommée weiss, possédant exactement la même taille que s (soit n) contenant initialement des −1 (cette valeur signifiant que le spin corres- pondant n’a encore été affecté à aucun domaine de Weiss). On souhaite alors écrire une fonction récursive explorer_voisinage(s, i, weiss, num) qui, à partir d’une configuration donnée s, d’un indice de départ i (repérant le spin dans s), ainsi qu’un entier num qui précise le numéro du domaine auquel appartient si, construit récursivement la liste weiss par effet de bord. Cette fonction doit réaliser les opérations suivantes : • Pour chaque spin voisin du spin si, elle doit vérifier si les spins sont identiques, et s’il n’a pas déjà été affecté à un domaine de Weiss précédemment. • Dès qu’un tel spin est ajouté, on inscrit son numéro de domaine dans la liste weiss, et on explore récursivement son voisinage.\" loading=\"lazy\" width=\"1157\" height=\"1117\" style=\"width:821px\"><p>Le bouton « Voir la Q22 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "m22-23",
     "number": 23,
     "kind": "python",
     "signature": "def explorer_voisinage_pile(s,i,weiss,num,pile):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "IV · Domaines de Weiss",
     "title": "Parcours avec pile",
     "statement": "<p>Écrire le code de la fonction itérative explorer_voisinage_pile(s, i, weiss, num, pile) conforme à la description ci-dessus.</p>",
     "context": "<img src=\"annales/m22-s15.png\" alt=\"Avec la fonction précédente, la pile de récursion peut devenir de taille très importante dans le cas d’un domaine de grande taille. Afin de mieux contrôler ce parcours, on choisit de l’effectuer avec une structure de pile explicite. Cette pile sera représentée par une liste nommée pile sur laquelle on peut ajouter un élément (avec append) ou récupérer l’élément du dessus (via pile.pop() qui renvoie l’élément sur le dessus de la pile et le retire de la pile). Il s’agit donc, tant qu’il reste des spins à explorer, de : • récupérer l’indice d’un spin à explorer dans la pile et le marquer dans la liste weiss,\" loading=\"lazy\" width=\"1157\" height=\"232\" style=\"width:821px\"><p>• regarder dans son voisinage si des spins possèdent la même valeur et n’ont pas encore été affectés à un domaine, puis ajouter leurs indices dans la pile si c’est le cas.</p><p>Le bouton « Voir la Q23 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "m22-24",
     "number": 24,
     "kind": "python",
     "signature": "def construire_domaines_weiss(s):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "IV · Domaines de Weiss",
     "title": "Domaines de Weiss",
     "statement": "<p>Écrire le code de la fonction weiss=construire_domaines_weiss(s) qui construit et renvoie la liste weiss contenant le numéro des domaines de Weiss de chaque spin du domaine.</p>",
     "context": "<img src=\"annales/m22-s16.png\" alt=\"Enfin, la fonction précédente va permettre de construire la liste weiss contenant les numéros des domaines auxquels appartiennent tous les spins (le numéro du domaine auquel appartient le spin d’indice 0 sera pris à 0, le domaine suivant à 1, etc.).\" loading=\"lazy\" width=\"1157\" height=\"91\" style=\"width:821px\"><p>Le bouton « Voir la Q24 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    }
   ]
  },
  {
   "id": "x22",
   "concours": "X-ENS 2022",
   "title": "Profils de grottes",
   "category": "complet",
   "minutes": 120,
   "url": "https://www.doc-solus.fr/prepa/sci/adc/pdf/enonces.pdf/2022/PC_INFO_X_1_2022.enonce.pdf",
   "questions": [
    {
     "id": "x22-1",
     "number": 1,
     "title": "Rebroussements",
     "section": "I · Validité du profil",
     "statement": "<p>Écrire une fonction est_sans_rebroussement(g) qui prend en argument la liste g décrivant un profil et renvoie True si et seulement si le profil est sans rebroussement, et False sinon.</p>",
     "context": "<img src=\"annales/x22-s6.png\" alt=\"Partie I : Validité d’un profil On dira qu’un profil est sans rebroussement s’il ne contient pas de pas qui revienne immé- diatement sur le pas précédent, par exemple pas de . . .,G,D,. . .. Étant donné les conditions aux bords, le profil d’une grotte sans rebroussement ne commence pas par H et ne finit pas par B.\" loading=\"lazy\" width=\"876\" height=\"152\" style=\"width:622px\"><p>Depuis (0,0), avancer par pas unitaires H, B, G, D. L’abscisse augmente vers la droite, l’ordonnée vers le bas. Le profil contient un D. Les parois prolongent le trajet par B à gauche et H à droite. Pas de dictionnaire ni d’ensemble.</p><p>Le bouton « Voir la Q1 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>",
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
     "section": "I · Validité du profil",
     "statement": "<p>Écrire une fonction est_une_vallee(g) qui prend en argument la liste g décrivant un profil et renvoie True si et seulement si le profil est une vallée, et False sinon.</p>",
     "context": "<p>Une vallée est une grotte dont le profil est sans rebroussement et commence par descendre en ne faisant que des pas vers le Bas ou la Droite, puis remonte en ne faisant que des pas vers le Haut ou la Droite jusqu’à son point d’arrivée (la direction Gauche est en particulier interdite). La grotte de la figure 1 est une vallée.</p><p>Depuis (0,0), avancer par pas unitaires H, B, G, D. L’abscisse augmente vers la droite, l’ordonnée vers le bas. Le profil contient un D. Les parois prolongent le trajet par B à gauche et H à droite. Pas de dictionnaire ni d’ensemble.</p><p>Le bouton « Voir la Q2 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>",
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
     "section": "I · Validité du profil",
     "statement": "<p>Écrire une fonction voisin(x,y,d) qui prend en arguments deux entiers x, y et une direction d ∈{H, B, G, D}, et renvoie le couple de coordonnées du voisin du point (x,y) dans la direction d.</p>",
     "context": "<img src=\"annales/x22-s7.png\" alt=\"On considère désormais que les axes des x et des y pointent respectivement vers la Droite et le Bas. On rappelle que le profil d’une grotte a pour origine la position (0,0).\" loading=\"lazy\" width=\"876\" height=\"47\" style=\"width:622px\"><p>Depuis (0,0), avancer par pas unitaires H, B, G, D. L’abscisse augmente vers la droite, l’ordonnée vers le bas. Le profil contient un D. Les parois prolongent le trajet par B à gauche et H à droite. Pas de dictionnaire ni d’ensemble.</p><p>Le bouton « Voir la Q3 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>",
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
     "section": "I · Validité du profil",
     "statement": "<p>Écrire une fonction liste_des_points(g) qui prend en argument la liste g décrivant un profil et renvoie la liste des coordonnées [(x0,y0),...,(xn,yn)] des points de l’origine à l’arrivée du profil.</p>",
     "context": "<p>Depuis (0,0), avancer par pas unitaires H, B, G, D. L’abscisse augmente vers la droite, l’ordonnée vers le bas. Le profil contient un D. Les parois prolongent le trajet par B à gauche et H à droite. Pas de dictionnaire ni d’ensemble.</p><p>Le bouton « Voir la Q4 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>",
     "signature": "def liste_des_points(g):\n    pass",
     "kind": "python",
     "auto": true,
     "hints": [
      "Reprends la définition dans le contexte.",
      "Simule un petit exemple à la main.",
      "Initialiser avec l’origine puis ajouter le voisin du dernier point"
     ],
     "check": "Initialiser avec l’origine puis ajouter le voisin du dernier point. Variante, mettre à jour deux coordonnées locales. Les n+1 points demandent un espace linéaire."
    },
    {
     "id": "x22-5",
     "number": 5,
     "kind": "python",
     "signature": "def est_simple(g):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "I · Validité du profil",
     "title": "Simplicité du profil",
     "statement": "<p>Écrire une fonction est_simple(g) qui prend en argument la liste g décrivant un profil et renvoie True si et seulement si le profil est simple. Expliciter sa complexité.</p>",
     "context": "<p>On dira qu’un profil est simple s’il ne repasse pas par le même point.</p><p>Le bouton « Voir la Q5 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "x22-6",
     "number": 6,
     "kind": "python",
     "signature": "def fond(v):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "II · Vallée",
     "title": "Fond de la vallée",
     "statement": "<p>Écrire une fonction fond(v) qui renvoie les coordonnées (x,y) du fond de la vallée encodée par la liste des directions v.</p>",
     "context": "<img src=\"annales/x22-s8.png\" alt=\"Partie II : Vallée\" loading=\"lazy\" width=\"239\" height=\"21\" style=\"width:170px\"><p>Dans cette partie, nous considérerons que les profils sont toujours de type “vallée”.</p><p>Le fond d’une vallée est son point le plus à gauche parmi ses points les plus bas. Le fond de la vallée de la figure 2 page suivante a pour coordonnées (5,8).</p><p>Le bouton « Voir la Q6 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "x22-7",
     "number": 7,
     "kind": "python",
     "signature": "def plateaux(v):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "II · Vallée",
     "title": "Liste des plateaux",
     "statement": "<p>Écrire une fonction plateaux(v) de complexité linéaire qui renvoie la liste des triplets correspondant aux plateaux de la vallée encodée par la liste v.</p>",
     "context": "<img src=\"annales/x22-s9.png\" alt=\"On considère à présent qu’au temps t = 0, une source d’eau située au fond de la vallée, commence à couler avec un débit constant et à remplir la vallée. L’objectif de cette partie est de calculer quelle sera la hauteur de l’eau dans la vallée à chaque instant t. On considérera que le débit de la source est unitaire, c’est-à-dire d’une unité de surface (un carreau) par unité de temps. La figure 2 indique le niveau de l’eau à différentes dates t dans la vallée de la figure 1. t = $% (0 0! ($% $! t = # t = !&quot; t = ! t = 9 x t = ! (&quot; #! Figure 2 – Remplissage d’une vallée. On appelle plateau tout segment horizontal maximal du profil de la vallée. Un plateau est défini par le triplet (x0,x1,y) où x0 &lt; x1 sont les abscisses de ses deux extrémités et y est leur ordonnée. La vallée de la figure 2 possède exactement 8 plateaux, indiqués en gras sur la figure : (0,2,3), (2,3,4), (3,5,7), (5,8,8), (8,9,7), (9,10,6), (10,11,3), (11,13,2).\" loading=\"lazy\" width=\"876\" height=\"615\" style=\"width:622px\"><p>Le bouton « Voir la Q7 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "x22-8",
     "number": 8,
     "kind": "python",
     "signature": "def decomposition_en_rectangles(v):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "II · Vallée",
     "title": "Décomposition en rectangles",
     "statement": "<p>Écrire une fonction decomposition_en_rectangles(v) de complexité linéaire qui renvoie la liste des tailles des rectangles, triés de bas en haut, décomposant le volume intérieur d’une vallée encodée par la liste v. Justifier le bon fonctionnement de votre algorithme.</p>",
     "context": "<img src=\"annales/x22-s10.png\" alt=\"Remarquons que si l’on trie les plateaux d’une vallée du plus profond au moins profond (par y décroissants), on obtient une décomposition du volume intérieur de la vallée en rectangles. Ces rectangles sont délimités verticalement par les ordonnées consécutives des plateaux et horizonta- lement par les abscisses des extrémités des plateaux. La vitesse de montée des eaux est constante à l’intérieur de chaque rectangle et vaut exactement 1/w où w est la largeur du rectangle. L’eau met donc un temps hw à remplir chaque rectangle de taille w × h. Dans le cas de la vallée illus- trée ci-dessus la liste des tailles (w, h) des rectangles ainsi obtenus est, de bas en haut : [(3,1), (6,1), (7,2), (8,1), (11,1), (13,-1)] où la valeur -1 de la dernière hauteur signifie que ce dernier rectangle est de hauteur infinie.\" loading=\"lazy\" width=\"876\" height=\"230\" style=\"width:622px\"><p>Le bouton « Voir la Q8 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "x22-9",
     "number": 9,
     "kind": "python",
     "signature": "def hauteur_de_l_eau(t,v):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "II · Vallée",
     "title": "Hauteur de l’eau",
     "statement": "<p>Écrire une fonction hauteur_de_l_eau(t,v) qui pour tout nombre flottant t ⩾0.0, renvoie la hauteur de l’eau (mesurée depuis le fond) dans une vallée encodée par la liste v.</p>",
     "context": "<p>Le bouton « Voir la Q9 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "x22-10",
     "number": 10,
     "kind": "python",
     "signature": "def hierarchie_rectangles(g):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Grotte générale",
     "title": "Hiérarchie des rectangles",
     "statement": "<p>Écrire une fonction hierarchie_rectangles(g) qui renvoie le quadruplet des quatre listes (origine, largeur, parent, enfants) décrivant la hiérarchie de rectangles correspondant au profil normalisé g. Donner sa complexité.</p>",
     "context": "<img src=\"annales/x22-s11.png\" alt=\"Partie III : Grottes à ciel ouvert\" loading=\"lazy\" width=\"446\" height=\"21\" style=\"width:317px\"><p>Une grotte est dite à ciel ouvert si son profil est simple et ne contient aucun pas vers la Gauche.</p><p>Nous dirons que le profil d’une grotte à ciel ouvert est normalisé si le point à la fin du profil est situé à la même profondeur que l’origine, 0, et si tous les autres points du profil sont à une profondeur au moins égale à 1.</p><p>La figure 3 présente deux profils d’une même grotte à ciel ouvert : l’un normalisé (à droite) et l’autre non (à gauche).</p><img src=\"annales/x22-s12.png\" alt=\"(0 0! (&quot; 0! (0 0! (&quot; #! Figure 3 – Deux profils, non-normalisé (à gauche) et normalisé (à droite), d’une même grotte à ciel ouvert.\" loading=\"lazy\" width=\"876\" height=\"303\" style=\"width:622px\"><p>On suppose désormais que les profils seront tous à ciel ouvert et normalisés jusqu’à la fin de cette partie. Remarquons qu’un profil normalisé contient exactement le même nombre de pas B que de pas H. Cette propriété sera utile pour le bon déroulement des algorithmes ci-dessous.</p><p>Pour déterminer l’ordre de remplissage de la grotte, nous allons procéder comme précédemment en la découpant en rectangles, sauf que cette fois-ci, pour simplifier, tous les rectangles de la décomposition seront de hauteur 1 (sauf le dernier qui est de hauteur infinie).</p><p>Dans le cas d’une grotte à ciel ouvert, les rectangles qui se remplissent les uns après les autres ne sont plus les uns au-dessus des autres mais organisés hiérarchiquement : chaque rectangle qui n’est pas au fond de la grotte est le “parent” d’un ou plusieurs rectangles “enfants” au-dessous de lui que l’on liste de gauche à droite. La figure 4 page suivante montre la structure hiérarchique parent-enfant pour les 12 rectangles composant la grotte à ciel ouvert décrite par un profil normalisé.</p><p>Cette structure hiérarchique sera encodée par 4 listes origine, largeur, parent, enfants, de la façon suivante :</p><img src=\"annales/x22-s13.png\" alt=\"• les n rectangles seront numérotés de 0 à n −1 ; • origine[i] contiendra le couple d’entiers correspondant aux coordonnées du coin inférieur gauche du rectangle n◦i ;\" loading=\"lazy\" width=\"844\" height=\"88\" style=\"width:599px\"><p>[ B,B,B,D,H,D,B,B,D,H,H,H,D,B,B,D,H,D,B,B,D,H,D,B,D,H,H,D,B,B,D,H,H,H,H ]</p><img src=\"annales/x22-s14.png\" alt=\"(&quot;&quot; 0! (0 0! 0 11 1 0 1 # 1 3 1 1 # ! $ % 10 1 1 3 1 1 1 1 1 1 1 ! $ % 10 &quot; &amp; - 11 1 1 1 1 1 1 1 1 &quot; &amp; - 11 Figure 4 – La structure hiérarchique des rectangles. • largeur[i] contiendra la largeur du rectangle n◦i ; • parent[i] contiendra le numéro du rectangle parent du rectangle n◦i (ou -1 si c’est le rectangle au sommet de la hiérarchie) ; • enfants[i] contiendra la liste des numéros de gauche à droite des rectangles enfants du rectangle n◦i (cette liste sera vide, [], si ce rectangle n’a pas d’enfants).\" loading=\"lazy\" width=\"876\" height=\"466\" style=\"width:622px\"><p>Voici les valeurs de ces quatre listes pour la grotte de la figure 4 :</p><p>origine = [(0,1),(0,2),(0,3),(2,3),(2,4),(4,2),(4,3),(6,3),(6,4),(8,4),(10,3),(10,4)] largeur = [11, 3, 1, 1, 1, 7, 1, 3, 1, 1, 1, 1] parent = [-1, 0, 1, 1, 3, 0, 5, 5, 7, 7, 5, 10] enfants = [[1,5], [2,3], [], [4], [], [6,7,10], [], [8,9], [], [], [11], []]</p><p>Nous allons dans un premier temps construire cette structure hiérarchique, puis nous l’utiliserons pour calculer le niveau de l’eau dans les différentes parties en fonction de la position de la source et du temps.</p><img src=\"annales/x22-s15.png\" alt=\"L’algorithme procède en parcourant le profil Algorithme de décomposition en rectangles. (normalisé !) de la grotte une seule fois en partant de l’origine. Tout au long de l’algorithme, on maintient une liste pile qui contient les numéros des rectangles ouverts dont on connait l’origine mais pas encore la largeur et qui peuvent donc avoir des enfants : • Au départ : toutes les listes pile, origine, largeur, parent, enfants sont vides. • Tout au long de l’algorithme, on maintient les coordonnées (x,y) du point où nous en sommes sur le profil. • À chaque fois que le pas du profil est B : on crée un nouveau rectangle dont on stocke l’origine dans origine, dont on met la largeur temporairement à -1 (car on ne la connaît pas encore), dont on initialise la liste des enfants à vide [], et dont le parent est le numéro\" loading=\"lazy\" width=\"876\" height=\"346\" style=\"width:622px\"><img src=\"annales/x22-s16.png\" alt=\"(0 0! (&quot;0 0! 0 1 &quot; $ ! #\" loading=\"lazy\" width=\"876\" height=\"174\" style=\"width:622px\"><p>[B,D,B,B,D,H,H,D,B,B,D,H,D,B,D,H,H,D,B,D,D,H,D,H]</p><img src=\"annales/x22-s17.png\" alt=\"1 1 1 or ! &quot;# $ %(0 !&quot;&amp; ! ! -.r!#/r $ %#!&amp; or ! &quot;# $ %456=&gt;6(! &amp;&quot;&amp; 0.r#&quot;1 $ %#!&amp; -.r!#/r $ %?=6#!&amp; #&quot;2.&quot;13 $ %$%&amp; 0.r#&quot;1 $ %?=60&amp; or ! &quot;# $ %456=&gt;64=6@&gt;64=6A&gt;&amp; or ! &quot;# $ %456=&gt;64=6@&gt;6(! -&quot;&amp; 0 -# $ %0&amp; #&quot;2.&quot;13 $ %%!&amp;6$%&amp; -.r!#/r $ %?=6?=6!&amp; -.r!#/r $ %?=6?=6#!&amp; 0 -# $ %56!&amp; 0.r#&quot;1 $ %?=656=&amp; 0.r#&quot;1 $ %?=656!&amp; #&quot;2.&quot;13 $ %%=&amp;6%@&amp;6%&amp;&amp; #&quot;2.&quot;13 $ %%=&amp;6%&amp;&amp;6$%&amp; 0 -# $ %56=% 0 -# $ %56=6&amp;&amp; 1 1 3 1 3 ! ! ! &quot; or ! &quot;# $ %456=&gt;64=6@&gt;64=6A&gt;&amp; or ! &quot;# $ %456=&gt;64=6@&gt;64=6A&gt;6(- &amp;&quot;&amp; or ! &quot;# $ %456=&gt;64=6@&gt;64=6A&gt;64A6@&gt;6(- -&quot;&amp; -.r!#/r $ %?=6!6=&amp; -.r!#/r $ %?=6=6=6#!&amp; -.r!#/r $ %?=6=6=6?=6#!&amp; 0.r#&quot;1 $ %?=656=&amp; 0.r#&quot;1 $ %?=656=60&amp; 0.r#&quot;1 $ %?=656=656-&amp; #&quot;2.&quot;13 $ %%=&amp;6%@&amp;6%&amp;&amp; #&quot;2.&quot;13 $ %%=6-&amp;6%@&amp;6%&amp;6$%&amp; #&quot;2.&quot;13 $ %%=6A&amp;6%@&amp;6%&amp;6%.&amp;6$%&amp; 0 -# $ %5% 0 -# $ %56-&amp; 0 -# $ %56A6.&amp; 1 3 1 3 1 3 ! &quot; ! &quot; # ! &quot; # or ! &quot;# $ %456=&gt;64=6@&gt;64=6A&gt;64A6@&gt;64A6A&gt;&amp; or ! &quot;# $ %456=&gt;64=6@&gt;64=6A&gt;64A6@&gt;64A6A&gt;64C6A&gt;&amp; or ! &quot;# $ %456=&gt;64=6@&gt;64=6A&gt;64A6@&gt;64A6A&gt;6(/ -&quot;&amp; -.r!#/r $ %?=6=6=6?=6!&amp; -.r!#/r $ %?=6=6=6?=6=6!&amp; -.r!#/r $ %?=6=6=6?=6=6#!&amp; 0.r#&quot;1 $ %?=656=656A&amp; 0.r#&quot;1 $ %?=656=656A6-&amp; 0.r#&quot;1 $ %?=656=656A6A&amp; #&quot;2.&quot;13 $ %%=6A&amp;6%@&amp;6%&amp;6%B6/&amp;6%&amp;6$%&amp; #&quot;2.&quot;13 $ %%=6A&amp;6%@&amp;6%&amp;6%B&amp;6%&amp;&amp; #&quot;2.&quot;13 $ %%=6A&amp;6%@&amp;6%&amp;6%B6C&amp;6%&amp;6%&amp;&amp; 0 -# $ %56A6/&amp; 0 -# $ %56A% 0 -# $ %56A% 1 3 1 3 $ ! &quot; # ! &quot; # or ! &quot;# $ %456=&gt;64=6@&gt;64=6A&gt;64A6@&gt;64A6A&gt;64C6A&gt;6(0 &amp;&quot;&amp; or ! &quot;# $ %456=&gt;64=6@&gt;64=6A&gt;64A6@&gt;64A6A&gt;64C6A&gt;&amp; -.r!#/r $ %?=6=6=6A6=6=6#!&amp; -.r!#/r $ %?=6=6=6-6=6=&amp; 0.r#&quot;1 $ %?=656=656A6A60&amp; 0.r#&quot;1 $ %?=656=656A6A&amp; #&quot;2.&quot;13 $ %%=6A61&amp;6%@&amp;6%&amp;6%B6C&amp;6%&amp;6%&amp;6$%&amp; #&quot;2.&quot;13 $ %%=6A&amp;6%@&amp;6%&amp;6%B6C&amp;6%&amp;6%&amp;&amp; 0 -# $ %561&amp; 0 -# $ %5% 1 3 $ 1 3 $ ! &quot; # ! &quot; # or ! &quot;# $ %456=&gt;64=6@&gt;64=6A&gt;64A6@&gt;64A6A&gt;64C6A&gt;64D6@&gt;&amp; or ! &quot;# $ %456=&gt;64=6@&gt;64=6A&gt;64A6@&gt;64A6A&gt;64C6A&gt;64D6@&gt;&amp; -.r!#/r $ %?=6=6=6A6=6=6&amp;&amp; -.r!#/r $ %!06=6=6A6=6=6@&amp; 0.r#&quot;1 $ %?=656=656A6A65&amp; 0.r#&quot;1 $ %?=656=656A6A65&amp; #&quot;2.&quot;13 $ %%=6\" loading=\"lazy\" width=\"876\" height=\"1126\" style=\"width:622px\"><p>du rectangle au bout de la liste pile (ou -1 si pile est vide) ; on l’ajoute à la liste des enfants de son père, puis on rajoute le numéro de ce rectangle nouvellement “ouvert” au bout de la liste pile des rectangles ouverts.</p><img src=\"annales/x22-s18.png\" alt=\"• À chaque fois que le pas du profil est H : on “ferme” le rectangle qui se trouve au bout de liste pile (qui contient les rectangles actuellement ouverts). Pour cela, on met à jour sa largeur en se basant sur la position actuelle et sur son origine stockée dans origine ; puis on retire son numéro de la liste pile.\" loading=\"lazy\" width=\"845\" height=\"102\" style=\"width:600px\"><p>La figure 5 page précédente exécute cet algorithme pas à pas sur un exemple, en montrant l’évolution des listes pile, origine, largeur, parent et enfants à chaque étape.</p><p>Le bon fonctionnement de cet algorithme est garanti par le fait que le profil est normalisé : à chaque ouverture d’un rectangle en suivant un pas B (correspondant à son bord gauche), correspond un pas H (son bord droit) pour sa fermeture.</p><p>Le bouton « Voir la Q10 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "x22-11",
     "number": 11,
     "kind": "python",
     "signature": "def ordre_remplissage_depuis_origine(parent,enfants):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Grotte générale",
     "title": "Ordre de remplissage",
     "statement": "<p>Écrire une fonction ordre_remplissage_depuis_origine(parent,enfants) qui prend en entrée les deux listes parent et enfants décrivant la hiérarchie des rectangles et renvoie la liste des numéros des rectangles dans l’ordre dans lequel ils se remplissent. Donner sa complexité.</p>",
     "context": "<p>Nous allons désormais exploiter cette structure hiérarchique pour calculer l’ordre de remplissage des rectangles de la grotte. Commençons par observer que cet ordre dépend de la position de la source. Sur la figure 6, la source (symbolisée par ▲) est placée soit à l’origine (figure de gauche), soit à l’origine du rectangle au milieu (figure de droite).</p><img src=\"annales/x22-s19.png\" alt=\"(&quot;&quot; 0! (&quot;&quot; 0! 2 2 (0 0! (0 0! % 21 21 1&amp; ! 12 1$ 1! ! &amp; &quot; 1 1&quot; &quot; # 1 1 2 ! 2 1% Figure 6 – Les dates et ordre de remplissage dépendent de la position de la source (symbolisée par ▲). Les dates de remplissage des différents rectangles sont marquées au-dessus de leur bord supé- rieur. On constate que ces dates sont non seulement différentes, mais aussi que, lorsque la source est “au milieu” de la grotte, alors, plusieurs rectangles peuvent se remplir simultanément, comme c’est le cas des rectangles remplis entre t = 5 et t = 7 dans la figure de droite. Cette situation n’est cependant pas possible quand la source est située tout à gauche de la grotte, à la position (0, 0) (admis). On supposera que l’eau s’écoule instantanément Le cas de la source située à l’origine. verticalement et prend donc un temps nul à dévaler les pentes (comme cela a été supposé dans les deux chronologies de la figure 6). On se place dans le cas où la source est située à l’origine.\" loading=\"lazy\" width=\"876\" height=\"576\" style=\"width:622px\"><p>On admet alors que l’eau remplit les rectangles de gauche à droite, un seul à la fois. On admettra également que chaque rectangle commencera à se remplir une fois que l’ensemble de ses rectangleenfants seront remplis et que ceux-ci se remplissent l’un après l’autre de gauche à droite.</p><p>Le bouton « Voir la Q11 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "x22-12",
     "number": 12,
     "kind": "python",
     "signature": "def hauteurs_eau_depuis_origine(t,largeur,parent,enfants):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Grotte générale",
     "title": "Hauteurs depuis l’origine",
     "statement": "<p>Écrire une fonction hauteurs_eau_depuis_origine(t, largeur, parent, enfants) qui prend en entrée un flottant t, et les trois listes largeur, parent et enfants, décrivant la hiérarchie des rectangles d’une grotte à ciel ouvert, et renvoie une liste hauteur où hauteur[i] est la hauteur d’eau dans le rectangle n◦i à l’instant t (la hauteur sera donc un flottant entre 0 et 1 sauf pour le dernier rectangle qui est infini et peut donc être rempli à une hauteur arbitrairement grande). Expliciter sa complexité.</p>",
     "context": "<p>Le bouton « Voir la Q12 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "x22-13",
     "number": 13,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Grotte générale",
     "title": "Remplissages simultanés",
     "statement": "<p>Expliquez pourquoi jamais plus de deux rectangles ne se rempliront simultanément. Votre réponse ne devrait pas excéder 5 lignes.</p>",
     "context": "<img src=\"annales/x22-s20.png\" alt=\"Comme nous l’avons vu précédemment, Le cas d’une source à une position arbitraire. lorsque la source est à une position arbitraire, il est possible que plusieurs rectangles se remplissent simultanément : quand un bassin est plein, l’eau s’écoule alors équitablement des deux côtés, comme illustré sur la figure 6 à droite entre les dates t = 5 et t = 7.\" loading=\"lazy\" width=\"876\" height=\"99\" style=\"width:622px\"><p>Le bouton « Voir la Q13 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "x22-14",
     "number": 14,
     "kind": "python",
     "signature": "def volumes_totaux(largeur,parent,enfants):\n    pass",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Grotte générale",
     "title": "Volumes totaux",
     "statement": "<p>Écrire une fonction volumes_totaux(largeur, parent, enfants) qui prend en entrée les trois listes largeur, parent et enfants décrivant la hiérarchie des rectangles, et qui renvoie une liste volume telle que volume[i] est la somme des volumes des rectangles descendants du rectangle n◦i, i inclus.</p>",
     "context": "<p>Le bouton « Voir la Q14 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
    },
    {
     "id": "x22-15",
     "number": 15,
     "kind": "texte",
     "signature": "",
     "auto": false,
     "hints": [
      "Repère les données de la partie et la forme du résultat attendu.",
      "Essaie un exemple minimal à la main.",
      "Vérifie les contraintes et les cas limites."
     ],
     "check": "Compare ton résultat aux exemples et aux contraintes du sujet. Vérifie les justifications et la complexité lorsqu’elles sont demandées.",
     "section": "III · Grotte générale",
     "title": "Source quelconque",
     "statement": "<p>Décrire un algorithme qui prend en entrée le numéro source du rectangle à l’origine duquel est située la source, les trois listes largeur, parent et enfants décrivant la hiérarchie des rectangles, et qui renvoie une liste hauteur telle que hauteur[i] est la hauteur d’eau présente dans le rectangle n◦i à l’instant t. On pourra utiliser les procédures définies cidessus. On ne demande pas l’écriture d’un programme mais la présentation argumentée d’une solution algorithmique à ce problème. Justifier le fonctionnement de votre algorithme. Expliciter sa complexité.</p><img src=\"annales/x22-s21.png\" alt=\"Figure ou programme associé à la question 15\" loading=\"lazy\" width=\"58\" height=\"69\" style=\"width:41px\">",
     "context": "<p>Le bouton « Voir la Q15 dans le sujet » permet de remonter aux définitions, figures et données précédentes.</p>"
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
  "x22-1": "H,B,G,D=\"HBGD\"\nH,B,G,D=\"HBGD\"",
  "x22-2": "H,B,G,D=\"HBGD\"\nH,B,G,D=\"HBGD\"",
  "x22-3": "H,B,G,D=\"HBGD\"\nH,B,G,D=\"HBGD\"",
  "x22-4": "H,B,G,D=\"HBGD\"\nH,B,G,D=\"HBGD\"\ndef voisin(x,y,d):\n    return x+(d==D)-(d==G), y+(d==B)-(d==H)",
  "x22-5": "H,B,G,D=\"HBGD\"\n",
  "x22-6": "H,B,G,D=\"HBGD\"\n",
  "x22-7": "H,B,G,D=\"HBGD\"\n",
  "x22-8": "H,B,G,D=\"HBGD\"\n",
  "x22-9": "H,B,G,D=\"HBGD\"\n",
  "x22-10": "H,B,G,D=\"HBGD\"\n",
  "x22-11": "H,B,G,D=\"HBGD\"\n",
  "x22-12": "H,B,G,D=\"HBGD\"\n",
  "x22-13": "H,B,G,D=\"HBGD\"\n",
  "x22-14": "H,B,G,D=\"HBGD\"\n",
  "x22-15": "H,B,G,D=\"HBGD\"\n",
  "c22-5": "import math",
  "c22-6": "import math",
  "c22-7": "import math",
  "c22-8": "import math",
  "c22-9": "import math",
  "c22-10": "import math",
  "c22-11": "import math",
  "c22-12": "import math",
  "c22-13": "import math",
  "c22-14": "import math",
  "c22-15": "import math",
  "c22-16": "import math",
  "c22-17": "import math",
  "c22-18": "import math",
  "c22-19": "import math",
  "c22-20": "import math",
  "c22-21": "import math",
  "c22-22": "import math",
  "c22-23": "import math",
  "c22-24": "import math",
  "c22-25": "import math",
  "c22-26": "import math",
  "c22-27": "import math",
  "c22-28": "import math",
  "c22-29": "import math",
  "m22-5": "from math import tanh",
  "m22-10": "from math import exp,tanh\nfrom random import random,randrange\nh=100\nn=h**2",
  "m22-11": "from math import exp,tanh\nfrom random import random,randrange\nh=100\nn=h**2",
  "m22-12": "from math import exp,tanh\nfrom random import random,randrange\nh=100\nn=h**2",
  "m22-13": "from math import exp,tanh\nfrom random import random,randrange\nh=100\nn=h**2",
  "m22-14": "from math import exp,tanh\nfrom random import random,randrange\nh=100\nn=h**2",
  "m22-15": "from math import exp,tanh\nfrom random import random,randrange\nh=100\nn=h**2",
  "m22-16": "from math import exp,tanh\nfrom random import random,randrange\nh=100\nn=h**2",
  "m22-17": "from math import exp,tanh\nfrom random import random,randrange\nh=100\nn=h**2",
  "m22-18": "from math import exp,tanh\nfrom random import random,randrange\nh=100\nn=h**2",
  "m22-19": "from math import exp,tanh\nfrom random import random,randrange\nh=100\nn=h**2",
  "m22-20": "from math import exp,tanh\nfrom random import random,randrange\nh=100\nn=h**2",
  "m22-21": "from math import exp,tanh\nfrom random import random,randrange\nh=100\nn=h**2",
  "m22-22": "from math import exp,tanh\nfrom random import random,randrange\nh=100\nn=h**2",
  "m22-23": "from math import exp,tanh\nfrom random import random,randrange\nh=100\nn=h**2",
  "m22-24": "from math import exp,tanh\nfrom random import random,randrange\nh=100\nn=h**2"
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
  "c22-1": "def longueur1(c,d):\n    return c.count(\"A\")*d",
  "c22-4": "def contient_demi_tour1(c):\n    a=0\n    for d in c+[\"A\"]:\n        if d==\"A\":\n            if a%4==2: return True\n            a=0\n        else: a+=1 if d==\"G\" else -1\n    return False",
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