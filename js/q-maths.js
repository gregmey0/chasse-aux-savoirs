/* Mathématiques — programme de 6e (cycle 3) et de 5e (cycle 4). Toutes les questions sont tirées au hasard. */
'use strict';
(()=>{
const S=(id,nom,cl,f,o)=>addSkill('maths',id,nom,cl,f,o);
const F=fmt,dec=(n,k)=>rnd(n/10**k);
const grp=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const fr2=(n,d)=>`<span class="fr"><i>${n}</i><i>${d}</i></span>`;
const rel=x=>`(${x<0?'−':'+'}${F(Math.abs(x))})`;
const sg=x=>x<0?'−'+F(-x):F(x);
function figRect(L,l,u){const W=170,H=Math.max(40,Math.min(110,Math.round(W*l/L)));
 return `<svg class="fig" viewBox="0 0 300 ${H+56}" aria-hidden="true"><rect x="30" y="16" width="${W}" height="${H}" rx="2" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/><text x="${30+W/2}" y="${H+46}" text-anchor="middle">${F(L)} ${u}</text><text x="${W+40}" y="${16+H/2+7}">${F(l)} ${u}</text></svg>`}
function figTri(b,h,u){const W=170,H=Math.max(50,Math.min(110,Math.round(W*h/b)));
 return `<svg class="fig" viewBox="0 0 300 ${H+56}" aria-hidden="true"><path d="M30 ${16+H}H${30+W}L30 16Z" fill="#dcfce7" stroke="#047857" stroke-width="3" stroke-linejoin="round"/><path d="M30 ${H}h16v16" fill="none" stroke="#047857" stroke-width="2"/><text x="${30+W/2}" y="${H+46}" text-anchor="middle">${F(b)} ${u}</text><text x="${W/2+40}" y="${16+H/2}">${F(h)} ${u}</text></svg>`}

/* ===================== 6e ===================== */
S('m_tables','Tables et calcul mental',6,d=>{
 if(d===1){const a=R(2,9),b=R(2,10);if(Math.random()<.65)return qNum(`${a} × ${b} = □`,a*b,[a*b+a,a*b-b,(a+1)*(b+1),a*b+1],`${a} × ${b} = ${a*b}.`);
  return qNum(`${a*b} ÷ ${a} = □`,b,[b+1,b-1,a,b+2],`${a} × ${b} = ${a*b}, donc ${a*b} ÷ ${a} = ${b}.`)}
 if(d===2){const a=pick([11,12,15,20,25,50]),b=R(3,12);return qNum(`${a} × ${b} = □`,a*b,[a*b+a,a*b-a,a*b+10,a*(b+1)+1],`${a} × ${b} = ${F(a*b)}.`)}
 let a;do{a=R(13,68)}while(a%10===0);const b=R(3,9),t=a-a%10,u=a%10;
 return qNum(`${a} × ${b} = □`,a*b,[a*b+b,a*b-10,a*b+10,t*b+u],`${a} × ${b} = ${t} × ${b} + ${u} × ${b} = ${t*b} + ${u*b} = ${a*b}.`)});

S('m_x10','Multiplier ou diviser par 10, 100, 1 000',6,d=>{
 const k=d===1?0:R(1,2),x=dec(d===1?R(2,99):R(101,9999),k);
 if(d===3&&Math.random()<.4){const p=pick([.1,.01]),a=rnd(x*p),q=p===.1?10:100;
  return qNum(`${F(x)} × ${F(p)} = □`,a,[rnd(x*q),rnd(a*10),rnd(a/10),rnd(x/1000)],`Multiplier par ${F(p)}, c'est diviser par ${q} : la virgule se décale de ${q===10?1:2} rang${q===10?'':'s'} vers la gauche.`)}
 const p=pick([10,100,1000]),z=String(p).length-1;
 if(Math.random()<.5){const a=rnd(x*p);return qNum(`${F(x)} × ${grp(p)} = □`,a,[rnd(a*10),rnd(a/10),rnd(x/p),rnd(x+p)],`Multiplier par ${grp(p)}, c'est rendre chaque chiffre ${grp(p)} fois plus grand : la virgule se décale de ${z} rang${z>1?'s':''} vers la droite.`)}
 const a=rnd(x/p);return qNum(`${F(x)} ÷ ${grp(p)} = □`,a,[rnd(a*10),rnd(a/10),rnd(x*p),rnd(a*100)],`Diviser par ${grp(p)}, c'est rendre chaque chiffre ${grp(p)} fois plus petit : la virgule se décale de ${z} rang${z>1?'s':''} vers la gauche.`)});

S('m_decop','Additions et soustractions de décimaux',6,d=>{
 let a,b,ka,kb;
 if(d===1){ka=kb=1;a=R(11,99);b=R(11,99)}else if(d===2){ka=1;kb=2;a=R(12,150);b=R(101,999)}else{ka=pick([0,1]);kb=2;a=ka?R(51,200):R(6,20);b=R(101,499)}
 const x=dec(a,ka),y=dec(b,kb),k=Math.max(ka,kb),mis=dec(a+b,k);
 if(d===1||Math.random()<.5){const s=rnd(x+y);return qNum(`${F(x)} + ${F(y)} = □`,s,[mis,rnd(s+1),rnd(s-.1),rnd(s+.1)],`On aligne les virgules (et on complète par des zéros si besoin) : ${F(x)} + ${F(y)} = ${F(s)}.`)}
 const[g,p]=x>y?[x,y]:[y,x],s=rnd(g-p);return qNum(`${F(g)} − ${F(p)} = □`,s,[rnd(s+1),rnd(s-1),rnd(s+.1),rnd(g+p)],`On aligne les virgules : ${F(g)} − ${F(p)} = ${F(s)}. Vérification : ${F(s)} + ${F(p)} = ${F(g)}.`)});

S('m_decmul','Multiplier des décimaux',6,d=>{
 let x,y;if(d===1){x=dec(R(2,9),1);y=R(2,9)}else if(d===2){x=dec(pick([R(11,19),R(21,29),R(31,39),R(41,49)]),1);y=R(2,9)}else{x=dec(R(2,9),1);y=dec(R(2,9),pick([1,2]))}
 const a=rnd(x*y);return qNum(`${F(x)} × ${F(y)} = □`,a,[rnd(a*10),rnd(a/10),rnd(x+y),rnd(a*100)],`On multiplie sans les virgules, puis on place autant de chiffres après la virgule qu'il y en a en tout dans les deux nombres : ${F(x)} × ${F(y)} = ${F(a)}.`)});

S('m_cmpdec','Comparer et ranger des décimaux',6,d=>{
 const I=R(0,19),set=new Set();while(set.size<4){const k=R(1,3);set.add(rnd(I+R(1,10**k-1)/10**k))}
 const v=[...set];
 if(d===1){const a=Math.max(...v);return qCh('Quel est le plus grand nombre ?',F(a),v.filter(x=>x!==a).map(F),`On compare chiffre par chiffre après la virgule : dixièmes, puis centièmes, puis millièmes. ${F(a)} est le plus grand.`)}
 const up=Math.random()<.6,s=[...v].sort((a,b)=>up?a-b:b-a);
 return qOrd(`Range ces nombres du plus ${up?'petit au plus grand':'grand au plus petit'}.`,s.map(F),`Même partie entière : on compare les dixièmes, puis les centièmes… Astuce : écris-les avec le même nombre de chiffres après la virgule (${s.map(x=>x.toFixed(3).replace('.',',')).join(' ; ')}).`)});

S('m_chiffre','Valeur des chiffres',6,d=>{
 const dg=sample([1,2,3,4,5,6,7,8,9],7),ip=dg.slice(0,4).join(''),dp=dg.slice(4).join(''),txt=`${grp(ip)},${dp}`;
 const N=['des milliers','des centaines','des dizaines','des unités','des dixièmes','des centièmes','des millièmes'];
 if(d===3&&Math.random()<.6){const r=pick([[1,'centaines'],[2,'dizaines'],[0,'milliers']]),n=+ip.slice(0,r[0]+1);
  return qNum(`Dans ${grp(ip)}, combien y a-t-il de ${r[1]} en tout ?`,n,[+ip[r[0]],n*10,Math.floor(n/10)],`Le chiffre ${r[1]==='milliers'?'des milliers':'des '+r[1]} est ${ip[r[0]]}, mais le nombre de ${r[1]} est ${n} (on prend tout ce qui est à gauche, chiffre compris).`)}
 const i=R(0,6);
 if(d===1||Math.random()<.5)return qNum(`Dans ${txt}, quel est le chiffre ${N[i]} ?`,+dg[i],dg.filter((_,j)=>j!==i).map(Number),`Dans ${txt}, ${dg[i]} est le chiffre ${N[i]}.`,{noQcm:false});
 return qCh(`Dans ${txt}, que représente le chiffre ${dg[i]} ?`,N[i].replace('des ','les '),N.filter((_,j)=>j!==i&&Math.abs(j-i)<=3).map(s=>s.replace('des ','les ')),`Le chiffre ${dg[i]} est au rang ${N[i]}.`)});

S('m_fracdec','Fractions décimales et écriture décimale',6,d=>{
 const den=d===1?10:d===2?100:1000,n=d===1?R(1,99):d===2?R(1,999):R(1,9999),v=rnd(n/den);
 if(Math.random()<.55)return qNum(`${fr2(grp(n),grp(den))} = □ (écriture décimale)`,v,[rnd(v*10),rnd(v/10),rnd(v*100),rnd(n/(den*100))],`${fr2(grp(n),grp(den))} se lit « ${grp(n)} ${den===10?'dixièmes':den===100?'centièmes':'millièmes'} » : ${grp(n)} ÷ ${grp(den)} = ${F(v)}.`);
 return qNum(`${F(v)} = ${fr2('□',grp(den))}`,n,[n*10,Math.round(n/10)||n+1,n+den],`${F(v)}, c'est ${grp(n)} ${den===10?'dixièmes':den===100?'centièmes':'millièmes'} : ${F(v)} = ${grp(n)}/${grp(den)}.`)});

S('m_fracq','Fraction d\'une quantité',6,d=>{
 let n,dd;if(d===1){n=1;dd=pick([2,3,4,5,10])}else{dd=pick([3,4,5,6,8,10]);n=R(2,dd-1)}
 const k=R(2,d===3?15:10),Q=dd*k,a=n*k;
 if(d===3){const p=who(),o=thing();return qNum(`${p.n} a ${Q} ${o[1]}. ${cap(il(p))} en donne les ${fr2(n,dd)}. Combien en donne-t-${il(p)} ?`,a,[Q-a,k,a+k,Q-k],`${Q} ÷ ${dd} = ${k}, puis ${k} × ${n} = ${a}.`)}
 return qNum(`${n===1?'La moitié, le tiers… ici : ':''}${fr2(n,dd)} de ${Q} = □`,a,[k,Q-a,a+k,Q*n],`On partage ${Q} en ${dd} : ${Q} ÷ ${dd} = ${k}.${n>1?` Puis on prend ${n} parts : ${k} × ${n} = ${a}.`:''}`)});

S('m_fraceq','Fractions égales',6,d=>{
 const dd=R(2,9);let n=R(1,dd+3);if(n===dd)n++;const g=gcd(n,dd),a=n/g,b=dd/g,k=R(2,d===1?5:9),A=a*k,B=b*k;
 if(d===3)return qNum(`${fr2(A,B)} = ${fr2(a,'□')}`,b,[B,b+1,a,B-b],`On divise le numérateur et le dénominateur par le même nombre : ${A} ÷ ${k} = ${a}, donc ${B} ÷ ${k} = ${b}.`);
 if(Math.random()<.5)return qNum(`${fr2(a,b)} = ${fr2('□',B)}`,A,[a+k,A+1,B-b,a*B],`${b} × ${k} = ${B}, donc on multiplie aussi le numérateur par ${k} : ${a} × ${k} = ${A}.`);
 return qNum(`${fr2(a,b)} = ${fr2(A,'□')}`,B,[b+k,B+1,A+b,b*A],`${a} × ${k} = ${A}, donc on multiplie aussi le dénominateur par ${k} : ${b} × ${k} = ${B}.`)});

S('m_frac1','Comparer une fraction à 1',6,d=>{
 const dd=R(2,9),n=pick([R(1,dd-1),dd,R(dd+1,3*dd)]);
 if(d===1||n===dd){const a=n<dd?'plus petite que 1':n===dd?'égale à 1':'plus grande que 1';return qCh(`La fraction ${fr2(n,dd)} est :`,a,['plus petite que 1','égale à 1','plus grande que 1'],`Le numérateur ${n} est ${n<dd?'plus petit que':n===dd?'égal au':'plus grand que le'} dénominateur ${dd}.`,{order:['plus petite que 1','égale à 1','plus grande que 1'],html:true})}
 if(n<dd)return qCh(`La fraction ${fr2(n,dd)} est-elle plus petite ou plus grande que 1 ?`,'plus petite','plus grande'.split('|'),`${n} < ${dd}, donc ${n}/${dd} < 1.`,{order:['plus petite','plus grande']});
 const e=Math.floor(n/dd),r=n%dd;
 if(d===2)return qNum(`${fr2(n,dd)} = ${e} + ${fr2('□',dd)}`,r,[r+1,dd-r,e,n-dd],`${n} = ${e} × ${dd} + ${r}, donc ${n}/${dd} = ${e} + ${r}/${dd}.`);
 return qCh(`Entre quels entiers consécutifs se trouve ${fr2(n,dd)} ?`,`entre ${e} et ${e+1}`,[`entre ${e-1} et ${e}`,`entre ${e+1} et ${e+2}`,`entre ${dd} et ${dd+1}`],`${e} × ${dd} = ${e*dd} et ${e+1} × ${dd} = ${(e+1)*dd} : ${n} est entre les deux.`)});

S('m_diveucl','Division euclidienne',6,d=>{
 const b=d===3?R(11,25):R(2,9),q=d===1?R(3,12):R(12,99),r=R(0,b-1),a=b*q+r;
 if(Math.random()<.5)return qNum(`Division euclidienne de ${grp(a)} par ${b} : quel est le reste ?`,r,[r+1,q,b-r,Math.max(0,r-1)],`${grp(a)} = ${b} × ${q} + ${r}, et le reste ${r} est plus petit que ${b}.`);
 return qNum(`Division euclidienne de ${grp(a)} par ${b} : quel est le quotient ?`,q,[q+1,q-1,r,q*10],`${b} × ${q} = ${b*q} et ${b} × ${q+1} = ${b*(q+1)} : le quotient est ${q}, le reste ${r}.`)});

const CRIT={2:'son chiffre des unités est 0, 2, 4, 6 ou 8',3:'la somme de ses chiffres est dans la table de 3',5:'son chiffre des unités est 0 ou 5',9:'la somme de ses chiffres est dans la table de 9',10:'son chiffre des unités est 0'};
S('m_divis','Critères de divisibilité',6,d=>{
 const k=pick(d===1?[2,5,10]:[2,3,5,9,10]),nb=new Set(),nok=R(1,4);while(nb.size<nok)nb.add(k*R(d===1?3:12,d===1?40:333));while(nb.size<6){const x=R(d===1?11:101,d===1?199:2999);if(x%k)nb.add(x)}
 const L=shuffle([...nb]);return qMulti(`Touche tous les nombres divisibles par ${k}.`,L.map(grp),L.map((x,i)=>x%k===0?i:-1).filter(i=>i>=0),`Un nombre est divisible par ${k} si ${CRIT[k]}.`)});

S('m_multdiv','Multiples et diviseurs',6,d=>{
 if(d===3){const n=pick([12,18,20,24,30,36,40,48]),dv=[];for(let i=1;i<=n;i++)if(n%i===0)dv.push(i);
  return qNum(`Combien le nombre ${n} a-t-il de diviseurs ?`,dv.length,[dv.length-1,dv.length+1,dv.length-2],`Les diviseurs de ${n} : ${dv.join(', ')}. Il y en a ${dv.length}.`)}
 const k=R(3,9);if(Math.random()<.5){const m=k*R(4,12),w=[m+1,m-1,m+k-1,m+2].filter(x=>x%k);return qCh(`Lequel de ces nombres est un multiple de ${k} ?`,String(m),w.map(String),`${m} = ${k} × ${m/k}.`)}
 const n=k*R(3,9),w=[];for(let x=2;x<=n&&w.length<6;x++)if(n%x)w.push(x);return qCh(`Lequel de ces nombres est un diviseur de ${n} ?`,String(k),shuffle(w.filter(x=>x>2)).slice(0,3).map(String),`${n} = ${k} × ${n/k}, donc ${k} est un diviseur de ${n}.`)});

S('m_prop','Proportionnalité',6,d=>{
 const t=d===1?0:R(0,d===3?2:1);
 if(t===0){const u=pick([20,25,30,40,50,60,75,100,150]),p1=pick([2,3,4,5,6]);let p2;do{p2=R(2,12)}while(p2===p1);const ing=pick([['farine','g'],['lait','mL'],['sucre','g'],['chocolat','g']]);
  return qNum(`Pour ${p1} personnes, une recette demande ${p1*u} ${ing[1]} de ${ing[0]}. Combien en faut-il pour ${p2} personnes ?`,p2*u,[p1*u+(p2-p1),p2*u+u,p1*u*p2,p2*u-u],`Pour 1 personne : ${p1*u} ÷ ${p1} = ${u} ${ing[1]}. Pour ${p2} personnes : ${u} × ${p2} = ${p2*u} ${ing[1]}.`,{unit:ing[1]})}
 if(t===1){const o=thing(),pu=d===1?R(2,9):dec(R(12,95),1),n1=R(2,6);let n2;do{n2=R(2,12)}while(n2===n1);const c1=rnd(pu*n1),c2=rnd(pu*n2);
  return qNum(`${n1} ${o[1]} coûtent ${F(c1)} €. Combien coûtent ${n2} ${o[1]} ?`,c2,[rnd(c1+n2-n1),rnd(c2+pu),rnd(c1*n2),rnd(c2-pu)],`1 ${o[0]} coûte ${F(c1)} ÷ ${n1} = ${F(pu)} €, donc ${n2} ${o[1]} coûtent ${F(pu)} × ${n2} = ${F(c2)} €.`,{unit:'€'})}
 const v=pick([12,15,18,20,24,30]),h1=pick([2,3,4]),h2=pick([.5,1.5,2.5,5,6].filter(x=>x!==h1)),dd=rnd(v*h2);
 const hs=x=>x===.5?'30 min':Number.isInteger(x)?`${x} h`:`${Math.floor(x)} h 30`;
 return qNum(`À vitesse constante, un cycliste parcourt ${v*h1} km en ${h1} h. Quelle distance parcourt-il en ${hs(h2)} ?`,dd,[v*h1+h2,rnd(dd+v),v*h2*2,rnd(v*h1/h2)],`En 1 h : ${v*h1} ÷ ${h1} = ${v} km. En ${hs(h2)} : ${v} × ${F(h2)} = ${F(dd)} km.`,{unit:'km'})});

S('m_pct','Pourcentages',6,d=>{
 const p=d===1?pick([10,50,25]):pick([20,75,5,30,40,15]),base=d===1?10*R(2,30):20*R(2,25),a=rnd(base*p/100);
 const ex=p===10?`10 %, c'est un dixième : ${base} ÷ 10 = ${F(a)}.`:p===50?`50 %, c'est la moitié : ${base} ÷ 2 = ${F(a)}.`:p===25?`25 %, c'est le quart : ${base} ÷ 4 = ${F(a)}.`:p===75?`75 %, c'est les trois quarts : ${base} ÷ 4 × 3 = ${F(a)}.`:`10 % de ${base}, c'est ${F(base/10)} ; donc ${p} %, c'est ${F(base/10)} × ${F(p/10)} = ${F(a)}.`;
 if(d===3){const o=thing();return qNum(`Un lot de ${o[1]} coûte ${base} €. Pendant les soldes, son prix baisse de ${p} %. Combien économise-t-on ?`,a,[rnd(base-a),p,rnd(a*2),rnd(base/p)],ex,{unit:'€'})}
 return qNum(`${p} % de ${base} = □`,a,[rnd(base-a),rnd(a*10),p,rnd(a/2)],ex)});

const UL=['km','hm','dam','m','dm','cm','mm'],UM=['kg','hg','dag','g','dg','cg','mg'],UC=['hL','daL','L','dL','cL','mL'];
S('m_conv','Conversions de longueurs, masses et contenances',6,d=>{
 const fam=pick([UL,UM,UC]),nm=fam===UL?'longueur':fam===UM?'masse':'contenance';
 if(d>=2&&fam===UM&&Math.random()<.25){const t=dec(R(2,95),1);return qNum(`${F(t)} t = □ kg`,rnd(t*1000),[rnd(t*100),rnd(t*10000),rnd(t*10)],`1 tonne = 1 000 kg, donc ${F(t)} t = ${F(rnd(t*1000))} kg.`,{unit:'kg'})}
 let i,j;if(d===1){const pr=pick(fam===UL?[[0,3],[3,5],[3,6],[5,6]]:fam===UM?[[0,3],[3,6]]:[[2,5],[2,4],[2,3]]);[i,j]=Math.random()<.75?pr:[pr[1],pr[0]]}
 else{do{i=R(0,fam.length-1);j=R(0,fam.length-1)}while(i===j||Math.abs(i-j)>(d===2?3:4))}
 const st=j-i,k=d===1?0:R(0,2);let n;do{n=d===1?R(2,9)*(st<0?10**Math.min(-st,3):1):R(2,9999)}while(d>1&&n%10===0);
 const v=dec(n,k),a=rnd(v*10**st),f=10**Math.abs(st);
 return qNum(`${F(v)} ${fam[i]} = □ ${fam[j]}`,a,[rnd(a*10),rnd(a/10),rnd(v*10**(-st)),rnd(a*100)],`Pour une ${nm}, chaque rang vaut 10 fois le suivant. De ${fam[i]} à ${fam[j]}, on ${st>0?'multiplie':'divise'} par ${grp(f)} : ${F(v)} ${fam[i]} = ${F(a)} ${fam[j]}.`,{unit:fam[j]})});

const hm=m=>{const h=Math.floor(m/60)%24,mi=m%60;return `${h} h ${String(mi).padStart(2,'0')}`};
S('m_duree','Durées et horaires',6,d=>{
 if(d===1){const h=R(1,4),m=pick([5,10,15,20,30,40,45,50]);return qNum(`${h} h ${m} min = □ min`,h*60+m,[h*100+m,h*60,h*60+m+60,h+m],`1 h = 60 min, donc ${h} h = ${h*60} min, et ${h*60} + ${m} = ${h*60+m} min.`,{unit:'min'})}
 if(d===2){if(Math.random()<.5){const h=R(1,4),m=R(5,55),t=h*60+m;return qNum(`${t} min = ${h} h □ min`,m,[t-100*h,m+10,60-m,t%100],`${h} h = ${h*60} min, et ${t} − ${h*60} = ${m} min.`,{unit:'min'})}
  const q=pick([['un quart d\'heure',15],['une demi-heure',30],['trois quarts d\'heure',45]]);return qNum(`${cap(q[0])}, combien de minutes ?`,q[1],[25,50,75,q[1]+10],`1 h = 60 min : la moitié fait 30 min, le quart 15 min, les trois quarts 45 min.`,{unit:'min'})}
 const s=R(8*12,18*12)*5,du=R(4,40)*5,e=s+du,du2=`${Math.floor(du/60)} h ${String(du%60).padStart(2,'0')}`;
 return qCh(`Un film commence à ${hm(s)} et dure ${du2}. À quelle heure se termine-t-il ?`,hm(e),[hm(e+60),hm(e-10),hm(s+Math.floor(du/60)*60+(du%60)+40),hm(e+10)].filter(x=>x!==hm(e)),`On ajoute les heures puis les minutes, et 60 min font 1 h : ${hm(s)} + ${du2} = ${hm(e)}.`)});

S('m_perim','Périmètres',6,d=>{
 const u=pick(['cm','m']);
 if(d===3&&Math.random()<.5){const r=R(2,12),a=rnd(2*3.14*r);return qNum(`Calcule le périmètre d'un cercle de rayon ${r} ${u} (prends π ≈ 3,14).`,a,[rnd(3.14*r*r),rnd(3.14*r),rnd(2*r),rnd(a+3.14)],`Périmètre du cercle = 2 × π × rayon ≈ 2 × 3,14 × ${r} = ${F(a)} ${u}.`,{unit:u})}
 if(Math.random()<.35){const c=d===1?R(2,15):dec(R(12,95),1),a=rnd(4*c);return qNum(`Quel est le périmètre d'un carré de côté ${F(c)} ${u} ?`,a,[rnd(c*c),rnd(2*c),rnd(3*c),rnd(a+1)],`Le carré a 4 côtés égaux : 4 × ${F(c)} = ${F(a)} ${u}.`,{unit:u})}
 let L=d===1?R(4,15):dec(R(25,150),1),l=d===1?R(2,L-1):dec(R(10,Math.max(11,Math.round(L*10)-1)),1);if(l>=L)l=rnd(L-1);const a=rnd(2*(L+l));
 return qNum(`Quel est le périmètre de ce rectangle ?${figRect(L,l,u)}`,a,[rnd(L*l),rnd(L+l),rnd(2*L+l),rnd(a+2)],`Périmètre du rectangle = 2 × (longueur + largeur) = 2 × (${F(L)} + ${F(l)}) = ${F(a)} ${u}.`,{unit:u,fig:1})});

S('m_aire','Aires',6,d=>{
 const u=pick(['cm','m']),u2=u+'²',t=d===1?R(0,1):R(0,3);
 if(t===0){const L=R(3,15),l=R(2,L-1),a=L*l;return qNum(`Quelle est l'aire de ce rectangle (en ${u2}) ?${figRect(L,l,u)}`,a,[2*(L+l),L+l,a+L,a-l],`Aire du rectangle = longueur × largeur = ${L} × ${l} = ${a} ${u2}.`,{unit:u2,fig:1})}
 if(t===1){const c=R(2,12);return qNum(`Quelle est l'aire d'un carré de ${c} ${u} de côté (en ${u2}) ?`,c*c,[4*c,2*c,c*c+c],`Aire du carré = côté × côté = ${c} × ${c} = ${c*c} ${u2}.`,{unit:u2})}
 if(t===2){const b=R(2,14),h=R(2,12),a=rnd(b*h/2);return qNum(`Quelle est l'aire de ce triangle rectangle (en ${u2}) ?${figTri(b,h,u)}`,a,[b*h,b+h,rnd(a+b),rnd(b*h/4)],`Ce triangle est la moitié d'un rectangle de ${b} sur ${h} : ${b} × ${h} ÷ 2 = ${F(a)} ${u2}.`,{unit:u2,fig:1})}
 const L=R(6,14),l=R(4,9),c=R(2,Math.min(l,L)-2),a=L*l-c*c;
 return qNum(`On découpe un carré de ${c} ${u} de côté dans un coin d'un rectangle de ${L} ${u} sur ${l} ${u}. Quelle est l'aire de la forme qui reste (en ${u2}) ?`,a,[L*l,L*l-4*c,a+c*c+c,2*(L+l)],`Aire du rectangle : ${L} × ${l} = ${L*l} ${u2}. On enlève le carré : ${c} × ${c} = ${c*c}. Il reste ${L*l} − ${c*c} = ${a} ${u2}.`,{unit:u2})});

S('m_vol','Volumes du pavé droit et du cube',6,d=>{
 if(d===3){const L=pick([20,30,40,50,60]),l=pick([20,25,30]),h=pick([20,30,40]),v=L*l*h;return qNum(`Un aquarium a la forme d'un pavé droit de ${L} cm × ${l} cm × ${h} cm. Combien de litres d'eau peut-il contenir ? (1 L = 1 dm³ = 1 000 cm³)`,v/1000,[v/100,v/10000,v,v/1000+10],`Volume : ${L} × ${l} × ${h} = ${grp(v)} cm³. Et 1 000 cm³ = 1 L, donc ${grp(v)} cm³ = ${F(v/1000)} L.`,{unit:'L'})}
 if(Math.random()<.4){const c=R(2,d===1?6:10);return qNum(`Quel est le volume d'un cube de ${c} cm d'arête ?`,c**3,[c*c,3*c,6*c*c,12*c],`Volume du cube = arête × arête × arête = ${c} × ${c} × ${c} = ${c**3} cm³.`,{unit:'cm³'})}
 const L=R(3,12),l=R(2,8),h=R(2,10),v=L*l*h;return qNum(`Quel est le volume d'un pavé droit de ${L} cm de long, ${l} cm de large et ${h} cm de haut ?`,v,[L*l+h,2*(L*l+l*h+L*h),L+l+h,L*l],`Volume = longueur × largeur × hauteur = ${L} × ${l} × ${h} = ${v} cm³.`,{unit:'cm³'})});

S('m_angle','Angles',6,d=>{
 const T=['aigu','droit','obtus','plat'];
 if(d===3){const a=R(10,80);return qNum(`Deux angles côte à côte forment un angle droit. L'un mesure ${a}°. Combien mesure l'autre ?`,90-a,[180-a,a,100-a,90+a],`Un angle droit mesure 90° : 90 − ${a} = ${90-a}°.`,{unit:'°'})}
 if(d===2&&Math.random()<.5){const p=pick([['droit',90],['plat',180]]);return qNum(`Combien mesure un angle ${p[0]} ?`,p[1],[p[1]===90?180:90,360,45,100],`Un angle droit mesure 90° et un angle plat 180° (deux angles droits).`,{unit:'°'})}
 const a=pick([R(5,85),90,R(95,175),180]),t=a<90?0:a===90?1:a<180?2:3;
 return qCh(`Un angle de ${a}° est :`,T[t],T.filter((_,i)=>i!==t),`Aigu : moins de 90°. Droit : 90°. Obtus : entre 90° et 180°. Plat : 180°.`,{order:T})});

const POLY=[['triangle',3],['quadrilatère',4],['pentagone',5],['hexagone',6],['heptagone',7],['octogone',8],['décagone',10],['dodécagone',12]];
const GEO=[
 ['Un quadrilatère qui a quatre angles droits est toujours un :','rectangle',['carré','losange','trapèze'],'Quatre angles droits : c\'est un rectangle (le carré est un rectangle particulier, avec en plus 4 côtés égaux).'],
 ['Un quadrilatère qui a quatre côtés de même longueur est toujours un :','losange',['carré','rectangle','trapèze'],'Quatre côtés égaux : c\'est un losange (le carré est un losange particulier).'],
 ['Un quadrilatère qui a quatre côtés égaux et quatre angles droits est un :','carré',['losange','rectangle','parallélogramme'],'Le carré est à la fois un losange et un rectangle.'],
 ['Un triangle qui a trois côtés de même longueur est :','équilatéral',['isocèle','rectangle','quelconque'],'Équilatéral : trois côtés égaux (et trois angles de 60°).'],
 ['Un triangle qui a exactement deux côtés de même longueur est :','isocèle',['équilatéral','rectangle','quelconque'],'Isocèle : deux côtés égaux.'],
 ['Un triangle qui a un angle droit est :','rectangle',['isocèle','équilatéral','obtus'],'Un triangle rectangle a un angle droit.'],
 ['Deux droites qui se coupent en formant un angle droit sont :','perpendiculaires',['parallèles','confondues','égales'],'Perpendiculaires : elles se coupent à angle droit (symbole ⊥).'],
 ['Deux droites qui ne se coupent jamais sont :','parallèles',['perpendiculaires','sécantes','symétriques'],'Parallèles : elles ne se coupent jamais (symbole //).'],
 ['Combien un carré a-t-il d\'axes de symétrie ?','4',['2','1','0'],'Le carré a 4 axes : les 2 médianes et les 2 diagonales.'],
 ['Combien un rectangle (qui n\'est pas un carré) a-t-il d\'axes de symétrie ?','2',['4','1','0'],'Le rectangle a 2 axes : les droites qui passent par les milieux des côtés opposés. Ses diagonales ne sont pas des axes.'],
 ['Combien un triangle équilatéral a-t-il d\'axes de symétrie ?','3',['1','2','0'],'Un axe par sommet : 3 axes.'],
 ['Combien un triangle isocèle (non équilatéral) a-t-il d\'axes de symétrie ?','1',['2','3','0'],'Un seul axe : la médiatrice de la base.'],
 ['Combien un losange (qui n\'est pas un carré) a-t-il d\'axes de symétrie ?','2',['4','1','0'],'Les 2 diagonales du losange sont ses axes de symétrie.'],
 ['Le segment qui relie deux points d\'un cercle en passant par le centre s\'appelle :','un diamètre',['un rayon','une corde','un arc'],'Le diamètre passe par le centre ; il mesure deux fois le rayon.'],
 ['Un segment qui relie le centre d\'un cercle à un point du cercle est :','un rayon',['un diamètre','une corde','une tangente'],'Le rayon va du centre au cercle.'],
 ['Un solide qui a 6 faces carrées est :','un cube',['un pavé droit','une pyramide','un prisme'],'Le cube a 6 faces carrées, 12 arêtes et 8 sommets.'],
 ['Combien un pavé droit a-t-il d\'arêtes ?','12',['8','6','10'],'Un pavé droit a 6 faces, 12 arêtes et 8 sommets.'],
 ['Combien un cube a-t-il de sommets ?','8',['6','12','4'],'Un cube a 8 sommets, 12 arêtes et 6 faces.'],
 ['La droite perpendiculaire à un segment en son milieu s\'appelle :','la médiatrice',['la médiane','la bissectrice','la hauteur'],'La médiatrice coupe le segment en son milieu, à angle droit.']];
S('m_geo','Vocabulaire de géométrie',6,d=>{
 if(Math.random()<.3){const p=pick(POLY);if(Math.random()<.5)return qNum(`Combien de côtés a un ${p[0]} ?`,p[1],POLY.filter(x=>x!==p).map(x=>x[1]),`Un ${p[0]} a ${p[1]} côtés.`);
  return qCh(`Un polygone qui a ${p[1]} côtés s'appelle :`,`un ${p[0]}`,sample(POLY.filter(x=>x!==p),3).map(x=>`un ${x[0]}`),`${p[1]} côtés : ${p[0]}.`)}
 if(Math.random()<.25){const r=d===1?R(2,12):dec(R(15,99),1);if(Math.random()<.5)return qNum(`Un cercle a un rayon de ${F(r)} cm. Combien mesure son diamètre ?`,rnd(2*r),[rnd(r/2),r,rnd(4*r)],`Le diamètre mesure deux fois le rayon : 2 × ${F(r)} = ${F(rnd(2*r))} cm.`,{unit:'cm'});
  return qNum(`Un cercle a un diamètre de ${F(r)} cm. Combien mesure son rayon ?`,rnd(r/2),[rnd(2*r),r,rnd(r/4)],`Le rayon est la moitié du diamètre : ${F(r)} ÷ 2 = ${F(rnd(r/2))} cm.`,{unit:'cm'})}
 const g=pick(GEO);return qCh(g[0],g[1],g[2],g[3])});

S('m_pb','Problèmes',6,d=>{
 const p=who(),o=thing(),t=R(0,d===1?1:3);
 if(t===0){const a=R(5,30),b=R(2,9),c=R(3,8);return qNum(`${p.n} a ${a} ${o[1]}. ${cap(il(p))} en gagne ${b} chaque jour pendant ${c} jours. Combien en a-t-${il(p)} à la fin ?`,a+b*c,[a+b+c,(a+b)*c,a*b+c,b*c],`${b} × ${c} = ${b*c} ${o[1]} gagné${o[2]==='f'?'e':''}s, puis ${a} + ${b*c} = ${a+b*c}.`)}
 if(t===1){const b=R(3,12),q=R(3,12),r=R(1,b-1),a=b*q+r;return qNum(`${p.n} range ${a} ${o[1]} dans des boîtes de ${b}. Combien de boîtes pleines peut-${il(p)} remplir ?`,q,[q+1,r,a-b,q-1],`${a} = ${b} × ${q} + ${r} : ${q} boîtes pleines, et il reste ${r} ${o[1]}.`)}
 if(t===2){const b=R(4,12),q=R(3,12),r=R(1,b-1),a=b*q+r;return qNum(`${p.n} doit ranger ${a} ${o[1]} dans des boîtes de ${b}. Combien de boîtes lui faut-il pour tout ranger ?`,q+1,[q,r,q+r,q+2],`${a} = ${b} × ${q} + ${r} : ${q} boîtes pleines, plus une boîte pour les ${r} qui restent, soit ${q+1} boîtes.`)}
 const n=R(2,6),pu=dec(R(15,95),1),B=pick([10,20,50]),tot=rnd(n*pu);if(tot>=B)return qNum(`${p.n} achète ${n} ${o[1]} à ${F(pu)} € l'unité. Combien paie-t-${il(p)} ?`,tot,[rnd(tot+pu),rnd(pu+n),rnd(tot-1)],`${n} × ${F(pu)} = ${F(tot)} €.`,{unit:'€'});
 return qNum(`${p.n} achète ${n} ${o[1]} à ${F(pu)} € l'unité et paie avec un billet de ${B} €. Combien lui rend-on ?`,rnd(B-tot),[tot,rnd(B-pu),rnd(B-tot+1),rnd(B-n*Math.floor(pu))],`Prix : ${n} × ${F(pu)} = ${F(tot)} €. Monnaie : ${B} − ${F(tot)} = ${F(rnd(B-tot))} €.`,{unit:'€'})});

/* ===================== 5e ===================== */
S('m_relcmp','Comparer et ranger des nombres relatifs',5,d=>{
 if(d===1){const a=R(-15,15);let b;do{b=R(-15,15)}while(b===a);const s=a<b?'<':'>';return qCh(`Compare : ${sg(a)} □ ${sg(b)}`,s,['<','=','>'].filter(x=>x!==s),`${a<0&&b<0?'Entre deux nombres négatifs, le plus petit est celui qui est le plus loin de zéro. ':''}${sg(a)} ${s} ${sg(b)}.`,{order:['<','=','>']})}
 if(d===2&&Math.random()<.5){const a=R(-12,-1),b=R(1,12);return qNum(`Sur une droite graduée, A a pour abscisse ${sg(a)} et B a pour abscisse ${sg(b)}. Quelle est la distance AB ?`,b-a,[b+a,Math.abs(b+a),b,b-a+1].filter(x=>x>0),`De ${sg(a)} à 0 il y a ${-a} unités, puis de 0 à ${b} il y en a ${b} : ${-a} + ${b} = ${b-a}.`,{pos:1})}
 const set=new Set();while(set.size<4)set.add(d===3?dec(R(-99,99),1):R(-20,20));const up=Math.random()<.6,s=[...set].sort((a,b)=>up?a-b:b-a);
 return qOrd(`Range du plus ${up?'petit au plus grand':'grand au plus petit'}.`,s.map(sg),`Les nombres négatifs sont plus petits que les positifs ; entre deux négatifs, le plus petit est le plus éloigné de zéro.`)});

S('m_relop','Additions et soustractions de relatifs',5,d=>{
 const a=R(-15,15)||3,b=R(-15,15)||-4;
 if(d===1){const s=a+b;return qNum(`${rel(a)} + ${rel(b)} = □`,s,[-s,a-b,Math.abs(a)+Math.abs(b),-(Math.abs(a)+Math.abs(b))],`${(a<0)===(b<0)?'Même signe : on ajoute les distances à zéro et on garde le signe.':'Signes contraires : on fait la différence des distances à zéro et on prend le signe de celui qui est le plus loin de zéro.'} ${rel(a)} + ${rel(b)} = ${sg(s)}.`)}
 if(d===2){const s=a-b;return qNum(`${rel(a)} − ${rel(b)} = □`,s,[a+b,-s,-(a+b)],`Soustraire un nombre, c'est ajouter son opposé : ${rel(a)} − ${rel(b)} = ${rel(a)} + ${rel(-b)} = ${sg(s)}.`)}
 const c=R(-9,9)||5,s=a+b-c;return qNum(`${sg(a)} + ${rel(b)} − ${rel(c)} = □`,s,[a+b+c,-s,a-b-c],`On transforme la soustraction : ${sg(a)} + ${rel(b)} + ${rel(-c)} = ${sg(s)}.`)});

S('m_prio','Priorités opératoires',5,d=>{
 const a=R(2,12),b=R(2,9),c=R(2,9);let e,v,w;
 const t=d===1?R(0,1):d===2?R(2,4):R(4,6);
 if(t===0){e=`${a} + ${b} × ${c}`;v=a+b*c;w=(a+b)*c}else if(t===1){const A=b*c+a;e=`${A} − ${b} × ${c}`;v=A-b*c;w=(A-b)*c}
 else if(t===2){e=`(${a} + ${b}) × ${c}`;v=(a+b)*c;w=a+b*c}else if(t===3){const k=b*c;e=`${a} + ${k} ÷ ${c}`;v=a+b;w=(a+k)/c}
 else if(t===4){const dd=R(2,6);e=`${a} × ${b} − ${c} × ${dd}`;v=a*b-c*dd;w=(a*b-c)*dd}
 else if(t===5){const k=R(2,5),A=(b+c)*k+R(1,20);e=`${A} − (${b} + ${c}) × ${k}`;v=A-(b+c)*k;w=(A-b+c)*k}
 else{e=`${a} × (${b} + ${c}) − ${b}`;v=a*(b+c)-b;w=a*b+c-b}
 return qNum(`${e} = □`,v,[w,v+1,v-c,rnd(v*2)],`On calcule d'abord les parenthèses, puis les multiplications et divisions, et enfin les additions et soustractions : ${e} = ${sg(v)}.`)});

S('m_fracop','Additionner et soustraire des fractions',5,d=>{
 if(d===1){const dd=R(3,12),a=R(1,dd-2),b=R(1,dd-a-1),sub=Math.random()<.4&&a>b,n=sub?a-b:a+b,ans=frac(n,dd);
  return qNum(`${fr2(a,dd)} ${sub?'−':'+'} ${fr2(b,dd)} = □`,ans,[`${n}/${dd*2}`,frac(a*b,dd),`${n+1}/${dd}`],`Même dénominateur : on ${sub?'soustrait':'ajoute'} les numérateurs et on garde le dénominateur : ${n}/${dd}${frac(n,dd)!==`${n}/${dd}`?' = '+frac(n,dd):''}.`)}
 const d1=R(2,6),k=R(2,d===2?3:4),d2=d1*k,a=R(1,d1-1),b=R(1,d2-1),sub=d===3&&a*k>b,n=sub?a*k-b:a*k+b,ans=frac(n,d2);
 return qNum(`${fr2(a,d1)} ${sub?'−':'+'} ${fr2(b,d2)} = □`,ans,[frac(sub?a-b:a+b,d1+d2),frac(sub?a-b:a+b,d2),frac(n+1,d2)],`On met au même dénominateur : ${a}/${d1} = ${a*k}/${d2}. Puis ${a*k}/${d2} ${sub?'−':'+'} ${b}/${d2} = ${n}/${d2}${ans!==`${n}/${d2}`?' = '+ans:''}.`)});

S('m_fracsimp','Simplifier une fraction',5,d=>{
 let a,b;do{b=R(2,d===1?9:15);a=R(1,b*2)}while(gcd(a,b)!==1||b===1);const k=R(2,d===1?5:9),A=a*k,B=b*k,ans=`${a}/${b}`;
 return qNum(`Écris ${fr2(A,B)} sous forme de fraction irréductible.`,ans,[`${A/gcd(A,B)*(k>2?2:1)}/${B/gcd(A,B)*(k>2?2:1)}`,`${b}/${a}`,`${a+1}/${b}`,`${A/2|0}/${B/2|0}`].filter(x=>!/\/0$|^0\//.test(x)),`On divise le numérateur et le dénominateur par ${k} : ${A} ÷ ${k} = ${a} et ${B} ÷ ${k} = ${b}. On ne peut plus simplifier.`,{irr:1})});

S('m_litt','Calcul littéral',5,d=>{
 const x=R(2,9),a=R(2,9),b=R(1,12);
 if(d===1){const v=a*x+b;return qNum(`Calcule ${a}x + ${b} pour x = ${x}.`,v,[a+x+b,a*10+x+b,a*(x+b),v+a],`${a}x signifie ${a} × x : ${a} × ${x} + ${b} = ${a*x} + ${b} = ${v}.`)}
 if(d===2){if(Math.random()<.5){const v=a*(x+b);return qNum(`Calcule ${a}(x + ${b}) pour x = ${x}.`,v,[a*x+b,a+x+b,v+a],`${a}(x + ${b}) = ${a} × (${x} + ${b}) = ${a} × ${x+b} = ${v}.`)}
  const v=x*x+b;return qNum(`Calcule x² + ${b} pour x = ${x}.`,v,[2*x+b,x+b+2,v+x],`x² = x × x = ${x} × ${x} = ${x*x}, puis ${x*x} + ${b} = ${v}.`)}
 if(Math.random()<.5){const c=R(2,9),e=R(1,Math.min(a+c-1,9)),r=a+c-e;return qNum(`Réduis : ${a}x + ${c}x − ${e}x = □x`,r,[a+c+e,a*c-e,r+1],`On regroupe les x : (${a} + ${c} − ${e})x = ${r}x.`)}
 return qNum(`Développe : ${a}(x + ${b}) = ${a}x + □`,a*b,[b,a+b,a*b+a],`On distribue ${a} : ${a} × x + ${a} × ${b} = ${a}x + ${a*b}.`)});

S('m_egal','Tester une égalité',5,d=>{
 const a=R(2,9),x=R(1,9),b=R(1,15),c=a*x+b,t=Math.random()<.5?x:x+pick([-1,1,2]);
 if(d===3){const e=R(1,6),cc=R(1,9),rhs=e*x+cc,lhs=a*x+b,ok=lhs===rhs;return qON(`L'égalité ${a}x + ${b} = ${e}x + ${cc} est-elle vraie pour x = ${x} ?`,ok,`À gauche : ${a} × ${x} + ${b} = ${lhs}. À droite : ${e} × ${x} + ${cc} = ${rhs}. ${ok?'Les deux sont égaux.':'Ce n\'est pas égal.'}`)}
 return qON(`x = ${t} est-il solution de ${a}x + ${b} = ${c} ?`,t===x,`On remplace x par ${t} : ${a} × ${t} + ${b} = ${a*t+b}${a*t+b===c?' : on trouve bien '+c+'.':', et non '+c+'.'}`)});

S('m_pct5','Appliquer un pourcentage, échelles',5,d=>{
 if(d===3&&Math.random()<.5){const e=pick([10000,25000,50000,100000]),c=R(2,9),m=c*e/100;return qNum(`Sur une carte à l'échelle 1/${grp(e)}, deux villages sont à ${c} cm l'un de l'autre. Quelle est la distance réelle en mètres ?`,m,[m*10,m/10,c*e,m*100],`1 cm sur la carte = ${grp(e)} cm en vrai. ${c} × ${grp(e)} = ${grp(c*e)} cm = ${grp(m)} m.`,{unit:'m'})}
 const p=pick([10,20,25,15,30,5,40]),P=20*R(2,30),v=rnd(P*p/100),up=Math.random()<.4,a=rnd(up?P+v:P-v);
 return qNum(`Un article coûte ${P} €. Son prix ${up?'augmente':'baisse'} de ${p} %. Quel est son nouveau prix ?`,a,[v,rnd(up?P-v:P+v),rnd(P-p),rnd(P*p/10)],`${p} % de ${P} = ${F(v)} €. Nouveau prix : ${P} ${up?'+':'−'} ${F(v)} = ${F(a)} €.`,{unit:'€'})});

S('m_tri','Angles et triangles',5,d=>{
 if(d===3&&Math.random()<.5){const a=R(2,9),b=R(2,9),c=Math.random()<.5?R(Math.abs(a-b)+1,a+b-1):a+b+R(1,4),ok=c<a+b;
  return qON(`Peut-on construire un triangle dont les côtés mesurent ${a} cm, ${b} cm et ${c} cm ?`,ok,`Le plus grand côté doit être plus petit que la somme des deux autres : ${a} + ${b} = ${a+b}, et ${c} ${ok?'<':'≥'} ${a+b}.`)}
 const t=d===1?0:R(0,2);
 if(t===0){const a=R(20,100),b=R(20,150-a);return qNum(`Dans un triangle, deux angles mesurent ${a}° et ${b}°. Combien mesure le troisième ?`,180-a-b,[180-a,360-a-b,90-a-b+180,a+b],`La somme des angles d'un triangle vaut 180° : 180 − ${a} − ${b} = ${180-a-b}°.`,{unit:'°',pos:1})}
 if(t===1){const s=2*R(10,70);return qNum(`Un triangle isocèle a un angle au sommet de ${s}°. Combien mesure chacun des deux angles à la base ?`,(180-s)/2,[180-s,s,90-s/2+10],`Les deux angles à la base sont égaux : (180 − ${s}) ÷ 2 = ${(180-s)/2}°.`,{unit:'°'})}
 const a=R(15,75);return qNum(`Un triangle rectangle a un angle de ${a}°. Combien mesure son troisième angle ?`,90-a,[180-a,a,100-a],`L'angle droit fait 90°, donc les deux autres font 90° ensemble : 90 − ${a} = ${90-a}°.`,{unit:'°'})});

S('m_stats','Moyenne et étendue',5,d=>{
 const p=who(),n=d===1?R(3,4):R(4,6),m=R(8,15),v=[];let s=0;for(let i=0;i<n-1;i++){const x=Math.max(0,Math.min(20,m+R(-5,5)));v.push(x);s+=x}
 let last=m*n-s;if(last<0||last>20){last=Math.max(0,Math.min(20,last))}v.push(last);const tot=v.reduce((a,b)=>a+b,0),moy=rnd(tot/n);
 if(Math.random()<.35&&d>1){const e=Math.max(...v)-Math.min(...v);return qNum(`Notes ${de(p.n)} : ${v.join(' ; ')}. Quelle est l'étendue de cette série ?`,e,[moy,Math.max(...v),e+1],`Étendue = plus grande valeur − plus petite valeur = ${Math.max(...v)} − ${Math.min(...v)} = ${e}.`)}
 return qNum(`Notes ${de(p.n)} : ${v.join(' ; ')}. Quelle est sa moyenne ?`,moy,[tot,rnd(tot/(n+1)),rnd(moy+1),Math.round((Math.max(...v)+Math.min(...v))/2)],`On additionne les notes : ${v.join(' + ')} = ${tot}. On divise par le nombre de notes : ${tot} ÷ ${n} = ${F(moy)}.`)});

const PREM=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97];
const dec1=n=>{for(let k=2;k<n;k++)if(n%k===0)return `${n} = ${k} × ${n/k}`;return ''};
S('m_prem','Nombres premiers',5,d=>{
 const pieges=[1,9,15,21,27,33,39,49,51,57,63,69,77,81,87,91,93];
 if(d===1){const p=pick(PREM.slice(0,15)),w=sample(pieges.filter(x=>x<60),3);return qCh('Lequel de ces nombres est premier ?',String(p),w.map(String),`${p} n'a que deux diviseurs : 1 et lui-même. ${w.map(x=>x===1?'1 n\'a qu\'un seul diviseur, il n\'est pas premier':dec1(x)).join(' ; ')}.`)}
 const pr=sample(PREM.filter(x=>x<(d===2?50:100)),R(2,3)),np=sample(pieges.filter(x=>x<(d===2?60:100)),6-pr.length),L=shuffle([...pr,...np]);
 return qMulti('Touche tous les nombres premiers.',L.map(String),L.map((x,i)=>PREM.includes(x)?i:-1).filter(i=>i>=0),`Un nombre premier a exactement deux diviseurs : 1 et lui-même. Pièges : ${np.map(x=>x===1?'1 (un seul diviseur)':dec1(x)).join(' ; ')}.`)});

S('m_proba','Probabilités',5,d=>{
 const t=d===1?0:R(0,2);
 if(t===0){const ev=pick([['un nombre pair',[2,4,6]],['un 6',[6]],['un nombre plus grand que 4',[5,6]],['un multiple de 3',[3,6]],['un nombre impair',[1,3,5]],['un nombre inférieur à 3',[1,2]]]),k=ev[1].length;
  return qNum(`On lance un dé équilibré à 6 faces. Quelle est la probabilité d'obtenir ${ev[0]} ?`,frac(k,6),[frac(6-k,6),`1/${k+1}`,`${k}/10`,`1/6`],`Issues favorables : ${ev[1].join(', ')} (${k} sur 6). Probabilité : ${k}/6${frac(k,6)!==`${k}/6`?' = '+frac(k,6):''}.`)}
 if(t===1){const r=R(1,7),b=R(1,7),j=R(0,4),T=r+b+j;return qNum(`Un sac contient ${r} boule${r>1?'s':''} rouge${r>1?'s':''}${j?', ':' et '}${b} bleue${b>1?'s':''}${j?` et ${j} jaune${j>1?'s':''}`:''}. On tire une boule au hasard. Quelle est la probabilité qu'elle soit rouge ?`,frac(r,T),[`${r}/${T-r}`,frac(T-r,T),`1/${T}`,frac(r,T+1)],`Il y a ${T} boules dont ${r} rouge${r>1?'s':''} : ${r}/${T}${frac(r,T)!==`${r}/${T}`?' = '+frac(r,T):''}.`)}
 const N=pick([10,12,20]),ev=pick([['un multiple de 3',x=>x%3===0],['un nombre pair',x=>x%2===0],['un multiple de 5',x=>x%5===0],['un nombre premier',x=>PREM.includes(x)]]),k=[...Array(N)].map((_,i)=>i+1).filter(ev[1]).length;
 return qNum(`On tire au hasard une carte parmi ${N} cartes numérotées de 1 à ${N}. Quelle est la probabilité d'obtenir ${ev[0]} ?`,frac(k,N),[frac(N-k,N),`1/${k}`,frac(k+1,N)],`Il y a ${k} cartes favorables sur ${N} : ${k}/${N}${frac(k,N)!==`${k}/${N}`?' = '+frac(k,N):''}.`)});

S('m_aire5','Aires : parallélogramme, triangle, disque',5,d=>{
 const u=pick(['cm','m']),u2=u+'²',t=d===1?R(0,1):R(0,2);
 if(t===0){const b=R(3,15),h=R(2,10);return qNum(`Un parallélogramme a une base de ${b} ${u} et une hauteur relative de ${h} ${u}. Quelle est son aire (en ${u2}) ?`,b*h,[rnd(b*h/2),2*(b+h),b+h],`Aire du parallélogramme = base × hauteur = ${b} × ${h} = ${b*h} ${u2}.`,{unit:u2})}
 if(t===1){const b=R(3,16),h=R(2,12),a=rnd(b*h/2);return qNum(`Un triangle a une base de ${b} ${u} et une hauteur relative à cette base de ${h} ${u}. Quelle est son aire (en ${u2}) ?`,a,[b*h,b+h,rnd(a+h)],`Aire du triangle = base × hauteur ÷ 2 = ${b} × ${h} ÷ 2 = ${F(a)} ${u2}.`,{unit:u2})}
 const r=R(1,10),a=rnd(3.14*r*r);return qNum(`Quelle est l'aire d'un disque de rayon ${r} ${u} (prends π ≈ 3,14) ?`,a,[rnd(2*3.14*r),rnd(3.14*r),rnd(3.14*2*r*2*r)],`Aire du disque = π × rayon × rayon ≈ 3,14 × ${r} × ${r} = ${F(a)} ${u2}.`,{unit:u2})});

S('m_vol5','Volumes : prisme droit et cylindre',5,d=>{
 if(d<3||Math.random()<.5){const A=R(4,30),h=R(2,12);return qNum(`Un prisme droit a une base d'aire ${A} cm² et une hauteur de ${h} cm. Quel est son volume ?`,A*h,[A+h,rnd(A*h/2),A*h*2],`Volume du prisme droit = aire de la base × hauteur = ${A} × ${h} = ${A*h} cm³.`,{unit:'cm³'})}
 const r=R(1,6),h=R(2,15),v=rnd(3.14*r*r*h);return qNum(`Un cylindre a un rayon de ${r} cm et une hauteur de ${h} cm. Quel est son volume (prends π ≈ 3,14) ?`,v,[rnd(2*3.14*r*h),rnd(3.14*r*h),rnd(3.14*r*r)],`Volume du cylindre = π × r × r × hauteur ≈ 3,14 × ${r} × ${r} × ${h} = ${F(v)} cm³.`,{unit:'cm³'})});
})();
