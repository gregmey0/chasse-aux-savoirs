/* Sciences — 6e (sciences et technologie) et 5e (SVT, physique-chimie, technologie). */
'use strict';
(()=>{
const S=(id,nom,cl,f,o)=>addSkill('sci',id,nom,cl,f,o);
const q=s=>`« ${s} »`;
const HASP=/^(Hérisson|Héron|Hibou|Hamster|Hanneton|Homard|Harfang|Harpie|Hyène)/;
const le=n=>(HASP.test(n)?(/^(Harpie|Hyène)/.test(n)?'la ':'le '):/^[aeiouyéèêâîôûœh]/i.test(n)?"l'":/^(Rhytine|Martre|Poule|Vache|Chèvre|Oie|Pintade|Caille|Perruche|Souris|Belette|Taupe|Pipistrelle|Chouette|Pie|Mésange|Corneille|Buse|Hirondelle|Couleuvre|Grenouille|Rainette|Tortue|Salamandre|Vipère|Cigogne|Marmotte|Truite|Carpe|Perche|Foulque|Hermine|Écrevisse|Panthère|Girafe|Hyène|Gazelle|Gerboise|Mangouste|Autruche|Mamba|Loutre|Baleine|Orque|Raie|Morue|Murène|Sardine|Seiche|Moule|Huître|Coquille|Crevette|Étoile|Mouette|Langouste|Frégate|Otarie|Sterne|Eider|Morue|Coccinelle|Abeille|Guêpe|Fourmi|Cigale|Grande|Mouche|Punaise|Chenille|Épeire|Tique|Mante|Tarentule|Veuve|Scolopendre|Sangsue|Mygale|Ammonite|Mouffette|Opossum|Vigogne)/.test(n)?'la ':'le ')+n.charAt(0).toLowerCase()+n.slice(1);
const AN=()=>COLLS.animaux.items;
const du=n=>le(n).replace(/^le /,'du ').replace(/^la /,'de la ').replace(/^l'/,"de l'");
const PIEGES=['Grand dauphin','Pipistrelle commune','Orvet fragile','Pangolin de Temminck','Ornithorynque','Manchot empereur','Baleine bleue','Hippocampe moucheté','Cloporte commun','Épeire diadème','Orque','Requin blanc','Autruche','Tortue luth','Salamandre tachetée','Échidné à nez court','Krill antarctique','Scorpion languedocien','Morse','Kiwi austral','Poulpe commun','Étoile de mer commune'];
const ex1={M:'Les mammifères ont des poils (au moins à la naissance) et les petits tètent le lait de leur mère.',O:'Les oiseaux ont des plumes et un bec.',R:'Les reptiles ont la peau couverte d\'écailles et respirent avec des poumons.',A:'Les amphibiens ont la peau nue et humide ; les petits vivent souvent dans l\'eau.',P:'Les poissons vivent dans l\'eau, respirent avec des branchies et ont des nageoires.',I:'Les insectes ont six pattes et un corps en trois parties.',Ar:'Les arachnides ont huit pattes.',C:'Les crustacés ont une carapace et souvent dix pattes.',Mo:'Les mollusques ont un corps mou, souvent protégé par une coquille.',My:'Les myriapodes (mille-pattes) ont un très grand nombre de pattes.',Cn:'Les cnidaires (méduses, coraux, anémones) ont des tentacules qui piquent.',E:'Les échinodermes (étoiles de mer, oursins) ont souvent une symétrie en cinq parties.',V:'Les vers (annélides) ont un corps mou fait d\'anneaux.'};
S('s_classif','Classer les animaux',6,d=>{
 const pool=AN().filter(p=>p.cl&&(d>1||p.g<=2)),cl=d===3&&Math.random()<.6?AN().filter(p=>PIEGES.includes(p.n)):pool;
 if(Math.random()<.3&&d>1){const vert=Math.random()<.5,set=sample(pool,6),ok=set.map((p,i)=>(VERTEBRE.includes(p.cl)===vert)?i:-1).filter(i=>i>=0);
  if(ok.length&&ok.length<6)return qMulti(`Touche tous les ${vert?'vertébrés':'invertébrés'}.`,set.map(p=>p.n),ok,`Les vertébrés ont un squelette intérieur avec une colonne vertébrale : mammifères, oiseaux, reptiles, amphibiens et poissons. Les autres sont des invertébrés.`)}
 const p=pick(cl.length?cl:pool),opts=uniq([CLASSE[p.cl],...shuffle(['mammifère','oiseau','reptile','amphibien','poisson','insecte','arachnide','crustacé','mollusque'].filter(x=>x!==CLASSE[p.cl]))]).slice(0,4);
 return qCh(`${cap(le(p.n))} est :`,`un ${CLASSE[p.cl]}`,opts.slice(1).map(x=>`un ${x}`),`${cap(le(p.n))} est un ${CLASSE[p.cl]}. ${ex1[p.cl]}${p.f?' '+p.f:''}`)});
S('s_regime','Régimes alimentaires',6,d=>{
 const p=pick(AN().filter(x=>'hco'.includes(x.reg)&&x.reg&&(d>1||x.g<=4))),a=REGIME[p.reg],L=['herbivore','carnivore','omnivore'];
 return qCh(`Quel est le régime alimentaire ${du(p.n)} ?`,a,L.filter(x=>x!==a),`Herbivore : mange des végétaux. Carnivore : mange d'autres animaux. Omnivore : mange des deux. ${cap(le(p.n))} est ${a}.`,{order:L})});
S('s_repro','Ovipares et vivipares',6,d=>{
 const p=pick(AN().filter(x=>['M','O','I'].includes(x.cl)&&x.g<10)),ovi=p.cl!=='M'||['Ornithorynque','Échidné à nez court'].includes(p.n);
 return qCh(`${cap(le(p.n))} : ovipare ou vivipare ?`,ovi?'ovipare':'vivipare',[ovi?'vivipare':'ovipare'],`Ovipare : la femelle pond des œufs. Vivipare : le petit se développe dans le ventre de sa mère. ${p.cl==='M'&&ovi?'Attention : '+le(p.n)+' est un mammifère qui pond des œufs !':''}`,{order:['ovipare','vivipare']})});
const CHAINES=[['herbe','lapin','renard'],['herbe','criquet','lézard','buse'],['phytoplancton','krill','baleine bleue'],['phytoplancton','zooplancton','sardine','thon'],['feuilles de chêne','chenille','mésange','épervier'],['graines','souris','chouette'],['herbe','gnou','lion'],['feuilles d\'acacia','girafe','lion'],['algues','oursin','loutre de mer'],['plancton','méduse','tortue luth'],['phytoplancton','krill','manchot','phoque léopard'],['zooplancton','morue polaire','phoque','ours polaire'],['salade','escargot','hérisson'],['sève de rosier','puceron','coccinelle'],['herbe','sauterelle','grenouille','couleuvre']];
S('s_chaine','Chaînes alimentaires',6,d=>{
 const c=pick(CHAINES.filter(x=>d>1||x.length===3));
 if(Math.random()<.5||d===1)return qOrd(`Remets cette chaîne alimentaire dans l'ordre (de « est mangé par »).`,c,`${c.join(' → ')}. Une chaîne alimentaire commence toujours par un végétal : c'est le producteur.`);
 const i=R(1,c.length-1);return qCh(`Dans la chaîne ${c.map((x,j)=>j===i?'□':x).join(' → ')}, que manque-t-il ?`,c[i],sample(uniq(CHAINES.flat().filter(x=>!c.includes(x))),3),`${c.join(' → ')}.`)});
/* Banque de questions : [classe, énoncé, réponse, [leurres], explication] */
const FAITS={
 vivant:[[6,'Que fabriquent les plantes vertes grâce à la lumière du Soleil ?','leur propre matière (et du dioxygène)',['du dioxyde de carbone seulement','de la chaleur','du sel'],'Grâce à la lumière, à l\'eau, au dioxyde de carbone et aux sels minéraux, la plante fabrique sa matière et rejette du dioxygène.'],
  [6,'Par quel organe une plante absorbe-t-elle l\'eau du sol ?','les racines',['les feuilles','les fleurs','la tige'],'Les racines puisent l\'eau et les sels minéraux du sol.'],
  [6,'Que devient la fleur après la pollinisation ?','un fruit qui contient des graines',['une feuille','une racine','une tige'],'Après la fécondation, la fleur se transforme en fruit, qui contient les graines.'],
  [6,'Qui transporte souvent le pollen d\'une fleur à l\'autre ?','les insectes, comme l\'abeille',['les racines','la pluie seulement','les vers de terre'],'Les insectes pollinisateurs (abeilles, papillons…) et le vent transportent le pollen.'],
  [6,'Comment appelle-t-on le passage de la graine à la jeune plante ?','la germination',['la floraison','la pollinisation','la photosynthèse'],'La graine germe : une petite racine puis une tige sortent.'],
  [6,'Les champignons sont-ils des végétaux ?','non, ils forment un groupe à part',['oui, ce sont des plantes','oui, ce sont des algues','non, ce sont des animaux'],'Les champignons n\'ont pas de chlorophylle : ce ne sont ni des plantes ni des animaux.'],
  [6,'Qui transforme les feuilles mortes en éléments nourrissants pour le sol ?','les décomposeurs (vers de terre, champignons, bactéries)',['les oiseaux','les herbivores','les rapaces'],'Les décomposeurs recyclent la matière morte du sol.'],
  [6,'Un arbre dont les feuilles tombent en automne a des feuilles :','caduques',['persistantes','épineuses','aquatiques'],'Feuilles caduques : elles tombent en automne (chêne, hêtre). Persistantes : elles restent (pin, sapin).'],
  [6,'Quel est le point commun de tous les êtres vivants ?','ils naissent, se nourrissent, grandissent, se reproduisent et meurent',['ils respirent tous par des poumons','ils se déplacent tous','ils ont tous un squelette'],'Ce sont les caractéristiques du vivant.'],
  [6,'Comment appelle-t-on un animal qui change d\'aspect en grandissant, comme le têtard qui devient grenouille ?','il subit une métamorphose',['il hiberne','il migre','il mue seulement'],'La métamorphose : œuf → têtard → grenouille ; ou chenille → chrysalide → papillon.'],
  [6,'Que fait un animal qui hiberne ?','il dort tout l\'hiver en ralentissant son corps',['il part dans les pays chauds','il change de couleur','il pond des œufs'],'La marmotte, le hérisson et le loir hibernent.'],
  [6,'Comment appelle-t-on le voyage de certains oiseaux vers les pays chauds ?','la migration',['l\'hibernation','la métamorphose','la mue'],'Les hirondelles et les cigognes migrent vers l\'Afrique en automne.'],
  [5,'Quelle est l\'unité de base de tous les êtres vivants ?','la cellule',['l\'atome','l\'organe','le tissu'],'Tous les êtres vivants sont faits de cellules, visibles au microscope.'],
  [5,'Quelle partie de la cellule contient l\'information génétique ?','le noyau',['la membrane','le cytoplasme','la paroi'],'Le noyau contient les chromosomes.'],
  [5,'Qu\'ont les cellules végétales que n\'ont pas les cellules animales ?','une paroi et des chloroplastes',['un noyau','une membrane','du cytoplasme'],'La paroi rigide et les chloroplastes (qui contiennent la chlorophylle) sont propres aux cellules végétales.'],
  [5,'Avec quel instrument observe-t-on des cellules ?','un microscope',['une loupe à main','un télescope','des jumelles'],'Les cellules sont trop petites pour l\'œil : il faut un microscope.'],
  [5,'Comment respirent les poissons ?','avec des branchies',['avec des poumons','par la peau seulement','avec des trachées'],'Les branchies prélèvent le dioxygène dissous dans l\'eau.'],
  [5,'Comment respirent les insectes ?','grâce à des trachées',['avec des branchies','avec des poumons','ils ne respirent pas'],'Les trachées sont de petits tuyaux qui amènent l\'air dans tout le corps.'],
  [5,'Que se passe-t-il quand un milieu change trop vite (pollution, déforestation) ?','des espèces disparaissent ou partent',['il y a toujours plus d\'espèces','rien ne change','les animaux deviennent des plantes'],'La biodiversité diminue quand les milieux sont détruits.']],
 corps:[[6,'Dans quel ordre les aliments traversent-ils le tube digestif ?','bouche, œsophage, estomac, intestin grêle, gros intestin',['bouche, estomac, œsophage, gros intestin, intestin grêle','bouche, intestin grêle, estomac, œsophage, gros intestin','œsophage, bouche, estomac, gros intestin, intestin grêle'],'Bouche → œsophage → estomac → intestin grêle → gros intestin.'],
  [6,'Où les nutriments passent-ils dans le sang ?','dans l\'intestin grêle',['dans la bouche','dans l\'œsophage','dans le cœur'],'La paroi de l\'intestin grêle laisse passer les nutriments vers le sang.'],
  [6,'Combien de dents a un adulte (dents de sagesse comprises) ?','32',['20','28','36'],'Un adulte a 32 dents ; un enfant a 20 dents de lait.'],
  [6,'Combien d\'os environ compte le squelette d\'un adulte ?','206',['106','306','56'],'Le squelette adulte compte environ 206 os.'],
  [6,'Quel est l\'os le plus long du corps humain ?','le fémur',['le tibia','l\'humérus','la colonne vertébrale'],'Le fémur est l\'os de la cuisse.'],
  [6,'Qu\'est-ce qui relie un muscle à un os ?','un tendon',['un ligament','un nerf','une articulation'],'Le tendon attache le muscle à l\'os ; le ligament relie deux os.'],
  [6,'Pour plier le bras, le biceps :','se contracte',['se relâche','s\'allonge','se casse'],'Un muscle qui se contracte raccourcit et tire sur l\'os.'],
  [6,'Quels aliments apportent surtout du calcium pour les os ?','les produits laitiers',['les bonbons','les féculents','les huiles'],'Lait, yaourt, fromage : riches en calcium.'],
  [6,'Quels aliments donnent surtout de l\'énergie pour le sport ?','les féculents (pâtes, riz, pain)',['l\'eau','le sel','les épices'],'Les féculents apportent des glucides, le carburant des muscles.'],
  [5,'Quel gaz notre corps prélève-t-il dans l\'air ?','le dioxygène',['le dioxyde de carbone','le diazote','la vapeur d\'eau'],'Nous prélevons du dioxygène et rejetons du dioxyde de carbone.'],
  [5,'Où se font les échanges de gaz entre l\'air et le sang ?','dans les alvéoles pulmonaires',['dans l\'estomac','dans le cœur','dans la trachée'],'Les alvéoles sont de minuscules sacs au bout des bronches.'],
  [5,'Combien le cœur a-t-il de cavités ?','4',['2','3','6'],'Deux oreillettes et deux ventricules.'],
  [5,'Comment s\'appellent les vaisseaux qui partent du cœur ?','les artères',['les veines','les nerfs','les tendons'],'Artères : du cœur vers les organes. Veines : des organes vers le cœur.'],
  [5,'Quelles cellules du sang transportent le dioxygène ?','les globules rouges',['les globules blancs','les plaquettes','les neurones'],'Les globules rouges contiennent l\'hémoglobine, qui fixe le dioxygène.'],
  [5,'Que se passe-t-il pendant un effort physique ?','le cœur bat plus vite et on respire plus vite',['le cœur ralentit','on respire moins','les muscles n\'ont plus besoin de dioxygène'],'Les muscles ont besoin de plus de dioxygène et de nutriments : le cœur et la respiration accélèrent.'],
  [5,'Pourquoi la fréquence cardiaque augmente-t-elle pendant l\'effort ?','pour apporter plus de dioxygène et de nutriments aux muscles',['pour refroidir le corps','pour digérer plus vite','pour faire grandir les os'],'Le sang circule plus vite pour alimenter les muscles qui travaillent.'],
  [5,'Un antibiotique est efficace contre :','les bactéries',['les virus','tous les microbes','les champignons et les virus'],'Les antibiotiques n\'agissent pas sur les virus (rhume, grippe).'],
  [5,'À quoi sert un vaccin ?','à préparer le corps à se défendre contre un microbe',['à soigner une fracture','à remplacer un repas','à tuer tous les microbes du corps'],'Le vaccin apprend au système immunitaire à reconnaître un microbe.']],
 matiere:[[6,'À quelle température l\'eau pure gèle-t-elle ?','0 °C',['100 °C','−10 °C','4 °C'],'L\'eau pure se solidifie à 0 °C.'],
  [6,'À quelle température l\'eau pure bout-elle (au niveau de la mer) ?','100 °C',['0 °C','50 °C','212 °C'],'L\'eau pure bout à 100 °C.'],
  [6,'Comment appelle-t-on le passage de l\'état solide à l\'état liquide ?','la fusion',['la solidification','la vaporisation','la liquéfaction'],'Fusion : solide → liquide (la glace fond).'],
  [6,'Comment appelle-t-on le passage de l\'état liquide à l\'état solide ?','la solidification',['la fusion','la vaporisation','l\'évaporation'],'Solidification : liquide → solide.'],
  [6,'Comment appelle-t-on le passage de l\'état liquide à l\'état gazeux ?','la vaporisation',['la fusion','la liquéfaction','la solidification'],'Vaporisation : liquide → gaz (ébullition ou évaporation).'],
  [6,'Comment appelle-t-on le passage de l\'état gazeux à l\'état liquide ?','la liquéfaction',['la vaporisation','la fusion','la solidification'],'Liquéfaction (on dit aussi condensation liquide) : la buée sur une vitre froide.'],
  [6,'Quel état de la matière prend la forme du récipient et a une surface plane et horizontale ?','l\'état liquide',['l\'état solide','l\'état gazeux','aucun'],'Un liquide prend la forme du récipient ; sa surface libre est plane et horizontale.'],
  [6,'Quel état de la matière occupe tout l\'espace disponible ?','l\'état gazeux',['l\'état liquide','l\'état solide','aucun'],'Un gaz occupe tout le volume qu\'on lui offre.'],
  [6,'Comment séparer le sable de l\'eau ?','par filtration (ou décantation)',['par dissolution','en ajoutant du sel','en mélangeant fort'],'Le filtre retient le sable, l\'eau passe.'],
  [6,'L\'eau salée est un mélange :','homogène',['hétérogène','solide','impossible'],'On ne distingue plus le sel : c\'est un mélange homogène.'],
  [6,'L\'eau et l\'huile forment un mélange :','hétérogène',['homogène','gazeux','pur'],'On voit deux couches : c\'est un mélange hétérogène. L\'huile flotte.'],
  [6,'Comment récupérer le sel dissous dans l\'eau salée ?','en faisant évaporer l\'eau',['en filtrant','en décantant','en la congelant'],'L\'eau s\'évapore, le sel reste : c\'est ainsi qu\'on récolte le sel dans les marais salants.'],
  [6,'1 litre est égal à :','1 dm³',['1 cm³','1 m³','10 cm³'],'1 L = 1 dm³ = 1 000 cm³.'],
  [5,'Pendant qu\'un corps pur change d\'état, sa température :','reste constante',['augmente toujours','baisse toujours','change de couleur'],'Pendant que la glace pure fond, la température reste à 0 °C.'],
  [5,'Quand l\'eau gèle, qu\'est-ce qui se conserve ?','la masse',['le volume','la forme','la température'],'La masse se conserve, mais le volume augmente : la glace prend plus de place.'],
  [5,'Pourquoi un glaçon flotte-t-il sur l\'eau ?','la glace est moins dense que l\'eau liquide',['la glace est plus lourde','il contient de l\'air chaud','il est magnétique'],'Un même volume de glace pèse moins lourd que l\'eau liquide.'],
  [5,'L\'air est composé surtout de :','diazote (environ 78 %) et dioxygène (environ 21 %)',['dioxygène (78 %) et diazote (21 %)','dioxyde de carbone surtout','vapeur d\'eau surtout'],'L\'air contient environ 78 % de diazote et 21 % de dioxygène.'],
  [5,'L\'air a-t-il une masse ?','oui, 1 L d\'air pèse environ 1,3 g',['non, il ne pèse rien','seulement quand il fait chaud','seulement en montagne'],'L\'air est de la matière : il a une masse.'],
  [5,'Comment appelle-t-on un liquide dans lequel on a dissous un solide ?','une solution',['un solvant','un soluté','une suspension'],'Le sucre (soluté) se dissout dans l\'eau (solvant) : on obtient une solution.'],
  [5,'Le sable dans l\'eau est :','insoluble',['soluble','dissous','évaporé'],'Le sable ne se dissout pas : il est insoluble.']],
 energie:[[6,'Laquelle de ces énergies est renouvelable ?','l\'énergie solaire',['le pétrole','le charbon','le gaz naturel'],'Le Soleil, le vent, l\'eau, la géothermie et la biomasse sont renouvelables.'],
  [6,'Laquelle de ces sources d\'énergie n\'est pas renouvelable ?','le charbon',['le vent','le Soleil','l\'eau des rivières'],'Pétrole, charbon, gaz et uranium s\'épuisent : ils ne sont pas renouvelables.'],
  [6,'Une éolienne transforme l\'énergie du vent en énergie :','électrique',['chimique','lumineuse','nucléaire'],'Le vent fait tourner les pales ; un alternateur produit de l\'électricité.'],
  [6,'Un panneau solaire photovoltaïque transforme l\'énergie lumineuse en énergie :','électrique',['chimique','mécanique','sonore'],'Lumière → électricité.'],
  [6,'Une pile transforme de l\'énergie chimique en énergie :','électrique',['lumineuse','solaire','nucléaire'],'Une pile est un réservoir d\'énergie chimique.'],
  [6,'Une lampe transforme l\'énergie électrique en énergie :','lumineuse (et un peu thermique)',['chimique','mécanique','nucléaire'],'Elle éclaire et chauffe un peu.'],
  [6,'Un moteur électrique transforme l\'énergie électrique en énergie :','mécanique (mouvement)',['lumineuse','chimique','solaire'],'Le moteur fait tourner une roue : énergie de mouvement.'],
  [6,'Nos muscles transforment l\'énergie des aliments (chimique) en énergie :','mécanique (mouvement) et thermique',['électrique','lumineuse','nucléaire'],'Les muscles produisent du mouvement et de la chaleur.'],
  [6,'Dans un barrage hydroélectrique, l\'eau qui tombe fait tourner :','une turbine',['un panneau solaire','une pile','un moteur à essence'],'La turbine entraîne un alternateur qui produit de l\'électricité.'],
  [5,'Dans quelle unité mesure-t-on une énergie ?','le joule (J)',['le volt (V)','le mètre (m)','le kilogramme (kg)'],'L\'énergie se mesure en joules ; sur les factures d\'électricité, on utilise aussi le kilowattheure.']],
 electr:[[5,'Dans un circuit en série, si une lampe grille, les autres lampes :','s\'éteignent',['restent allumées','brillent plus fort','clignotent'],'En série, il n\'y a qu\'une boucle : si elle est coupée, le courant ne passe plus.'],
  [5,'Dans un circuit en dérivation, si une lampe grille, les autres lampes :','restent allumées',['s\'éteignent toutes','explosent','changent de couleur'],'En dérivation, chaque lampe a sa propre boucle.'],
  [5,'Quand un interrupteur est ouvert, le circuit est :','ouvert : le courant ne passe pas',['fermé : le courant passe','en court-circuit','en dérivation'],'Interrupteur ouvert = circuit ouvert = pas de courant.'],
  [5,'Pourquoi un court-circuit est-il dangereux ?','les fils chauffent beaucoup et peuvent provoquer un incendie',['la lampe brille trop','la pile se recharge','il n\'est pas dangereux'],'Le courant devient très intense : échauffement, risque d\'incendie.'],
  [5,'Une diode électroluminescente (DEL) laisse passer le courant :','dans un seul sens',['dans les deux sens','jamais','seulement la nuit'],'Une DEL branchée à l\'envers ne s\'allume pas.'],
  [5,'Dans quelle unité mesure-t-on une tension électrique ?','le volt (V)',['l\'ampère (A)','le watt (W)','le joule (J)'],'La tension se mesure en volts avec un voltmètre.'],
  [5,'Dans quelle unité mesure-t-on l\'intensité du courant ?','l\'ampère (A)',['le volt (V)','le watt (W)','le degré (°)'],'L\'intensité se mesure en ampères avec un ampèremètre.'],
  [5,'Quelle est la tension des prises électriques de la maison ?','230 V',['4,5 V','12 V','1 000 V'],'Le secteur délivre 230 V : c\'est dangereux, on n\'y fait jamais d\'expériences.']],
 terre:[[6,'En combien de temps la Terre fait-elle un tour sur elle-même ?','environ 24 heures',['365 jours','un mois','une heure'],'La rotation de la Terre sur elle-même donne le jour et la nuit.'],
  [6,'En combien de temps la Terre fait-elle le tour du Soleil ?','environ 365 jours',['24 heures','28 jours','10 ans'],'La révolution de la Terre autour du Soleil dure environ 365 jours et un quart : une année.'],
  [6,'Pourquoi y a-t-il des saisons sur Terre ?','parce que l\'axe de la Terre est incliné',['parce que la Terre s\'éloigne du Soleil en hiver','parce que la Lune cache le Soleil','parce que le Soleil s\'éteint un peu'],'L\'inclinaison de l\'axe change la durée du jour et la hauteur du Soleil.'],
  [6,'Combien de planètes tournent autour du Soleil ?','8',['9','7','12'],'Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune. Pluton est une planète naine.'],
  [6,'Le Soleil est :','une étoile',['une planète','un satellite','une comète'],'Le Soleil est une étoile : il produit sa propre lumière.'],
  [6,'La Lune :','renvoie la lumière du Soleil',['produit sa propre lumière','est une étoile','tourne autour du Soleil seulement'],'La Lune est un satellite de la Terre : elle est éclairée par le Soleil.'],
  [6,'Quelle est la plus grosse planète du système solaire ?','Jupiter',['Saturne','la Terre','Neptune'],'Jupiter est une géante gazeuse : plus de 1 000 Terre pourraient y tenir.'],
  [6,'Quelle planète est la plus proche du Soleil ?','Mercure',['Vénus','la Terre','Mars'],'Mercure est la première planète.'],
  [6,'Quelle planète est surnommée la « planète rouge » ?','Mars',['Vénus','Jupiter','Mercure'],'Son sol riche en oxyde de fer lui donne sa couleur rouge.'],
  [6,'Quelle planète est célèbre pour ses grands anneaux ?','Saturne',['Mars','Mercure','la Terre'],'Les anneaux de Saturne sont faits de glace et de roches.'],
  [6,'Quelle est la planète la plus chaude du système solaire ?','Vénus',['Mercure','Mars','Jupiter'],'Son atmosphère épaisse piège la chaleur : plus de 450 °C.'],
  [6,'Combien de temps met la lumière du Soleil pour arriver sur Terre ?','environ 8 minutes',['1 seconde','1 jour','1 an'],'Le Soleil est à environ 150 millions de km.'],
  [6,'Combien de temps faut-il pour passer d\'une pleine lune à la suivante ?','environ 29 jours et demi',['7 jours','365 jours','24 heures'],'C\'est le cycle des phases de la Lune, environ un mois.'],
  [5,'La lave d\'un volcan effusif est :','fluide : elle forme des coulées',['très visqueuse : elle explose','froide','solide'],'Volcan effusif (comme le Piton de la Fournaise) : lave fluide, coulées.'],
  [5,'Un volcan explosif produit surtout :','des nuées ardentes et des explosions',['de longues coulées de lave fluide','de l\'eau chaude','de la neige'],'La lave visqueuse bouche la cheminée et provoque des explosions (montagne Pelée, 1902).'],
  [5,'Comment appelle-t-on la roche fondue sous la surface de la Terre ?','le magma',['la lave','le basalte','le sable'],'Le magma devient de la lave quand il sort du volcan.'],
  [5,'Le point de la surface situé juste au-dessus de l\'origine d\'un séisme s\'appelle :','l\'épicentre',['le foyer','le cratère','le sommet'],'Le foyer est en profondeur ; l\'épicentre est juste au-dessus, en surface.'],
  [5,'Quel appareil enregistre les vibrations d\'un séisme ?','un sismographe',['un thermomètre','un baromètre','un anémomètre'],'Le sismographe enregistre les ondes sismiques.'],
  [5,'Que sont les plaques tectoniques ?','de grands morceaux de la surface de la Terre qui bougent',['des nuages','des plaques de glace','des fossiles'],'Leurs mouvements expliquent séismes, volcans et montagnes.'],
  [5,'Qu\'est-ce qu\'un fossile ?','un reste ou une trace d\'être vivant conservé dans une roche',['une roche volcanique','un cristal','un os d\'aujourd\'hui'],'Coquilles, os, empreintes : les fossiles racontent l\'histoire de la vie.'],
  [5,'Dans des couches de roches empilées, la couche la plus ancienne est en général :','tout en bas',['tout en haut','au milieu','impossible à savoir'],'Les couches se déposent les unes sur les autres : les plus anciennes sont en dessous.'],
  [5,'Quelle roche se forme quand le magma refroidit lentement en profondeur ?','le granite',['le calcaire','l\'argile','le grès'],'Le granite est une roche magmatique à gros cristaux.'],
  [5,'Comment appelle-t-on l\'usure des roches par l\'eau, le vent et la glace ?','l\'érosion',['l\'éruption','la fusion','la sédimentation'],'L\'érosion use les reliefs ; les débris forment des sédiments.'],
  [5,'Quelle est la différence entre météo et climat ?','la météo décrit le temps d\'un jour, le climat le temps moyen sur au moins 30 ans',['c\'est la même chose','le climat change chaque jour','la météo dure 30 ans'],'Météo : court terme. Climat : moyenne sur de longues années.'],
  [5,'Quel gaz, rejeté par les moteurs et les usines, renforce l\'effet de serre ?','le dioxyde de carbone',['le dioxygène','le diazote','l\'hélium'],'Le CO₂ retient la chaleur dans l\'atmosphère et réchauffe le climat.']],
 techno:[[6,'L\'aluminium est :','un métal',['un plastique','un bois','une céramique'],'Fer, acier, aluminium, cuivre, or : des métaux.'],
  [6,'Avec quoi fabrique-t-on le verre ?','du sable',['du bois','du pétrole','de l\'argile seulement'],'Le verre est obtenu en faisant fondre du sable à très haute température.'],
  [6,'La plupart des plastiques sont fabriqués à partir :','du pétrole',['du sable','du bois','du fer'],'Les plastiques viennent principalement du pétrole.'],
  [6,'Avec quoi fabrique-t-on le papier ?','du bois (de la cellulose)',['du sable','du pétrole','du verre'],'Le papier est fait de fibres de bois, ou de papier recyclé.'],
  [6,'Un aimant attire :','le fer',['l\'aluminium','le cuivre','le plastique'],'L\'aimant attire le fer, l\'acier, le nickel et le cobalt, pas l\'aluminium ni le cuivre.'],
  [6,'L\'acier est un mélange (alliage) de fer et de :','carbone',['cuivre','plastique','verre'],'Acier = fer + un peu de carbone ; il est plus solide que le fer.'],
  [6,'Quel matériau se recycle sans fin, sans perdre sa qualité ?','le verre',['le papier','le bois','le tissu'],'Le verre se refond et se recycle à l\'infini.'],
  [6,'La fonction d\'usage d\'un objet technique, c\'est :','à quoi il sert',['sa couleur','son prix','sa date de fabrication'],'Par exemple, la fonction d\'usage d\'un vélo : se déplacer.'],
  [6,'Dans un programme (comme Scratch), une boucle sert à :','répéter des instructions',['arrêter le programme','dessiner une boucle','effacer le programme'],'« Répéter 10 fois » est une boucle.'],
  [6,'Un capteur sert à :','détecter ou mesurer quelque chose (lumière, chaleur, présence…)',['produire du mouvement','éclairer','stocker de l\'énergie'],'Le capteur informe ; l\'actionneur (moteur, lampe) agit.'],
  [6,'Lequel de ces composants est un actionneur ?','un moteur',['un capteur de lumière','un bouton-poussoir','un thermomètre'],'Un actionneur agit : moteur, lampe, haut-parleur.'],
  [5,'Lequel de ces matériaux est un bon isolant électrique ?','le plastique',['le cuivre','l\'aluminium','le fer'],'Le plastique, le verre, le bois sec et l\'air sont isolants.'],
  [5,'Lequel de ces matériaux est un bon conducteur électrique ?','le cuivre',['le bois sec','le verre','le caoutchouc'],'Les métaux conduisent le courant ; le cuivre est utilisé dans les fils électriques.']]};
const CATS={vivant:'Le vivant',corps:'Le corps humain',matiere:'La matière',energie:'L\'énergie',electr:'L\'électricité',terre:'La Terre et l\'Univers',techno:'Matériaux et technologie'};
function fait(cat,cl,d){const L=FAITS[cat].filter(x=>x[0]===cl||(cl===5&&d>1&&x[0]===6)),f=pick(L.length?L:FAITS[cat]);return qCh(f[1],f[2],f[3],f[4])}
S('s_vivant','Le vivant : plantes, animaux, cellules',6,d=>fait('vivant',6,d));
S('s_vivant5','Le vivant : cellules et respiration',5,d=>fait('vivant',5,d));
S('s_corps','Le corps humain : digestion, squelette, muscles',6,d=>{
 if(Math.random()<.3)return qOrd('Remets dans l\'ordre le trajet des aliments dans le tube digestif.',['bouche','œsophage','estomac','intestin grêle','gros intestin'],'Bouche → œsophage → estomac → intestin grêle → gros intestin.');return fait('corps',6,d)});
S('s_corps5','Respiration, circulation et effort',5,d=>fait('corps',5,d));
S('s_matiere','La matière : états, mélanges',6,d=>{
 if(Math.random()<.3){const L=pick([[1,'L','mL',1000],[1,'L','cL',100],[1,'dm³','cm³',1000],[1,'L','cm³',1000]]),v=pick([.25,.5,1.5,2,.75,3]),a=rnd(v*L[3]);return qNum(`${fmt(v)} ${L[1]} = □ ${L[2]}`,a,[rnd(a/10),rnd(a*10),rnd(v*100)],`1 ${L[1]} = ${fmt(L[3])} ${L[2]}, donc ${fmt(v)} ${L[1]} = ${fmt(a)} ${L[2]}.`,{unit:L[2]})}
 return fait('matiere',6,d)});
S('s_matiere5','Changements d\'état, air et solutions',5,d=>fait('matiere',5,d));
S('s_energie','Sources et conversions d\'énergie',6,d=>{
 if(Math.random()<.35){const ren=['le Soleil','le vent','l\'eau des rivières','la chaleur de la Terre (géothermie)','le bois (biomasse)'],non=['le pétrole','le charbon','le gaz naturel','l\'uranium'],a=sample(ren,R(2,3)),b=sample(non,6-a.length),L=shuffle([...a,...b]);
  return qMulti('Touche toutes les sources d\'énergie renouvelables.',L,L.map((x,i)=>ren.includes(x)?i:-1).filter(i=>i>=0),'Renouvelable : la source se reconstitue rapidement (Soleil, vent, eau, géothermie, biomasse). Pétrole, charbon, gaz et uranium s\'épuisent.')}
 return fait('energie',d===3?5:6,d)});
S('s_electr','Circuits électriques',5,d=>{
 if(Math.random()<.4){const con=['cuivre','fer','aluminium','or','mine de crayon (graphite)','eau salée'],iso=['plastique','verre','bois sec','caoutchouc','papier','laine','air'],a=sample(con,R(2,3)),b=sample(iso,6-a.length),L=shuffle([...a,...b]);
  return qMulti('Touche tous les conducteurs électriques.',L,L.map((x,i)=>con.includes(x)?i:-1).filter(i=>i>=0),'Les métaux et le graphite conduisent le courant ; l\'eau salée aussi. Plastique, verre, bois sec, caoutchouc, papier, laine et air sont isolants.')}
 return fait('electr',5,d)});
const PLAN=['Mercure','Vénus','Terre','Mars','Jupiter','Saturne','Uranus','Neptune'];
S('s_terre','La Terre, le Soleil et la Lune',6,d=>{
 if(Math.random()<.25){const s=sample(PLAN.map((_,i)=>i),d===1?4:5).sort((a,b)=>a-b);return qOrd('Range ces planètes de la plus proche à la plus éloignée du Soleil.',s.map(i=>PLAN[i]),`Ordre des planètes : ${PLAN.join(', ')}.`)}
 return fait('terre',6,d)});
S('s_geol','Volcans, séismes, roches et climat',5,d=>fait('terre',5,d));
S('s_techno','Matériaux et objets techniques',6,d=>fait('techno',d===3?5:6,d));
const UNIT=[['longueur','mètre (m)'],['masse','kilogramme (kg)'],['durée','seconde (s)'],['contenance','litre (L)'],['température','degré Celsius (°C)'],['tension électrique','volt (V)'],['intensité électrique','ampère (A)'],['énergie','joule (J)'],['puissance','watt (W)'],['aire','mètre carré (m²)'],['volume','mètre cube (m³)']];
S('s_unites','Grandeurs et unités',6,d=>{const L=sample(UNIT.filter((_,i)=>d>1||i<5||i===9),4);return qPair('Relie chaque grandeur à son unité.',L,L.map(x=>`${x[0]} : ${x[1]}`).join(' ; ')+'.')});
})();
