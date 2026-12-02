const fs=require('fs'),vm=require('vm'),path=require('path');const root=path.join(__dirname,'..');
const ctx={console,Math,JSON,Object,Array,String,Number,Set,Map,RegExp,isFinite};vm.createContext(ctx);
const order=['js/core.js','js/coll-pokemon-data.js','js/coll-pokemon.js','js/coll-sport.js','js/coll-animaux.js','js/conj.js','js/q-maths.js','js/q-francais.js','js/q-sciences.js','js/q-histgeo.js'];
let code='';for(const f of order){const p=path.join(root,f);if(fs.existsSync(p))code+=fs.readFileSync(p,'utf8')+'\n;\n'}
code+='this.__={SKILLS,finalize,answerText};';vm.runInContext(code,ctx);
const {SKILLS,finalize,answerText}=ctx.__;const f=process.argv[2]||'',k=+(process.argv[3]||2);
const strip=s=>String(s).replace(/<svg[\s\S]*?<\/svg>/g,'[fig]').replace(/<span class="fr"><i>([^<]*)<\/i><i>([^<]*)<\/i><\/span>/g,'$1/$2').replace(/<[^>]+>/g,'');
for(const s of SKILLS){if(f&&!s.id.includes(f)&&s.m!==f)continue;for(let d=1;d<=3;d++)for(let i=0;i<k;i++){const q=s.f(d);const c=finalize(JSON.parse(JSON.stringify(q)),'saisie');
 console.log(`[${s.id} d${d} ${c.t}] ${strip(c.txt)}${c.ch?'  {'+c.ch.map(strip).join(' | ')+'}':''}${c.items?'  {'+c.items.map(strip).join(' | ')+'}':''}${c.words?'  {'+c.words.join(' ')+'}':''}${c.pairs?'  {'+c.pairs.map(p=>p.join('-')).join(' | ')+'}':''}\n   => ${strip(answerText(c))}   // ${strip(c.ex)}`)}}
