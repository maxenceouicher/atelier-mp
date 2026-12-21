let running=false, last=Date.now(), remaining=7200000;
function tick(){
 const now=Date.now(),delta=Math.max(0,now-last);last=now;
 if(running){
  const elapsed=mode?Math.min(delta,remaining):delta;
  if(q&&!document.hidden){
   const r=rec(q.id),ms=(r.fraction||0)+elapsed;
   r.seconds+=Math.floor(ms/1000);r.fraction=ms%1000;
  }
  if(mode){remaining-=elapsed;if(q&&exam)exam.times[q.id]=(exam.times[q.id]||0)+elapsed}
  if(mode&&remaining<=0){running=false;mode=false;finishExam();if(q)openQ(q);save()}
 }
 const seconds=mode?Math.ceil(remaining/1000):q?rec(q.id).seconds:0;
 $('timer').textContent=[Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
 $('timer').style.color=running?'var(--green)':'';
 $('toggleTime').textContent=running?'Pause':(mode?remaining<7200000:seconds>0)?'Reprendre':'Démarrer';
 $('toggleTime').disabled=$('resetTime').disabled=!q&&!mode;
 $('contest').textContent=mode?'Terminer concours':'Concours 2 h';
 $('timer').title=mode?'Temps restant du concours':'Temps de la question';
}
function pauseTime(){tick();running=false;tick();save()}
$('toggleTime').onclick=()=>{tick();running=!running;tick();save()};
$('resetTime').onclick=()=>{
 if(!confirm(mode?'Revenir à 2 h et mettre en pause ?':'Remettre à zéro le temps de cette question ? Les réponses seront conservées.'))return;
 pauseTime();if(mode)remaining=7200000;else rec(q.id).seconds=rec(q.id).fraction=0;tick();save()
};
$('contest').onclick=()=>{
 if(mode&&!confirm('Terminer le mode concours ?'))return;
 pauseTime();mode=!mode;remaining=7200000;running=mode;if(mode)beginExam();else finishExam();tick();if(q)openQ(q)
};
document.addEventListener('visibilitychange',()=>{if(!mode&&document.hidden)pauseTime();else tick()});
window.addEventListener('pagehide',pauseTime);
setInterval(tick,250);setInterval(()=>{if(running)save()},10000);
let reading=false,request=0;
const books=new Map();
async function readBook(start=false){
 const key=subject.id,seq=++request;
 reading=true;
 $('statement').hidden=true;$('book').hidden=false;
 $('reading').textContent='Retour à la fiche';
 $('book').textContent='Chargement du sujet…';
 try{
  if(!books.has(key)){
   const res=await fetch('annales/'+key+'.html');
   if(!res.ok)throw Error();
   books.set(key,await res.text())
  }
  if(seq!==request)return;
  $('book').innerHTML=books.get(key);
  for(const h of $('book').querySelectorAll('h3')){
   const x=subject.questions.find(x=>'original-'+x.number===h.id);
   if(x===q)h.className='current';
   else if(x){
    const button=document.createElement('button');button.textContent='Répondre';
    button.onclick=()=>openQ(x);h.append(button)
   }
  }
  if(start)$('statementPane').scrollTop=0;
  else jump();
 }catch{if(seq===request)$('book').textContent='Sujet indisponible. Réessaie ou ouvre la source de l’annale.'}
}
function jump(){
 const h=$('original-'+q.number),pane=$('statementPane');
 if(h)pane.scrollTop+=h.getBoundingClientRect().top-pane.getBoundingClientRect().top-64
}
function showSheet(){
 request++;reading=false;$('statement').hidden=false;$('book').hidden=true;
 $('reading').textContent=subject?.category==='extrait'?'Lire l’extrait':'Sujet intégral';$('statementPane').scrollTop=0;
}
$('reading').onclick=()=>reading?showSheet():readBook(true);
$('jump').onclick=()=>reading?jump():readBook();
$('book').onclick=e=>{
 if(e.target.tagName!=='IMG')return;
 $('large').src=e.target.src;$('large').alt=e.target.alt;$('zoom').showModal()
};
$('zoom').onclick=()=>$('zoom').close();
