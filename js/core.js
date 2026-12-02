/* Chasse aux savoirs — outils communs : hasard, nombres à la française, fabrication et correction des questions. */
'use strict';
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const sample=(a,n)=>shuffle([...a]).slice(0,n);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const uniq=a=>[...new Set(a)];
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
const rnd=x=>Math.round(x*1e6)/1e6;
const plural=(n,w,ws)=>`${fmt(n)} ${n>1||n<-1?(ws||w+'s'):w}`;

/* Nombres : virgule décimale, espace des milliers à partir de 1 000, vrai signe moins. */
function fmt(x){if(typeof x==='string')return x;x=rnd(x);const neg=x<0;let[i,d]=String(Math.abs(x)).split('.');
 if(i.length>3)i=i.replace(/\B(?=(\d{3})+(?!\d))/g,' ');return(neg?'−':'')+i+(d?','+d:'')}
/* Fractions : écrites 'n/d' dans les données, affichées en fraction superposée. */
const isFr=v=>typeof v==='string'&&/^-?\d+\/\d+$/.test(v);
function frac(n,d){const g=gcd(n,d);n/=g;d/=g;if(d<0){n=-n;d=-d}return d===1?n:`${n}/${d}`}
function fH(n,d){if(d===undefined){if(!isFr(n))return fmt(n);[n,d]=n.split('/').map(Number)}return `${n<0?'−':''}<span class="fr"><i>${Math.abs(n)}</i><i>${d}</i></span>`}
const valOf=v=>{if(isFr(v)){const[n,d]=v.split('/').map(Number);return n/d}return typeof v==='number'?v:NaN};
const dispV=v=>isFr(v)?fH(v):fmt(v);
function parseNum(s){s=String(s).replace(/[−–]/g,'-').replace(/\s/g,'').replace(',','.');
 let m=s.match(/^(-?\d+)\/(\d+)$/);if(m){const d=+m[2];if(!d)return null;return{v:+m[1]/d,fr:[+m[1],d]}}
 if(!/^-?(\d+\.?\d*|\.\d+)$/.test(s))return null;return{v:+s}}
const roman=n=>{const T=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];let s='';for(const[v,r]of T)while(n>=v){s+=r;n-=v}return s};
const siecle=y=>{const c=Math.ceil(Math.abs(y)/100);return `${roman(c)}${c===1?'er':'e'} siècle${y<0?' av. J.-C.':''}`};
const annee=y=>y<0?`${fmt(-y)} av. J.-C.`:String(y);

/* ---------- Fabrication des questions ----------
 t:'num'   réponse numérique tapée (pavé : chiffres, virgule, moins, barre de fraction) ; a = nombre ou 'n/d'
 t:'txt'   réponse en lettres tapée (clavier AZERTY avec accents) ; acc = autres réponses acceptées
 t:'qcm'   choix parmi 2 à 4 réponses ; a = bonne réponse, wrong = mauvaises
 t:'sel'   toucher des mots dans une phrase ; ok = indices des bons mots
 t:'multi' toucher toutes les bonnes réponses ; ok = indices
 t:'ord'   remettre dans l'ordre ; items dans le bon ordre
 t:'pair'  relier deux colonnes ; pairs = [[gauche, droite], …]
 txt peut contenir □ (case à remplir) ; ex = explication affichée après la réponse. */
const qNum=(txt,a,alt,ex,o)=>Object.assign({t:'num',txt,a,alt:alt||[],ex},o);
const qTxt=(txt,a,alt,ex,o)=>Object.assign({t:'txt',txt,a,alt:alt||[],ex},o);
const qCh=(txt,a,wrong,ex,o)=>Object.assign({t:'qcm',txt,a,wrong,ex},o);
const qSel=(txt,words,ok,ex,o)=>Object.assign({t:'sel',txt,words,ok,ex},o);
const qMulti=(txt,items,ok,ex,o)=>Object.assign({t:'multi',txt,items,ok,ex},o);
const qOrd=(txt,items,ex,o)=>Object.assign({t:'ord',txt,items,ex},o);
const qPair=(txt,pairs,ex,o)=>Object.assign({t:'pair',txt,pairs,ex},o);
const qVF=(txt,vrai,ex,o)=>qCh(txt,vrai?'Vrai':'Faux',[vrai?'Faux':'Vrai'],ex,Object.assign({order:['Vrai','Faux']},o));
const qON=(txt,oui,ex,o)=>qCh(txt,oui?'Oui':'Non',[oui?'Non':'Oui'],ex,Object.assign({order:['Oui','Non']},o));

/* Prépare la question pour l'affichage. mode : 'qcm' ou 'saisie' (pour num et txt). */
function finalize(q,mode){
 if((q.t==='num'||q.t==='txt')&&mode==='qcm'&&!q.noQcm){
  const isN=q.t==='num',key=v=>isN?String(rnd(valOf(v))):String(v),seen=new Set([key(q.a)]);const w=[];
  for(const v of q.alt){if(v===undefined||v===null||v==='')continue;if(isN&&!isFinite(valOf(v)))continue;if(isN&&q.pos&&valOf(v)<0)continue;const k=key(v);if(seen.has(k))continue;if(!isN&&(q.acc||[]).includes(v))continue;seen.add(k);w.push(v);if(w.length>=3)break}
  if(isN){let k=1;while(w.length<3&&k<40){const c=rnd(valOf(q.a)+(k%2?1:-1)*Math.ceil(k/2)*(Number.isInteger(valOf(q.a))?1:.1));k++;if(q.pos&&c<0)continue;if(!seen.has(String(c))){seen.add(String(c));w.push(c)}}}
  const disp=isN?dispV:(s=>esc(s));
  const ch=shuffle([q.a,...w]);q.ch=ch.map(disp);q.ai=ch.indexOf(q.a);q.from=q.t;q.t='qcm';return q}
 if(q.t==='qcm'){const w=uniq(q.wrong.map(String)).filter(x=>x!==String(q.a)).slice(0,q.max?q.max-1:3);let ch;
  if(q.order)ch=q.order.filter(x=>x===String(q.a)||w.includes(x));else ch=shuffle([String(q.a),...w]);
  q.ch=q.html?ch:ch.map(esc);q.ai=ch.indexOf(String(q.a));return q}
 if(q.t==='ord'){q.mix=shuffle(q.items.map((_,i)=>i));if(q.mix.every((v,i)=>v===i))q.mix.reverse();return q}
 if(q.t==='multi'){const idx=shuffle(q.items.map((_,i)=>i));q.items=idx.map(i=>q.items[i]);q.ok=idx.map((i,k)=>q.ok.includes(i)?k:-1).filter(k=>k>=0);return q}
 if(q.t==='pair'){q.right=shuffle(q.pairs.map((_,i)=>i));return q}
 return q}

/* Correction. v = réponse de l'élève (texte, indice, ou liste d'indices selon le type). */
const normTxt=s=>String(s).toLowerCase().replace(/[’`´]/g,"'").replace(/\s+/g,' ').replace(/\s*'\s*/g,"'").replace(/^\s+|\s+$|[.!]$/g,'').trim();
function check(q,v){
 if(q.t==='qcm')return +v===q.ai;
 if(q.t==='num'){const p=parseNum(v);if(!p)return false;const a=valOf(q.a);
  if(Math.abs(p.v-a)>1e-9*Math.max(1,Math.abs(a)))return false;
  if(q.irr&&isFr(q.a))return !!p.fr&&gcd(p.fr[0],p.fr[1])===1;
  return true}
 if(q.t==='txt'){const u=normTxt(v);return[q.a,...(q.acc||[])].some(x=>normTxt(x)===u)}
 if(q.t==='sel'||q.t==='multi'){const a=[...v].sort((x,y)=>x-y).join(),b=[...q.ok].sort((x,y)=>x-y).join();return a===b}
 if(q.t==='ord')return v.length===q.items.length&&v.every((x,i)=>x===i);
 if(q.t==='pair')return q.pairs.every((_,i)=>v[i]===i);
 return false}
/* Texte de la bonne réponse, pour l'affichage après une erreur. */
function answerText(q){
 if(q.t==='qcm')return q.ch[q.ai];
 if(q.t==='num')return dispV(q.a)+(q.unit?(q.unit==='°'?'':' ')+q.unit:'');
 if(q.t==='txt')return esc(q.a);
 if(q.t==='sel')return q.ok.map(i=>esc(q.words[i])).join(', ');
 if(q.t==='multi')return q.ok.map(i=>q.items[i]).join(', ');
 if(q.t==='ord')return q.items.join(' → ');
 if(q.t==='pair')return q.pairs.map(p=>`${p[0]} ↔ ${p[1]}`).join(' ; ');
 return ''}

/* ---------- Compétences ----------
 m : matière ; cl : classe (6 = sixième, 5 = cinquième) ; f(d) : fabrique une question, d = difficulté 1 à 3. */
const SKILLS=[],SK={};
function addSkill(m,id,nom,cl,f,o){const s=Object.assign({m,id,nom,cl,f},o);SKILLS.push(s);SK[id]=s;return s}
const MATS={
 maths:{nom:'Mathématiques',court:'Maths',ic:'🧮',col:'#3b82f6',cold:'#1d4ed8'},
 fr:{nom:'Français',court:'Français',ic:'📖',col:'#ef4444',cold:'#b91c1c'},
 sci:{nom:'Sciences',court:'Sciences',ic:'🔬',col:'#10b981',cold:'#047857'},
 hg:{nom:'Histoire-géo et EMC',court:'Histoire-géo',ic:'🌍',col:'#f59e0b',cold:'#b45309'}};

/* Lots de cartes : répartit une liste en lots (taille donnée par caps), en mélangeant les familles
   et en étalant légendaires puis rares puis communes. Écrit le numéro de lot dans p.g (à partir de first). */
function dealLots(list,caps,key,first=1){const o={L:0,R:1,C:2},n=caps.map(()=>0);
 [...list].sort((a,b)=>o[a.r]-o[b.r]||key(a).localeCompare(key(b),'fr')||a.n.localeCompare(b.n,'fr')).forEach(p=>{let k=0;
  for(let i=1;i<caps.length;i++)if(n[i]/caps[i]<n[k]/caps[k])k=i;n[k]++;p.g=first+k})}
const lotNames=N=>Array.from({length:N},(_,i)=>({nom:`Lot ${i+1}`,court:`Lot ${i+1}`}));

/* Contexte des petits problèmes, selon le thème choisi à l'accueil. */
let THEME='pokemon';
const PRENOMS=[['Léa','f'],['Hugo','m'],['Inès','f'],['Nathan','m'],['Jade','f'],['Lucas','m'],['Chloé','f'],['Adam','m'],['Manon','f'],['Théo','m'],['Zoé','f'],['Rayan','m'],['Lina','f'],['Noah','m'],['Emma','f'],['Gabriel','m'],['Sarah','f'],['Yanis','m'],['Louise','f'],['Malo','m'],['Camille','f'],['Sacha','m']];
function who(){if(THEME==='pokemon'&&typeof PKLIST!=='undefined'){const p=pick(PKLIST.slice(0,151));return{n:p.n,g:'m'}}const[n,g]=pick(PRENOMS);return{n,g}}
const CTXOBJ={pokemon:[['baie','baies','f'],['Poké Ball','Poké Balls','f'],['potion','potions','f'],['badge','badges','m']],
 sport:[['ballon','ballons','m'],['maillot','maillots','m'],['médaille','médailles','f'],['gourde','gourdes','f']],
 animaux:[['graine','graines','f'],['poisson','poissons','m'],['carotte','carottes','f'],['pomme','pommes','f']],
 fiction:[['bouclier','boucliers','m'],['potion','potions','f'],['cristal','cristaux','m'],['étoile','étoiles','f']]};
const thing=()=>pick(CTXOBJ[THEME]||CTXOBJ.pokemon);
const il=p=>p.g==='f'?'elle':'il';
const de=n=>(/^[aeiouyéèêâîôûh]/i.test(n)?"d'":'de ')+n;

/* Contrôle d'une question (utilisé par les tests). Renvoie '' si tout va bien. */
function validate(q){
 if(!q||!q.t)return 'pas de type';if(!q.txt||/undefined|NaN|null/.test(q.txt))return 'énoncé : '+q.txt;
 if(q.ex===undefined||/undefined|NaN/.test(q.ex))return 'explication : '+q.ex;
 if(q.t==='num'){if(!isFinite(valOf(q.a)))return 'réponse : '+q.a;if(q.alt.some(v=>!isFinite(valOf(v))))return 'leurres : '+q.alt}
 if(q.t==='txt'&&(!q.a||/undefined/.test(q.a)))return 'réponse : '+q.a;
 if(q.t==='qcm'){if(q.a===undefined||String(q.a)===''||/undefined|NaN/.test(String(q.a)))return 'réponse : '+q.a;const w=uniq(q.wrong.map(String)).filter(x=>x!==String(q.a));if(w.length<1)return 'pas de leurre';if(q.wrong.some(x=>x===undefined||/undefined|NaN/.test(String(x))))return 'leurre vide : '+q.wrong}
 if(q.t==='sel'){if(!q.ok.length)return 'rien à sélectionner';if(q.ok.some(i=>i<0||i>=q.words.length))return 'indice'}
 if(q.t==='multi'){if(!q.ok.length)return 'aucune bonne réponse';if(q.items.length<3)return 'trop peu de choix';if(uniq(q.items).length!==q.items.length)return 'choix en double : '+q.items}
 if(q.t==='ord'){if(q.items.length<3)return 'trop court';if(uniq(q.items).length!==q.items.length)return 'doublon : '+q.items}
 if(q.t==='pair'){if(q.pairs.length<3)return 'trop peu de paires';if(uniq(q.pairs.map(p=>p[0])).length!==q.pairs.length||uniq(q.pairs.map(p=>p[1])).length!==q.pairs.length)return 'paires en double : '+JSON.stringify(q.pairs)}
 return ''}
