/* Français — 6e et 5e : conjugaison, grammaire (phrases fabriquées au hasard), orthographe, vocabulaire, culture littéraire. */
'use strict';
(()=>{
const S=(id,nom,cl,f,o)=>addSkill('fr',id,nom,cl,f,o);
const q=s=>`« ${s} »`;
const au=t=>/^[aeiouéiy]/.test(t)?"à l'":'au ';
const quePr=r=>/^(il|elle|ils|elles|on) /.test(r)?"il faut qu'"+r:'il faut que '+r;

/* ===================== Conjugaison ===================== */
const FREQ=['être','avoir','aller','faire','chanter','jouer','parler','regarder','aimer','finir','choisir','dire','prendre','venir','voir','pouvoir','vouloir','partir'];
const VERB3=Object.keys(VERBES).filter(v=>groupe(v)===3);
function verbPool(d){if(d===1)return FREQ;if(d===2)return[...FREQ,...Object.keys(V1).filter(v=>!VERBES[v].c).slice(0,40),...Object.keys(V2),...VERB3];return Object.keys(VERBES)}
function pickPers(t,cl){if(t==='impe')return pick([1,3,4]);if(t==='ps'&&cl===6)return pick([2,5]);return R(0,5)}
function conjQ(temps,cl,d,mode){let inf,t,p,c,g;
 for(let k=0;k<50;k++){inf=pick(verbPool(d));t=pick(temps);p=pickPers(t,cl);g=Math.random()<.5?'f':'m';c=conj(inf,t,p,g);if(c)break}
 const sj=t==='impe'?'':sujet(p,c.f,g),tn=TEMPS[t];
 const ex=`${cap(inf)} (${groupe(inf)===1?'1er':groupe(inf)+'e'} groupe) ${au(tn)}${tn} : ${t==='subj'?quePr(sj+c.f):sj+c.f}.${t==='pc'||t==='pqp'?(auxEtre(inf)?` Avec l'auxiliaire être, le participe passé s'accorde avec le sujet.`:` Auxiliaire avoir + participe passé.`):''}`;
 const txt=t==='impe'?`Conjugue ${q(inf)} à l'${tn}, ${['','2e personne du singulier','','1re personne du pluriel','2e personne du pluriel'][p]} : □`:`Conjugue ${q(inf)} ${au(tn)}${tn} : ${t==='subj'?quePr(sj+'□'):sj+'□'}`;
 return qTxt(txt,c.f,conjLeurres(inf,t,p,g),ex,{acc:c.acc,kb:1})}
S('f_conj1','Conjuguer : présent, imparfait, futur',6,d=>conjQ(['pres','imp','fut'],6,d));
S('f_conj2','Conjuguer : passé composé, conditionnel, impératif',6,d=>conjQ(['pc','cond','impe'],6,d));
S('f_conjps','Conjuguer : passé simple',6,d=>conjQ(['ps'],6,d));
S('f_conjps5','Conjuguer : passé simple à toutes les personnes',5,d=>conjQ(['ps'],5,d));
S('f_conj5','Conjuguer : plus-que-parfait et subjonctif présent',5,d=>conjQ(['pqp','subj'],5,d));
S('f_temps','Reconnaître le temps d\'un verbe',6,d=>{
 const T=d===1?['pres','imp','fut','pc']:d===2?['pres','imp','fut','ps','pc','cond']:['pres','imp','fut','ps','pc','pqp','cond','subj'];
 let inf,t,p,c,g='m';for(let k=0;k<50;k++){inf=pick(verbPool(d));t=pick(T);p=t==='ps'?pick([2,5]):R(0,5);c=conj(inf,t,p,g);if(c&&!(t==='subj'&&inf==='être'&&p<2))break}
 const ok=TEMPS[t],form=t==='subj'?quePr(sujet(p,c.f,g)+c.f):sujet(p,c.f,g)+c.f;
 return qCh(`À quel temps est conjugué ${q(form)} ?`,ok,T.filter(x=>x!==t).map(x=>TEMPS[x]),`${q(form)} : verbe ${inf}, ${ok}.`)});
S('f_inf','Infinitif et groupe du verbe',6,d=>{
 let inf,t,p,c;for(let k=0;k<50;k++){inf=pick(verbPool(d+1>3?3:d+1));t=pick(['pres','imp','fut','ps']);p=t==='ps'?pick([2,5]):R(0,5);c=conj(inf,t,p);if(c&&c.f!==inf)break}
 if(Math.random()<.5){const form=sujet(p,c.f,'m')+c.f,w=shuffle(Object.keys(VERBES).filter(v=>v!==inf&&v[0]===inf[0])).slice(0,2);
  const fake=inf.endsWith('er')?inf.replace(/er$/,'ir'):inf.endsWith('ir')?inf.replace(/ir$/,'er'):inf.replace(/re$/,'er'),fake2=inf.endsWith('re')?inf.replace(/re$/,'ir'):inf.endsWith('ir')?inf.replace(/ir$/,'re'):inf.replace(/er$/,'re');
  return qCh(`Quel est l'infinitif du verbe dans ${q(form)} ?`,inf,[fake,fake2,...w],`${q(form)} est une forme du verbe ${q(inf)}.`)}
 const g=groupe(inf),lab=['1er groupe','2e groupe','3e groupe'];
 return qCh(`À quel groupe appartient le verbe ${q(inf)} ?`,lab[g-1],lab.filter((_,i)=>i!==g-1),g===1?`Les verbes en -er sont du 1er groupe (sauf aller, qui est du 3e).`:g===2?`2e groupe : verbes en -ir qui font -issons avec nous (nous ${conj(inf,'pres',3).f}).`:`3e groupe : tous les autres${inf==='aller'?', dont aller':''}${inf.endsWith('ir')?` (nous ${conj(inf,'pres',3).f}, sans -iss-)`:''}.`,{order:lab})});

/* ===================== Fabrique de phrases ===================== */
// Noms : [mot, genre, pluriel]. Tous commencent par une consonne (pas d'élision).
const NA=[['chat','m'],['chien','m'],['loup','m'],['renard','m'],['chevalier','m'],['marin','m'],['fermier','m'],['garçon','m'],['roi','m'],['géant','m'],['dragon','m'],['cheval','m','chevaux'],['lapin','m'],['voisin','m'],['pêcheur','m'],['berger','m'],['magicien','m'],['pirate','m'],['cuisinier','m'],['singe','m'],['tigre','m'],['dauphin','m'],['fille','f'],['princesse','f'],['reine','f'],['sorcière','f'],['jument','f'],['fermière','f'],['voisine','f'],['souris','f','souris'],['chouette','f'],['tortue','f'],['louve','f'],['cavalière','f'],['lionne','f'],['magicienne','f'],['baleine','f'],['grenouille','f']];
const NO=[['livre','m'],['gâteau','m','gâteaux'],['ballon','m'],['trésor','m'],['bateau','m','bateaux'],['panier','m'],['fromage','m'],['chapeau','m','chapeaux'],['vélo','m'],['dessin','m'],['sac','m'],['coffre','m'],['pomme','f'],['lettre','f'],['carte','f'],['clé','f'],['lanterne','f'],['couronne','f'],['potion','f'],['bague','f'],['flûte','f'],['plume','f'],['boussole','f'],['photo','f']];
const ADJ=[['petit','a'],['grand','a'],['gros|grosse|gros|grosses','a'],['joli','a'],['jeune|jeune|jeunes|jeunes','a'],['vieux|vieille|vieux|vieilles','a'],['beau|belle|beaux|belles','a'],['noir','p'],['blanc|blanche|blancs|blanches','p'],['rouge|rouge|rouges|rouges','p'],['vert','p'],['bleu','p'],['rapide|rapide|rapides|rapides','p'],['courageux|courageuse|courageux|courageuses','p','h'],['curieux|curieuse|curieux|curieuses','p','h'],['gentil|gentille|gentils|gentilles','p','h'],['sauvage|sauvage|sauvages|sauvages','p'],['magique|magique|magiques|magiques','p'],['mystérieux|mystérieuse|mystérieux|mystérieuses','p'],['ancien|ancienne|anciens|anciennes','p'],['doré','p'],['brillant','p'],['malin|maligne|malins|malignes','p','h'],['timide|timide|timides|timides','p','h'],['joyeux|joyeuse|joyeux|joyeuses','p','h']];
const adjF=(a,g,pl)=>{const f=a[0].includes('|')?a[0].split('|'):[a[0],a[0]+'e',a[0]+'s',a[0]+'es'];return f[(g==='f'?1:0)+(pl?2:0)]};
const nPl=n=>n[2]||n[0]+'s';
const DET={def:{m:'le',f:'la',p:'les'},ind:{m:'un',f:'une',p:'des'},pos:{m:pick=>pick(['mon','ton','son','notre','votre','leur']),f:pick=>pick(['ma','ta','sa','notre','votre','leur']),p:pick=>pick(['mes','tes','ses','nos','vos','leurs'])},dem:{m:'ce',f:'cette',p:'ces'}};
const det=(g,pl,kind)=>{const k=kind||pick(['def','def','ind','pos','dem']),v=DET[k][pl?'p':g];return typeof v==='function'?v(pick):v};
const ATT=['rapide','courageux|courageuse|courageux|courageuses','curieux|curieuse|curieux|curieuses','gentil|gentille|gentils|gentilles','timide|timide|timides|timides','joyeux|joyeuse|joyeux|joyeuses','fatigué','content','calme|calme|calmes|calmes','malin|maligne|malins|malignes'];
const VT=['regarder','chercher','trouver','cacher','dessiner','choisir','voir','découvrir','apporter','porter','prendre','ranger','admirer','garder','observer','attraper'];
const VI=['dormir','courir','nager','chanter','danser','rire','marcher','sauter','jouer','travailler','grandir','rêver'];
const VC=['parler','penser','obéir','répondre'];
const VA=['être','devenir','rester','sembler'];
const LIEU=[['dans','le','jardin'],['dans','la','forêt'],['sur','la','colline'],['dans','la','cour'],['sous','le','pont'],['dans','le','château'],['sur','la','plage'],['dans','la','cuisine'],['devant','la','maison'],['derrière','le','mur'],['vers','la','rivière']];
const TPS=[['chaque','matin'],['chaque','soir'],['le','dimanche'],['pendant','la','nuit'],['ce','matin']];
const MAN=[['avec','soin'],['en','silence'],['avec','courage'],['sans','bruit'],['avec','patience']];
const ADV=['souvent','toujours','vite','lentement','rarement','doucement','encore','parfois'];
const tk=(w,c,f)=>({w,c,f});
/* Groupe nominal : déterminant (+ adjectif) + nom (+ adjectif). */
function GN(list,f,o={}){const n=pick(list),pl=o.pl!==undefined?o.pl:Math.random()<.35,g=n[1],k=o.det||pick(['def','def','ind','pos','dem']);const T=[];
 let d=det(g,pl,k);T.push(tk(d,'det',f));const useAdj=o.adj!==undefined?o.adj:Math.random()<.55;
 let a=null;const AL=ADJ.filter(x=>list!==NO||!x[2]);if(useAdj){a=pick(AL);if(a[1]==='a'&&k==='ind'&&pl)a=pick(AL.filter(x=>x[1]==='p'))}
 if(a&&a[1]==='a')T.push(tk(adjF(a,g,pl),'adj',f,1));T.push(tk(pl?nPl(n):n[0],'nom',f));if(a&&a[1]==='p')T.push(tk(adjF(a,g,pl),'adj',f,1));
 T.forEach(t=>{if(t.c==='adj')t.ep=1});return{T,g,pl,n}}
function CC(){const r=Math.random();if(r<.5){const l=pick(LIEU);return{T:l.map((w,i)=>tk(w,i===0?'prep':i===l.length-1?'nom':'det','L')),k:'L'}}
 if(r<.8){const t=pick(TPS);return{T:t.map((w,i)=>tk(w,t.length===3&&i===0?'prep':i===t.length-1?'nom':'det','T')),k:'T'}}
 const m=pick(MAN);return{T:m.map((w,i)=>tk(w,i===0?'prep':'nom','M')),k:'M'}}
/* Une proposition : sujet + verbe (+ complément). type : 'T' transitif, 'I' intransitif, 'C' COI, 'A' attribut. */
function clause(type,o={}){type=type||pick(['T','T','I','C','A']);const T=[];let g,pl;
 const pr=Math.random();
 if(o.pron||pr<.12){pl=Math.random()<.4;g=Math.random()<.5?'f':'m';T.push(tk(pl?(g==='f'?'elles':'ils'):(g==='f'?'elle':'il'),'pron','S'))}
 else if(pr<.25&&!o.noPr){const p=who();g=p.g;pl=false;T.push(tk(p.n,'nompr','S'))}
 else{const s=GN(NA,'S',{pl:o.pl});g=s.g;pl=s.pl;T.push(...s.T)}
 const per=pl?5:2;
 const vb=type==='T'?pick(VT):type==='I'?pick(VI):type==='C'?pick(VC):pick(VA),form=conj(vb,'pres',per).f;
 T.push(tk(form,'verbe','V'));T[T.length-1].inf=vb;
 if(o.adv||(Math.random()<.2&&type!=='A'))T.push(tk(pick(ADV),'adv','D'));
 if(type==='T')T.push(...GN(NO,'O').T);
 else if(type==='C'){const n=pick(NA),cpl=Math.random()<.35,d0=cpl?pick(['ses','leurs','mes','nos']):n[1]==='f'?pick(['la','sa','leur','ma']):pick(['son','leur','mon','notre']);T.push(tk('à','prep','I'),tk(d0,'det','I'),tk(cpl?nPl(n):n[0],'nom','I'))}
 else if(type==='A'){const a=pick(ATT);T.push(tk(adjF([a],g,pl),'adj','A'))}
 if(o.cc||Math.random()<.45){const c=CC();T.push(...c.T)}
 return{T,type,g,pl,verb:vb}}
function phrase(o={}){const c=clause(o.type,o);let T=c.T;if(o.two||(!o.one&&Math.random()<.25)){const c2=clause(null,{noPr:true});T=[...T,tk(pick(['et','mais']),'conj','K'),...c2.T]}
 T[0]={...T[0],w:cap(T[0].w)};return{T:[...T,tk('.','pt','')],c}}
const words=T=>T.map(t=>t.w);
const sent=T=>T.map(t=>t.w).join(' ').replace(/ ([.,!?])/g,'$1').replace(/ \./,'.');
const CLS={nom:'nom commun',nompr:'nom propre',det:'déterminant',adj:'adjectif',verbe:'verbe',adv:'adverbe',prep:'préposition',pron:'pronom personnel',conj:'conjonction de coordination'};
const PLUR={nom:'les noms communs',det:'les déterminants',adj:'les adjectifs',verbe:'les verbes conjugués',prep:'les prépositions',adv:'les adverbes'};
const AIDE={nom:'Un nom commun désigne une personne, un animal ou une chose ; on peut mettre un déterminant devant.',det:'Le déterminant se place devant le nom : le, la, un, une, des, mon, ce, cette…',adj:'L\'adjectif qualificatif donne une précision sur le nom et s\'accorde avec lui.',verbe:'Le verbe conjugué change avec le temps : on peut le mettre au passé ou au futur.',prep:'La préposition est un petit mot invariable qui introduit un complément : dans, sur, sous, avec, à, vers…',adv:'L\'adverbe est invariable et précise souvent le verbe : vite, souvent, toujours…'};
S('f_nature','Classes de mots (nature)',6,d=>{
 if(d===1||Math.random()<.55){const cls=pick(d===1?['nom','verbe','adj','det']:['nom','verbe','adj','det','prep','adv']);let P;for(let k=0;k<40;k++){P=phrase(cls==='adv'?{adv:true}:{});if(P.T.some(t=>t.c===cls))break}
  if(!P.T.some(t=>t.c===cls))P=phrase({adv:true,cc:true});
  const ok=P.T.map((t,i)=>t.c===cls?i:-1).filter(i=>i>=0);return qSel(`Touche ${PLUR[cls]} de la phrase.`,words(P.T),ok,AIDE[cls])}
 const P=phrase({cc:true}),cand=P.T.map((t,i)=>i).filter(i=>CLS[P.T[i].c]),i=pick(cand),t=P.T[i];
 const un=/^(préposition|conjonction)/.test(CLS[t.c])?'une':'un';
 return qCh(`Dans la phrase ${q(sent(P.T))}, quelle est la classe du mot ${q(t.w)} ?`,CLS[t.c],sample(Object.values(CLS).filter(x=>x!==CLS[t.c]&&!(t.c==='nom'&&x==='nom propre')),3),`${q(t.w)} est ${un} ${CLS[t.c]}.${AIDE[t.c]?' '+AIDE[t.c]:''}`)});
const FN={S:'sujet',O:'complément d\'objet direct (COD)',I:'complément d\'objet indirect (COI)',A:'attribut du sujet',L:'complément circonstanciel',T:'complément circonstanciel',M:'complément circonstanciel'};
const FN5={L:'complément circonstanciel de lieu',T:'complément circonstanciel de temps',M:'complément circonstanciel de manière'};
const FAIDE={S:'Le sujet fait l\'action ou est ce dont on parle ; on le trouve avec « C\'est… qui ».',O:'Le COD se rattache au verbe sans préposition : il répond à « quoi ? » ou « qui ? » après le verbe.',I:'Le COI se rattache au verbe par une préposition (à, de) : il répond à « à qui ? », « à quoi ? ».',A:'L\'attribut du sujet suit un verbe d\'état (être, devenir, rester, sembler, paraître) et donne une qualité au sujet.',L:'Le complément circonstanciel peut être déplacé ou supprimé : il indique le lieu, le temps, la manière…',T:'Le complément circonstanciel peut être déplacé ou supprimé : il indique le lieu, le temps, la manière…',M:'Le complément circonstanciel peut être déplacé ou supprimé : il indique le lieu, le temps, la manière…'};
function grpTxt(T,f){return T.filter(t=>t.f===f).map(t=>t.w).join(' ')}
S('f_fonction','Fonctions dans la phrase',6,d=>{
 const ty=pick(['T','T','C','A','I']),P=phrase({type:ty,one:true,cc:d>1}),fs=uniq(P.T.map(t=>t.f).filter(f=>FN[f]));
 const f=d===1?pick(fs.filter(x=>x==='S'||x==='O'||x==='A')||fs):pick(fs);const F=f||'S';
 if(Math.random()<.4){const ok=P.T.map((t,i)=>t.f===F?i:-1).filter(i=>i>=0);return qSel(`Touche le ${FN[F]==='sujet'?'sujet du verbe':FN[F].replace(/ \(.*\)/,'')} dans la phrase.`.replace('le complément circonstanciel','le complément circonstanciel').replace('le attribut','l\'attribut'),words(P.T),ok,`${q(grpTxt(P.T,F))} : ${FN[F]}. ${FAIDE[F]}`)}
 const opts=['sujet','complément d\'objet direct (COD)','complément d\'objet indirect (COI)','attribut du sujet','complément circonstanciel'];
 return qCh(`Dans ${q(sent(P.T))}, quelle est la fonction de ${q(grpTxt(P.T,F))} ?`,FN[F],opts.filter(x=>x!==FN[F]),FAIDE[F])});
S('f_cc5','Compléments circonstanciels (lieu, temps, manière)',5,d=>{
 let P;for(let k=0;k<30;k++){P=phrase({one:true,cc:true});if(P.T.some(t=>'LTM'.includes(t.f)&&t.c!=='adv'))break}
 const f=P.T.find(t=>'LTM'.includes(t.f)&&t.c!=='adv').f;
 return qCh(`Dans ${q(sent(P.T))}, ${q(grpTxt(P.T,f).replace(/^(souvent|toujours|vite|lentement|rarement|doucement|encore|parfois) /,''))} est un :`,FN5[f],Object.values(FN5).filter(x=>x!==FN5[f]).concat(['complément d\'objet direct (COD)']),`Lieu : où ? Temps : quand ? Manière : comment ?`)});
S('f_accadj','Accord de l\'adjectif',6,d=>{
 const n=pick(NA.concat(NO)),pl=Math.random()<.6,a=pick(NO.includes(n)?ADJ.filter(x=>!x[2]):ADJ.concat(ATT.map(x=>[x,'p']))),g=n[1],k=pl?pick(['def','ind']):pick(['def','ind','dem']);
 const dt=det(g,pl,k),ok=adjF(a,g,pl),forms=uniq([0,1,2,3].map(i=>adjF(a,i%2?'f':'m',i>1))),base=adjF(a,'m',false);
 const txt=`Accorde l'adjectif ${q(base)} : ${dt} ${pl?nPl(n):n[0]} □`;
 const w=forms.filter(x=>x!==ok);if(w.length<1)w.push(ok+'s');
 return qTxt(txt,ok,w,`Le nom ${q((pl?nPl(n):n[0]))} est ${g==='f'?'féminin':'masculin'} ${pl?'pluriel':'singulier'} : l'adjectif s'écrit ${q(ok)}.`,{kb:1})});
S('f_accsv','Accord sujet-verbe',6,d=>{
 const sPl=Math.random()<.5,n=pick(NA),dt=det(n[1],sPl,'def'),cpl=!sPl,c=pick(NA.filter(x=>x!==n)),cmp=d>1&&Math.random()<.7?` ${cpl?'des':'du'} ${cpl?nPl(c):c[0]}`.replace(' du ',c[1]==='f'?' de la ':' du '):'';
 const v=pick(VI.concat(['plonger','manger','arriver','grandir','appeler','crier','avancer'])),t=d===3?pick(['pres','imp','fut']):'pres',p=sPl?5:2,ok=conj(v,t,p).f;
 const tail=v==='crier'?' fort':v==='manger'?' vite':v==='appeler'?' sa mère':pick([' dans le jardin',' chaque matin',' sans bruit','']);
 return qTxt(`${cap(dt)} ${sPl?nPl(n):n[0]}${cmp} □${tail}. (${v}, ${TEMPS[t]})`,ok,conjLeurres(v,t,p,'m'),`Le sujet est ${q(dt+' '+(sPl?nPl(n):n[0])+cmp)}, dont le noyau ${q(sPl?nPl(n):n[0])} est au ${sPl?'pluriel':'singulier'} : le verbe s'écrit ${q(ok)}.${cmp?' Attention au complément du nom, qui ne commande pas l\'accord.':''}`,{kb:1})});
S('f_pp','Accord du participe passé',5,d=>{
 const ae=Math.random()<.6,pool=ae?['arriver','entrer','tomber','aller','venir','partir','sortir','descendre','revenir','rester']:['manger','chanter','regarder','finir','prendre','dessiner','choisir','voir','écrire','ouvrir'];
 const v=pick(pool),g=Math.random()<.5?'f':'m',pl=Math.random()<.6,n=pick(NA.filter(x=>x[1]===g)),dt=det(g,pl,'def'),p=pl?5:2,c=conj(v,'pc',p,g);
 const pp=base(v).pp,ok=ae?pp+(g==='f'?'e':'')+(pl?'s':''):pp,forms=uniq([pp,pp+'e',pp+'s',pp+'es',pp.replace(/é$/,'er')]).filter(x=>x!==ok);
 const obj=ae?pick([' hier',' ce matin',' très tôt','']):pick([' la soupe',' une chanson',' le paysage','']);
 const aux=c.f.split(' ')[0];
 return qTxt(`${cap(dt)} ${pl?nPl(n):n[0]} ${aux} □${v==='manger'?' le gâteau':v==='chanter'?' une chanson':v==='écrire'?' une lettre':v==='ouvrir'?' la porte':ae?obj:''}. (${v})`,ok,forms,ae?`Avec l'auxiliaire être, le participe passé s'accorde avec le sujet ${q(dt+' '+(pl?nPl(n):n[0]))} (${g==='f'?'féminin':'masculin'} ${pl?'pluriel':'singulier'}) : ${ok}.`:`Avec l'auxiliaire avoir, le participe passé ne s'accorde pas avec le sujet : ${ok}.`,{kb:1})});
S('f_phrase','Types et formes de phrases',6,d=>{
 const t=d===1?R(0,1):R(0,3);
 if(t<=1){const P=phrase({one:true,noPr:true});const base=sent(P.T).replace(/\.$/,''),k=R(0,3);let s,ok;
  if(k===0){s=base+'.';ok='déclarative'}else if(k===1){s='Est-ce que '+base.charAt(0).toLowerCase()+base.slice(1)+' ?';ok='interrogative'}else if(k===2){s=base+' !';ok='exclamative'}
  else{const v=pick(VT),f=conj(v,'impe',pick([1,4])).f;s=cap(f)+' '+sent(GN(NO,'O').T)+(Math.random()<.5?' '+sent(CC().T):'')+'.';ok='impérative'}
  return qCh(`Quel est le type de cette phrase ? ${q(s)}`,ok,['déclarative','interrogative','exclamative','impérative'].filter(x=>x!==ok),`Déclarative : elle donne une information (.). Interrogative : elle pose une question (?). Exclamative : elle exprime une émotion (!). Impérative : elle donne un ordre ou un conseil, sans sujet exprimé.`,{order:['déclarative','interrogative','exclamative','impérative']})}
 if(t===2){const P=phrase({one:true,type:pick(['T','I','A'])}),neg=Math.random()<.5;let T=P.T.map(x=>({...x}));
  if(neg){const i=T.findIndex(x=>x.c==='verbe'),v=T[i].w,ne=/^[aeiouyéèêh]/i.test(v)?"n'":'ne ';T[i]={...T[i],w:ne+v+' '+pick(['pas','jamais','plus'])}}
  const s=sent(T).replace("n' ","n'");return qCh(`Cette phrase est-elle à la forme affirmative ou négative ? ${q(s)}`,neg?'négative':'affirmative',[neg?'affirmative':'négative'],`La forme négative utilise deux mots : ne… pas, ne… jamais, ne… plus.`,{order:['affirmative','négative']})}
 const two=Math.random()<.5,P=phrase(two?{two:true}:{one:true}),nv=P.T.filter(x=>x.c==='verbe').length;
 return qCh(`Cette phrase est-elle simple ou complexe ? ${q(sent(P.T))}`,nv>1?'complexe':'simple',[nv>1?'simple':'complexe'],`Une phrase simple a un seul verbe conjugué ; une phrase complexe en a plusieurs. Ici : ${nv} verbe${nv>1?'s':''} conjugué${nv>1?'s':''} (${P.T.filter(x=>x.c==='verbe').map(x=>x.w).join(', ')}).`,{order:['simple','complexe']})});

/* ===================== Orthographe : homophones ===================== */
const HOMO=[
 {o:['a','à'],r:'« a » est le verbe avoir : on peut dire « avait ». « à » est une préposition.',cl:6,s:['{N} _0_ un nouveau vélo.','{N} va _1_ la piscine.','{N} _0_ perdu sa clé.','Le car part _1_ huit heures.','{N} _0_ peur du noir.','{N} habite _1_ Marseille.','{N} pense _1_ ses vacances.','Ce gâteau _0_ l\'air délicieux.','{N} _0_ mangé toutes les cerises.','Nous allons _1_ la plage.','{N} _0_ reçu une lettre.','C\'est une machine _1_ laver.','{N} _0_ gagné la course.','{N} parle _1_ son voisin.']},
 {o:['et','est'],r:'« est » est le verbe être : on peut dire « était ». « et » relie deux mots : on peut dire « et puis ».',cl:6,s:['{N} _1_ en retard.','Le chat _0_ le chien jouent ensemble.','La soupe _1_ trop chaude.','{N} prend son sac _0_ part.','Le ciel _1_ tout bleu.','J\'aime les pommes _0_ les poires.','{N} _1_ très content.','Il fait froid _0_ il pleut.','Ce livre _1_ passionnant.','{N} chante _0_ danse.']},
 {o:['son','sont'],r:'« sont » est le verbe être : on peut dire « étaient ». « son » est un déterminant : on peut dire « mon ».',cl:6,s:['Les élèves _1_ dans la cour.','{N} a oublié _0_ cahier.','Mes amis _1_ partis tôt.','{N} range _0_ vélo.','Ces fleurs _1_ magnifiques.','{N} appelle _0_ chien.','Les fenêtres _1_ ouvertes.','{N} cherche _0_ manteau.']},
 {o:['on','ont'],r:'« ont » est le verbe avoir : on peut dire « avaient ». « on » est un pronom : on peut dire « il ».',cl:6,s:['Les enfants _1_ faim.','_0_ part en vacances demain.','Mes cousins _1_ un chien.','_0_ entend la mer.','Ils _1_ gagné le match.','_0_ a bien ri hier soir.','Les oiseaux _1_ construit un nid.','Demain, _0_ ira au musée.']},
 {o:['ou','où'],r:'« où » indique le lieu ou le temps. « ou » marque un choix : on peut dire « ou bien ».',cl:6,s:['Tu préfères le chocolat _0_ la vanille ?','_1_ as-tu caché le trésor ?','Le village _1_ je suis né est petit.','Viens lundi _0_ mardi.','Je ne sais pas _1_ il est parti.','Tu prends le bus _0_ le vélo ?','Le jour _1_ il a neigé, l\'école était fermée.','C\'est rouge _0_ bleu ?']},
 {o:['ces','ses'],r:'« ces » montre (on peut dire « ces … -là »). « ses » indique à qui c\'est (on peut dire « les siens »).',cl:6,s:['{N} a perdu _1_ lunettes.','Regarde _0_ nuages, là-bas !','{N} range _1_ affaires.','_0_ montagnes sont très hautes.','{N} invite _1_ amis.','Qui a dessiné _0_ jolis paysages ?','{N} lace _1_ chaussures.','_0_ chiens-là aboient fort.']},
 {o:['c\'est','s\'est'],r:'« s\'est » vient d\'un verbe pronominal (se lever → il s\'est levé). « c\'est » veut dire « cela est ».',cl:5,s:['_0_ mon livre préféré.','{N} _1_ levé très tôt.','_0_ l\'heure de partir.','{N} _1_ cachée derrière la porte.','_0_ une belle journée.','{N} _1_ trompé de route.']},
 {o:['la','là','l\'a'],r:'« là » indique un lieu (là-bas). « l\'a » peut se dire « l\'avait ». « la » est un déterminant ou un pronom.',cl:6,s:['Pose ton sac _1_.','{N} _2_ vu hier.','{N} ouvre _0_ porte.','Je suis _1_ !','Ce film, {N} _2_ adoré.','{N} _0_ regarde partir.','Le trésor ? {N} _2_ trouvé !','Mets-toi _1_, près de moi.']},
 {o:['ce','se'],r:'« se » est un pronom placé devant un verbe (il se lave). « ce » est un déterminant ou un pronom (ce chat, ce que…).',cl:6,s:['{N} _1_ lave les mains.','_0_ chien est très gentil.','Ils _1_ promènent en forêt.','_0_ que tu dis est vrai.','{N} _1_ réveille tard.','J\'aime _0_ chapeau.','Le chat _1_ cache sous le lit.']},
 {o:['peu','peut','peux'],r:'« peut » et « peux » viennent du verbe pouvoir (on peut dire « pouvait »). « peu » veut dire « pas beaucoup ».',cl:6,s:['{N} _1_ venir ce soir.','Tu _2_ m\'aider ?','Il reste un _0_ de soupe.','Je _2_ courir longtemps.','Ce chat mange très _0_.','On _1_ partir maintenant.','Elle parle _0_.']},
 {o:['leur','leurs'],r:'Devant un verbe, « leur » ne prend jamais de s (il leur parle). Devant un nom au pluriel, « leurs » prend un s.',cl:6,s:['Les enfants rangent _1_ jouets.','Je _0_ donne un bonbon.','Ils promènent _0_ chien.','Les oiseaux nourrissent _1_ petits.','Nous _0_ avons écrit une lettre.','Elles cherchent _1_ clés.']},
 {o:['mais','mes'],r:'« mais » marque une opposition. « mes » est un déterminant : on peut dire « les miens ».',cl:6,s:['J\'ai cherché _1_ clés partout.','Il fait beau, _0_ il fait froid.','_1_ parents arrivent demain.','Je voulais venir, _0_ je suis malade.','Où sont _1_ chaussures ?']},
 {o:['quel','quelle','qu\'elle'],r:'« qu\'elle » peut se remplacer par « qu\'il ». « quel » et « quelle » s\'accordent avec le nom.',cl:5,s:['_1_ belle journée !','Je crois _2_ viendra.','_0_ livre préfères-tu ?','Il faut _2_ se dépêche.','_1_ heure est-il ?','_0_ beau dessin !']}];
const ERV=['préparer','dessiner','chercher','regarder','cacher','ranger','laver','apporter','porter','garder'];
S('f_homo','Homophones grammaticaux',6,d=>{
 if(Math.random()<.25){const v=pick(ERV),st=v.slice(0,-2),o=pick(NO),dt=det(o[1],false,'def'),k=R(0,2),N=who().n;
  const tpl=[[`${N} va □ ${dt} ${o[0]}.`,`${N} veut □ ${dt} ${o[0]}.`,`Il faut □ ${dt} ${o[0]}.`],[`${N} a □ ${dt} ${o[0]}.`,`${N} avait □ ${dt} ${o[0]}.`,`Hier, ${N} a □ ${dt} ${o[0]}.`],[`Vous □ ${dt} ${o[0]}.`,`Aujourd'hui, vous □ ${dt} ${o[0]}.`,`Demain, vous □ ${dt} ${o[0]}.`]][k];
  const forms=[v,st+'é',st+'ez'],ok=forms[k];let s=pick(tpl);if(k===2&&s.startsWith('Demain'))return qCh(s,st+'erez',[v,st+'é',st+'ez'],`Demain, vous ${st}erez : c'est le futur.`);
  return qCh(s,ok,forms.filter(x=>x!==ok),k===0?`Après un verbe ou une préposition, on met l'infinitif en -er (on peut dire « va vendre »).`:k===1?`Après l'auxiliaire avoir, on met le participe passé en -é (on peut dire « a vendu »).`:`Avec « vous », le verbe se termine par -ez.`)}
 const H=pick(HOMO.filter(h=>h.cl<=(d===3?5:6))),s=pick(H.s),N=who().n,m=s.match(/_(\d)_/),i=+m[1];
 let txt=s.replace('{N}',N).replace(/_\d_/,'□');if(txt.startsWith('□'))txt='□'+txt.slice(1);
 const ok=H.o[i],okD=txt.startsWith('□')?cap(ok):ok;
 return qCh(txt,okD,H.o.filter(x=>x!==ok).map(x=>txt.startsWith('□')?cap(x):x),H.r,{order:H.o.map(x=>txt.startsWith('□')?cap(x):x)})});

/* ===================== Pluriels et féminins ===================== */
const PLU=[['cheval','chevaux'],['journal','journaux'],['animal','animaux'],['hôpital','hôpitaux'],['festival','festivals'],['bal','bals'],['carnaval','carnavals'],['chacal','chacals'],['récital','récitals'],['bijou','bijoux'],['caillou','cailloux'],['chou','choux'],['genou','genoux'],['hibou','hiboux'],['joujou','joujoux'],['pou','poux'],['clou','clous'],['trou','trous'],['fou','fous'],['cou','cous'],['travail','travaux'],['corail','coraux'],['vitrail','vitraux'],['émail','émaux'],['détail','détails'],['rail','rails'],['éventail','éventails'],['chandail','chandails'],['gâteau','gâteaux'],['bateau','bateaux'],['cheveu','cheveux'],['jeu','jeux'],['feu','feux'],['pneu','pneus'],['landau','landaus'],['noyau','noyaux'],['tuyau','tuyaux'],['œil','yeux'],['nez','nez'],['prix','prix'],['souris','souris'],['bras','bras'],['monsieur','messieurs'],['madame','mesdames'],['oiseau','oiseaux'],['château','châteaux'],['neveu','neveux'],['bleu','bleus'],['métal','métaux'],['cristal','cristaux'],['sou','sous'],['tapis','tapis'],['voix','voix'],['gaz','gaz']];
const PLR={al:'Les noms en -al font -aux, sauf bal, carnaval, chacal, festival, récital… qui prennent un s.',ou:'Les noms en -ou prennent un s, sauf bijou, caillou, chou, genou, hibou, joujou, pou (et ripou) qui prennent un x.',ail:'Les noms en -ail prennent un s, sauf bail, corail, émail, soupirail, travail, vantail, vitrail qui font -aux.',eau:'Les noms en -eau, -au et -eu prennent un x, sauf landau, sarrau, bleu, pneu, émeu… qui prennent un s.',s:'Les noms qui finissent par -s, -x ou -z ne changent pas au pluriel.',x:'Pluriel irrégulier à retenir.'};
const regle=s=>/al$/.test(s)?PLR.al:/ail$/.test(s)?PLR.ail:/ou$/.test(s)?PLR.ou:/(eau|au|eu)$/.test(s)?PLR.eau:/[sxz]$/.test(s)?PLR.s:PLR.x;
const FEM=[['acteur','actrice'],['chanteur','chanteuse'],['directeur','directrice'],['lion','lionne'],['loup','louve'],['roi','reine'],['héros','héroïne'],['prince','princesse'],['maître','maîtresse'],['coq','poule'],['cheval','jument'],['taureau','vache'],['oncle','tante'],['neveu','nièce'],['boulanger','boulangère'],['champion','championne'],['veuf','veuve'],['époux','épouse'],['dieu','déesse'],['comte','comtesse'],['empereur','impératrice'],['serveur','serveuse'],['fermier','fermière'],['chien','chienne'],['paysan','paysanne'],['tigre','tigresse'],['jumeau','jumelle'],['parrain','marraine'],['cerf','biche'],['bélier','brebis']];
const FEMA=[['doux','douce'],['roux','rousse'],['faux','fausse'],['vieux','vieille'],['beau','belle'],['nouveau','nouvelle'],['fou','folle'],['blanc','blanche'],['sec','sèche'],['frais','fraîche'],['long','longue'],['gentil','gentille'],['bon','bonne'],['cruel','cruelle'],['actif','active'],['heureux','heureuse'],['public','publique'],['grec','grecque'],['favori','favorite'],['malin','maligne'],['bas','basse'],['gros','grosse'],['épais','épaisse'],['jaloux','jalouse'],['naïf','naïve'],['ancien','ancienne'],['muet','muette'],['inquiet','inquiète'],['complet','complète'],['franc','franche']];
S('f_pluriel','Pluriel des noms, féminins',6,d=>{
 const t=R(0,2);
 if(t===0){const p=pick(PLU),w=uniq([p[0]+'s',p[0]+'x',p[0].replace(/al$/,'aux').replace(/ail$/,'aux'),p[0].replace(/(eau|eu|au)$/,'$1x')]).filter(x=>x!==p[1]);
  return qTxt(`Écris le pluriel : un ${p[0]} → des □`.replace('un œil','un œil').replace('un madame','une madame').replace('un souris','une souris'),p[1],w,regle(p[0]),{kb:1,acc:p[0]==='ciel'?['ciels']:[]})}
 const L=t===1?FEM:FEMA,p=pick(L),w=uniq([p[0]+'e',p[0]+'sse',p[0]+'euse',p[0].replace(/eur$/,'rice'),p[0]+'ne',p[0].replace(/x$/,'se')]).filter(x=>x!==p[1]&&x!==p[0]);
 return qTxt(t===1?`Quel est le féminin de ${q(p[0])} ? □`:`Écris l'adjectif ${q(p[0])} au féminin : □`,p[1],w,t===1?`Le féminin de ${q(p[0])} est ${q(p[1])}.`:`Au féminin, ${q(p[0])} devient ${q(p[1])}.`,{kb:1})});

/* ===================== Vocabulaire ===================== */
const SYN=[['content','joyeux'],['triste','malheureux'],['peur','frayeur'],['maison','demeure'],['commencer','débuter'],['finir','terminer'],['joli','beau'],['regarder','observer'],['parler','discuter'],['courageux','brave'],['méchant','cruel'],['calme','tranquille'],['bizarre','étrange'],['célèbre','connu'],['difficile','compliqué'],['facile','simple'],['vieux','âgé'],['rapide','véloce'],['énorme','gigantesque'],['minuscule','tout petit'],['crier','hurler'],['habiter','résider'],['ennuyeux','lassant'],['magnifique','splendide'],['effrayé','terrifié'],['ami','camarade'],['voiture','automobile'],['bruit','vacarme'],['savoir','connaître'],['erreur','faute'],['réussir','parvenir'],['aimable','gentil'],['furieux','enragé'],['sombre','obscur'],['rêve','songe'],['épuisé','exténué'],['silencieux','muet'],['trembler','frissonner'],['soudain','brusquement'],['rusé','malin']];
const ANT=[['grand','petit'],['chaud','froid'],['rapide','lent'],['jour','nuit'],['monter','descendre'],['ouvrir','fermer'],['gagner','perdre'],['riche','pauvre'],['plein','vide'],['léger','lourd'],['heureux','malheureux'],['possible','impossible'],['entrer','sortir'],['vrai','faux'],['propre','sale'],['jeune','vieux'],['clair','sombre'],['allumer','éteindre'],['acheter','vendre'],['courageux','peureux'],['dur','mou'],['facile','difficile'],['bruyant','silencieux'],['solide','fragile'],['début','fin'],['accepter','refuser'],['avant','après'],['toujours','jamais'],['haut','bas'],['remplir','vider'],['patient','impatient'],['légal','illégal'],['lisible','illisible'],['réel','irréel'],['poli','impoli'],['visible','invisible'],['honnête','malhonnête'],['coller','décoller'],['habiller','déshabiller'],['ami','ennemi']];
const PREF=[['préhistoire','pré','avant'],['refaire','re','de nouveau'],['impossible','im','le contraire'],['défaire','dé','le contraire'],['sous-marin','sous','en dessous'],['superposer','super','au-dessus'],['antivol','anti','contre'],['coéquipier','co','avec'],['international','inter','entre'],['transporter','trans','à travers'],['téléphone','télé','loin'],['polygone','poly','plusieurs'],['monocycle','mono','un seul'],['bicyclette','bi','deux'],['tricolore','tri','trois'],['automobile','auto','soi-même'],['microscope','micro','petit'],['inconnu','in','le contraire'],['parapluie','para','contre'],['surnaturel','sur','au-dessus de'],['extraordinaire','extra','en dehors de'],['multicolore','multi','beaucoup']];
const RAC=[['hydro','eau','hydravion, hydrater'],['géo','terre','géographie, géologie'],['bio','vie','biologie, biographie'],['chrono','temps','chronomètre, chronologie'],['photo','lumière','photographie, photosynthèse'],['graph','écrire','autographe, orthographe'],['logie','étude, science','zoologie, géologie'],['phobe','qui a peur de','claustrophobe, hydrophobe'],['phile','qui aime','cinéphile, francophile'],['therm','chaleur','thermomètre, thermique'],['scope','observer','télescope, microscope'],['phon','son, voix','téléphone, microphone'],['zoo','animal','zoologie, zoo'],['astro','astre, étoile','astronomie, astronaute'],['anthropo','être humain','anthropologie'],['aqua','eau','aquarium, aquatique'],['vore','qui mange','carnivore, herbivore'],['cide','qui tue','insecticide, pesticide'],['pède','pied','bipède, quadrupède'],['omni','tout','omnivore, omniprésent'],['dactyl','doigt','dactylographie, ptérodactyle'],['ptère','aile','hélicoptère, ptérodactyle'],['naute','navigateur','astronaute, argonaute'],['cratie','pouvoir','démocratie, aristocratie']];
const FAM=[[['terre','terrain','terrestre','enterrer'],['terrible','terminer']],[['dent','dentiste','dentifrice','édenté'],['danse','dense']],[['lait','laitier','laitage','allaiter'],['laid','laisser']],[['fleur','fleuriste','fleurir','floral'],['fleuve','flotter']],[['mer','marin','maritime','amerrir'],['mère','merci']],[['pain','panier','paner','panification'],['peindre','pinceau']],[['chant','chanteur','chanson','enchanter'],['champ','chance']],[['jour','journée','journal','aujourd\'hui'],['jouer','joue']],[['nuit','nocturne','minuit','nuitée'],['nuire','nuage']],[['peur','peureux','apeuré','peureusement'],['peu','pour']],[['main','manuel','manier','menotte'],['maison','mairie']],[['bois','boisé','boiserie','sous-bois'],['boire','boîte']],[['lune','lunaire','alunir','lunatique'],['lutin','plume']],[['tête','entêté','têtu','casse-tête'],['tétine','tempête']]];
S('f_voc','Synonymes et antonymes',6,d=>{
 const other=(L,a)=>L.filter(x=>x[0]===a||x[1]===a).map(x=>x[0]===a?x[1]:x[0]);
 if(Math.random()<.5){const p=pick(SYN),[a,b]=Math.random()<.5?p:[p[1],p[0]],w=uniq([...other(ANT,a),...sample(SYN.filter(x=>x!==p),4).map(x=>x[R(0,1)])]).filter(x=>x!==a&&x!==b&&!other(SYN,a).includes(x)).slice(0,3);
  return qCh(`Quel mot est un synonyme de ${q(a)} ?`,b,w,`Un synonyme a un sens proche : ${q(a)} ≈ ${q(b)}.`)}
 const p=pick(ANT),[a,b]=Math.random()<.5?p:[p[1],p[0]],w=uniq([...other(SYN,a),...sample(ANT.filter(x=>x!==p),4).map(x=>x[R(0,1)])]).filter(x=>x!==a&&x!==b&&!other(ANT,a).includes(x)).slice(0,3);
 return qCh(`Quel mot est le contraire (antonyme) de ${q(a)} ?`,b,w,`Un antonyme a un sens opposé : ${q(a)} ≠ ${q(b)}.`)});
S('f_morpho','Préfixes, racines et familles de mots',6,d=>{
 const t=R(0,2);
 if(t===0){const p=pick(PREF);return qCh(`Dans ${q(p[0])}, que signifie le préfixe ${q(p[1]+'-')} ?`,p[2],sample(uniq(PREF.map(x=>x[2]).filter(x=>x!==p[2])),3),`${q(p[1]+'-')} veut dire « ${p[2]} ».`)}
 if(t===1){const r=pick(RAC);return qCh(`Que signifie la racine ${q(r[0])} (comme dans ${r[2]}) ?`,r[1],sample(RAC.filter(x=>x!==r).map(x=>x[1]),3),`${q(r[0])} vient du grec ou du latin et signifie « ${r[1]} » : ${r[2]}.`)}
 const f=pick(FAM),intr=pick(f[1]),fam=sample(f[0],3);
 return qCh(`Quel mot n'est pas de la même famille que les autres ?`,intr,fam,`${fam.join(', ')} ont le même radical. ${q(intr)} se ressemble, mais n'a pas le même sens d'origine.`,{order:shuffle([intr,...fam])})});

/* ===================== Culture littéraire ===================== */
const OEUV=[['les Fables','Jean de La Fontaine',6],['l\'Odyssée','Homère',6],['l\'Iliade','Homère',6],['les Métamorphoses','Ovide',6],['l\'Énéide','Virgile',6],['Le Petit Chaperon rouge (conte)','Charles Perrault',6],['Cendrillon (conte)','Charles Perrault',6],['Le Petit Poucet','Charles Perrault',6],['Hansel et Gretel','les frères Grimm',6],['Blanche-Neige','les frères Grimm',6],['La Petite Sirène','Hans Christian Andersen',6],['Le Vilain Petit Canard','Hans Christian Andersen',6],['Perceval ou le Conte du Graal','Chrétien de Troyes',5],['Yvain ou le Chevalier au lion','Chrétien de Troyes',5],['Les Fourberies de Scapin','Molière',5],['Le Médecin malgré lui','Molière',5],['L\'Avare','Molière',5],['Le Bourgeois gentilhomme','Molière',5],['Le Cid','Pierre Corneille',5],['Les Misérables','Victor Hugo',5],['Vingt mille lieues sous les mers','Jules Verne',6],['Le Tour du monde en quatre-vingts jours','Jules Verne',6],['Le Petit Prince','Antoine de Saint-Exupéry',6],['L\'Île au trésor','Robert Louis Stevenson',5],['Robinson Crusoé','Daniel Defoe',5],['Alice au pays des merveilles','Lewis Carroll',6],['Les Trois Mousquetaires','Alexandre Dumas',5],['Le Comte de Monte-Cristo','Alexandre Dumas',5],['Vendredi ou la Vie sauvage','Michel Tournier',6],['Le Lion','Joseph Kessel',6],['Gargantua','François Rabelais',5],['Le Malade imaginaire','Molière',5]];
const DIEUX=[['Zeus','Jupiter','roi des dieux, maître de la foudre'],['Héra','Junon','épouse de Zeus, protectrice du mariage'],['Poséidon','Neptune','dieu des mers'],['Athéna','Minerve','déesse de la sagesse et de la guerre'],['Arès','Mars','dieu de la guerre'],['Aphrodite','Vénus','déesse de l\'amour et de la beauté'],['Hermès','Mercure','messager des dieux'],['Hadès','Pluton','dieu des Enfers'],['Artémis','Diane','déesse de la chasse'],['Héphaïstos','Vulcain','dieu du feu et des forges'],['Dionysos','Bacchus','dieu de la vigne et de la fête'],['Déméter','Cérès','déesse des moissons'],['Hestia','Vesta','déesse du foyer'],['Apollon','Apollon','dieu des arts et de la lumière']];
const MYTHE=[['Le héros de l\'Odyssée, roi d\'Ithaque, s\'appelle :','Ulysse',['Achille','Hector','Persée'],6],['L\'épouse d\'Ulysse, qui l\'attend vingt ans, s\'appelle :','Pénélope',['Hélène','Circé','Athéna'],6],['Le cyclope aveuglé par Ulysse s\'appelle :','Polyphème',['Cerbère','le Minotaure','Méduse'],6],['Qui a tué le Minotaure dans le labyrinthe ?','Thésée',['Héraclès','Persée','Jason'],6],['Qui a coupé la tête de Méduse ?','Persée',['Thésée','Ulysse','Achille'],6],['Combien de travaux Héraclès a-t-il accomplis ?','12',['7','10','9'],6],['Qui s\'est approché trop près du Soleil avec des ailes de cire ?','Icare',['Dédale','Prométhée','Pégase'],6],['Qui a volé le feu aux dieux pour le donner aux hommes ?','Prométhée',['Zeus','Hermès','Icare'],6],['Le point faible d\'Achille se trouve :','au talon',['au cœur','au genou','à l\'épaule'],6],['Pour prendre la ville de Troie, les Grecs utilisent :','un cheval de bois',['un dragon','une tour de pierre','un pont'],6],['Le chien à trois têtes qui garde les Enfers s\'appelle :','Cerbère',['Pégase','le Minotaure','Polyphème'],6],['La magicienne qui transforme les compagnons d\'Ulysse en porcs s\'appelle :','Circé',['Calypso','Pénélope','Médée'],6],['Le cheval ailé de la mythologie grecque s\'appelle :','Pégase',['Bucéphale','Cerbère','Icare'],6],['Les créatures qui attirent les marins par leurs chants sont :','les sirènes',['les nymphes','les muses','les gorgones'],6],['Le roi Arthur est entouré des chevaliers de :','la Table ronde',['la Toison d\'or','la Croix','l\'Épée'],5],['L\'enchanteur qui conseille le roi Arthur s\'appelle :','Merlin',['Lancelot','Perceval','Gauvain'],5],['L\'épée du roi Arthur s\'appelle :','Excalibur',['Durandal','Joyeuse','Colada'],5],['L\'épée de Roland, dans la Chanson de Roland, s\'appelle :','Durandal',['Excalibur','Joyeuse','Tizona'],5],['L\'objet sacré que cherchent les chevaliers de la Table ronde est :','le Graal',['la Toison d\'or','la couronne','le trésor du dragon'],5],['Dans le Roman de Renart, Renart est :','un renard',['un loup','un coq','un lion'],5],['Dans le Roman de Renart, Ysengrin est :','un loup',['un ours','un chat','un renard'],5],['Dans le Roman de Renart, le roi Noble est :','un lion',['un loup','un ours','un aigle'],5],['Dans le Roman de Renart, Chantecler est :','un coq',['un corbeau','un chat','un âne'],5],['Dans le Roman de Renart, Tibert est :','un chat',['un chien','un loup','un ours'],5],['La conteuse des Mille et Une Nuits s\'appelle :','Shéhérazade',['Iseut','Guenièvre','Pénélope'],5],['La reine aimée de Lancelot s\'appelle :','Guenièvre',['Iseut','Morgane','Viviane'],5]];
S('f_cult','Culture littéraire et mythologie',6,d=>{
 const cl=d===3?5:6,t=R(0,2);
 if(t===0){const o=pick(OEUV.filter(x=>x[2]>=cl)),w=sample(uniq(OEUV.map(x=>x[1]).filter(x=>x!==o[1])),3);return qCh(`Qui a écrit ${q(o[0])} ?`,o[1],w,`${q(cap(o[0]))} : ${o[1]}.`)}
 if(t===1){if(Math.random()<.5){const g=sample(DIEUX.filter(x=>x[0]!==x[1]),4);return qPair('Relie chaque dieu grec à son nom romain.',g.map(x=>[x[0],x[1]]),g.map(x=>`${x[0]} = ${x[1]} (${x[2]})`).join(' ; ')+'.')}
  const g=pick(DIEUX);return qCh(`Dans la mythologie grecque, qui est ${g[2]} ?`,g[0],sample(DIEUX.filter(x=>x!==g),3).map(x=>x[0]),`${g[0]} (${g[1]} chez les Romains) : ${g[2]}.`)}
 const m=pick(MYTHE.filter(x=>x[3]>=cl));return qCh(m[0],m[1],m[2],`Réponse : ${m[1]}.`)});

/* ===================== Figures de style ===================== */
const FIG={comparaison:['Ses yeux brillent comme des étoiles.','Il est rusé comme un renard.','La mer était lisse comme un miroir.','Il court aussi vite que le vent.','Elle est douce comme un agneau.','Le lac ressemble à un grand miroir.','Ses joues sont rouges comme des tomates.'],
 métaphore:['Ce garçon est un vrai lion au combat.','La lune est une lanterne dans la nuit.','Ses cheveux sont de l\'or.','Le ciel est un océan de feu ce soir.','La neige est un manteau blanc sur la ville.','Cette chambre est une porcherie !'],
 personnification:['Le vent hurle dans la nuit.','Les arbres dansent sous la tempête.','La forêt s\'endort doucement.','Le soleil sourit aux promeneurs.','La vieille maison soupire.','La pluie frappe à la fenêtre.'],
 hyperbole:['Je te l\'ai dit mille fois !','Je meurs de faim.','Il a versé des torrents de larmes.','Ce sac pèse une tonne.','J\'ai une montagne de devoirs.','Ça fait des siècles que je t\'attends !'],
 énumération:['Dans son sac, il y a un livre, une pomme, une gourde et une lampe.','Il court, saute, nage et grimpe sans jamais se fatiguer.','Au marché, on trouve des fruits, des légumes, des fromages, des fleurs.']};
const FIGR={comparaison:'La comparaison rapproche deux éléments avec un outil (comme, tel, ressembler à, aussi… que).',métaphore:'La métaphore rapproche deux éléments sans outil de comparaison.',personnification:'La personnification prête des actions ou des sentiments humains à une chose ou un animal.',hyperbole:'L\'hyperbole exagère pour frapper l\'esprit.',énumération:'L\'énumération est une liste de mots ou de groupes de mots.'};
S('f_figures','Figures de style',5,d=>{const k=pick(Object.keys(FIG).filter(x=>d>1||x!=='énumération')),s=pick(FIG[k]);return qCh(`Quelle figure de style trouve-t-on dans ${q(s)} ?`,k,Object.keys(FIG).filter(x=>x!==k),FIGR[k])});
})();
