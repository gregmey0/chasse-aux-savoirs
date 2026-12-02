/* Chasse aux savoirs — interface : joueurs, thèmes, séries de questions, boosters, collections, zone parents. */
'use strict';
(()=>{
const app=document.getElementById('app');
const $=s=>document.querySelector(s);
const on=(sel,fn)=>{const e=document.querySelector(sel);if(e)e.onclick=fn};
const KEY='chasse-savoirs-v1';
let S=null;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||!Array.isArray(S.profiles))S={profiles:[],sound:true,voice:false};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
const THEMES=['pokemon','sport','animaux','fiction'];
const TH={pokemon:{nom:'Pokémon',ic:'⚡',sub:'Toutes les générations'},sport:{nom:'Sportifs',ic:'🏆',sub:'Légendes du sport'},animaux:{nom:'Animaux',ic:'🐾',sub:'Du monde entier'},fiction:{nom:'Fiction',ic:'🦸',sub:'Super-héros, manga, jeux vidéo'}};
const fix=p=>{p.col=p.col||{};THEMES.forEach(t=>{const c=p.col[t]=p.col[t]||{};c.owned=c.owned||{};c.gen=c.gen||1;c.last=c.last||[]});p.packs=p.packs||[];p.sk=p.sk||{};p.dust=p.dust||0;p.cl=p.cl||6;p.mode=p.mode||'auto';p.theme=p.theme||'pokemon';p.sets=p.sets||0;p.okTot=p.okTot||0;return p};
S.profiles.forEach(fix);
let P=null,G=null,CV={gen:1,f:'all'},PV=0,SCR='';
const RAR={C:{nom:'Commun',cost:5,dust:1},R:{nom:'Rare',cost:10,dust:2},L:{nom:'Légendaire',cost:30,dust:5}};
const ORDR={C:0,R:1,L:2};
const COLORS=['#ff5964','#2f80ed','#2fbf71','#8b5cf6','#ff9f1c','#00b8a9'];
const BRAVO=['Bravo !','Excellent !','Bien vu !','Exact !','Parfait !','Impeccable !'];
const inGen=(t,g)=>COLLS[t].items.filter(p=>p.g===g);
const cnt=t=>Object.keys(P.col[t].owned).length;
const totOf=p=>THEMES.reduce((a,t)=>a+Object.keys(p.col[t].owned).length,0);
const tot=()=>totOf(P);
let LASTM='gen';
const setTheme=t=>{P.theme=t;THEME=t;document.body.dataset.th=t};

/* ---------- Drapeaux : vérifie que l'appareil sait les dessiner (sinon on évite les questions de drapeaux) ---------- */
try{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');x.font='28px sans-serif';x.fillText('\u{1F1EB}\u{1F1F7}',0,28);const d=x.getImageData(0,0,32,32).data;let col=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>0&&Math.abs(d[i]-d[i+2])>60)col++;window.FLAGOK=col>20}catch(e){window.FLAGOK=false}

/* ---------- Sons et voix ---------- */
let AC=null;const ac=()=>(AC=AC||new(window.AudioContext||window.webkitAudioContext)());
function tone(fs,dur=.12,type='sine',vol=.18,gap=.09){if(!S.sound)return;try{const c=ac(),t0=c.currentTime;fs.forEach((f,i)=>{const o=c.createOscillator(),g=c.createGain(),t=t0+i*gap;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(c.destination);o.start(t);o.stop(t+dur+.02)})}catch(e){}}
function noise(dur=.4){if(!S.sound)return;try{const c=ac(),b=c.createBuffer(1,Math.floor(c.sampleRate*dur),c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);const s=c.createBufferSource(),g=c.createGain();g.gain.value=.25;s.buffer=b;s.connect(g).connect(c.destination);s.start()}catch(e){}}
const SFX={ok:()=>tone([660,880],.15,'triangle'),ko:()=>tone([300,220],.2,'sine',.15,.12),tap:()=>tone([440],.05,'square',.05),rip:()=>noise(.45),flip:()=>tone([520],.08,'triangle',.12),
 rare:()=>tone([523,659,784,1047],.18,'triangle',.16,.08),leg:()=>tone([523,659,784,1047,1319,1568],.3,'triangle',.18,.1),win:()=>tone([523,659,784,1047],.25,'triangle',.16,.12),dust:()=>tone([1200,1500],.08,'sine',.1,.05)};
const plain=h=>String(h).replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<span class="fr"><i>([^<]*)<\/i><i>([^<]*)<\/i><\/span>/g,' $1 sur $2 ').replace(/<[^>]+>/g,' ').replace(/□/g,' … ').replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').trim();
function speak(t){try{if(!S.voice)return;t=plain(t).replace(/×/g,' fois ').replace(/÷/g,' divisé par ').replace(/−/g,' moins ');if(window.AndroidApp){window.AndroidApp.speak(t);return}if(!('speechSynthesis' in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';u.rate=.95;const v=speechSynthesis.getVoices().find(v=>/^fr/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}

/* ---------- Icônes ---------- */
const sv=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC={back:sv('<path d="M15 5l-7 7 7 7"/>'),close:sv('<path d="M6 6l12 12M18 6L6 18"/>'),
 gear:sv('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>'),
 sound:sv('<path d="M4 9.5h3.5L12 5v14l-4.5-4.5H4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12"/>'),
 grid:sv('<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>'),
 dust:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5l2.6 7.9 7.9 2.6-7.9 2.6L12 22.5l-2.6-7.9L1.5 12l7.9-2.6z" fill="currentColor"/></svg>',
 plus:sv('<path d="M12 5v14M5 12h14"/>'),lock:sv('<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 018 0v2.5"/>'),
 star:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" fill="currentColor"/></svg>',
 bksp:sv('<path d="M9 5h11v14H9l-6-7z"/><path d="M12.5 9.5l5 5M17.5 9.5l-5 5"/>'),check:sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>')};
const EMB=t=>`<span class="emb">${TH[t].ic}</span>`;
const PACKC={pokemon:['#ff5964','#ffb02e','#8b5cf6'],sport:['#16a34a','#0ea5e9','#1e3a8a'],animaux:['#f59e0b','#84cc16','#0f766e'],fiction:['#ef4444','#8b5cf6','#0ea5e9']};
let packN=0;
function packSVG(t,n){const W=200,H=300,T=46,k=++packN,c=PACKC[t];let top='M0 10';for(let x=0;x<W;x+=10)top+=` L${x+5} 0 L${x+10} 10`;top+=` L${W} ${T} L0 ${T}Z`;
 let body=`M0 ${T} L${W} ${T} L${W} ${H-10}`;for(let x=W;x>0;x-=10)body+=` L${x-5} ${H} L${x-10} ${H-10}`;body+='Z';
 return `<svg viewBox="-6 -6 212 312" aria-hidden="true"><defs><linearGradient id="pg${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".5" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient><linearGradient id="ps${k}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><clipPath id="pc${k}"><path d="${body}"/></clipPath></defs>
 <g><path d="${body}" fill="url(#pg${k})"/><g clip-path="url(#pc${k})"><rect class="sheen" x="-90" y="0" width="70" height="${H}" fill="url(#ps${k})" transform="skewX(-12)"/></g>
 <circle cx="100" cy="135" r="58" fill="#fff" opacity=".95"/><text x="100" y="158" text-anchor="middle" font-size="64">${TH[t].ic}</text><text x="100" y="236" text-anchor="middle" font-size="34" font-weight="800" fill="#fff" font-family="Baloo 2,sans-serif">BOOSTER</text><text x="100" y="268" text-anchor="middle" font-size="19" font-weight="700" fill="#fff" opacity=".92" font-family="Baloo 2,sans-serif">${TH[t].nom} · ${n} cartes</text></g>
 <g class="ptop"><path d="${top}" fill="url(#pg${k})"/><path d="${top}" fill="#1d2a4d" opacity=".14"/></g><line class="tline" x1="2" y1="${T}" x2="${W-2}" y2="${T}" stroke="#fff" stroke-width="2.5" stroke-dasharray="7 6"/></svg>`}

/* ---------- Images ajoutées par les parents (sportifs, personnages de fiction) : gardées sur l'appareil (IndexedDB), jamais en ligne ---------- */
const SPIMG={},SPCR={},FIMG={};
const imgKey=(t,id)=>t==='fiction'?'fiction:'+id:id;
const IDB={p:null,open(){return this.p||(this.p=new Promise((res,rej)=>{const r=indexedDB.open('chasse-savoirs-photos',1);r.onupgradeneeded=()=>r.result.createObjectStore('sport');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}))},
 async tx(mode,fn){const db=await this.open();return new Promise((res,rej)=>{const t=db.transaction('sport',mode),st=t.objectStore('sport');let out;fn(st,v=>out=v);t.oncomplete=()=>res(out);t.onerror=()=>rej(t.error)})},
 put(k,v){return this.tx('readwrite',st=>st.put(v,k))},del(k){return this.tx('readwrite',st=>st.delete(k))},clear(){return this.tx('readwrite',st=>st.clear())},
 all(){return this.tx('readonly',(st,set)=>{const o={};const c=st.openCursor();c.onsuccess=()=>{const k=c.result;if(k){o[k.key]=k.value;k.continue()}else set(o)}})}};
function setImg(id,b,cr,t='sport'){const M=t==='fiction'?FIMG:SPIMG;if(M[id])URL.revokeObjectURL(M[id]);if(b){M[id]=URL.createObjectURL(b);if(t==='sport')SPCR[id]=cr||null}else{delete M[id];if(t==='sport')delete SPCR[id]}}
const normN=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z]/g,'');
/* Photo d'un sportif : celle importée par les parents, sinon celle incluse dans l'appli. */
const spPhoto=p=>SPIMG[p.id]||(typeof SPPH!=='undefined'&&SPPH[normN(p.n)]?`photos/sport/${normN(p.n)}.jpg`:null);
const spCredit=p=>SPCR[p.id]||(typeof SPPH!=='undefined'&&SPPH[normN(p.n)]?{a:SPPH[normN(p.n)][0],l:SPPH[normN(p.n)][1]}:null);
COLLS.sport.art=spPhoto;COLLS.sport.spr=spPhoto;COLLS.fiction.art=COLLS.fiction.spr=p=>FIMG[p.id]||null;
function nameIndex(t){const o={};COLLS[t].items.forEach(p=>{o[normN(p.n)]=p;if(t==='sport'&&ALIAS[p.n])o[normN(ALIAS[p.n])]=p});return o}
function csvRows(t){const rows=[],d=(t.split('\n')[0].match(/;/g)||[]).length>=(t.split('\n')[0].match(/,/g)||[]).length?';':',';let row=[],f='',q=false;
 for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}else if(c==='"')q=true;else if(c===d){row.push(f);f=''}else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;row.push(f);rows.push(row);row=[];f=''}else f+=c}
 if(f||row.length){row.push(f);rows.push(row)}return rows}
function parseCredits(t){const r=csvRows(t.replace(/^﻿/,'')),h=r[0].map(x=>x.toLowerCase()),col=re=>h.findIndex(x=>re.test(x));
 const cf=col(/fichier|file/),cn=col(/sporti|nom|name/),ca=col(/auteur|author/),cl=h.findIndex(x=>/licen/.test(x)&&!/lien|url|link/.test(x)),o={};
 for(const x of r.slice(1)){if(!x[cf])continue;o[x[cf].trim()]={n:cn>=0?x[cn]:'',a:ca>=0?x[ca]:'',l:cl>=0?x[cl]:''}}return o}
async function readZip(file,onEntry){const buf=new Uint8Array(await file.arrayBuffer()),dv=new DataView(buf.buffer);let e=buf.length-22;while(e>=0&&dv.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw new Error('zip');
 const n=dv.getUint16(e+10,true),dec=new TextDecoder();let p=dv.getUint32(e+16,true);
 for(let i=0;i<n;i++){if(dv.getUint32(p,true)!==0x02014b50)break;const m=dv.getUint16(p+10,true),cs=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),kl=dv.getUint16(p+32,true),lo=dv.getUint32(p+42,true),name=dec.decode(buf.subarray(p+46,p+46+nl));p+=46+nl+xl+kl;
  if(name.endsWith('/')||/(^|\/)(__MACOSX|\.)/.test(name))continue;const ds=lo+30+dv.getUint16(lo+26,true)+dv.getUint16(lo+28,true),data=buf.slice(ds,ds+cs);
  onEntry(name,async()=>m===0?new Blob([data]):m===8?await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob():null)}}
async function shrink(b){const bm=await createImageBitmap(b),s=Math.min(1,360/bm.width),c=document.createElement('canvas');c.width=Math.round(bm.width*s);c.height=Math.round(bm.height*s);c.getContext('2d').drawImage(bm,0,0,c.width,c.height);if(bm.close)bm.close();return new Promise(r=>c.toBlob(r,'image/jpeg',.82))}
let UNMATCHED=[],UNMT='sport';
async function importPhotos(files,say,t='sport'){const ent=[];
 for(const f of files){if(/\.zip$/i.test(f.name)||/zip/.test(f.type)){if(typeof DecompressionStream==='undefined')throw new Error('nozip');await readZip(f,(name,get)=>ent.push({name,get}))}else ent.push({name:f.name,get:async()=>f})}
 let cred={};const csv=ent.find(e=>/\.csv$/i.test(e.name));if(csv)cred=parseCredits(await (await csv.get()).text());
 const idx=nameIndex(t),imgs=ent.filter(e=>/\.(jpe?g|png|webp)$/i.test(e.name)),miss=[];let ok=0;
 for(let i=0;i<imgs.length;i++){const e=imgs[i],base=e.name.split('/').pop(),cr=cred[base]||null,p=(cr&&cr.n&&idx[normN(cr.n)])||idx[normN(base.replace(/\.[^.]+$/,''))];
  if(i%10===0)say(`Import en cours : ${i+1} / ${imgs.length}…`);
  if(!p){miss.push({base,get:e.get,cr});continue}
  try{const b=await shrink(await e.get());await IDB.put(imgKey(t,p.id),{b,cr});setImg(p.id,b,cr,t);ok++}catch(err){miss.push({base,get:e.get,cr})}}
 UNMATCHED=miss;UNMT=t;return{ok,miss:miss.length,total:imgs.length}}
async function loadPhotos(){try{const all=await IDB.all();for(const[k,v]of Object.entries(all))if(v&&v.b){if(/^fiction:/.test(k))setImg(+k.slice(8),v.b,v.cr,'fiction');else setImg(+k,v.b,v.cr)}
 if(Object.keys(all).length){if(SCR==='home')scrHome();else if(SCR==='col')scrCol();else if(SCR==='profiles')scrProfiles()}}catch(e){}}

/* ---------- Cartes ---------- */
function artHTML(t,p,o={}){const C=COLLS[t];
 if(t==='pokemon')return `<img class="pk ${o.sil?'sil':''}" crossorigin="anonymous" src="${C.art(p)}" alt="">`;
 if(t==='sport'){const u=!o.sil&&spPhoto(p);return u?`<span class="aph sph">${C.face(p)}<img src="${u}" alt=""><span class="phfl">${flagOf(p.c)}</span><span class="phsp">${SPORTS[p.sp][1]} ${SPORTS[p.sp][0]}</span></span>`:`<span class="${o.sil?'silf':''}">${C.face(p)}</span>`}
 if(t==='fiction'){const u=!o.sil&&FIMG[p.id];return u?`<span class="aph sph">${C.face(p)}<img src="${u}" alt=""><span class="phfl">${UNIV[p.u].ic}</span><span class="phsp">${UNIV[p.u].nom}</span></span>`:`<span class="${o.sil?'silf':''}">${C.face(p)}</span>`}
 const u=C.art(p);return `<span class="aph ${o.sil?'silp':''}">${C.face(p)}<img data-sci="${esc(p.sci)}" crossorigin="anonymous" ${u?`src="${u}"`:''} alt=""></span>`}
function cardHTML(t,p,o={}){return `<button class="card th-${t} r-${p.r} ${o.flip?'flip':''} ${o.hint?'hint-'+p.r:''}" ${o.i!=null?`data-i="${o.i}"`:''} ${o.id?`data-id="${p.id}"`:''} style="--d:${o.d||0}ms" aria-label="${o.flip&&!o.sil?esc(p.n):'Carte'}">
 <span class="cin"><span class="cback">${EMB(t)}</span><span class="cface"><span class="ch"><b>${o.sil?'?':esc(p.n)}</b><i>${o.sil&&t!=='pokemon'?'':COLLS[t].num(p)}</i></span><span class="cart">${artHTML(t,p,o)}</span><span class="cr">${RAR[p.r].nom}</span></span></span><span class="badge"></span></button>`}
function miniHTML(t,p,sil){const C=COLLS[t];if(t==='pokemon')return `<img class="spr ${sil?'sil':''}" loading="lazy" crossorigin="anonymous" src="${C.spr(p)}" alt="">`;
 if(t==='sport'){const u=!sil&&spPhoto(p);return u?`<span class="aph mini sph"><img loading="lazy" src="${u}" alt=""><i>${flagOf(p.c)}</i></span>`:`<span class="${sil?'silf':''}">${C.mini(p)}</span>`}
 if(t==='fiction'){const u=!sil&&FIMG[p.id];return u?`<span class="aph mini sph"><img loading="lazy" src="${u}" alt=""><i>${UNIV[p.u].ic}</i></span>`:`<span class="${sil?'silf':''}">${C.mini(p)}</span>`}const u=C.spr(p);return `<span class="aph mini ${sil?'silp':''}">${C.mini(p)}<img data-sci="${esc(p.sci)}" loading="lazy" crossorigin="anonymous" ${u?`src="${u}"`:''} alt=""></span>`}
function refreshImgs(){document.querySelectorAll('img[data-sci]:not([src])').forEach(im=>{const u=IMGMAP[im.dataset.sci];if(u)im.src=u})}
document.addEventListener('load',e=>{if(e.target&&e.target.tagName==='IMG')e.target.classList.add('ok')},true);
document.addEventListener('error',e=>{if(e.target&&e.target.tagName==='IMG'){e.target.classList.add('err');if(e.target.dataset.sci)e.target.remove()}},true);
function needImgs(t,list){if(t==='animaux')COLLS.animaux.fetch(list,refreshImgs)}
function avatar(p,cls=''){const f=p.fav,C=f&&COLLS[f.t],it=C&&C.items[f.id-1];
 if(it){if(f.t==='pokemon')return `<span class="av ${cls}" style="--pc:${p.color}"><img crossorigin="anonymous" src="${C.art(it)}" alt=""></span>`;
  if(f.t==='sport')return `<span class="av ${cls} avp" style="--pc:${SPORTS[it.sp][2]}"><span class="ave">${SPORTS[it.sp][1]}</span>${spPhoto(it)?`<img class="cov" src="${spPhoto(it)}" alt="">`:''}</span>`;
  if(f.t==='fiction')return `<span class="av ${cls} avp" style="--pc:${UNIV[it.u].col}"><span class="ave">${UNIV[it.u].ic}</span>${FIMG[it.id]?`<img class="cov" src="${FIMG[it.id]}" alt="">`:''}</span>`;
  const u=C.art(it);return `<span class="av ${cls} avp" style="--pc:${p.color}"><span class="ave">${it.e}</span>${u?`<img class="cov" crossorigin="anonymous" src="${u}" alt="">`:''}</span>`}
 return `<span class="av ${cls}" style="--pc:${p.color}">${esc((p.name||'?')[0].toUpperCase())}</span>`}
function preload(t,list){if(t==='pokemon')list.forEach(p=>{const im=new Image();im.crossOrigin='anonymous';im.src=COLLS.pokemon.art(p)});needImgs(t,list)}

/* ---------- Effets et fenêtres ---------- */
function confetti(n=90){const b=document.createElement('div');b.className='conf';for(let i=0;i<n;i++){const s=document.createElement('i');s.style.left=Math.random()*100+'%';s.style.background=pick(['#ffd23f','#ff5964','#46a6ff','#2fbf71','#8b5cf6','#fff']);s.style.animationDelay=Math.random()*.5+'s';s.style.animationDuration=1.6+Math.random()*1.5+'s';s.style.setProperty('--x',(Math.random()*2-1)*18+'vw');b.appendChild(s)}document.body.appendChild(b);setTimeout(()=>b.remove(),3800)}
function flash(){const f=document.createElement('div');f.className='flash';document.body.appendChild(f);setTimeout(()=>f.remove(),800)}
function modal(html,cls=''){closeModal();const m=document.createElement('div');m.className='mod '+cls;m.innerHTML=`<div class="mbox">${html}</div>`;document.body.appendChild(m);m.addEventListener('click',e=>{if(e.target===m&&!m.dataset.sticky)closeModal()});return m}
function closeModal(){document.querySelectorAll('.mod').forEach(m=>m.remove())}
function confirmBox(title,text,okLabel,fn,danger=true){modal(`<h3>${title}</h3><p>${text}</p><div class="mrow"><button class="btn" id="mno">Annuler</button><button class="btn ${danger?'r':'y'}" id="myes">${okLabel}</button></div>`);on('#mno',closeModal);on('#myes',()=>{closeModal();fn()})}
function genModal(t,list){const g=list[list.length-1],G2=COLLS[t].gens;confetti(140);SFX.leg();modal(`<h3>${G2[g-2].nom} : complet !</h3><p>Bravo, tu as ${/^Lot/.test(G2[g-2].nom)?`toutes les cartes du ${G2[g-2].nom}`:`toute la série « ${G2[g-2].nom} »`}.<br>Les boosters ${TH[t].nom} contiennent maintenant : <b>${G2[g-1].nom}</b>.</p><button class="btn y big" id="mok">Génial !</button>`);on('#mok',closeModal)}

/* ---------- Écran : joueurs ---------- */
function scrProfiles(){SCR='profiles';P=null;G=null;document.body.dataset.th=S.lastTh||'pokemon';
 app.innerHTML=`<div class="scr"><header class="top"><h1 class="logo">Chasse aux savoirs</h1><button class="ibtn" id="parent">${IC.gear}<span>Parents</span></button></header>
 <p class="sub">${S.profiles.length?'Qui joue ?':'Bienvenue ! Crée le premier joueur.'}</p>
 <div class="plist">${S.profiles.map((p,i)=>`<button class="ptile" data-i="${i}">${avatar(p)}<b>${esc(p.name)}</b><small>${p.cl}e · ${plural(totOf(p),'carte')}</small></button>`).join('')}
 <button class="ptile add" id="add">${IC.plus}<b>Nouveau joueur</b></button></div></div>`;
 app.querySelectorAll('.ptile[data-i]').forEach(b=>b.onclick=()=>enter(+b.dataset.i));on('#add',newProfile);on('#parent',parentGate)}
function enter(i){P=fix(S.profiles[i]);setTheme(P.theme);CV={gen:P.col[P.theme].gen,f:'all'};if(!cnt(P.theme))scrStarter();else scrHome()}
function newProfile(){let col=COLORS[S.profiles.length%COLORS.length],cl=6;
 modal(`<h3>Nouveau joueur</h3><input id="nm" maxlength="14" placeholder="Prénom" autocomplete="off" aria-label="Prénom">
 <div class="sw">${COLORS.map(c=>`<button class="swc ${c===col?'on':''}" data-c="${c}" style="background:${c}" aria-label="Couleur"></button>`).join('')}</div>
 <div class="prow"><span>Classe</span><div class="gtabs" id="cls">${[6,5].map(c=>`<button class="chip ${c===cl?'on':''}" data-cl="${c}">${c}e</button>`).join('')}</div><small>Les questions suivent le programme de cette classe, puis s'adaptent aux réussites.</small></div>
 <div class="mrow"><button class="btn" id="mno">Annuler</button><button class="btn y" id="mok">Créer</button></div>`);
 document.querySelectorAll('.swc').forEach(b=>b.onclick=()=>{col=b.dataset.c;document.querySelectorAll('.swc').forEach(x=>x.classList.toggle('on',x===b))});
 document.querySelectorAll('[data-cl]').forEach(b=>b.onclick=()=>{cl=+b.dataset.cl;document.querySelectorAll('[data-cl]').forEach(x=>x.classList.toggle('on',x===b))});
 on('#mno',closeModal);
 on('#mok',()=>{const name=$('#nm').value.trim();if(!name){$('#nm').focus();return}
  const p=fix({id:Date.now(),name,color:col,cl});S.profiles.push(p);save();closeModal();P=p;scrTheme(true)})}
function scrTheme(first){SCR='theme';
 app.innerHTML=`<div class="scr"><header class="top">${first?'<span></span>':`<button class="ibtn" id="back">${IC.back}<span>Retour</span></button>`}<h2 class="ttl">${esc(P.name)}, choisis ton thème</h2><span style="width:3rem"></span></header>
 <div class="thl">${THEMES.map(t=>`<button class="thtile th-${t}" data-t="${t}"><span class="thi">${TH[t].ic}</span><b>${TH[t].nom}</b><small>${TH[t].sub}<br>${fmt(COLLS[t].items.length)} cartes</small></button>`).join('')}</div>
 <p class="tip">Tu pourras changer de thème quand tu veux depuis l'accueil.</p></div>`;
 on('#back',scrHome);app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{setTheme(b.dataset.t);S.lastTh=b.dataset.t;save();if(!cnt(P.theme))scrStarter();else scrHome()})}
function scrStarter(){SCR='starter';const t=P.theme,st=COLLS[t].starters();preload(t,st);
 app.innerHTML=`<div class="scr boost"><div class="stage"><h2 class="ttl">${esc(P.name)}, choisis ta première carte ${TH[t].nom} !</h2><div class="row" style="--n:3">${st.map((p,i)=>cardHTML(t,p,{flip:true,id:1,d:i*120})).join('')}</div><p class="tip">Touche la carte de ton choix</p></div></div>`;
 app.querySelectorAll('.card').forEach(b=>b.onclick=()=>{const p=COLLS[t].items[+b.dataset.id-1];P.col[t].owned[p.id]=1;if(!P.fav)P.fav={t,id:p.id};addLast(t,p.id);save();SFX.rare();confetti();scrHome()})}
const addLast=(t,id)=>{const c=P.col[t];c.last=(c.last||[]).filter(x=>x!==id);c.last.unshift(id);c.last=c.last.slice(0,8)};

/* ---------- Écran : accueil ---------- */
function matStats(m){let ok=0,n=0;for(const[id,s]of Object.entries(P.sk)){const k=SK[id];if(k&&(m==='gen'||k.m===m)){ok+=s.ok;n+=s.n}}return{ok,n,pc:n?Math.round(ok/n*100):0}}
function scrHome(){SCR='home';G=null;const t=P.theme,C=COLLS[t],c=P.col[t],list=inGen(t,c.gen),have=list.filter(p=>c.owned[p.id]).length,np=P.packs.length;
 const SUB={maths:'Calculs, fractions, géométrie…',fr:'Conjugaison, grammaire, mots…',sci:'Vivant, matière, énergie, Terre…',hg:'Dates, pays, personnages, EMC…'};
 const mats=[['gen','Générale','🎲','Un peu de tout']].concat(Object.entries(MATS).map(([k,v])=>[k,v.court,v.ic,SUB[k]]));
 app.innerHTML=`<div class="scr"><header class="top"><button class="ibtn" id="back">${IC.back}<span>Joueurs</span></button>
 <div class="thsw">${THEMES.map(x=>`<button class="chip th ${x===t?'on':''}" data-t="${x}">${TH[x].ic}<span>${TH[x].nom}</span></button>`).join('')}</div><div class="dustc">${IC.dust}<b>${P.dust}</b></div></header>
 <div class="hgrid"><section class="hero">${avatar(P,'big')}<div class="hinfo"><h2>${esc(P.name)}</h2><div class="lvl">${P.cl}e</div><p class="hint">${plural(P.okTot,'bonne réponse','bonnes réponses')}</p><div class="hcols">${THEMES.map(x=>`<span class="${x===t?'on':''}">${TH[x].ic} <b>${cnt(x)}</b></span>`).join('')}</div></div></section>
 <div class="hmain"><div class="mats">${mats.map(([k,n,ic,sub],i)=>{const st=matStats(k);return `<button class="mat m-${k} ${i===0?'gen':''}" data-m="${k}"><span class="mi">${ic}</span><b>${n}</b><small>${i===0?'10 questions, toutes matières':st.n?`${sub} · ${st.pc} %`:sub}</small>${st.n?`<span class="bar"><i style="width:${st.pc}%"></i></span>`:''}</button>`}).join('')}</div>
 <div class="tiles">${np?`<button class="tile packt" id="openp"><span class="pmini">${packSVG(P.packs[0].t,P.packs[0].n)}</span><b>Ouvrir mon booster${np>1?` (${np})`:''}</b></button>`:''}
  <button class="tile col" id="col"><span class="recent">${(c.last||[]).filter(id=>c.owned[id]).slice(0,5).map(id=>miniHTML(t,C.items[id-1])).join('')}</span><b>Ma collection</b><small>${C.gens[c.gen-1].nom} : ${have} sur ${list.length}</small><span class="bar"><i style="width:${have/list.length*100}%"></i></span></button>
  <button class="tile dust" id="dustb">${IC.dust}<b>${plural(P.dust,'poussière')}</b><small>Échange-les contre une carte qui te manque.</small></button></div>
  <p class="rule">7 bonnes réponses sur 10 = un booster ${TH[t].nom}. 10 sur 10 = une carte bonus.</p></div></div></div>`;
 needImgs(t,(c.last||[]).map(id=>C.items[id-1]).filter(Boolean));
 on('#back',scrProfiles);on('#col',()=>{CV={gen:c.gen,f:'all'};scrCol()});on('#dustb',()=>{CV={gen:c.gen,f:'miss'};scrCol()});on('#openp',scrBooster);
 app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>startSet(b.dataset.m));
 app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{if(b.dataset.t===P.theme)return;setTheme(b.dataset.t);S.lastTh=P.theme;save();SFX.tap();if(!cnt(P.theme))scrStarter();else scrHome()})}

/* ---------- Fabrication d'une série ---------- */
function skillD(s){const st=P.sk[s.id],base=(P.cl===5&&s.cl===6)?2:1;if(!st||!st.h)return base;const h=st.h.slice(-10),r=[...h].filter(x=>x==='1').length/h.length;
 let d=h.length>=6&&r>=.85?3:h.length>=4&&r>=.65?2:1;if(h.length>=4&&r<.45)d=1;return Math.max(base===2&&r>=.5?2:1,d)}
function modeFor(d){const p=P.mode==='qcm'?.85:P.mode==='saisie'?.15:d===1?.75:d===2?.45:.2;return Math.random()<p?'qcm':'saisie'}
function makeSet(m){THEME=P.theme;const cand=SKILLS.filter(s=>(m==='gen'||s.m===m)&&s.cl>=P.cl);const used={},out=[],seen=new Set();let guard=0;
 const w=s=>{let x=1;if(P.cl===5&&s.cl===5)x*=1.7;const st=P.sk[s.id];if(!st)x*=1.3;else if(st.n>=4&&st.ok/st.n<.6)x*=1.7;if((used[s.id]||0)>=2)x=0;return x};
 const mats=Object.keys(MATS);
 while(out.length<10&&guard++<500){let pool=cand;if(m==='gen'){const mm=mats[out.length%4];pool=cand.filter(s=>s.m===mm)}
  const ws=pool.map(w),tw=ws.reduce((a,b)=>a+b,0);if(!tw)continue;let r=Math.random()*tw,s=pool[pool.length-1];for(let i=0;i<pool.length;i++){r-=ws[i];if(r<=0){s=pool[i];break}}
  if(out.length&&out[out.length-1].sk===s.id&&pool.length>2)continue;
  const d=skillD(s);let q;try{q=s.f(d)}catch(e){continue}if(!q||seen.has(q.txt)||validate(q))continue;seen.add(q.txt);q.sk=s.id;q.d=d;finalize(q,modeFor(d));used[s.id]=(used[s.id]||0)+1;out.push(q)}
 if(m==='gen')shuffle(out);return out}

/* ---------- Écran : questions ---------- */
function startSet(m){LASTM=m;G={m,qs:makeSet(m),i:0,ok:0,res:[],buf:'',sel:[],lock:false};if(!G.qs.length){scrHome();return}scrQ()}
const fit=t=>{const n=plain(t).length;return n<=15?'q-xl':n<=32?'q-l':n<=120?'q-m':'q-s'};
function scrQ(){SCR='quiz';const q=G.qs[G.i];G.buf='';G.sel=[];G.lock=false;G.pairs={};G.pl=null;
 const mt=MATS[SK[q.sk].m];
 app.innerHTML=`<div class="scr quiz"><header class="top"><button class="ibtn" id="quit" aria-label="Arrêter">${IC.close}</button>
 <div class="dots">${G.qs.map((_,i)=>`<i class="${i<G.res.length?(G.res[i]?'g':'b'):i===G.i?'cur':''}"></i>`).join('')}</div>${S.voice?`<button class="ibtn" id="say" aria-label="Écouter la question">${IC.sound}</button>`:'<span style="width:3rem"></span>'}</header>
 <div class="qgrid t-${q.t}"><section class="qcard" id="qc" style="--mc:${mt.col}"><div class="qn"><span class="qm">${mt.ic} ${mt.court}</span> · ${SK[q.sk].nom} · ${G.i+1}/${G.qs.length}</div>
 <div class="qtxt ${fit(q.txt)}">${q.txt.replace(/□/g,'<b class="qbox">?</b>')}</div>${HLP[q.t]?`<p class="hlp">${HLP[q.t]}</p>`:''}<div class="fb" id="fb"></div></section>
 <section class="ans" id="ans">${ansHTML(q)}</section></div></div>`;
 on('#quit',()=>confirmBox('Arrêter la série ?','Les questions de cette série ne compteront pas.','Arrêter',scrHome));on('#say',()=>speak(q.txt));
 bindAns(q)}
const HLP={sel:'Touche les bons mots, puis valide.',multi:'Plusieurs réponses possibles : touche-les toutes, puis valide.',ord:'Touche les éléments dans le bon ordre. Touche une case remplie pour l\'enlever.',pair:'Touche un élément à gauche, puis celui qui va avec à droite.',txt:'Écris ta réponse avec le clavier, puis OK.',num:'Tape ta réponse, puis OK.'};
const KB=['azertyuiop','qsdfghjklm','wxcvbn\'-','éèêàâçùûîïôœ'];
function ansHTML(q){
 if(q.t==='qcm'){const short=q.ch.every(c=>plain(c).length<=7),long=q.ch.some(c=>plain(c).length>40);return `<div class="mcq n${q.ch.length} ${short?'short':''} ${long?'long':''}">${q.ch.map((c,i)=>`<button data-v="${i}"><span class="k">${'ABCD'[i]}</span><span class="c">${c}</span></button>`).join('')}</div>`}
 if(q.t==='num')return `<div class="disp" id="disp"><span id="dv">&nbsp;</span>${q.unit?`<small>${esc(q.unit)}</small>`:''}</div><div class="pad">${['7','8','9','del','4','5','6','−','1','2','3',',','/','0','ok'].map(k=>k==='del'?`<button data-k="del" aria-label="Effacer">${IC.bksp}</button>`:k==='ok'?`<button data-k="ok" class="k-ok">OK</button>`:`<button data-k="${k}">${k}</button>`).join('')}</div>`;
 if(q.t==='txt')return `<div class="disp txt" id="disp"><span id="dv">&nbsp;</span></div><div class="kb">${KB.map((r,i)=>`<div class="kr r${i}">${[...r].map(k=>`<button data-k="${esc(k)}">${esc(k)}</button>`).join('')}${i===2?`<button data-k="del" class="kw" aria-label="Effacer">${IC.bksp}</button>`:''}</div>`).join('')}<div class="kr"><button data-k=" " class="ksp">espace</button><button data-k="ok" class="k-ok">OK</button></div></div>`;
 if(q.t==='sel')return `<div class="selw" id="selw">${q.words.map((w,i)=>/^[.,!?;:]$/.test(w)?`<span class="pt">${esc(w)}</span>`:`<button class="w" data-i="${i}">${esc(w)}</button>`).join(' ')}</div><button class="btn g big val" id="val">Valider</button>`;
 if(q.t==='multi')return `<div class="multi">${q.items.map((w,i)=>`<button class="opt" data-i="${i}"><span class="ck">${IC.check}</span>${w}</button>`).join('')}</div><button class="btn g big val" id="val">Valider</button>`;
 if(q.t==='ord')return `<div class="ordw"><ol class="slots" id="slots">${q.items.map((_,i)=>`<li class="slot" data-s="${i}"><span class="sn">${i+1}</span><span class="st"></span></li>`).join('')}</ol><div class="pool" id="pool">${q.mix.map(i=>`<button class="it" data-i="${i}">${q.items[i]}</button>`).join('')}</div></div><button class="btn g big val" id="val" disabled>Valider</button>`;
 if(q.t==='pair')return `<div class="pairs"><div class="pc l">${q.pairs.map((p,i)=>`<button class="pi" data-l="${i}">${p[0]}</button>`).join('')}</div><div class="pc r">${q.right.map(i=>`<button class="pi" data-r="${i}">${q.pairs[i][1]}</button>`).join('')}</div></div><button class="btn g big val" id="val" disabled>Valider</button>`;
 return ''}
const PCOL=['#3b82f6','#f59e0b','#10b981','#ec4899','#8b5cf6'];
function bindAns(q){
 if(q.t==='qcm')app.querySelectorAll('.mcq button').forEach(b=>b.onclick=()=>answer(+b.dataset.v,b));
 if(q.t==='num'||q.t==='txt')app.querySelectorAll('.pad button,.kb button').forEach(b=>b.onclick=()=>key(b.dataset.k));
 if(q.t==='sel'){app.querySelectorAll('.selw .w').forEach(b=>b.onclick=()=>{if(G.lock)return;const i=+b.dataset.i;G.sel=G.sel.includes(i)?G.sel.filter(x=>x!==i):[...G.sel,i];b.classList.toggle('on');SFX.tap()});on('#val',()=>{if(G.sel.length)answer(G.sel)})}
 if(q.t==='multi'){app.querySelectorAll('.multi .opt').forEach(b=>b.onclick=()=>{if(G.lock)return;const i=+b.dataset.i;G.sel=G.sel.includes(i)?G.sel.filter(x=>x!==i):[...G.sel,i];b.classList.toggle('on');SFX.tap()});on('#val',()=>{if(G.sel.length)answer(G.sel)})}
 if(q.t==='ord'){const draw=()=>{app.querySelectorAll('.slot').forEach((s,k)=>{const i=G.sel[k];s.querySelector('.st').innerHTML=i===undefined?'':q.items[i];s.classList.toggle('full',i!==undefined)});app.querySelectorAll('.pool .it').forEach(b=>b.classList.toggle('used',G.sel.includes(+b.dataset.i)));$('#val').disabled=G.sel.length<q.items.length};
  app.querySelectorAll('.pool .it').forEach(b=>b.onclick=()=>{if(G.lock)return;const i=+b.dataset.i;if(G.sel.includes(i))return;G.sel.push(i);SFX.tap();draw()});
  app.querySelectorAll('.slot').forEach(s=>s.onclick=()=>{if(G.lock)return;const k=+s.dataset.s;if(G.sel[k]===undefined)return;G.sel.splice(k,1);draw()});on('#val',()=>answer(G.sel))}
 if(q.t==='pair'){const draw=()=>{app.querySelectorAll('[data-l]').forEach(b=>{const l=+b.dataset.l,r=G.pairs[l];b.classList.toggle('sel',G.pl===l);b.style.setProperty('--pcol',r!==undefined?PCOL[l]:'transparent');b.classList.toggle('lk',r!==undefined)});
   app.querySelectorAll('[data-r]').forEach(b=>{const r=+b.dataset.r,l=Object.keys(G.pairs).find(k=>G.pairs[k]===r);b.style.setProperty('--pcol',l!==undefined?PCOL[l]:'transparent');b.classList.toggle('lk',l!==undefined)});$('#val').disabled=Object.keys(G.pairs).length<q.pairs.length};
  app.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{if(G.lock)return;const l=+b.dataset.l;if(G.pairs[l]!==undefined){delete G.pairs[l];G.pl=l}else G.pl=G.pl===l?null:l;SFX.tap();draw()});
  app.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{if(G.lock)return;const r=+b.dataset.r,cur=Object.keys(G.pairs).find(k=>G.pairs[k]===r);if(cur!==undefined)delete G.pairs[cur];if(G.pl!==null){G.pairs[G.pl]=r;G.pl=null}SFX.tap();draw()});
  on('#val',()=>answer(q.pairs.map((_,i)=>G.pairs[i])))}}
function key(k){if(!G||G.lock)return;const q=G.qs[G.i];if(k==='ok'){if(G.buf.trim()!=='')answer(G.buf);return}
 if(k==='del')G.buf=G.buf.slice(0,-1);else if(G.buf.length<(q.t==='num'?12:40)){if(q.t==='num'&&k==='−'&&G.buf.length)return;if(q.t==='num'&&k===','&&(G.buf.includes(',')||!G.buf))return;if(!(k===' '&&(!G.buf||G.buf.endsWith(' '))))G.buf+=k}
 SFX.tap();$('#dv').textContent=G.buf||' '}
function answer(v,btn){if(!G||G.lock)return;G.lock=true;const q=G.qs[G.i],good=check(q,v);
 const st=P.sk[q.sk]||(P.sk[q.sk]={ok:0,n:0,h:''});st.n++;st.h=(st.h+(good?'1':'0')).slice(-12);if(good){st.ok++;G.ok++;P.okTot++}G.res.push(good);save();
 const qc=$('#qc'),fb=$('#fb'),box=qc.querySelector('.qbox');
 if(box&&(q.t==='qcm'||q.t==='num'||q.t==='txt')){box.innerHTML=q.t==='qcm'?q.ch[q.ai]:q.t==='num'?dispV(q.a):esc(q.a);box.classList.add('fill')}
 qc.classList.add(good?'good':'bad');const dots=app.querySelectorAll('.dots i');dots[G.i].className=good?'g':'b';
 showCorrection(q,v,good,btn);
 if(good){SFX.ok();fb.innerHTML=`<span class="ok">${pick(BRAVO)}</span>${q.d>=2&&q.ex?`<p class="ex">${q.ex}</p>`:''}`;setTimeout(next,q.d>=2&&q.ex?1900:1100);return}
 SFX.ko();fb.innerHTML=`<p class="br">Bonne réponse : <b>${answerText(q)}</b></p>${q.ex?`<p class="ex">${q.ex}</p>`:''}`;
 const a=$('#ans');const c=document.createElement('button');c.className='btn g big cont';c.id='cont';c.textContent='Continuer';
 if(q.t==='num'||q.t==='txt'){a.innerHTML=`<div class="wrong"><p>Ta réponse</p><div class="disp no">${esc(v)}</div></div>`;a.querySelector('.wrong').appendChild(c)}
 else{const val=$('#val');if(val)val.replaceWith(c);else a.appendChild(c)}
 c.onclick=next;setTimeout(()=>c.focus(),50)}
function showCorrection(q,v,good,btn){
 if(q.t==='qcm'){app.querySelectorAll('.mcq button').forEach((b,i)=>{b.disabled=true;if(i===q.ai)b.classList.add('ok');else if(b===btn)b.classList.add('no')})}
 if(q.t==='num'||q.t==='txt'){const d=$('#disp');if(good)d.classList.add('ok')}
 if(q.t==='sel')app.querySelectorAll('.selw .w').forEach(b=>{const i=+b.dataset.i,s=v.includes(i),o=q.ok.includes(i);b.disabled=true;b.classList.toggle('on',false);if(s&&o)b.classList.add('ok');else if(s&&!o)b.classList.add('no');else if(!s&&o)b.classList.add('miss')});
 if(q.t==='multi')app.querySelectorAll('.multi .opt').forEach(b=>{const i=+b.dataset.i,s=v.includes(i),o=q.ok.includes(i);b.disabled=true;b.classList.remove('on');if(s&&o)b.classList.add('ok');else if(s&&!o)b.classList.add('no');else if(!s&&o)b.classList.add('miss')});
 if(q.t==='ord')app.querySelectorAll('.slot').forEach((s,k)=>{s.classList.add(v[k]===k?'ok':'no');if(v[k]!==k)s.querySelector('.st').innerHTML=`<s>${q.items[v[k]]}</s> <b>${q.items[k]}</b>`});
 if(q.t==='pair')app.querySelectorAll('[data-l]').forEach(b=>{const l=+b.dataset.l;b.classList.add(v[l]===l?'ok':'no')});
 app.querySelectorAll('.ans button:not(.cont)').forEach(b=>b.disabled=true)}
function next(){if(!G)return;G.i++;if(G.i>=G.qs.length)endSet();else scrQ()}
function endSet(){const ok=G.ok,n=G.qs.length;P.sets++;const win=ok>=7;if(win)P.packs.push({t:P.theme,n:ok===n?4:3});save();scrResult(ok,win)}
function scrResult(ok,win){SCR='result';const n=G.qs.length,t=P.theme,cards=ok===n?4:3;
 app.innerHTML=`<div class="scr"><div class="rbox"><div class="rl"><div class="score"><b>${ok}</b><span>/ ${n}</span></div>
 <div class="stars">${G.res.map(r=>`<span class="${r?'on':''}">${IC.star}</span>`).join('')}</div>
 ${win?`<h2>${ok===n?'Sans faute !':'Bravo !'}</h2><p>${ok===n?'Ton booster contient une carte bonus.':'Tu as gagné un booster.'}</p>`:`<h2>Encore un effort !</h2><p>Il faut 7 bonnes réponses pour gagner un booster. Tu en as eu ${ok}.</p>`}</div>
 <div class="rr">${win?`<button class="pack idle" id="pk" aria-label="Ouvrir le booster">${packSVG(t,cards)}</button><button class="btn y big" id="open">Ouvrir le booster</button>`
  :`<button class="btn y big" id="again">Rejouer</button><button class="btn big" id="home">Accueil</button>`}</div></div></div>`;
 if(win){SFX.win();confetti(60)}
 on('#open',scrBooster);on('#pk',scrBooster);on('#again',()=>startSet(G.m));on('#home',scrHome)}

/* ---------- Écran : booster ---------- */
function drawCard(t,slot){const c=P.col[t],tb=slot==='c'?{L:.08,R:.42}:{L:.02,R:.20},x=Math.random(),r=x<tb.L?'L':x<tb.L+tb.R?'R':'C';
 let pool=inGen(t,c.gen).filter(p=>p.r===r);if(!pool.length)pool=inGen(t,c.gen);const fresh=pool.filter(p=>!c.owned[p.id]);if(fresh.length&&Math.random()<.45)pool=fresh;return pick(pool)}
function checkGen(t){const c=P.col[t],out=[],N=COLLS[t].gens.length;while(c.gen<N&&inGen(t,c.gen).every(p=>c.owned[p.id])){c.gen++;out.push(c.gen)}return out}
function scrBooster(){if(!P.packs.length)return scrHome();SCR='booster';G=null;
 const pk=P.packs.shift(),t=pk.t,n=pk.n,c=P.col[t],C=COLLS[t];if(P.theme!==t)setTheme(t);
 const cards=['n','n','c','c'].slice(0,n).map(s=>({p:drawCard(t,s)})).sort((a,b)=>ORDR[a.p.r]-ORDR[b.p.r]);
 let shown=P.dust;for(const k of cards){if(c.owned[k.p.id]){k.dust=RAR[k.p.r].dust;P.dust+=k.dust}else k.isNew=true;c.owned[k.p.id]=(c.owned[k.p.id]||0)+1;if(k.isNew)addLast(t,k.p.id)}
 const unlocked=checkGen(t);save();preload(t,cards.map(k=>k.p));
 app.innerHTML=`<div class="scr boost"><header class="top"><span></span><div class="dustc" id="dc">${IC.dust}<b>${shown}</b></div></header>
 <div class="stage" id="stage"><button class="pack idle" id="pack" aria-label="Ouvrir le booster">${packSVG(t,n)}</button><p class="tip">Touche le booster 3 fois pour l'ouvrir !</p></div></div>`;
 let taps=0;const pkb=$('#pack');
 pkb.onclick=()=>{if(taps>=3)return;taps++;pkb.classList.remove('idle','shake');void pkb.offsetWidth;if(taps<3){pkb.classList.add('shake');SFX.tap();return}
  pkb.classList.add('torn');SFX.rip();setTimeout(()=>pkb.classList.add('gone'),450);setTimeout(showCards,950)};
 function showCards(){const stage=$('#stage');let left=cards.length;
  stage.innerHTML=`<div class="row" style="--n:${n}">${cards.map((k,i)=>cardHTML(t,k.p,{i,hint:true,d:i*140})).join('')}</div><p class="tip" id="tip">Touche une carte pour la retourner</p><div class="after" id="after"></div>`;refreshImgs();
  stage.querySelectorAll('.card').forEach(b=>b.onclick=()=>{if(b.classList.contains('flip'))return;const k=cards[+b.dataset.i];b.classList.add('flip');left--;refreshImgs();
   if(k.p.r==='L'){SFX.leg();flash();confetti(120)}else if(k.p.r==='R')SFX.rare();else SFX.flip();
   setTimeout(()=>{const bd=b.querySelector('.badge');if(k.isNew){bd.className='badge new show';bd.textContent='Nouveau !'}
    else{bd.className='badge dup show';bd.innerHTML=`Déjà eu : +${k.dust} ${IC.dust}`;shown+=k.dust;const dc=$('#dc');dc.querySelector('b').textContent=shown;dc.classList.remove('bump');void dc.offsetWidth;dc.classList.add('bump');SFX.dust()}},500);
   if(!left)setTimeout(done,900)})}
 function done(){$('#tip').textContent=cards.some(k=>k.isNew)?'Tes nouvelles cartes sont dans ta collection !':'Tes doublons sont devenus de la poussière.';
  $('#after').innerHTML=`${P.packs.length?`<button class="btn y big" id="nextp">Booster suivant (${P.packs.length})</button>`:`<button class="btn y big" id="again">Rejouer</button>`}<button class="btn big" id="col">Ma collection</button><button class="btn big" id="home">Accueil</button>`;
  on('#nextp',scrBooster);on('#again',()=>startSet(LASTM));on('#col',()=>{CV={gen:c.gen,f:'all'};scrCol()});on('#home',scrHome);
  if(unlocked.length)setTimeout(()=>genModal(t,unlocked),300)}}

/* ---------- Écran : collection ---------- */
function scrCol(){SCR='col';const t=P.theme,C=COLLS[t],c=P.col[t];if(CV.gen>c.gen)CV.gen=c.gen;const g=CV.gen,gens=[];for(let x=1;x<=c.gen;x++)gens.push(x);
 const hv=x=>inGen(t,x).filter(p=>c.owned[p.id]).length;
 const list=inGen(t,g).filter(p=>CV.f==='all'||(CV.f==='own'?c.owned[p.id]:!c.owned[p.id]));if(C.cmp)list.sort(C.cmp);
 const cell=p=>{const o=c.owned[p.id],cost=RAR[p.r].cost,can=!o&&P.dust>=cost;
  return o?`<button class="cell r-${p.r}" data-id="${p.id}">${miniHTML(t,p)}<b>${esc(p.n)}</b><i>${C.num(p)}</i>${o>1?`<em>×${o}</em>`:''}</button>`
   :`<button class="cell miss r-${p.r} ${can?'can':''}" data-id="${p.id}" aria-label="Carte manquante">${miniHTML(t,p,true)}<b>?</b><i>${t==='pokemon'?C.num(p):RAR[p.r].nom}</i>${can?`<em class="can">${IC.dust}${cost}</em>`:''}</button>`};
 app.innerHTML=`<div class="scr"><header class="top"><button class="ibtn" id="back">${IC.back}<span>Retour</span></button><h2 class="ttl">${TH[t].ic} Ma collection</h2><div class="dustc">${IC.dust}<b>${P.dust}</b></div></header>
 <div class="ctools"><div class="gtabs">${gens.map(x=>`<button class="chip ${x===g?'on':''}" data-g="${x}">${esc(C.gens[x-1].court)} <small>${hv(x)}/${inGen(t,x).length}</small></button>`).join('')}${c.gen<C.gens.length?`<span class="chip lock">${IC.lock}${esc(C.gens[c.gen].court)}</span>`:''}</div>
 <div class="filt">${[['all','Toutes'],['own','Obtenues'],['miss','Manquantes']].map(([k,l])=>`<button class="chip ${CV.f===k?'on':''}" data-f="${k}">${l}</button>`).join('')}</div></div>
 <div class="grid th-${t}" id="grid">${list.map(cell).join('')||`<p class="tip" style="grid-column:1/-1">${CV.f==='miss'?'Tu les as toutes !':'Pas encore de carte ici.'}</p>`}</div></div>`;
 needImgs(t,list);
 on('#back',scrHome);
 app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{CV.gen=+b.dataset.g;scrCol()});
 app.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{CV.f=b.dataset.f;scrCol()});
 app.querySelectorAll('.cell').forEach(b=>b.onclick=()=>detail(C.items[+b.dataset.id-1]))}
function detail(p){const t=P.theme,C=COLLS[t],o=P.col[t].owned[p.id],cost=RAR[p.r].cost,isFav=P.fav&&P.fav.t===t&&P.fav.id===p.id;
 if(o){modal(`<div class="detail r-${p.r}"><div class="row" style="--n:1">${cardHTML(t,p,{flip:true})}</div><div class="info"><h3>${esc(p.n)}</h3><span class="rtag">${RAR[p.r].nom}</span>${C.info(p).map(x=>`<p>${x}</p>`).join('')}<p>Tu l'as eue ${o>1?o+' fois':'une fois'}.</p>
  ${isFav?'<p><b>C\'est ta carte préférée.</b></p>':'<button class="btn y" id="fav">C\'est ma préférée</button>'}<button class="btn" id="mok">Fermer</button><p class="credit">${t==='sport'&&spCredit(p)?`Photo : ${esc(spCredit(p).a||'auteur inconnu')}${spCredit(p).l?' · '+esc(spCredit(p).l):''} (Wikimedia Commons)`:t==='sport'&&SPIMG[p.id]?'Photo ajoutée par les parents.':t==='fiction'&&FIMG[p.id]?'Image ajoutée par les parents.':C.credit}</p></div></div>`);refreshImgs();
  on('#fav',()=>{P.fav={t,id:p.id};save();closeModal();SFX.ok()});on('#mok',closeModal);return}
 const can=P.dust>=cost;
 modal(`<div class="detail r-${p.r}"><div class="row" style="--n:1">${cardHTML(t,p,{flip:true,sil:true})}</div><div class="info"><h3>Carte mystère</h3><span class="rtag">${RAR[p.r].nom}</span><p>Tu ne l'as pas encore.</p><p>Pour l'obtenir : ${cost} poussières. Tu en as ${P.dust}.</p>
 ${can?`<button class="btn y big" id="catch">Obtenir (${cost} ${IC.dust.replace('<svg','<svg style="width:1.1rem;height:1.1rem;vertical-align:-.1rem"')})</button>`:`<p><b>Il te manque ${plural(cost-P.dust,'poussière')}.</b></p>`}<button class="btn" id="mok">Fermer</button></div></div>`);refreshImgs();
 on('#mok',closeModal);on('#catch',()=>catchCard(p))}
function catchCard(p){const t=P.theme,c=P.col[t],cost=RAR[p.r].cost;if(P.dust<cost||c.owned[p.id])return;P.dust-=cost;c.owned[p.id]=1;addLast(t,p.id);const un=checkGen(t);save();preload(t,[p]);
 const m=modal(`<h3>Tu as obtenu ${esc(p.n)} !</h3><div class="row" style="--n:1;--cw:min(15rem,40vh)">${cardHTML(t,p)}</div><button class="btn y big" id="mok">Super !</button>`,'dark');m.dataset.sticky=1;refreshImgs();
 setTimeout(()=>{const k=m.querySelector('.card');k&&k.classList.add('flip');if(p.r==='L'){SFX.leg();flash();confetti(120)}else{SFX.rare();confetti(50)}},500);
 on('#mok',()=>{closeModal();scrCol();if(un.length)genModal(t,un)})}

/* ---------- Zone parents ---------- */
function parentGate(){
 if(!S.pin){modal(`<h3>Zone parents</h3><p>Choisissez un code de 4 chiffres. Il sera demandé pour entrer ici.</p><input id="pg" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="Code"><div class="mrow"><button class="btn" id="mno">Annuler</button><button class="btn y" id="mok">Enregistrer</button></div>`);
  const go=()=>{const v=$('#pg').value.trim();if(!/^\d{4}$/.test(v)){$('#pg').value='';$('#pg').placeholder='4 chiffres';return}S.pin=v;save();closeModal();PV=0;scrParent()};
  on('#mno',closeModal);on('#mok',go);$('#pg').onkeydown=e=>{if(e.key==='Enter')go()};setTimeout(()=>$('#pg')&&$('#pg').focus(),50);return}
 const a=R(23,89),b=R(23,89);
 modal(`<h3>Zone parents</h3><p>Entrez le code parent.</p><input id="pg" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="Code"><div class="mrow"><button class="btn" id="mno">Annuler</button><button class="btn y" id="mok">Entrer</button></div><details class="forgot"><summary>Code oublié ?</summary><p>Combien font ${a} × ${b} ?</p><input id="pf" inputmode="numeric" autocomplete="off" aria-label="Réponse"><button class="btn" id="pfo">Réinitialiser le code</button></details>`);
 const go=()=>{if($('#pg').value===S.pin){closeModal();PV=0;scrParent()}else{$('#pg').value='';$('#pg').placeholder='Code incorrect'}};
 on('#mno',closeModal);on('#mok',go);$('#pg').onkeydown=e=>{if(e.key==='Enter')go()};on('#pfo',()=>{if(+$('#pf').value===a*b){S.pin=null;save();closeModal();parentGate()}else{$('#pf').value=''}});setTimeout(()=>$('#pg')&&$('#pg').focus(),50)}
function backupCode(){try{return btoa(unescape(encodeURIComponent(JSON.stringify(S))))}catch(e){return''}}
function scrParent(){SCR='parent';if(PV>=S.profiles.length)PV=0;const p=S.profiles[PV];
 const sec=p?Object.entries(MATS).map(([m,M])=>{const rows=SKILLS.filter(s=>s.m===m&&p.sk[s.id]).map(s=>{const st=p.sk[s.id],pc=Math.round(st.ok/st.n*100);return`<tr><td>${esc(s.nom)}</td><td class="n">${s.cl}e</td><td class="n">${st.n}</td><td class="n ${st.n>=5&&pc<60?'lo':pc>=85?'hi':''}">${pc} %</td></tr>`}).join('');
  return rows?`<h4>${M.ic} ${M.nom}</h4><table class="stat"><thead><tr><th>Compétence</th><th class="n">Classe</th><th class="n">Questions</th><th class="n">Réussite</th></tr></thead><tbody>${rows}</tbody></table>`:''}).join(''):'';
 app.innerHTML=`<div class="scr"><header class="top"><button class="ibtn" id="back">${IC.back}<span>Joueurs</span></button><h2 class="ttl">Zone parents</h2><span style="width:3rem"></span></header><div class="pscroll">
 <section class="panel"><h3>Réglages</h3><label class="tog"><input type="checkbox" id="snd" ${S.sound?'checked':''}> Effets sonores</label><label class="tog"><input type="checkbox" id="voi" ${S.voice?'checked':''}> Bouton pour lire les questions à voix haute</label><button class="btn" id="pin">Changer le code parent</button></section>
 ${p?`<section class="panel"><div class="gtabs">${S.profiles.map((x,i)=>`<button class="chip ${i===PV?'on':''}" data-p="${i}">${esc(x.name)}</button>`).join('')}</div>
  <div class="prow"><span>Classe</span><div class="gtabs">${[6,5].map(c=>`<button class="chip ${p.cl===c?'on':''}" data-c="${c}">${c}e</button>`).join('')}</div><small>En 5e, les questions de 6e restent présentes (révisions), mais celles de 5e reviennent plus souvent.</small></div>
  <div class="prow"><span>Réponses</span><div class="gtabs">${[['auto','Auto'],['qcm','Surtout des QCM'],['saisie','Surtout à taper']].map(([k,l])=>`<button class="chip ${p.mode===k?'on':''}" data-m="${k}">${l}</button>`).join('')}</div><small>Auto : beaucoup de QCM quand une notion est nouvelle, puis de plus en plus de réponses à taper quand elle est réussie.</small></div>
  <div class="prow"><span>Bilan</span><p>${plural(p.sets,'série')} · ${plural(p.okTot,'bonne réponse','bonnes réponses')} · ${THEMES.map(t=>`${TH[t].ic} ${Object.keys(p.col[t].owned).length}`).join(' · ')} cartes · ${plural(p.dust,'poussière')} · ${plural(p.packs.length,'booster')} en attente</p></div>
  ${sec||'<p>Pas encore de questions jouées.</p>'}${sec?'<p class="note">En rouge : moins de 60 % de réussite. Ces notions reviennent plus souvent dans les séries.</p>':''}
  <div class="mrow left"><button class="btn y" id="gift">Offrir un booster</button><button class="btn" id="reset">Remettre à zéro</button><button class="btn r" id="del">Supprimer ce joueur</button></div></section>`:''}
 ${imgPanel('sport')}${imgPanel('fiction')}
 <section class="panel"><h3>Sauvegarde</h3><p>Les progrès sont enregistrés sur cet appareil, dans ce navigateur. Copiez ce code de temps en temps dans une note ou un mail : il permet de tout restaurer, ici ou sur un autre appareil.</p>
  <textarea id="exp" readonly rows="3">${backupCode()}</textarea><div class="mrow left"><button class="btn" id="copy">Copier le code</button></div>
  <textarea id="imp" rows="3" placeholder="Collez ici un code de sauvegarde"></textarea><div class="mrow left"><button class="btn" id="restore">Restaurer</button></div></section>
 <section class="panel"><h3>Règles du jeu</h3><p>Une série = 10 questions, dans une matière ou en « Générale » (toutes matières). À partir de 7 bonnes réponses : un booster de 3 cartes du thème choisi ; 10 sur 10 : 4 cartes. La dernière carte (et la carte bonus) a plus de chances d'être rare ou légendaire. Les boosters ne contiennent que la série (ou le lot de 50 cartes) en cours ; la suivante se débloque quand elle est complète.</p>
  <p>Chances par carte : commune 78 %, rare 20 %, légendaire 2 % (dernière carte : 50 / 42 / 8 %). Une carte en double devient de la poussière (1, 2 ou 5). La poussière est commune à tous les thèmes ; une carte manquante s'obtient pour 5, 10 ou 30 poussières.</p>
  <p>Les questions sont fabriquées au hasard par le jeu (calculs, conjugaisons, phrases, dates, pays…) selon le programme de 6e et de 5e. La difficulté de chaque notion s'adapte aux résultats.</p>
  <p>Images : Pokémon depuis PokéAPI (The Pokémon Company) ; animaux depuis Wikipédia et Wikimedia Commons (licences libres). Sportifs : photos de Wikimedia Commons (licences libres, auteur et licence sur chaque carte). Personnages de fiction : cartes illustrées, les personnages appartiennent à leurs auteurs et éditeurs. Une connexion internet est nécessaire pour voir une image la première fois ; elle reste ensuite disponible hors ligne.</p></section></div></div>`;
 on('#back',scrProfiles);
 $('#snd').onchange=e=>{S.sound=e.target.checked;save()};$('#voi').onchange=e=>{S.voice=e.target.checked;save()};on('#pin',()=>{S.pin=null;save();parentGate()});
 app.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{PV=+b.dataset.p;scrParent()});
 if(p){app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{p.cl=+b.dataset.c;save();scrParent()});
  app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{p.mode=b.dataset.m;save();scrParent()});
  on('#gift',()=>{modal(`<h3>Offrir un booster</h3><p>Pour quel thème ?</p><div class="mrow">${THEMES.map(t=>`<button class="btn y" data-gt="${t}">${TH[t].ic} ${TH[t].nom}</button>`).join('')}</div><button class="btn" id="mno">Annuler</button>`);on('#mno',closeModal);
   document.querySelectorAll('[data-gt]').forEach(b=>b.onclick=()=>{p.packs.push({t:b.dataset.gt,n:3});save();closeModal();scrParent()})});
  on('#reset',()=>confirmBox(`Remettre ${esc(p.name)} à zéro ?`,'Les collections, la poussière et les statistiques seront effacées.','Remettre à zéro',()=>{Object.assign(p,{col:{},dust:0,packs:[],sk:{},sets:0,okTot:0,fav:null});fix(p);save();scrParent()}));
  on('#del',()=>confirmBox(`Supprimer ${esc(p.name)} ?`,'Ce joueur et toutes ses collections seront effacés.','Supprimer',()=>{S.profiles.splice(PV,1);PV=0;save();scrParent()}))}
 const runImp=async(files,t)=>{if(!files||!files.length)return;const say=x=>{const e=$('#impst-'+t);if(e)e.textContent=x};say('Lecture du fichier…');
  try{const r=await importPhotos([...files],say,t);say(`${r.ok} image${r.ok>1?'s':''} ajoutée${r.ok>1?'s':''} sur ${r.total}.${r.miss?` ${r.miss} non reconnue${r.miss>1?'s':''} : choisissez ${t==='sport'?'le sportif':'le personnage'} ci-dessous.`:''}`);showUnmatched()}
  catch(e){say(e.message==='nozip'?'Cet appareil ne sait pas ouvrir les .zip : décompressez le dossier, puis utilisez « Ajouter des images ».':'Import impossible : vérifiez le fichier.')}};
 ['sport','fiction'].forEach(t=>{const M=t==='fiction'?FIMG:SPIMG;on('#pzip-'+t,()=>$('#fzip-'+t).click());on('#pimg-'+t,()=>$('#fimg-'+t).click());
  $('#fzip-'+t).onchange=e=>runImp(e.target.files,t);$('#fimg-'+t).onchange=e=>runImp(e.target.files,t);
  on('#pclr-'+t,()=>confirmBox(t==='sport'?'Effacer les photos ajoutées ?':'Effacer les images ajoutées ?',t==='sport'?'Les sportifs retrouveront la photo incluse dans l\'appli, ou leur dessin.':'Les personnages retrouveront leur carte illustrée.','Effacer',async()=>{for(const k of Object.keys(M)){await IDB.del(imgKey(t,+k));setImg(+k,null,null,t)}scrParent()}))});
 showUnmatched();
 on('#copy',async()=>{const t=$('#exp');try{await navigator.clipboard.writeText(t.value);$('#copy').textContent='Copié !'}catch(e){t.select();$('#copy').textContent='Code sélectionné'}});
 on('#restore',()=>{const v=$('#imp').value.trim();if(!v)return;let o=null;try{o=JSON.parse(decodeURIComponent(escape(atob(v))))}catch(e){}
  if(!o||!Array.isArray(o.profiles)){$('#imp').value='';$('#imp').placeholder='Code non reconnu, vérifiez-le';return}
  confirmBox('Restaurer cette sauvegarde ?','Les joueurs actuels seront remplacés par ceux de la sauvegarde.','Restaurer',()=>{S=o;S.profiles.forEach(fix);save();scrParent()})})}

function imgPanel(t){const sp=t==='sport',M=sp?SPIMG:FIMG,C=COLLS[t],n=sp?C.items.filter(spPhoto).length:Object.keys(FIMG).length;
 return `<section class="panel"><h3>${sp?'Photos des sportifs':'Images des personnages de fiction'}</h3><p>${sp?`${n} sportifs sur ${C.items.length} ont une photo (incluse dans l'appli ou ajoutée ici). Pour en ajouter ou en remplacer : un .zip avec un fichier de crédits, ou des images nommées comme le sportif (« Teddy Riner.jpg »).`:`Les ${C.items.length} personnages ont des cartes illustrées (emblème et couleur de leur univers). ${n?`${n} ont une image ajoutée ici. `:''}Vous pouvez y mettre vos propres images : des fichiers nommés comme le personnage (« Mario.png », « Spider-Man.jpg »), ou un .zip qui les contient.`} Les images ajoutées restent sur cet appareil.</p>
  <div class="mrow left"><button class="btn y" id="pzip-${t}">Importer un .zip</button><button class="btn" id="pimg-${t}">Ajouter des images</button>${Object.keys(M).length?`<button class="btn r" id="pclr-${t}">Effacer les images ajoutées</button>`:''}</div>
  <input type="file" id="fzip-${t}" accept=".zip,application/zip,application/x-zip-compressed" hidden><input type="file" id="fimg-${t}" accept="image/*,.csv" multiple hidden>
  <p id="impst-${t}" class="note"></p><div id="unm-${t}"></div></section>`}
function showUnmatched(){['sport','fiction'].forEach(t=>{const b=$('#unm-'+t);if(b&&t!==UNMT)b.innerHTML=''});const t=UNMT,M=t==='fiction'?FIMG:SPIMG,box=$('#unm-'+t);if(!box)return;if(!UNMATCHED.length){box.innerHTML='';return}
 const opts=COLLS[t].items.filter(p=>!M[p.id]).sort((a,b)=>a.n.localeCompare(b.n,'fr')).map(p=>`<option value="${p.id}">${esc(p.n)}</option>`).join('');
 box.innerHTML=`<table class="stat"><tbody>${UNMATCHED.slice(0,60).map((u,i)=>`<tr><td>${esc(u.cr&&u.cr.n||u.base)}</td><td><select data-u="${i}"><option value="">${t==='sport'?'Choisir le sportif…':'Choisir le personnage…'}</option>${opts}</select></td><td><button class="btn" data-ua="${i}">Associer</button></td></tr>`).join('')}</tbody></table>`;
 box.querySelectorAll('[data-ua]').forEach(b=>b.onclick=async()=>{const i=+b.dataset.ua,sel=box.querySelector(`[data-u="${i}"]`),id=+sel.value;if(!id)return;const u=UNMATCHED[i];
  try{const bl=await shrink(await u.get());await IDB.put(imgKey(t,id),{b:bl,cr:u.cr});setImg(id,bl,u.cr,t);UNMATCHED.splice(i,1);showUnmatched()}catch(e){b.textContent='Erreur'}})}

/* ---------- Clavier physique ---------- */
document.addEventListener('keydown',e=>{if(!G||G.lock||SCR!=='quiz'||document.querySelector('.mod'))return;const q=G.qs[G.i];
 if(q.t==='num'){if(/^\d$/.test(e.key))key(e.key);else if(e.key===','||e.key==='.')key(',');else if(e.key==='-')key('−');else if(e.key==='/')key('/');else if(e.key==='Backspace')key('del');else if(e.key==='Enter')key('ok');return}
 if(q.t==='txt'){if(e.key==='Backspace')key('del');else if(e.key==='Enter')key('ok');else if(e.key.length===1&&/[\p{L}' -]/u.test(e.key))key(e.key.toLowerCase());e.preventDefault();return}
 if(q.t==='qcm'){const bs=[...app.querySelectorAll('.mcq button')],i='abcd'.indexOf(e.key.toLowerCase());const j=i>=0?i:+e.key-1;if(bs[j])bs[j].click()}});

if(!window.AndroidApp&&'serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js').catch(()=>{});
window.__back=()=>{const m=document.querySelector('.mod');if(m){const b=m.querySelector('#mok,#mno');if(b)b.click();else closeModal();return true}
 if(SCR==='profiles')return false;if(SCR==='quiz'){$('#quit').click();return true}if(SCR==='booster'||SCR==='starter')return true;
 if(SCR==='home'||SCR==='parent'||SCR==='theme'){scrProfiles();return true}scrHome();return true};
window.__game={importPhotos,get SPIMG(){return SPIMG},get FIMG(){return FIMG},get G(){return G},get P(){return P},get S(){return S},force(id,mode){const s=SK[id];if(!s||!P)return;LASTM=s.m;const qs=[];for(let i=0;i<10;i++){const q=s.f(skillD(s));q.sk=id;q.d=skillD(s);finalize(q,mode||modeFor(q.d));qs.push(q)}G={m:s.m,qs,i:0,ok:0,res:[],buf:'',sel:[],lock:false};scrQ()}};
scrProfiles();loadPhotos();
})();
