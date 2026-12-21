const levels=['Accessible','Intermédiaire','Avancé'];
const difficulty={c22:0,i24:0,m22:1,x22:1,x26:2,x25:2,x24:1,m23:1,m24:2,m25:1,x23:2};
const allQ=()=>catalog.flatMap(s=>s.questions);
const normal=t=>t.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
const byId=id=>allQ().find(x=>x.id===id);
const family=s=>s.concours.split(' ')[0];
const year=s=>s.concours.slice(-4);
let exam=null, animation, lintWorker, lintTimer;
function go(id){
 const s=catalog.find(s=>s.questions.some(x=>x.id===id));
 if(s){openSubject(s.id);openQ(byId(id))}
}
function library(){
 clearInterval(animation);document.body.classList.remove('wide','focus');
 const options=(id,title,values)=>`<select id="${id}" aria-label="${title}"><option value="">${title}</option>${[...new Set(values)].map(v=>`<option>${v}</option>`).join('')}</select>`;
 const revisit=allQ().filter(x=>{let r=rec(x.id);return r.rating<=1||r.due<=Date.now()||r.errors&&!r.status&&!r.due});
 document.querySelector('.stats').insertAdjacentHTML('afterend',`<div class="filters"><input type="search" id="search" placeholder="Rechercher un sujet ou une question" aria-label="Recherche">${options('year','Année',catalog.map(year).sort().reverse())}${options('family','Concours',catalog.map(family))}${options('level','Difficulté',levels)}${options('duration','Durée',['≤ 30 min','31–60 min','> 60 min'])}</div><div id="matches"></div>
 <details id="review"><summary>Notions à retravailler · ${revisit.length}</summary>${revisit.length?revisit.map(x=>`<button data-go="${x.id}">${esc(x.section)} · Q${x.number} — ${esc(x.title)}${rec(x.id).due<=Date.now()?' · à réviser':''}</button>`).join(''):'Les questions difficiles, les erreurs non résolues et les révisions échues apparaîtront ici.'}</details>`);
 if(mode)libraryExam();
 const update=()=>{
  const text=normal($('search').value.trim());let count=0,links=[];
  for(const s of catalog){
   const dur=s.minutes<=30?1:s.minutes<=60?2:3;
   const hit=s.questions.filter(x=>normal([x.title,x.section,x.signature,x.statement.replace(/<[^>]*>/g,' ')].join(' ')).includes(text));
   const ok=(!text||hit.length||normal(s.concours+' '+s.title).includes(text))&&(!$('year').value||year(s)===$('year').value)&&(!$('family').value||family(s)===$('family').value)&&(!$('level').value||levels[difficulty[s.id]]===$('level').value)&&(!$('duration').selectedIndex||dur===$('duration').selectedIndex);
   const row=document.querySelector('[data-sub="'+s.id+'"]');row.hidden=!ok;
   row.title='Difficulté estimée · '+levels[difficulty[s.id]];
   if(ok){count++;if(text)for(const x of hit)links.push(`<button data-go="${x.id}">${s.concours} · Q${x.number} — ${esc(x.title)}</button>`)}
  }
  document.querySelectorAll('.list').forEach(l=>l.hidden=!l.querySelector('[data-sub]:not([hidden])'));
  $('matches').innerHTML=!count?'Aucun résultat':links.length?`<details open><summary>Questions · ${links.length}</summary>${links.join('')}</details>`:'';
 };
 document.querySelector('.filters').oninput=update;update();
}
document.addEventListener('click',e=>{if(e.target.dataset.go){e.target.closest('dialog')?.close();go(e.target.dataset.go)}});
function beginExam(){
 exam={flags:new Set(),times:{},hidden:false,base:Object.fromEntries(allQ().map(x=>[x.id,{...rec(x.id)}]))};
 if(!q)libraryExam()
}
function libraryExam(){
 $('review').hidden=true
}
const hiddenTests=()=>mode&&exam?.hidden;
function finishExam(){
 const previous=exam;exam=null;
 if(!q)$('review').hidden=false;
 const rows=allQ().filter(x=>x.id in previous.times||previous.flags.has(x.id)||rec(x.id).attempts!==previous.base[x.id].attempts);
 const d=document.createElement('dialog');d.className='summary';
 d.innerHTML=`<h2>Bilan du concours</h2><p>${fmt(Math.floor((7200000-remaining)/1000))} · ${rows.length} questions visitées · ${previous.flags.size} à reprendre</p><div class="table-scroll"><table class="data-table"><tr><th>Question</th><th>Temps</th><th>Essais</th><th>Résultat</th></tr>${rows.map(x=>{
 const r=rec(x.id),a=previous.base[x.id],n=r.attempts-a.attempts;
 return `<tr><td><button data-go="${x.id}">${previous.flags.has(x.id)?'⚑ ':''}${catalog.find(s=>s.questions.includes(x)).concours} · Q${x.number} ${esc(x.title)}</button></td><td>${fmt(Math.floor((previous.times[x.id]||0)/1000))}</td><td>${n}</td><td>${n?r.status==='tests'?'Réussi':'À corriger':r.text!==a.text||r.code!==a.code?'Réponse modifiée':'Non évaluée'}</td></tr>`}).join('')}</table></div><form method="dialog"><button>Fermer</button></form>`;
 document.body.append(d);d.onclose=()=>d.remove();d.showModal()
}
const methods={
 'x24-1':'Chaque ligne donne les tailles de blocs disjoints. Additionner les tailles ligne par ligne ou parcourir les blocs par deux boucles imbriquées. Temps proportionnel au nombre de lignes et de blocs, mémoire constante.',
 'x24-2':'Chaque case noire apparaît dans une ligne et une colonne. Comparer les totaux ou soustraire les blocs des colonnes à ceux des lignes et tester si le solde est nul. Cette condition seule ne construit pas la grille.',
 'x24-3':'Placer les blocs bout à bout puis ajouter un séparateur entre deux blocs voisins. Variante : partir de −1 et ajouter taille + 1 pour chaque bloc. Coût linéaire en nombre de blocs.',
 'x25-1':'Chaque coordonnée désigne une pénalité, même si elle est négative. Une boucle avec accumulateur et la somme sur un générateur coûtent toutes deux un accès par case visitée, sans liste auxiliaire.',
 'x25-10':'Le premier booléen correspond au bit de poids faible. Une autre solution parcourt les booléens en sens inverse et met à jour n = 2*n + int(bit).',
 'x23-10':'Initialiser les bords aux longueurs de préfixes. La dernière action est une suppression, une insertion ou une substitution de coût 2, gratuite si les caractères coïncident. Prendre le minimum. Variante : récursion mémoïsée sur les couples de préfixes puis restitution de toute la matrice. Temps et espace proportionnels au produit des dimensions.'
};
const large={
 'x24-1':['100 000 blocs','assert cases_noires([[1,2]]*50000)==150000'],
 'x24-2':['50 000 lignes','assert compatibles([[1]]*50000,[[50000]])==True'],
 'x24-3':['50 000 blocs','assert taille_minimale([1]*50000)==99999'],
 'x25-1':['50 000 cases','assert poids([[1]*50000],[(0,i) for i in range(50000)])==50000'],
 'x23-10':['90 601 cellules','assert levenshtein(["a"]*300,["b"]*300)[-1][-1]==600'],
 'x22-1':['100 000 pas','assert est_sans_rebroussement([D]*100000)==True'],
 'c22-1':['100 000 segments','assert longueur(["A"]*100000,5)==500000'],
 'x22-4':['25 000 pas','assert liste_des_points([D]*25000)[-1]==(25000,0)']
};
for(const [key,[label,test]] of Object.entries(large))bank.tests[key].push(['Performance · '+label,test]);
function explain(t){
 const hints={IndentationError:'Aligne les instructions du même bloc et indente après les deux-points.',SyntaxError:'Vérifie les deux-points, parenthèses et guillemets à la ligne indiquée.',NameError:'Vérifie le nom et sa définition avant utilisation, y compris les questions précédentes.',IndexError:'Le dernier indice valide est len(liste) − 1. Vérifie aussi le cas vide.',KeyError:'La clé demandée est absente du dictionnaire.',TypeError:'Contrôle les types et le nombre d’arguments de la fonction.',RecursionError:'Vérifie ton cas de base et la diminution du problème.',AssertionError:'Le résultat ne satisfait pas le test. Vérifie les bornes, le type renvoyé et les cas particuliers.',ZeroDivisionError:'Le dénominateur est nul. Prévois ce cas avant la division.',ValueError:'Une valeur fournie est incompatible avec cette opération.','Temps limite':'Vérifie la condition d’arrêt et les calculs répétés.'};
 const k=Object.keys(hints).find(k=>t.includes(k));return k?'\n'+hints[k]:''
}
function reportTests(out,a){
 out.innerHTML=`<b>${a.passed}/${a.total} tests réussis.</b><div class="table-scroll"><table class="data-table"><tr><th>Test</th><th>Attendu</th><th>Obtenu</th><th>Durée</th></tr>${a.results.map(t=>`<tr><td>${t.ok?'✓':'✗'} ${esc(t.label)}</td><td>${esc(t.condition!=null?'True':t.expected??'—')}</td><td>${esc(t.condition??t.actual??(t.ok?'OK':'Erreur'))}</td><td>${t.ms} ms</td></tr>${t.ok?'':`<tr><td colspan="4">${esc(t.output+explain(t.output))}</td></tr>`}`).join('')}</table></div>Durées indicatives, initialisation du code incluse. Un test réussi ne prouve pas la complexité.`
}
function editorTools(e){
 const box=e.parentElement;
 box.insertAdjacentHTML('beforeend','<div class="underline"></div>');
 const mark=box.lastChild;
 function caret(){
  const pos=e.selectionDirection==='backward'?e.selectionStart:e.selectionEnd;
  box.style.setProperty('--row',(12+21*(e.value.slice(0,pos).split('\n').length-1)-e.scrollTop)+'px');
  if(mark.dataset.line)mark.style.top=(12+21*(mark.dataset.line-1)-e.scrollTop)+'px'
 }
 for(const evt of ['scroll','click','keyup','select','focus','selectionchange'])e.addEventListener(evt,caret);
 const input=e.oninput;
 e.oninput=()=>{input();caret();clearTimeout(lintTimer);mark.hidden=true;$('lint').textContent='';
 const text=e.value;
 lintTimer=setTimeout(async()=>{
  if(!e.isConnected||!text.trim()||text.length>100000)return;
  try{
   if(!lintWorker){
    const w=lintWorker=new Worker('worker.js?v=4');
    w.ready=exchange(w,null,90000)
   }
   const w=lintWorker;await w.ready;
   w.queue=(w.queue||Promise.resolve()).then(async()=>{
    if(!e.isConnected||text!==e.value)return;
    const a=await exchange(w,{source:text,lint:true},3000);
    if(a.timeout){lintWorker=null;return}
    if(e.isConnected&&text===e.value&&a.line){
     mark.dataset.line=a.line;mark.hidden=false;caret();
     $('lint').textContent='Ligne '+a.line+' · '+a.msg
    }
   });await w.queue
  }catch{lintWorker?.terminate();lintWorker=null}
 },600)};
 const old=e.onkeydown;
 e.onkeydown=ev=>{
  if(ev.key!=='Tab'||(!ev.shiftKey&&e.selectionStart===e.selectionEnd))return old?.(ev);
  ev.preventDefault();
  const a=e.selectionStart,b=e.selectionEnd,v=e.value,start=v.slice(0,a).lastIndexOf('\n')+1;
  let end=v.indexOf('\n',b>a&&v[b-1]==='\n'?b-1:b);if(end<0)end=v.length;
  const before=v.slice(start,end),after=before.split('\n').map(l=>ev.shiftKey?l.replace(/^( {1,4}|\t)/,''):'    '+l).join('\n');
  e.setRangeText(after,start,end,'select');
  if(a===b)e.selectionStart=e.selectionEnd=Math.max(start,a+after.length-before.length);
  e.oninput()
 };
 caret();if(e.value!==q.signature)e.oninput()
}
document.addEventListener('keydown',ev=>{
 if(!q||document.querySelector('dialog[open]'))return;
 if(ev.key==='Escape'){document.body.classList.remove('wide','focus');if($('full'))$('full').textContent='⛶ Plein écran'}
 if(!ev.metaKey&&!ev.ctrlKey)return;
 if(ev.key==='Enter'&&$('run')){ev.preventDefault();$('run').click()}
 if(ev.key.toLowerCase()==='s'){ev.preventDefault();save();const n=$('saved');n.textContent='Enregistré';setTimeout(()=>n.textContent='',1800)}
});
let snippet='';
document.addEventListener('selectionchange',()=>{
 const sel=getSelection(),b=$('insert');
 if(!b||!sel.rangeCount)return;
 if($('statementPane').contains(sel.anchorNode)&&$('statementPane').contains(sel.focusNode)&&sel.toString().trim()){
  snippet=sel.toString();b.hidden=false
 }
});
function resizePane(target,side){
 const handle=document.createElement('div');handle.className='grip';handle.title='Redimensionner';target.append(handle);
 handle.onpointerdown=ev=>{
  handle.setPointerCapture(ev.pointerId);
  handle.onpointermove=e=>{
   const w=innerWidth,nav=$('side').getBoundingClientRect().width;
   if(side)$('view').style.setProperty('--nav',Math.max(145,Math.min(w-670,360,e.clientX))+'px');
   else $('view').style.setProperty('--split',Math.max(320,Math.min(w-nav-330,e.clientX-nav))+'px')
  }
 };
 handle.onlostpointercapture=()=>handle.onpointermove=null
}
resizePane($('view'),true);resizePane($('view'),false);
function enhance(){
 clearInterval(animation);snippet='';
 const r=rec(q.id),py=!!$('code');
 if(!py)document.body.classList.remove('wide');
 if(mode&&hiddenTests())document.querySelectorAll('.qbtn').forEach(b=>{b.lastChild.textContent=b.lastChild.textContent.replace(' ✓','')});
 if(mode)exam.times[q.id]??=0;
 $('reading').textContent=reading?'Retour à la fiche':subject.category==='extrait'?'Lire l’extrait':'Sujet intégral';
 $('answer').scrollTop=0;
 $('answer').insertAdjacentHTML('afterbegin',`<div class="tools"><button id="nav" title="Afficher ou replier les questions">☰ Questions</button><button id="focusMode">Concentration</button>${py?'<button id="full">⛶ Plein écran</button><button id="insert" hidden>Insérer la sélection</button>':''}<span id="saved" role="status"></span></div>
 ${mode?`<div class="tools"><button id="flag">${exam.flags.has(q.id)?'⚑ À reprendre':'⚐ Marquer'}</button><label><input id="blind" type="checkbox" ${exam.hidden?'checked':''}> Masquer les tests</label></div>`:''}`);
 $('nav').onclick=()=>{document.body.classList.remove('focus','wide');if($('full'))$('full').textContent='⛶ Plein écran';document.body.classList.toggle('fold')};
 $('focusMode').onclick=()=>{document.body.classList.remove('wide');if($('full'))$('full').textContent='⛶ Plein écran';document.body.classList.toggle('focus')};
 if(mode){
  $('blind').onchange=e=>{exam.hidden=e.target.checked;openQ(q)};
  $('flag').onclick=()=>{if(exam.flags.has(q.id))exam.flags.delete(q.id);else exam.flags.add(q.id);sidebar();$('flag').textContent=exam.flags.has(q.id)?'⚑ À reprendre':'⚐ Marquer'}
 }
 if(py){
  const fullLabel=()=>$('full').textContent=document.body.classList.contains('wide')?'Quitter le plein écran':'⛶ Plein écran';
  fullLabel();$('full').onclick=()=>{document.body.classList.toggle('wide');fullLabel();$('answer').scrollTop=0;$('code').focus()};
  $('insert').onclick=()=>{const e=$('code');e.setRangeText(snippet,e.selectionStart,e.selectionEnd,'end');e.oninput();e.focus();$('insert').hidden=true};
  $('validate').hidden=hiddenTests();
  if(hiddenTests())$('answer').querySelector('.tag').textContent='Question '+q.number+' · Python';
  document.querySelector('.editor').insertAdjacentHTML('afterend','<div id="lint" role="status"></div>');
  const out=$('output');out.insertAdjacentHTML('beforebegin','<details id="consoleBox" open><summary>Console</summary></details>');$('consoleBox').append(out);
  editorTools($('code'))
 }
 $('text').insertAdjacentHTML('afterend','<div id="preview"></div><small class="muted">Formules entre $…$ ou $$…$$</small>');
 const preview=()=>{const t=$('text').value,d=$('preview');d.textContent=/\$|\\\(|\\\[/.test(t)?t:'';if(d.textContent)renderMathInElement(d,{throwOnError:false,trust:false,maxExpand:500,maxSize:20,delimiters:[['$$','$$'],['$','$'],['\\(','\\)'],['\\[','\\]']].map(([left,right],i)=>({left,right,display:i===0||i===3}))})};
 $('text').addEventListener('input',preview);preview();
 if(!mode){
  $('answer').insertAdjacentHTML('beforeend',`<div class="tools"><label>Difficulté ressentie <select id="rating"><option value="">Évaluer…</option>${['À refaire','Difficile','Correct','Facile'].map((l,i)=>`<option value="${i}">${l}</option>`).join('')}</select></label><span id="due"></span></div>`);
  $('rating').value=r.rating??'';
  const display=()=>$('due').textContent=r.due?'Révision le '+new Date(r.due).toLocaleDateString('fr-FR'):'';
  $('rating').onchange=e=>{if(e.target.value===''){delete r.rating;delete r.due}else{r.rating=Number(e.target.value);const date=new Date();date.setDate(date.getDate()+[1,3,7,21][r.rating]);date.setHours(0,0,0,0);r.due=+date}display();save()};display();
  if($('viz')){if(subject.id==='x23')animateDP();else otherDP()}
 }
}
function animateDP(){
 const v=$('viz'),a='CHAT',b='CHUT',cols=b.length+1,rows=a.length+1,values=[];let pos=0;
 for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
  const n=i*cols+j;values.push(i*j===0?i+j:Math.min(values[n-1]+1,values[n-cols]+1,values[n-cols-1]+2*Number(a[i-1]!==b[j-1])))
 }
 v.innerHTML='<p>Distance d’édition · CHAT → CHUT · substitution de coût 2</p><div class="tools"><button id="backDP">−</button><button id="playDP">Lecture</button><button id="stepDP">+</button></div><div class="matrix" id="gridDP"></div><p id="rule"></p>';
 const draw=()=>{
  const i=Math.floor(pos/cols),j=pos%cols,g=$('gridDP');
  g.style.gridTemplateColumns='repeat(6,1fr)';
  g.innerHTML=['','∅',...b].map(c=>'<div class="cell">'+c+'</div>').join('')+values.map((val,n)=>(n%cols?'':'<div class="cell">'+('∅'+a)[n/cols]+'</div>')+`<div class="cell ${n===pos?'active':i*j&&[pos-1,pos-cols,pos-cols-1].includes(n)?'path':''}">${n<=pos?val:'·'}</div>`).join('');
  $('rule').textContent=i*j?`Minimum entre suppression (${values[pos-cols]+1}), insertion (${values[pos-1]+1}) et diagonale (${values[pos-cols-1]+2*Number(a[i-1]!==b[j-1])}) = ${values[pos]}.`:'Bord de la matrice · longueur du préfixe.'
 };
 const stop=()=>{clearInterval(animation);animation=null;$('playDP').textContent='Lecture'};
 $('playDP').onclick=()=>{if(animation)return stop();if(pos===values.length-1)pos=0;$('playDP').textContent='Pause';animation=setInterval(()=>{pos++;draw();if(pos===values.length-1)stop()},530)};
 $('backDP').onclick=()=>{stop();pos=Math.max(0,pos-1);draw()};$('stepDP').onclick=()=>{stop();pos=Math.min(values.length-1,pos+1);draw()};stop();draw()
}
Object.assign(methods,{
 'x26-11':'Calculer les fils avant le parent. Un dictionnaire conserve le résultat associé à chaque sommet, ce qui évite de reconstruire les sous-arbres partagés. Variante itérative : parcourir les sommets accessibles dans l’ordre inverse d’un tri topologique.',
 'x26-12':'Une feuille contribue pour 1. Additionner les tailles des fils, même si deux chemins aboutissent au même sommet. Mémoriser chaque calcul ou remplir une table en remontant des feuilles vers la racine.',
 'x25-2':'Un saut ajoute son déplacement aux deux coordonnées. On peut parcourir les sauts en mettant à jour la position ou sommer les déplacements de chaque axe puis ajouter la position initiale. Temps linéaire.',
 'x25-3':'Avant de tester une transition, activer les bonus de la case de départ. Comparer le déplacement aux sauts disponibles. Une liste convient pour peu de sauts ; un ensemble de couples accélère les recherches lorsque son usage est autorisé.',
 'x25-4':'Comparer chaque déplacement à (0,0) dans l’ordre lexicographique. Un seul déplacement nul ou négatif invalide le jeu. Variante : deux boucles imbriquées sur les listes de bonus évitent de construire une liste intermédiaire.',
 'x25-12':'Partir du masque plein et désactiver un bit à chaque étape. Un parcours en largeur traite les sur-ensembles avant leurs sous-ensembles. Variante : énumérer les masques par nombre décroissant de bits actifs. Il existe 2ⁿ masques.',
 'x25-13':'Copier les sauts par défaut pour ne pas modifier la liste initiale. Pour chaque indice actif, ajouter la liste de bonus correspondante. Variante : construire directement les ajouts par compréhension imbriquée.',
 'x23-8':'Pour chaque transformation, compter les suppressions puis les insertions. Une substitution supprime puis insère, pour un coût de 2. On peut sommer les deux longueurs dans une boucle ou par générateur.',
 'x23-11':'Remonter depuis le coin inférieur droit en ne suivant que les transitions qui expliquent le coût de la case. Une diagonale gratuite conserve le caractère. Pour les autres transitions, construire les modifications puis les remettre dans l’ordre du texte. Plusieurs chemins optimaux sont possibles.',
 'm23-23':'Pour chaque début de ligne i, tester les coupures j strictement supérieures et ajouter au coût de la ligne le meilleur coût du suffixe. Mémoriser ce minimum. Variante sans récursion : remplir le tableau de droite à gauche à partir du suffixe vide.',
 'm23-25':'La table t contient le premier indice de la ligne suivante. Extraire les mots de i inclus à t[i] exclu, puis remplacer i par t[i]. Chaque mot est copié une fois. On peut aussi accumuler les mots jusqu’à chaque frontière.',
 'm23-26':'Compter les espaces disponibles après déduction des lettres. Une division euclidienne répartit les espaces entre intervalles, les premiers recevant le reste. Distinguer une ligne à un seul mot et la dernière ligne. Construire une liste de chaînes avant la jointure.',
 'm24-23':'Initialiser avec les émissions de la première observation. Pour chaque état cible, maximiser le produit du score précédent, de la transition et de l’émission. Conserver le premier prédécesseur optimal. Temps O(NK²). Variante : calcul en logarithmes pour limiter le sous-flux, avec traitement des probabilités nulles.'
});
function otherDP(){
 const v=$('viz'),cells=[],order=[],rows=[],cols=[];
 let title='',pos=0;
 function add(i,j,value,reason,from=[]){const id=i+':'+j;cells[id]={value,reason,from,index:order.length};order.push(id)}
 if(subject.id==='m25'){
  title='Sac à dos · objets (poids, gain) : (2, 3), (3, 4), (4, 5)';
  rows.push('∅','1','2','3');cols.push(0,1,2,3,4,5,6);
  for(let i=0;i<4;i++)for(let j=0;j<=6;j++){
   if(!i){add(i,j,0,'Sans objet, le gain est nul.');continue}
   const w=i+1,u=(i-1)+':'+j,z=(i-1)+':'+(j-w),a=cells[u].value;
   if(w>j)add(i,j,a,'Objet trop lourd, on recopie le gain précédent.',[u]);
   else{const b=cells[z].value+w+1;add(i,j,Math.max(a,b),`Sans cet objet : ${a}. Avec lui : ${b}. On garde le maximum.`,[u,z])}
  }
 }else if(subject.id==='m24'){
  title='Viterbi · observations A, B, B, A · probabilité de rester dans le même état : 0,7';
  rows.push('S1','S2');cols.push('A','B','B','A');
  cols.forEach((c,j)=>rows.forEach((r,i)=>{
   const e=(c==='A')===(i===0)?.8:.2;
   if(!j)return add(i,j,e,'Émission initiale de '+e);
   const from=['0:'+(j-1),'1:'+(j-1)],scores=from.map((key,k)=>cells[key].value*(k===i?.7:.3)*e);
   add(i,j,Math.max(...scores),`Émission ${e} · maximum des deux chemins : ${scores.map(x=>x.toFixed(5)).join(' ou ')}.`,from)
  }))
 }else{
  title='Justification · longueurs 2, 4, 2, 6 · largeur 8 · coût quadratique, dernière ligne gratuite';
  rows.push('Coût','Suite');cols.push(0,1,2,3,4);add(0,4,0,'Le suffixe vide coûte zéro.');add(1,4,'–','Fin du texte.');
  for(let i=3;i>=0;i--){
   let width=0,min=Infinity,next;const from=[];
   for(let j=i;j<4;j++){width+=[2,4,2,6][j]+Number(j>i);if(width>8)break;const key='0:'+(j+1);from.push(key);const cost=(j===3?0:(8-width)**2)+cells[key].value;if(cost<min){min=cost;next=j+1}}
   add(0,i,min,'Minimum des coûts de ligne et des suffixes admissibles : '+min,from);add(1,i,next,'Prochaine ligne à l’indice '+next,['0:'+i])
  }
 }
 v.innerHTML=`<p>${title}</p><div class="tools"><button id="backDP">−</button><button id="playDP">Lecture</button><button id="stepDP">+</button></div><div class="matrix" id="gridDP"></div><p id="rule"></p>`;
 function draw(){
  const cur=cells[order[pos]],g=$('gridDP');g.style.gridTemplateColumns='repeat('+(cols.length+1)+',minmax(max-content,1fr))';
  g.innerHTML=['',...cols].map(c=>`<div class="cell">${c}</div>`).join('')+rows.map((r,i)=>`<div class="cell">${r}</div>`+cols.map((c,j)=>{const k=i+':'+j,t=cells[k];return `<div class="cell ${k===order[pos]?'active':cur.from.includes(k)?'path':''}">${t.index<=pos?typeof t.value==='number'?+t.value.toFixed(5):t.value:'·'}</div>`}).join('')).join('');
  $('rule').textContent=cur.reason
 }
 const stop=()=>{clearInterval(animation);animation=null;$('playDP').textContent='Lecture'};
 $('playDP').onclick=()=>{if(animation)return stop();if(pos===order.length-1)pos=0;$('playDP').textContent='Pause';animation=setInterval(()=>{pos++;draw();if(pos===order.length-1)stop()},700)};
 $('backDP').onclick=()=>{stop();pos=Math.max(0,pos-1);draw()};$('stepDP').onclick=()=>{stop();pos=Math.min(order.length-1,pos+1);draw()};stop();draw()
}
