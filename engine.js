function exchange(worker,source,limit){
 return new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>{
   worker.terminate();
   if(source===null)reject(Error('Chargement de Python trop long. Réessaie après actualisation.'));
   else resolve({ok:false,timeout:true,ms:limit,output:'Temps limite dépassé ('+limit/1000+' s). Exécution interrompue.'});
  },limit);
  worker.onerror=e=>{clearTimeout(timer);reject(Error(e.message||'Impossible de charger Python.'))};
  worker.onmessage=({data})=>{
   clearTimeout(timer);
   if(data.error)reject(Error(data.error));else resolve(data);
  };
  if(source!==null)worker.postMessage(source);
 });
}
async function api(path,{id,context=functionContext(id),code='',custom=''}){
 if(path==='/solution')return {solution:bank.ref[id],check:bank.catalog.flatMap(s=>s.questions).find(x=>x.id===id).check};
 const tests=bank.tests[id]||[], base=code+'\n';
 const worker=new Worker('./worker.js?v=6'+(context.numpy?'&numpy=1':''));
 try{
  await exchange(worker,null,90000);
  if(path==='/run')return await exchange(worker,{source:base+custom,context},5000);
  const results=[];
  const oldName={'c22-1':'longueur','c22-4':'contient_demi_tour'}[id];
  const bridge=oldName?`if "${oldName}1" in globals(): ${oldName}=${oldName}1\n`:'';
  for(const [label,test] of tests){
   const r=await exchange(worker,{source:base+bridge,test,context},2000);
   results.push({label,...r});
   if(r.timeout)break;
  }
  return {origins:results[0]?.origins,notes:results[0]?.notes,results,total:tests.length,passed:results.filter(t=>t.ok).length};
 }finally{worker.terminate()}
}
async function restore(event){
 const file=event.target.files[0];if(!file)return;
 event.target.value='';
 try{
  const p=JSON.parse(await file.text()).progress;
  const qs={};
  for(const {id} of catalog.flatMap(s=>s.questions)){
   const r=p.qs[id];if(!r)continue;
   if(!['','tests','autoévalué'].includes(r.status)||
      !['code','text','custom'].every(k=>typeof r[k]==='string')||
      !['attempts','seconds','errors','hints'].every(k=>Number.isSafeInteger(r[k])&&r[k]>=0))throw Error();
   qs[id]=r;
  }
  if(!Object.keys(qs).length)throw Error();
  if(!busy&&confirm('Remplacer ta progression par ce bilan ? Importe uniquement tes propres réponses Python.')){
   localStorage.setItem('atelierMPv1',JSON.stringify({qs,theme:p.theme==='light'?'light':'dark'}));
   data=JSON.parse(localStorage.getItem('atelierMPv1'));
   document.body.classList.toggle('light',data.theme==='light');home();
  }
 }catch{alert('Import impossible. Vérifie le bilan JSON et l’espace disponible.')}
}