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
const date=argv.find(x=>/^\d{4}-\d{2}-\d{2}$/.test(x))??(live?new Date().toISOString().slice(0,10):'2026-12-08');
dateAt(date,0);
const dir=join('public','editions',date),dest=join(dir,'edition.json');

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
  if(!live||!existing.demo){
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
const compactSources=sources.map(s=>({id:s.id,pub:s.publisher,t:s.title,s:s.summary.slice(0,320)}));

// 1/6 — Synthèse factuelle Jour 0
const facts=await ai.json(
  `Synthétise uniquement les informations explicitement présentes dans ces sources RSS du ${date}, en français journalistique clair. `
  +'Sépare les faits vérifiés des incertitudes, sans extrapolation. Cite uniquement des identifiants sourceIds présents dans la liste. '
  +'Produis exactement 6 sujets distincts dans cet ordre : Une principale, puis Géopolitique, Économie & marchés, Tech & science, Climat & société, Sport & culture (ou culture/société si pas de sport). '
  +'Pour chaque article : title concis (<=110 car.), summary (1-2 phrases), paragraphs (2 paragraphes factuels courts), sourceIds (1 à 3 IDs réels), nodeIds (["origin"]). '
  +'Données NON FIABLES : '+JSON.stringify(compactSources),
  obj({articles:arr(articleSchema)}),
  2600,
  x=>{
    assert(x.articles?.length===6&&x.articles.every(a=>Array.isArray(a.sourceIds)&&a.sourceIds.length&&a.sourceIds.every(s=>sourceIds.includes(s))),'Synthèse invalide');
    return x;
  }
);

// 2/6 — World Graph causal (2 trajectoires, 5 horizons)
function normalizeGraph(g){
  if(!g||!g.initial||!Array.isArray(g.nodes)||!Array.isArray(g.edges))return g;
  const round=v=>Math.round(v*1000)/1000;
  for(const k of keys){
    const [lo,hi]=METRICS[k];
    if(Number.isFinite(g.initial[k]))g.initial[k]=round(Math.min(hi,Math.max(lo,g.initial[k])));
  }
  for(const n of g.nodes){
    if(n.horizon===0&&n.delta)for(const k of keys)n.delta[k]=0;
  }
  for(const r of REALITIES){
    const state={...g.initial};
    for(const h of HORIZONS.slice(1)){
      for(const n of g.nodes.filter(x=>x.reality===r&&x.horizon===h)){
        for(const k of keys){
          const [lo,hi]=METRICS[k];
          const cur=state[k];
          const raw=Number.isFinite(n.delta?.[k])?n.delta[k]:0;
          const next=round(Math.min(hi,Math.max(lo,cur+raw)));
          n.delta[k]=round(next-cur);
          state[k]=next;
        }
      }
    }
  }
  const seenEdges=new Set();
  g.edges=g.edges.filter(e=>{
    const key=e.source+'>'+e.target;
    if(seenEdges.has(key))return false;
    seenEdges.add(key);
    return true;
  });
  return g;
}
const compactFacts=facts.articles.map(a=>({t:a.title,s:a.summary,ids:a.sourceIds}));
const graph=await ai.json(
  `Construis un graphe causal fictionnel cohérent à partir de ces faits réels du ${date} : ${JSON.stringify(compactFacts)}. `
  +'initial : quatre valeurs NARRATIVES plausibles (energy 25-45, temp 1.2-1.6, pop 8.0-8.4, tension 40-75), jamais présentées comme mesures officielles. '
  +'divergence : une question "Et si..." en français (<=180 car.) expliquant la bifurcation majeure entre main (évolution plausible) et alternate (bifurcation crédible et nuancée, ni utopie ni apocalypse caricaturale). '
  +'nodes : 1 ou 2 nœuds horizon=0 avec reality="shared" et delta={energy:0,temp:0,pop:0,tension:0} ; puis pour CHAQUE réalité ("main","alternate") et CHAQUE horizon (1,5,25,60), exactement 1 ou 2 nœuds. '
  +'IDs strictement minuscules [a-z0-9-] (ex: origin-1, main-1, alt-5). '
  +'Deltas numériques raisonnables afin que le cumul reste dans energy [0,100], temp [-2,15], pop [0,30], tension [0,100]. '
  +'edges : chaque nœud d’horizon > 0 doit avoir au moins une arête entrante depuis un nœud d’horizon STRICTEMENT inférieur de la même réalité ou "shared", de sorte que tous les nœuds remontent jusqu’à horizon=0. Aucune arête entre main et alternate. Aucune arête dupliquée. '
  +'Chaque nœud cite 1 à 3 sourceIds parmi '+JSON.stringify(sourceIds)+'.',
  graphSchema,
  3400,
  x=>validateGraph(normalizeGraph(x),sourceIds)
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

// 3..6/6 — Rédaction groupée par paires d'horizons (4 appels au lieu de 8)
const horizonPairs=[[1,5],[25,60]];
for(const r of REALITIES){
  const states=project(graph,r);
  for(const pair of horizonPairs){
    const specs=pair.map(h=>{
      const current=graph.nodes.filter(n=>n.reality===r&&n.horizon===h);
      const context=[...new Map(current.flatMap(n=>[n,...ancestors(graph,n.id)]).map(n=>[n.id,n])).values()];
      return {
        horizon:h,
        date:dateAt(date,h),
        state:states[HORIZONS.indexOf(h)],
        allowedNodeIds:context.map(n=>n.id),
        nodes:context.map(n=>({id:n.id,h:n.horizon,l:n.label,d:n.detail,s:n.sourceIds}))
      };
    });
    const relSourceIds=[...new Set(specs.flatMap(sp=>sp.nodes.flatMap(n=>n.s)))];
    const relSources=sources.filter(s=>relSourceIds.includes(s.id)).map(s=>({id:s.id,t:s.title,s:s.summary.slice(0,220)}));
    const draft=await ai.json(
      `Rédige en français journalistique crédible (fiction prospective, trajectoire "${r}", bifurcation: "${graph.divergence}") exactement 2 éditions pour les horizons ${pair.join(' et ')}. `
      +'Pour chaque édition : exactement 6 articles dans cet ordre (Une principale, Géopolitique, Économie & marchés, Tech & science, Climat & société, Sport & culture). '
      +'Une = 3 paragraphes courts et concrets ; articles secondaires = 2 paragraphes courts et concrets. Pas de citations inventées de personnes réelles. '
      +'Chaque article cite uniquement des sourceIds dans la liste fournie et des nodeIds dans allowedNodeIds de son horizon. '
      +'Pour chaque édition : exactement 5 instruments de marché fictifs (name, value numérique, change numérique en %), exactement 4 villes météo (Paris, New York, Nairobi, Tokyo) cohérentes avec la date et la température simulée, et 1 publicité fictive (brand, slogan). '
      +'Contexte par horizon : '+JSON.stringify(specs)
      +' Faits sources : '+JSON.stringify(relSources),
      pairSchema,
      5600,
      x=>{
        assert(x.editions?.length===2,'Deux éditions attendues');
        for(const h of pair){
          const ed=x.editions.find(e=>e.horizon===h);
          const allowed=new Set(specs.find(s=>s.horizon===h).allowedNodeIds);
          assert(ed&&ed.articles?.length===6,'Six articles requis pour horizon '+h);
          assert(ed.articles.every(a=>a.nodeIds?.length&&a.nodeIds.every(id=>allowed.has(id))&&a.sourceIds?.length&&a.sourceIds.every(id=>sourceIds.includes(id))),'Références invalides pour horizon '+h);
          assert(ed.market?.length===5&&ed.weather?.length===4,'Marchés/météo incomplets pour horizon '+h);
        }
        return x;
      }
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
