const fs=require('fs'),vm=require('vm');const ctx={console,Math,Object,Array,String,JSON,Set};vm.createContext(ctx);
vm.runInContext(fs.readFileSync('js/core.js','utf8')+fs.readFileSync('js/conj.js','utf8')+';this.__={conj,VERBES,sujet,conjLeurres,TEMPS};',ctx);
const {conj,VERBES,sujet,conjLeurres}=ctx.__;
const vs=process.argv.slice(2);const T=['pres','imp','fut','ps','pc','pqp','cond','impe','subj'];
for(const v of vs){console.log('== '+v);for(const t of T){const r=[];for(let p=0;p<6;p++){const c=conj(v,t,p,'m');r.push(c?c.f+(c.acc.length?'['+c.acc.join('/')+']':''):'-')}console.log(t.padEnd(5),r.join(' | '))}}
let n=0;for(const v of Object.keys(VERBES))for(const t of T)for(let p=0;p<6;p++){const c=conj(v,t,p,'f');if(c&&(/undefined|null/.test(c.f)))console.log('BUG',v,t,p,c.f);if(c)n++}
console.log(Object.keys(VERBES).length,'verbes',n,'formes');
