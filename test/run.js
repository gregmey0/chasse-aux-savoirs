// Tests des générateurs : node test/run.js [filtre]
const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..');
const ctx={console,Math,Date,JSON,Object,Array,String,Number,Set,Map,RegExp,isFinite,parseInt,parseFloat};
vm.createContext(ctx);
const order=['js/core.js','js/coll-pokemon-data.js','js/coll-pokemon.js','js/coll-sport-photos.js','js/coll-sport.js','js/coll-animaux.js','js/coll-fiction.js','js/conj.js','js/q-maths.js','js/q-francais.js','js/q-sciences.js','js/q-histgeo.js'];
let code='';for(const f of order){const p=path.join(root,f);if(fs.existsSync(p))code+=fs.readFileSync(p,'utf8')+'\n;\n'}
code+='this.__=({SKILLS,finalize,check,validate,dispV,fmt,valOf,THEME:()=>THEME,setTheme:t=>{THEME=t}});';
vm.runInContext(code,ctx,{filename:'all.js'});
const {SKILLS,finalize,check,validate,dispV,fmt,setTheme}=ctx.__;
const filt=process.argv[2]||'';
let errs=0,n=0;const seen={};
for(const s of SKILLS){if(filt&&!s.id.includes(filt)&&s.m!==filt)continue;const txts=new Set();
 for(const th of['pokemon','sport','animaux'])for(let d=1;d<=3;d++)for(let i=0;i<150;i++){setTheme(th);n++;let q;
  try{q=s.f(d)}catch(e){errs++;if(errs<40)console.log('ERREUR',s.id,d,e.message);continue}
  const v=validate(q);if(v){errs++;if(errs<40)console.log('INVALIDE',s.id,d,v,'|',q.txt.slice(0,120));continue}
  txts.add(q.txt);
  for(const mode of['qcm','saisie']){const c=JSON.parse(JSON.stringify(q));finalize(c,mode);
   let good;
   if(c.t==='qcm'){if(c.ai<0||c.ch.length<2||new Set(c.ch).size!==c.ch.length){errs++;if(errs<40)console.log('QCM',s.id,d,c.ch,c.ai,c.txt.slice(0,80));continue}good=c.ai}
   else if(c.t==='num')good=typeof c.a==='string'?c.a:fmt(c.a);
   else if(c.t==='txt')good=c.a;
   else if(c.t==='sel'||c.t==='multi')good=c.ok;
   else if(c.t==='ord')good=c.items.map((_,i)=>i);
   else if(c.t==='pair')good=c.pairs.map((_,i)=>i);
   if(!check(c,good)){errs++;if(errs<40)console.log('CORRECTION',s.id,d,mode,c.t,JSON.stringify(c.a),good)}
   if(c.t==='qcm'&&c.ch.some((x,j)=>j!==c.ai&&x===c.ch[c.ai])){errs++;console.log('DOUBLON',s.id)}
  }}
 seen[s.id]=txts.size;
}
console.log(`${n} questions, ${errs} erreurs`);
console.log(Object.entries(seen).map(([k,v])=>`${k}:${v}`).join('  '));
