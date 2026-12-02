/* Collections : registre commun + Pokémon. */
'use strict';
const COLLS={};
const PKLIST=PK_RAW.split(';').map((s,i)=>{const p=s.split('|');return{id:i+1,n:p[0],g:+p[1],r:p[2]}});
COLLS.pokemon={id:'pokemon',nom:'Pokémon',un:'Pokémon',ic:'⚡',
 gens:[1,2,3,4,5,6,7,8,9].map(g=>({nom:`Génération ${g}`,court:`Gén. ${g}`})),
 items:PKLIST,
 art:p=>`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${p.id}.png`,
 spr:p=>`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.id}.png`,
 sil:true,
 starters:()=>[1,4,7].map(i=>PKLIST[i-1]),
 num:p=>'#'+String(p.id).padStart(4,'0').replace(/^0/,''),
 info:p=>[`Numéro ${p.id}`,`Génération ${p.g}`],
 credit:'Images : PokéAPI (The Pokémon Company).'};
