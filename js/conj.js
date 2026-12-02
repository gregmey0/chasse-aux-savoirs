/* Conjugaison : 1er, 2e et 3e groupes, 9 temps. conj(infinitif, temps, personne 0-5, 'm'|'f') → {f: forme, acc: autres formes acceptées} */
'use strict';
const PRON=['je','tu','il','nous','vous','ils'];
const TEMPS={pres:'présent',imp:'imparfait',fut:'futur simple',ps:'passé simple',pc:'passé composé',pqp:'plus-que-parfait',cond:'conditionnel présent',impe:'impératif présent',subj:'subjonctif présent'};
const E_IMP=['ais','ais','ait','ions','iez','aient'],E_FUT=['ai','as','a','ons','ez','ont'],E_PRES1=['e','es','e','ons','ez','ent'];
const E_PS={a:['ai','as','a','âmes','âtes','èrent'],i:['is','is','it','îmes','îtes','irent'],u:['us','us','ut','ûmes','ûtes','urent'],in:['ins','ins','int','înmes','întes','inrent']};
/* 1er groupe. Codes : e = auxiliaire être ; c (commencer) ; g (manger) ; è (lever) ; L (appeler, jeter) ; é (préférer) ; y (nettoyer, payer). */
const V1=Object.fromEntries(('parler chanter jouer marcher aimer danser regarder écouter travailler trouver donner penser porter fermer gagner montrer raconter crier oublier étudier plier copier créer arriver:e entrer:e rester:e tomber:e passer cacher chercher dessiner goûter grimper sauter tirer pousser habiter visiter rêver demander apporter laver casser préparer inventer explorer chasser attraper admirer garder observer sembler '+
 'manger:g nager:g voyager:g partager:g ranger:g changer:g bouger:g plonger:g '+
 'commencer:c lancer:c avancer:c placer:c prononcer:c effacer:c '+
 'lever:è acheter:è mener:è promener:è peser:è amener:è '+
 'appeler:L jeter:L épeler:L rappeler:L '+
 'préférer:é espérer:é répéter:é céder:é compléter:é '+
 'payer:y essayer:y nettoyer:y employer:y essuyer:y aboyer:y').split(' ').map(s=>{const[i,c]=s.split(':');return[i,{inf:i,g:1,c:c==='e'?'':c||'',x:c==='e'?'e':''}]}));
const V2=Object.fromEntries('finir choisir réussir grandir grossir maigrir obéir réfléchir remplir rougir salir punir bâtir applaudir atterrir nourrir ralentir vieillir agir saisir guérir bondir rugir'.split(' ').map(i=>[i,{inf:i,g:2}]));
const T3=s=>{const o={};for(const part of s.split(';')){const[k,...v]=part.split('=');o[k.trim()]=v.join('=').trim()}return o};
const V3raw={
 'être':'p=suis es est sommes êtes sont;f=ser;ps=f:u;pp=été;imp=ét;sj=sois sois soit soyons soyez soient;im=sois soyons soyez',
 'avoir':'p=ai as a avons avez ont;f=aur;ps=e:u;pp=eu;sj=aie aies ait ayons ayez aient;im=aie ayons ayez',
 'aller':'p=vais vas va allons allez vont;f=ir;ps=all:a;pp=allé;x=e;sj=aille ailles aille allions alliez aillent;im=va allons allez',
 'faire':'p=fais fais fait faisons faites font;f=fer;ps=f:i;pp=fait;sj=fasse fasses fasse fassions fassiez fassent',
 'dire':'p=dis dis dit disons dites disent;f=dir;ps=d:i;pp=dit',
 'pouvoir':'p=peux peux peut pouvons pouvez peuvent;f=pourr;ps=p:u;pp=pu;sj=puisse puisses puisse puissions puissiez puissent;im=-',
 'vouloir':'p=veux veux veut voulons voulez veulent;f=voudr;ps=voul:u;pp=voulu;sj=veuille veuilles veuille voulions vouliez veuillent;im=-',
 'savoir':'p=sais sais sait savons savez savent;f=saur;ps=s:u;pp=su;sj=sache saches sache sachions sachiez sachent;im=sache sachons sachez',
 'voir':'p=vois vois voit voyons voyez voient;f=verr;ps=v:i;pp=vu',
 'venir':'p=viens viens vient venons venez viennent;f=viendr;ps=v:in;pp=venu;x=e',
 'devenir':'p=deviens deviens devient devenons devenez deviennent;f=deviendr;ps=dev:in;pp=devenu;x=e',
 'revenir':'p=reviens reviens revient revenons revenez reviennent;f=reviendr;ps=rev:in;pp=revenu;x=e',
 'tenir':'p=tiens tiens tient tenons tenez tiennent;f=tiendr;ps=t:in;pp=tenu',
 'prendre':'p=prends prends prend prenons prenez prennent;f=prendr;ps=pr:i;pp=pris',
 'apprendre':'p=apprends apprends apprend apprenons apprenez apprennent;f=apprendr;ps=appr:i;pp=appris',
 'comprendre':'p=comprends comprends comprend comprenons comprenez comprennent;f=comprendr;ps=compr:i;pp=compris',
 'mettre':'p=mets mets met mettons mettez mettent;f=mettr;ps=m:i;pp=mis',
 'devoir':'p=dois dois doit devons devez doivent;f=devr;ps=d:u;pp=dû;im=-',
 'recevoir':'p=reçois reçois reçoit recevons recevez reçoivent;f=recevr;ps=reç:u;pp=reçu',
 'apercevoir':'p=aperçois aperçois aperçoit apercevons apercevez aperçoivent;f=apercevr;ps=aperç:u;pp=aperçu',
 'partir':'p=pars pars part partons partez partent;f=partir;ps=part:i;pp=parti;x=e',
 'sortir':'p=sors sors sort sortons sortez sortent;f=sortir;ps=sort:i;pp=sorti;x=e',
 'dormir':'p=dors dors dort dormons dormez dorment;f=dormir;ps=dorm:i;pp=dormi',
 'sentir':'p=sens sens sent sentons sentez sentent;f=sentir;ps=sent:i;pp=senti',
 'servir':'p=sers sers sert servons servez servent;f=servir;ps=serv:i;pp=servi',
 'courir':'p=cours cours court courons courez courent;f=courr;ps=cour:u;pp=couru',
 'lire':'p=lis lis lit lisons lisez lisent;f=lir;ps=l:u;pp=lu',
 'écrire':'p=écris écris écrit écrivons écrivez écrivent;f=écrir;ps=écriv:i;pp=écrit',
 'croire':'p=crois crois croit croyons croyez croient;f=croir;ps=cr:u;pp=cru',
 'boire':'p=bois bois boit buvons buvez boivent;f=boir;ps=b:u;pp=bu',
 'connaître':'p=connais connais connaît connaissons connaissez connaissent;f=connaîtr;ps=conn:u;pp=connu;rf=1',
 'paraître':'p=parais parais paraît paraissons paraissez paraissent;f=paraîtr;ps=par:u;pp=paru;rf=1',
 'vivre':'p=vis vis vit vivons vivez vivent;f=vivr;ps=véc:u;pp=vécu',
 'suivre':'p=suis suis suit suivons suivez suivent;f=suivr;ps=suiv:i;pp=suivi',
 'ouvrir':'p=ouvre ouvres ouvre ouvrons ouvrez ouvrent;f=ouvrir;ps=ouvr:i;pp=ouvert;o=1',
 'offrir':'p=offre offres offre offrons offrez offrent;f=offrir;ps=offr:i;pp=offert;o=1',
 'découvrir':'p=découvre découvres découvre découvrons découvrez découvrent;f=découvrir;ps=découvr:i;pp=découvert;o=1',
 'cueillir':'p=cueille cueilles cueille cueillons cueillez cueillent;f=cueiller;ps=cueill:i;pp=cueilli;o=1',
 'rire':'p=ris ris rit rions riez rient;f=rir;ps=r:i;pp=ri',
 'peindre':'p=peins peins peint peignons peignez peignent;f=peindr;ps=peign:i;pp=peint',
 'éteindre':'p=éteins éteins éteint éteignons éteignez éteignent;f=éteindr;ps=éteign:i;pp=éteint',
 'craindre':'p=crains crains craint craignons craignez craignent;f=craindr;ps=craign:i;pp=craint',
 'conduire':'p=conduis conduis conduit conduisons conduisez conduisent;f=conduir;ps=conduis:i;pp=conduit',
 'construire':'p=construis construis construit construisons construisez construisent;f=construir;ps=construis:i;pp=construit',
 'plaire':'p=plais plais plaît plaisons plaisez plaisent;f=plair;ps=pl:u;pp=plu;rf=1',
 'mourir':'p=meurs meurs meurt mourons mourez meurent;f=mourr;ps=mour:u;pp=mort;x=e',
 'naître':'p=nais nais naît naissons naissez naissent;f=naîtr;ps=naqu:i;pp=né;x=e;rf=1',
 'battre':'p=bats bats bat battons battez battent;f=battr;ps=batt:i;pp=battu',
 'envoyer':'p=envoie envoies envoie envoyons envoyez envoient;f=enverr;ps=envoy:a;pp=envoyé;g=1'};
const V3={};for(const[k,v]of Object.entries(V3raw)){const o=T3(v);o.inf=k;o.g=o.g?1:3;o.p=o.p.split(' ');if(o.sj)o.sj=o.sj.split(' ');if(o.im&&o.im!=='-')o.im=o.im.split(' ');V3[k]=o}
for(const i of 'attendre entendre répondre vendre perdre rendre descendre défendre mordre fondre tendre'.split(' '))V3[i]={inf:i,g:3,dre:1,x:i==='descendre'?'e':''};
const VERBES=Object.assign({},V1,V2,V3);
const groupe=inf=>{const v=VERBES[inf];return v?v.g:0};
const auxEtre=inf=>(VERBES[inf]||{}).x==='e';

/* Formes de base d'un verbe (sans pronom). */
function g1fix(v,stem,end,mute){
 if(/^[aoâ]/.test(end)){if(v.c==='c')stem=stem.slice(0,-1)+'ç';if(v.c==='g')stem+='e'}
 if(mute){if(v.c==='è')stem=stem.replace(/e([^e]*)$/,'è$1');else if(v.c==='L')stem+=stem.slice(-1);else if(v.c==='é')stem=stem.replace(/é([^é]*)$/,'è$1');else if(v.c==='y')stem=stem.slice(0,-1)+'i'}
 return stem+end}
function base(inf){const v=VERBES[inf];if(!v)return null;if(v._b)return v._b;const b={};
 if(v.g===1&&!v.p){const st=inf.slice(0,-2);
  b.pres=E_PRES1.map((e,i)=>g1fix(v,st,e,[0,1,2,5].includes(i)));
  b.imp=E_IMP.map(e=>g1fix(v,st,e,false));
  const fst=v.c==='é'?st+'er':g1fix(v,st,'er',true);b.fut=E_FUT.map(e=>fst+e);b.cond=E_IMP.map(e=>fst+e);
  b.ps=E_PS.a.map(e=>g1fix(v,st,e,false));b.pp=st+'é';
  b.subj=[g1fix(v,st,'e',true),g1fix(v,st,'es',true),g1fix(v,st,'e',true),b.imp[3],b.imp[4],g1fix(v,st,'ent',true)];
  b.impe=[null,b.pres[1].replace(/s$/,''),null,b.pres[3],b.pres[4],null];
  if(v.c==='é'){const f2=g1fix(v,st,'er',true);b.futAlt=E_FUT.map(e=>f2+e);b.condAlt=E_IMP.map(e=>f2+e)}
  if(v.c==='y'&&/ay$/.test(st)){b.alt={pres:E_PRES1.map(e=>st+e),fut:E_FUT.map(e=>st+'er'+e),cond:E_IMP.map(e=>st+'er'+e)}}
 }else if(v.g===2){const st=inf.slice(0,-2);
  b.pres=['is','is','it','issons','issez','issent'].map(e=>st+e);b.imp=E_IMP.map(e=>st+'iss'+e);b.fut=E_FUT.map(e=>inf+e);b.cond=E_IMP.map(e=>inf+e);
  b.ps=E_PS.i.map(e=>st+e);b.pp=st+'i';b.subj=['isse','isses','isse','issions','issiez','issent'].map(e=>st+e);b.impe=[null,b.pres[1],null,b.pres[3],b.pres[4],null];
 }else{let p,f,ps,pp;
  if(v.dre){const st=inf.slice(0,-2);p=['s','s','','ons','ez','ent'].map(e=>st+e);f=inf.slice(0,-1);ps=st+':i';pp=st+'u'}else{p=v.p;f=v.f;ps=v.ps;pp=v.pp}
  b.pres=p;const ist=v.imp||p[3].replace(/ons$/,'');b.imp=E_IMP.map(e=>ist+e);b.fut=E_FUT.map(e=>f+e);b.cond=E_IMP.map(e=>f+e);
  const[s,t]=ps.split(':');b.ps=E_PS[t].map(e=>s+e);b.pp=pp;
  b.subj=v.sj||[...['e','es','e'].map(e=>p[5].replace(/ent$/,'')+e),b.imp[3],b.imp[4],p[5]];
  if(v.im==='-')b.impe=[null,null,null,null,null,null];else if(v.im)b.impe=[null,v.im[0],null,v.im[1],v.im[2],null];
  else b.impe=[null,(v.o||v.g===1)?p[1].replace(/s$/,''):p[1],null,p[3],p[4],null];
  if(v.rf){b.rf=1}}
 v._b=b;return b}
/* g : genre du sujet pour l'accord avec être ; pl déduit de la personne. */
function conj(inf,t,p,g='m'){const b=base(inf);if(!b)return null;const v=VERBES[inf];let f,acc=[];
 if(t==='pc'||t==='pqp'){const ae=auxEtre(inf),ab=base(ae?'être':'avoir'),aux=(t==='pc'?ab.pres:ab.imp)[p];
  if(ae){const pl=p>=3,ag=x=>b.pp+(x==='f'?'e':'')+(pl?'s':'');f=`${aux} ${ag(g)}`;if(p!==2&&p!==5)acc.push(`${aux} ${ag(g==='f'?'m':'f')}`)}
  else f=`${aux} ${b.pp}`;
  return{f,acc}}
 const arr=b[t];if(!arr)return null;f=arr[p];if(!f)return null;
 if(b.futAlt&&(t==='fut'||t==='cond'))acc.push((t==='fut'?b.futAlt:b.condAlt)[p]);
 if(b.alt&&b.alt[t])acc.push(b.alt[t][p]);
 if(b.rf&&f.includes('î')&&!/îmes|îtes|înmes|întes/.test(f))acc.push(f.replace('î','i'));
 return{f,acc:acc.filter(x=>x!==f)}}
const voy=s=>/^[aeiouyéèêâîôûœh]/i.test(s)&&!/^(h[aeo]r|hu[ru]|ha[cïs]|hiss|hon|hu[ét])/i.test(s);
/* Pronom sujet affiché, avec élision et choix il/elle/on, ils/elles. */
function sujet(p,form,g){let s=p===2?(g==='f'?'elle':'il'):p===5?(g==='f'?'elles':'ils'):PRON[p];if(p===0&&voy(form))return "j'";return s+' '}
/* Fautes plausibles pour fabriquer les QCM. */
function conjLeurres(inf,t,p,g){const b=base(inf),good=conj(inf,t,p,g),bad=new Set(),add=x=>{if(x&&x!==good.f&&!good.acc.includes(x))bad.add(x)};
 for(const tt of['pres','imp','fut','cond','ps','subj'])if(tt!==t&&b[tt]&&b[tt][p])add(b[tt][p]);
 if(b[t])for(let q=0;q<6;q++)if(q!==p&&b[t]&&b[t][q])add(b[t][q]);
 if(t==='ps'){const st=b.pp.replace(/[éiuts]$/,'');add(p===5?st+'irent':st+(b.ps[2].endsWith('a')?'at':'it'));add(p===5?b.ps[5].replace(/èrent$/,'aient'):b.ps[2]+'t')}
 if(t==='fut')add(b.cond[p]);if(t==='cond')add(b.fut[p]);
 if(t==='pres'&&p===2)add(b.pres[2]+(b.pres[2].endsWith('e')?'s':'s'));
 if(t==='pc'||t==='pqp'){const ae=auxEtre(inf),o=base(ae?'avoir':'être'),a2=(t==='pc'?o.pres:o.imp)[p];add(`${a2} ${b.pp}`);add(good.f.replace(/(é|i|u)(e?s?)$/,(m,a)=>a==='é'?'er':a+'t'));if(ae)add(good.f.replace(/e?s?$/,'')+(p>=3?'':'s'))}
 return shuffle([...bad])}
