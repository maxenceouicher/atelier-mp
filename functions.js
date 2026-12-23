// Functions from the statements. Each entry starts at the indicated question.
const supplied = {
 x24:[[4,`
def verif_ligne(sol,cle_l,i):
    i_bloc=taille=0
    for j in range(nc):
        couleur_case=sol[i][j]
        if couleur_case==1: taille+=1
        if taille>0 and (couleur_case==0 or j+1==nc):
            if i_bloc<len(cle_l[i]) and taille==cle_l[i][i_bloc]:
                taille=0
                i_bloc+=1
            else: return False
    return True
`]],
 x25:[[13,bank.pre['x25-14']]],
 x23:[[8,bank.pre['x23-8']+`
def versionne(texte): return {'courant':texte,'historique':[]}
def courant(texte_versionné): return texte_versionné['courant']
def remplace_courant(texte_versionné,texte): texte_versionné['courant']=texte
def historique(texte_versionné): return texte_versionné['historique']
`]],
 i24:[[4,`
def initialisation(nom_joueur1,nom_joueur2):
    return dict(joueur1=nom_joueur1,joueur2=nom_joueur2,score=[0,0],n=0,plateau=[4]*12)
`]],
 m22:[[17,`
def calcul_delta_e1(s,i):
    s2=s[:]
    s2[i]=-s[i]
    return energie(s2)-energie(s)
def calcul_delta_e2(s,i):
    return sum(2*s[i]*s[j] for j in liste_voisins(i))
`]],
 m23:[[23,bank.pre['m23-23']+`
def glouton(Lmots,L):
    lignes=[]; ligne=[]; largeur=0
    for c in Lmots:
        if largeur+c>L:
            lignes.append(ligne)
            ligne=[]; largeur=0
        ligne.append(c); largeur+=c+1
    return lignes+[ligne]
def algo_recursif(i,lmots,L):
    if i==len(lmots): return 0
    return min(cout(i,j-1,lmots,L)+algo_recursif(j,lmots,L) for j in range(i+1,len(lmots)+1))
def progd_bashaut(lmots,L,t=None):
    M=[0]*(len(lmots)+1)
    for i in range(len(lmots)-1,-1,-1):
        M[i],j=min((M[j]+cout(i,j-1,lmots,L),j) for j in range(i+1,len(lmots)+1))
        if t is not None: t[i]=j
    return M[0] if t is None else M[-1]
`]],
 m24:[[23,`
def maximumListe(liste):
    v=max(liste)
    return v,liste.index(v)
def initialiserGlouton(Obs,E,K):
    return maximumListe([E[Obs[0]][i] for i in range(K)])[1]
`]],
 c22:[[1,`
import math
`],[2,`
def représentation_minimale(c):
    virages=[[],['G'],['G','G'],['D']]
    nbg=0
    res=[]
    for e in c:
        if e=='A':
            res.extend(virages[nbg])
            nbg=0
            res.append('A')
        else: nbg=(nbg+(1 if e=='G' else -1))%4
    return res+virages[nbg]
representation_minimale=représentation_minimale
`],[10,`
import numpy as np
def ligne(s,début,fin):
    n=max(1,int(np.ceil(np.max(np.abs(np.subtract(fin,début))))))
    for x,y in np.rint(np.linspace(début,fin,n+1)).astype(int):
        if 0<=x<s.shape[0] and 0<=y<s.shape[1]: s[x,y]=0
def arc(s,début,centre,angle):
    v=np.subtract(début,centre)
    n=max(1,math.ceil(abs(math.radians(angle))*np.linalg.norm(v)))
    for a in np.linspace(0,math.radians(angle),n+1):
        c,t=math.cos(a),math.sin(a)
        x,y=np.rint(centre+np.array([[c,-t],[t,c]])@v).astype(int)
        if 0<=x<s.shape[0] and 0<=y<s.shape[1]: s[x,y]=0
`],[12,`
def signe(x): return 1 if x>0 else -1 if x<0 else 0
def cc(pos,dir,r,alpha): return pos+matrot(dir)@np.array([0.,signe(alpha)*r])
`],[20,`
AMAX,FMAX,VMAX=10,-20,100
def vmax_droite(d,v1,v2):
    return min(VMAX,math.sqrt((2*d*AMAX*(-FMAX)-FMAX*v1**2+AMAX*v2**2)/(AMAX-FMAX)))
`]]
};
// Fallbacks apply only after the question that asks for the function.
const support={
 'x24-8':`def conflit(c,s):
    line=sol_p[i_ligne]
    if c and line[c-1]==1: return c-1
    for j in range(c,c+s):
        if line[j]==0:return j
    if c+s<nc and line[c+s]==1:return c+s
    return nc`,
 'x24-9':`def prochain(c,s):
    while c+s<=nc:
        j=conflit(c,s)
        if j==nc:return c
        c=max(c+1,j+1 if j<c+s else c+1)
    return -1`,
 'x24-10':`def calcul_matrice(M):
    for b in range(1,len(cle_l[i_ligne])):
        s=cle_l[i_ligne][b]
        for c in range(nc):
            if c and M[c-1][b]>=0 and sol_p[i_ligne][c]!=1:M[c][b]=M[c-1][b]
            elif c>s and M[c-s-1][b-1]>=0 and sol_p[i_ligne][c-s]!=1 and 0 not in sol_p[i_ligne][c-s+1:c+1]:M[c][b]=c-s+1
            else:M[c][b]=-1`,
 'x24-12':`def premiere_case(M):
    if not M or not M[-1] or M[-1][-1]<0:return []
    c=len(M)-1; out=[]
    for b in range(len(M[0])-1,-1,-1):
        out.append(M[c][b]); c=out[-1]-2
    return out[::-1]`,
 'x24-13':`def remplissage(liste_pp,liste_dp):
    for i,s in enumerate(cle_l[i_ligne]):
        for j in range(liste_dp[i],liste_pp[i]+s):sol_p[i_ligne][j]=1`,
 'c22-5':`def est_fermé1(c):
    z=0; d=1
    for e in c:
        if e=='A':z+=d
        else:d*=1j if e=='G' else -1j
    return z==0 and d==1`,
 'c22-10':`def matrot(t):
    c,s=math.cos(math.radians(t)),math.sin(math.radians(t))
    return np.array([[c,-s],[s,c]])`,
 'm22-10':'def initialisation(): return [1]*n',
 'm22-11':'def initialisation_anti(): return [(-1)**(j//h+j%h) for j in range(n)]',
 'm22-12':'def repliement(s): return [s[i:i+h] for i in range(0,len(s),h)]',
 'm22-13':`def liste_voisins(i):
    y,x=divmod(i,h)
    return [y*h+(x-1)%h,y*h+(x+1)%h,(i+h)%n,(i-h)%n]`,
 'm22-14':'def energie(s): return -sum(s[i]*s[j] for i in range(len(s)) for j in liste_voisins(i))/2',
 'm22-15':'def test_boltzmann(delta_e,T): return delta_e<=0 or (T>0 and random()<exp(-delta_e/T))',
 'm22-17':`def monte_carlo(s,T,n_tests):
    for _ in range(n_tests):
        i=randrange(len(s))
        if test_boltzmann(calcul_delta_e2(s,i),T):s[i]*=-1`,
 'i24-8':`def deplacer_graines(plateau,case):
    graines,plateau[case]=plateau[case],0
    j=case
    for _ in range(graines):
        j=(j+1)%12
        if j==case:j=(j+1)%12
        plateau[j]+=1
    return j`,
 'i24-9':'def case_ramassable(plateau,case):return 6<=case<12 and plateau[case] in (2,3)',
 'i24-10':`def ramasser_graines(plateau,case):
    if not case_ramassable(plateau,case):return 0
    gain,plateau[case]=plateau[case],0
    return gain+ramasser_graines(plateau,case-1)`,
 'i24-11':`def test_famine(plateau,case):
    p=plateau[:]
    ramasser_graines(p,deplacer_graines(p,case))
    return any(p[6:])`,
 'i24-12':'def test_case(plateau,case):return 0<=case<6 and plateau[case]>0 and test_famine(plateau,case)',
 'i24-13':'def cases_possibles(jeu):return [i for i in range(6) if test_case(jeu["plateau"],i)]',
 'i24-14':'def tour_suivant(jeu):return max(jeu["score"])<25 and jeu["n"]<100 and sum(jeu["plateau"])>3 and bool(cases_possibles(jeu))',
 'i24-15':`def tour_jeu(jeu,case):
    p=jeu["plateau"]
    if not test_case(p,case):return True
    jeu["score"][jeu["n"]%2]+=ramasser_graines(p,deplacer_graines(p,case))
    jeu["n"]+=1
    tourner_plateau(jeu)
    return tour_suivant(jeu)`,
 'i24-16':`def gagnant(jeu):
    a=jeu['n']%2
    jeu['score'][a]+=sum(jeu['plateau'][:6])
    jeu['score'][1-a]+=sum(jeu['plateau'][6:])
    jeu['plateau']=[0]*12
    x,y=jeu['score']
    return 'égalité' if x==y else jeu['joueur1' if x>y else 'joueur2']`,
 'i24-17':`def gain(jeu,case):
    j=copie(jeu); i=j['n']%2
    tour_jeu(j,case)
    return j['score'][i]-jeu['score'][i],j`,
 'x22-5':`def est_simple(g):
    p=liste_des_points(g)
    return all(x not in p[:i] for i,x in enumerate(p))`,
 'x22-7':`def plateaux(v):
    x=y=0;out=[]
    for d in v:
        if d==D:
            if out and out[-1][2]==y:out[-1]=(out[-1][0],x+1,y)
            else:out.append((x,x+1,y))
        x,y=voisin(x,y,d)
    return out`
};
support['x22-6']='def fond(v): return max(liste_des_points(v),key=lambda p:(p[1],-p[0]))';
support['x22-8']=`def decomposition_en_rectangles(v):
    widths=[0]*(2*len(v)+1)
    for x1,x2,y in plateaux(v): widths[y+len(v)]+=x2-x1
    w=0; last=0; out=[]
    for y in range(len(widths)-1,-1,-1):
        if widths[y]:
            if w:out.append((w,last-y))
            w+=widths[y];last=y
    return out+[(w,-1)]`;
support['m22-22']=`def explorer_voisinage(s,i,weiss,num):
    weiss[i]=num
    for j in liste_voisins(i):
        if weiss[j]==-1 and s[j]==s[i]:explorer_voisinage(s,j,weiss,num)`;
support['m22-23']=`def explorer_voisinage_pile(s,i,weiss,num,pile):
    pile.append(i)
    while pile:
        k=pile.pop()
        if weiss[k]==num:continue
        weiss[k]=num
        for j in liste_voisins(k):
            if weiss[j]==-1 and s[k]==s[j]:pile.append(j)`;
function functionContext(id){
 const s=bank.catalog.find(s=>s.questions.some(x=>x.id===id));
 const current=s.questions.find(x=>x.id===id);
 const parts=[id==='x22-4'?bank.pre['x22-3']:bank.pre[id]||''];
 for(const [from,src] of supplied[s.id]||[])if(current.number>=from&&!parts.includes(src))parts.push(src);
 const earlier=s.questions.filter(x=>x.number<current.number).map(x=>({
  number:x.number,answer:x.kind==='python'?data.qs[x.id]?.code||'':'',
  fallback:bank.ref[x.id]||support[x.id]||'',id:x.id
 })).filter(x=>x.answer||x.fallback);
 return {given:parts.join('\n'),earlier,numpy:s.id==='c22'&&current.number>=10};
}
function showFunctions(ctx,result){
 const panel=$('functions');if(!panel)return;
 const defs=text=>Array.from(text.matchAll(/^(?:async )?def\s+([^\s(]+)/gm),m=>m[1]).filter(x=>!x.startsWith('_'));
 const sources=new Map();
 if(result?.origins){
  for(const [fn,src] of Object.entries(result.origins))sources.set(fn,src)
 }else{
  for(const fn of defs(ctx.given))sources.set(fn,'Sujet');
  for(const item of ctx.earlier){
   for(const fn of defs(item.fallback))sources.set(fn,'Référence · Q'+item.number);
   if(item.answer.trim()!==byId(item.id).signature.trim())for(const fn of defs(item.answer))sources.set(fn,'Ta réponse · Q'+item.number)
  }
 }
 const notes=result?.notes||[];
 const groups=new Map();
 for(const [fn,src] of sources){
  if(!groups.has(src))groups.set(src,[]);
  groups.get(src).push(fn)
 }
 panel.hidden=!sources.size&&!notes.length&&!ctx.numpy;
 panel.innerHTML=`<summary>Fonctions disponibles · ${sources.size}${notes.length?' · voir les remarques':''}</summary>
 <p>Tes définitions sont prioritaires. Les fonctions de référence complètent les questions précédentes sans modifier ta progression.</p>
 ${Array.from(groups,([title,names])=>`<div>${esc(title)} <span>${names.map(n=>`<code>${esc(n)}</code>`).join(' ')}</span></div>`).join('')}
 ${ctx.numpy?'<p>NumPy est disponible sous le nom <code>np</code>. Les fonctions de tracé agissent sur la matrice.</p>':''}
 ${q.id.startsWith('c22-')&&q.number>=20?'<p>Le sujet ne donne pas la loi de vitesse <code>vr(r)</code>. Définis-la pour tes essais numériques.</p>':''}
 ${notes.map(n=>`<p>${esc(n)}</p>`).join('')}`;
}
support['x25-6']=`def trouve_complet_rec(T,sauts,bonus,sauts_max,i,j):
    n=len(T)
    if (i,j)==(n-1,n-1) or sauts_max==0:return T[i][j],[]
    moves=list(sauts)+bonus.get((i,j),[])
    best,path=INFINI,[]
    for di,dj in moves:
        if 0<=i+di<n and 0<=j+dj<n:
            score,tail=trouve_complet_rec(T,moves,bonus,sauts_max-1,i+di,j+dj)
            if score<best:best,path=score,[(di,dj)]+tail
    return T[i][j]+best,path
def trouve_complet(T,sauts,bonus,sauts_max):
    return trouve_complet_rec(T,sauts,bonus,sauts_max,0,0)`;
support['x25-14']=`def trouve_dynamique(T,sauts,bonus):
    n=len(T)
    total=2**len(bonus)
    scores=[[[INFINI]*total for _ in range(n)] for _ in range(n)]
    jumps=[[[(0,0,0)]*total for _ in range(n)] for _ in range(n)]
    ordered,ranks=ranger_bonus(bonus)
    for mask in combinaisons_bonus(len(bonus)):
        code=code_bonus(mask)
        scores[-1][-1][code]=T[-1][-1]
        possible=trouver_sauts_possibles(sauts,ordered,mask)
        for i in reversed(range(n)):
            for j in reversed(range(n)):
                if (i,j)==(n-1,n-1):continue
                dest=ajouter_bonus(bonus,ranks,i,j,mask,code)
                for di,dj in list(possible)+bonus.get((i,j),[]):
                    if 0<=i+di<n and 0<=j+dj<n:
                        cost=T[i][j]+scores[i+di][j+dj][dest]
                        if cost<scores[i][j][code]:
                            scores[i][j][code]=cost
                            jumps[i][j][code]=(di,dj,dest)
    return scores,jumps`;
