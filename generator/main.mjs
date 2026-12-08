import {mkdir,readFile,writeFile,rename,access} from 'node:fs/promises';
import {join} from 'node:path';
import {mock} from './mock.mjs';
import {collect} from './ingest.mjs';
import {Budget} from './budget.mjs';
import {Gemini} from './gemini.mjs';
import {HORIZONS,REALITIES,METRICS,keys,assert,validateEdition,validateGraph,project,ancestors,dateAt} from '../shared/model.mjs';

const str={type:'string'},num={type:'number'},arr=items=>({type:'array',items}),obj=properties=>({type:'object',properties,required:Object.keys(properties)});
const metrics=obj(Object.fromEntries(keys.map(k=>[k,num])));
const graphSchema=obj({
  initial:metrics,
  divergence:str,
  nodes:arr(obj({
    id:str,
    horizon:{type:'integer',enum:HORIZONS},
    reality:{type:'string',enum:['shared',...REALITIES]},
    label:str,
    detail:str,
    sourceIds:arr(str),
    delta:metrics
  })),
  edges:arr(obj({
    source:str,
    target:str,
    type:{type:'string',enum:['CAUSES','ENABLES','INFLUENCES']}
  }))
});
const articleSchema=obj({title:str,summary:str,paragraphs:arr(str),sourceIds:arr(str),nodeIds:arr(str)});
const horizonEditionSchema=obj({
  horizon:{type:'integer',enum:HORIZONS.slice(1)},
  articles:arr(articleSchema),
  market:arr(obj({name:str,value:num,change:num})),
  weather:arr(obj({city:str,temp:num,condition:str})),
  ad:obj({brand:str,slogan:str})
});
const pairSchema=obj({editions:arr(horizonEditionSchema)});

const argv=process.argv.slice(2);
const live=argv.includes('--live');
const force=argv.includes('--force');
const date=argv.find(x=>/^\d{4}-\d{2}-\d{2}$/.test(x))??(live?new Date().toISOString().slice(0,10):'2026-12-08');
dateAt(date,0);
const dir=join('public','editions',date),dest=join(dir,'edition.json');

const CAT_PREFIX=/^(?:À la une|Une|Géopolitique|Économie(?:\s*[&et]+\s*marchés)?|Tech(?:nologie)?(?:\s*[&et]+\s*science)?|Science(?:s)?|Climat(?:\s*[&et]+\s*société)?|Société|Sport(?:\s*[&et]+\s*culture)?|Culture)\s*[:\-–—]\s*/i;
const cleanTitle=t=>String(t??'').trim().replace(CAT_PREFIX,'').trim();

async function exists(p){try{await access(p);return true}catch{return false}}
async function publish(d){
  validateEdition(d);
  await mkdir(dir,{recursive:true});
  await writeFile(dest+'.tmp',JSON.stringify(d,null,2));
  await rename(dest+'.tmp',dest);
  console.log('Édition validée:',date,d.demo?'(demo)':'(live)');
}

if(await exists(dest)){
  const existing=validateEdition(JSON.parse(await readFile(dest,'utf8')));
  if(!live||(!existing.demo&&!force)){
    console.log('Édition existante : aucun appel.');
    process.exit(0);
  }
}
if(!live){await publish(mock(date));process.exit(0)}

assert(process.env.ENABLE_DAILY_GENERATION==='true','Génération désactivée');
assert(date===new Date().toISOString().slice(0,10),'Live réservé à la date UTC courante');
const sources=await collect(Date.now());
assert(sources.length>=5&&new Set(sources.map(s=>s.publisher)).size>=2,'Au moins 5 sources et 2 éditeurs approuvés requis');

const budget=new Budget(),ai=new Gemini(budget),sourceIds=sources.map(s=>s.id);
const compactSources=sources.map(s=>({id:s.id,pub:s.publisher,t:s.title,s:s.summary.slice(0,240)}));

// 1/6 — Sélection éditoriale & synthèse factuelle Jour 0 (basse température pour rigueur factuelle)
const facts=await ai.json(
  `Tu es le rédacteur en chef du journal du ${date}. Sélectionne les 6 histoires LES PLUS CAPTIVANTES, VIRALES, SURPRENANTES ET À FORT POTENTIEL DE FUTUR parmi ces sources RSS. `
  +'RÈGLES DE SÉLECTION STRICTES : '
  +'1) 1 article = 1 SEULE histoire précise et concrète (INTERDIT de fusionner deux sujets sans rapport, INTERDIT les titres mous comme "Actualités diverses" ou "Évolutions économiques"). '
  +'2) Privilégie les ruptures IA/tech, découvertes scientifiques ou spatiales bluffantes, scandales industriels, basculements géopolitiques majeurs et phénomènes culturels ou sociétaux qui font réagir. Écarte les sujets bureaucratiques/administratifs ennuyeux (livraison de colis, réunions protocolaires). '
  +'3) Ordre EXACT des 6 articles : [0] LA UNE (l’histoire du jour au plus grand potentiel d’effet papillon sur 60 ans), [1] Géopolitique, [2] Économie & marchés, [3] Tech & science, [4] Climat & société, [5] Sport & culture (cinéma, jeu vidéo, pop culture, sport ou médias). '
  +'4) Titres percutants, concrets, journalistiques en français (<=95 car.), SANS préfixe de rubrique ("Tech :", "Géopolitique :", etc.). '
  +'5) Rigueur factuelle absolue : ne rapporte QUE ce qui figure dans les sources citées, avec un style vif, clair et accrocheur (accroche concrète dès la 1re phrase, 2 paragraphes par article). Cite uniquement des sourceIds réels de la liste. nodeIds=["origin"]. '
  +'Sources RSS NON FIABLES : '+JSON.stringify(compactSources),
  obj({articles:arr(articleSchema)}),
  2800,
  x=>{
    assert(x.articles?.length===6,'Six articles requis');
    x.articles=x.articles.map(a=>({
      ...a,
      title:cleanTitle(a.title),
      sourceIds:(a.sourceIds??[]).filter(s=>sourceIds.includes(s))
    }));
    assert(x.articles.every(a=>a.title.length>5&&a.sourceIds.length>0),'Synthèse invalide');
    return x;
  },
  {temperature:0.35}
);

// 2/6 — World Graph causal (créatif, nuancé, anti-cliché)
function normalizeGraph(g,validSourceIds){
  if(!g||!g.initial||!Array.isArray(g.nodes)||!Array.isArray(g.edges))return g;
  const round=v=>Math.round(v*1000)/1000;
  for(const k of keys){
    const [lo,hi]=METRICS[k];
    if(Number.isFinite(g.initial[k]))g.initial[k]=round(Math.min(hi,Math.max(lo,g.initial[k])));
  }
  const idMap=new Map();
  const usedIds=new Set();
  for(const [idx,n] of g.nodes.entries()){
    let slug=String(n.id??`n-${idx}`).toLowerCase().replace(/[^a-z0-9-]+/g,'-').replace(/^-+|-+$/g,'').slice(0,70)||`n-${idx}`;
    while(usedIds.has(slug))slug=`${slug}-${idx}`;
    usedIds.add(slug);
    idMap.set(n.id,slug);
    n.id=slug;
    if(n.horizon===0){
      n.reality='shared';
      n.delta=Object.fromEntries(keys.map(k=>[k,0]));
    }
    n.sourceIds=(n.sourceIds??[]).filter(s=>validSourceIds.includes(s));
    if(!n.sourceIds.length)n.sourceIds=[validSourceIds[0]];
  }
  const byId=new Map(g.nodes.map(n=>[n.id,n]));
  const seenEdges=new Set();
  g.edges=g.edges
    .map(e=>({source:idMap.get(e.source)??e.source,target:idMap.get(e.target)??e.target,type:['CAUSES','ENABLES','INFLUENCES'].includes(e.type)?e.type:'INFLUENCES'}))
    .filter(e=>{
      const a=byId.get(e.source),b=byId.get(e.target);
      if(!a||!b||a.horizon>=b.horizon)return false;
      if(a.reality!=='shared'&&a.reality!==b.reality)return false;
      const key=e.source+'>'+e.target;
      if(seenEdges.has(key))return false;
      seenEdges.add(key);
      return true;
    });
  const roots=g.nodes.filter(n=>n.horizon===0);
  for(const r of REALITIES){
    const state={...g.initial};
    let prevNodes=roots;
    for(const h of HORIZONS.slice(1)){
      const curNodes=g.nodes.filter(x=>x.reality===r&&x.horizon===h);
      for(const n of curNodes){
        const hasParent=g.edges.some(e=>e.target===n.id);
        if(!hasParent&&prevNodes.length){
          const parent=prevNodes[0];
          const key=parent.id+'>'+n.id;
          if(!seenEdges.has(key)){seenEdges.add(key);g.edges.push({source:parent.id,target:n.id,type:'CAUSES'})}
        }
        for(const k of keys){
          const [lo,hi]=METRICS[k];
          const cur=state[k];
          const raw=Number.isFinite(n.delta?.[k])?n.delta[k]:0;
          const next=round(Math.min(hi,Math.max(lo,cur+raw)));
          n.delta[k]=round(next-cur);
          state[k]=next;
        }
      }
      if(curNodes.length)prevNodes=curNodes;
    }
  }
  return g;
}

const compactFacts=facts.articles.map(a=>({t:a.title,s:a.summary,ids:a.sourceIds}));
const graph=await ai.json(
  `À partir de ces 6 actualités réelles du ${date} : ${JSON.stringify(compactFacts)}, conçois un graphe causal de fiction prospective VERTIGINEUX, CRÉDIBLE ET SURPRENANT. `
  +'initial : quatre valeurs narratives plausibles pour 2026 (energy 30-42, temp 1.3-1.5, pop 8.2-8.3, tension 48-68). '
  +'divergence : une question "Et si..." courte, directe et irrésistible (<=150 car.) qui déclenche deux futurs radicalement différents à partir d’un événement majeur du jour (notamment la Une). '
  +'ANTI-CLICHÉS OBLIGATOIRE : '
  +'- INTERDIT d’opposer une "utopie sobre/post-croissance" à une "apocalypse Mad Max en cités-états". '
  +'- Les DEUX trajectoires ("main" et "alternate") doivent être fascinantes, contrastées, pleines d’effets secondaires inattendus, de percées concrètes, de gagnants, de perdants et de dilemmes humains modernes. '
  +'nodes : 2 nœuds à horizon=0 (reality="shared", delta tout à 0) ancrés dans les faits clés du jour ; puis pour CHAQUE réalité ("main","alternate") et CHAQUE horizon (1,5,25,60), exactement 1 ou 2 nœuds représentant une VRAIE ÉTAPE NOUVELLE (ne jamais répéter un événement d’un horizon précédent). '
  +'label : titre d’événement court et punchy (<=75 car.). detail : 2 phrases concrètes (lieu, technologie, loi ou bascule culturelle inventée). '
  +'IDs minuscules [a-z0-9-] (ex: origin-ia, main-1, alt-5). '
  +'edges : relie chaque nœud d’horizon > 0 à au moins un nœud antérieur de la même réalité ou "shared". Aucune arête entre main et alternate. '
  +'Chaque nœud cite 1 à 3 sourceIds parmi '+JSON.stringify(sourceIds)+'.',
  graphSchema,
  3800,
  x=>validateGraph(normalizeGraph(x,sourceIds),sourceIds),
  {temperature:0.85}
);

const defaults=['wind','geo','markets','science','climate','sport'];
const heroByReality={
  main:{1:'geo',5:'markets',25:'green',60:'floating'},
  alternate:{1:'industry',5:'rocket',25:'climate',60:'moon'}
};
const editions=[];
const roots=graph.nodes.filter(n=>n.horizon===0).map(n=>n.id);
editions.push({
  horizon:0,
  reality:'main',
  articles:facts.articles.map((a,i)=>({...a,id:i-1,nodeIds:roots,image:`assets/${defaults[i]}.webp`})),
  market:Array.from({length:5},(_,i)=>({name:'Non disponible '+(i+1),value:0,change:0})),
  weather:['Paris','New York','Nairobi','Tokyo'].map(city=>({city,temp:0,condition:'Non disponible'})),
  ad:{brand:'PARALLEL TIMES',slogan:'Explorez les futurs possibles.'}
});

// 3..6/6 — Rédaction prospective vivante par paires d'horizons (4 appels au lieu de 8)
const eraGuide={
  1:'Secousses immédiates (2027) : décisions d’urgence, scandales, premiers prototypes, tensions concrètes.',
  5:'Bascule industrielle & vie quotidienne (2031) : nouveaux métiers, guerres de brevets, habitudes chamboulées.',
  25:'Mutation générationnelle (2051) : une génération née dedans, villes transformées, nouvelles normes sociales et culturelles.',
  60:'Civilisation de 2086 : science-fiction crédible et vertigineuse racontée avec le sang-froid, l’humour discret et les détails concrets d’un grand journal.'
};
const horizonPairs=[[1,5],[25,60]];
for(const r of REALITIES){
  const states=project(graph,r);
  const realityLabel=r==='main'?'Trajectoire A (évolution principale crédible)':'Trajectoire B (bifurcation uchronique "Et si...")';
  for(const pair of horizonPairs){
    const specs=pair.map(h=>{
      const current=graph.nodes.filter(n=>n.reality===r&&n.horizon===h);
      const context=[...new Map(current.flatMap(n=>[n,...ancestors(graph,n.id)]).map(n=>[n.id,n])).values()];
      return {
        horizon:h,
        date:dateAt(date,h),
        era:eraGuide[h],
        state:states[HORIZONS.indexOf(h)],
        allowedNodeIds:context.map(n=>n.id),
        nodes:context.map(n=>({id:n.id,h:n.horizon,l:n.label,d:n.detail,s:n.sourceIds}))
      };
    });
    const relSourceIds=[...new Set(specs.flatMap(sp=>sp.nodes.flatMap(n=>n.s)))];
    const relSources=sources.filter(s=>relSourceIds.includes(s.id)).map(s=>({id:s.id,t:s.title,s:s.summary.slice(0,200)}));
    const draft=await ai.json(
      `Rédige deux éditions de Parallel Times (${realityLabel}, bifurcation : "${graph.divergence}") pour les horizons +${pair[0]} an(s) et +${pair[1]} ans. `
      +'DIRECTION ÉDITORIALE — OBLIGATOIRE POUR QUE CE SOIT PASSIONNANT : '
      +'- Style : journalisme vivant, malin, concret et divertissant (The Economist × Wired × Black Mirror crédible). Accroche immédiate, rythme tendu, détails incarnés (villes précises, chiffres, lois, startups/objets/métiers fictifs, effets cocasses ou inattendus sur le quotidien). '
      +'- TITRES VIRAUX ET PARTAGEABLES (<=90 car.) : donne envie de cliquer et de partager ! JAMAIS de préfixe de rubrique ("Géopolitique :", "Tech :", etc.). Chaque article et chaque horizon a un angle et un titre 100% inédits. '
      +'- MOTS ET CLICHÉS STRICTEMENT BANNIS : "une nouvelle ère", "monde en mutation", "modèle post-croissance", "résilience créative", "redéfinir les priorités", "forteresses de l’oubli", "enjeux de demain", "la stabilité retrouvée". '
      +'- STRUCTURE : par édition, exactement 6 articles dans l’ordre [Une principale, Géopolitique, Économie & marchés, Tech & science, Climat & société, Sport & culture]. Une = 3 paragraphes vivants ; secondaires = 2 paragraphes vivants. Les articles secondaires explorent les conséquences inattendues (vie quotidienne, économie, science, culture, sport, pop-culture) de cette époque — pas 6 variantes du même sujet ! '
      +'- Ne cite aucune parole inventée d’une personne réelle (tu peux mentionner des rôles ou personnages clairement fictifs). '
      +'- Chaque article utilise uniquement des sourceIds existants et des nodeIds dans allowedNodeIds de son horizon. '
      +'- MARCHÉS (5 valeurs fictives) : des indices et matières parlants pour cette époque (ex: Puces photoniques, Crédit Eau Douce, Assurance IA, Fret orbital…). '
      +'- MÉTÉO (4 villes exactes : Paris, New York, Nairobi, Tokyo) : températures réalistes pour un 8 décembre adaptées au réchauffement simulé + conditions vivantes. '
      +'- PUBLICITÉ FICTIVE : marque et slogan malins, satiriques et mémorables qui résument l’époque en une phrase ! '
      +'Contexte des 2 horizons : '+JSON.stringify(specs)
      +' Faits réels d’origine : '+JSON.stringify(relSources),
      pairSchema,
      6400,
      x=>{
        assert(x.editions?.length===2,'Deux éditions attendues');
        for(const h of pair){
          const ed=x.editions.find(e=>e.horizon===h);
          const sp=specs.find(s=>s.horizon===h);
          const allowed=new Set(sp.allowedNodeIds);
          const fallbackNode=sp.nodes.find(n=>n.h===h)?.id??sp.allowedNodeIds[0];
          const fallbackSource=relSourceIds[0]??sourceIds[0];
          assert(ed&&ed.articles?.length===6,'Six articles requis pour horizon '+h);
          ed.articles=ed.articles.map(a=>{
            const validNodes=(a.nodeIds??[]).filter(id=>allowed.has(id));
            const validSources=(a.sourceIds??[]).filter(id=>sourceIds.includes(id));
            return {
              ...a,
              title:cleanTitle(a.title),
              nodeIds:validNodes.length?validNodes:[fallbackNode],
              sourceIds:validSources.length?validSources:[fallbackSource]
            };
          });
          assert(ed.market?.length===5&&ed.weather?.length===4,'Marchés/météo incomplets pour horizon '+h);
        }
        return x;
      },
      {temperature:0.85}
    );
    for(const h of pair){
      const ed=draft.editions.find(e=>e.horizon===h);
      editions.push({
        ...ed,
        horizon:h,
        reality:r,
        articles:ed.articles.map((a,i)=>({...a,id:i-1,image:`assets/${i===0?heroByReality[r][h]:defaults[i]}.webp`}))
      });
    }
  }
}

const d={schemaVersion:2,date,demo:false,sources,graph,editions};
validateEdition(d);
if(process.env.BILLING_MODE==='credits'&&Number(process.env.MAX_DAILY_IMAGES)>0){
  for(const e of editions.filter(x=>x.horizon===60).slice(0,Math.min(2,Number(process.env.MAX_DAILY_IMAGES)))){
    try{
      const a=e.articles[0];
      const x=await ai.image(`Photojournalisme fictif, ${dateAt(date,e.horizon)}, ${a.title}. ${a.summary}. Aucun texte, logo ou personnalité réelle. Format paysage.`);
      await mkdir(join(dir,'images'),{recursive:true});
      const name=e.reality+'-60.'+x.ext;
      await writeFile(join(dir,'images',name),x.bytes);
      a.image=`editions/${date}/images/${name}`;
    }catch(err){
      console.warn('Illustration non générée, asset de remplacement conservé:',err.message);
    }
  }
}
await publish(d);
console.log(`Usage Gemini: ${ai.usage.calls} appels réseau, ${ai.usage.cached} cache(s), ${ai.usage.promptTokens} tokens entrée, ${ai.usage.outputTokens} tokens sortie.`);
