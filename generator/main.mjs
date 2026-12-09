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
const cleanTitle=t=>{const s=String(t??'').trim().replace(CAT_PREFIX,'').trim();return s?s[0].toUpperCase()+s.slice(1):''};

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

// 1/6 — Sélection éditoriale & synthèse factuelle Jour 0 (rigueur factuelle maximale)
const facts=await ai.json(
  `Tu es le rédacteur en chef de Parallel Times pour l’édition du ${date}. Parmi ces sources RSS, sélectionne les 6 VRAIES ACTUALITÉS les plus importantes, intéressantes et parlantes pour un lecteur curieux aujourd’hui. `
  +'RÈGLES DE SÉLECTION STRICTES : '
  +'1) 1 article = 1 SEULE actualité claire et précise (INTERDIT de fusionner deux sujets sans rapport, INTERDIT les titres vagues). '
  +'2) Privilégie les grands sujets qui touchent vraiment la société et l’avenir : climat & énergie, emploi & économie, IA & régulation numérique, cyber/infrastructures, géopolitique majeure, santé publique et grandes tendances culturelles (musique, jeu vidéo, cinéma, sport). '
  +'3) ÉCARTE IMPÉRATIVEMENT les faits divers bizarres ou anecdotiques (animaux insolites, cas médicaux étranges, people mineurs, couleur d’une voiture, réunions protocolaires sans enjeu). '
  +'4) Ordre EXACT des 6 articles : [0] LA UNE (le sujet le plus structurant pour les décennies à venir), [1] Géopolitique, [2] Économie & marchés, [3] Tech & science, [4] Climat & société, [5] Sport & culture. '
  +'5) Titres français clairs, naturels et accrocheurs (<=90 car.), SANS préfixe de rubrique ("Tech :", "Géopolitique :", etc.). '
  +'6) Rigueur factuelle stricte : ne rapporte QUE ce qui est explicitement dans les sources citées, en 2 paragraphes fluides et concrets. Cite uniquement des sourceIds présents dans la liste. nodeIds=["origin"]. '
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
  {temperature:0.25}
);

// 2/6 — World Graph causal (crédible, nuancé, réaliste)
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
  `À partir de ces 6 actualités réelles du ${date} : ${JSON.stringify(compactFacts)}, construis un graphe causal de prospective RÉALISTE, CRÉDIBLE ET INTELLIGENT. `
  +'GARDE-FOU DE CRÉDIBILITÉ (STRICT) : '
  +'- NE FUSIONNE JAMAIS deux sujets sans lien logique (ex. pas de scénario farfelu reliant l’IA à des extraterrestres ou à une fin du monde médiévale). '
  +'- Chaque étape doit pouvoir être lue sérieusement par un lecteur du Monde ou de The Economist : politiques publiques, marchés, emploi, climat, technologies, urbanisme, démographie, culture. '
  +'- Les DEUX trajectoires ("main" et "alternate") doivent être plausibles, nuancées et équilibrées (chacune a ses réussites ET ses coûts ou dilemmes). '
  +'initial : quatre valeurs narratives plausibles pour fin 2026 (energy 32-40, temp 1.3-1.5, pop 8.2-8.3, tension 48-65). '
  +'divergence : une question "Et si..." claire, concrète et réaliste (<=145 car.) portant sur une décision politique, économique ou technologique crédible liée à la Une du jour. '
  +'nodes : produis EXACTEMENT 10 nœuds répartis ainsi : 2 nœuds à horizon=0 (reality="shared", delta tout à 0) ancrés dans les faits clés du jour, puis 1 nœud OBLIGATOIRE pour CHACUNE des 8 cases suivantes : (main, 1), (main, 5), (main, 25), (main, 60), (alternate, 1), (alternate, 5), (alternate, 25), (alternate, 60). Aucune case ne peut être vide. '
  +'label : titre court et limpide (<=70 car.). detail : 2 phrases concrètes expliquant le mécanisme économique, politique ou social. '
  +'IDs minuscules [a-z0-9-] (ex: origin-climat, main-1, alt-5). '
  +'edges : chaque nœud d’horizon > 0 a au moins une cause antérieure de la même réalité ou "shared". Aucune arête entre main et alternate. '
  +'Chaque nœud cite 1 à 2 sourceIds réellement liés à son thème parmi '+JSON.stringify(sourceIds)+'.',
  graphSchema,
  3800,
  x=>validateGraph(normalizeGraph(x,sourceIds),sourceIds),
  {temperature:0.65}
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

// 3..6/6 — Rédaction prospective crédible et variée par paires d'horizons (4 appels)
const eraGuide={
  1:'2027 (+1 an) : conséquences directes à court terme — lois votées, premières réactions des marchés, adaptations concrètes des entreprises et des citoyens.',
  5:'2031 (+5 ans) : nouvelles habitudes de vie, métiers qui évoluent, gagnants et perdants industriels, débats de société bien réels.',
  25:'2051 (+25 ans) : effets d’une génération entière — villes adaptées, nouvelles filières économiques, retraites, école, culture et diplomatie transformées.',
  60:'2086 (+60 ans) : civilisation crédible de la fin du XXIe siècle — grandes mutations énergétiques, démographiques, médicales et culturelles racontées avec le sang-froid d’un vrai grand journal.'
};
const allFactsBrief=facts.articles.map((a,i)=>({rubrique:['Une','Géopolitique','Économie','Tech/Science','Climat/Société','Sport/Culture'][i],t:a.title,ids:a.sourceIds}));
const horizonPairs=[[1,5],[25,60]];
for(const r of REALITIES){
  const states=project(graph,r);
  const realityLabel=r==='main'?'Réalité A (trajectoire tendancielle crédible)':'Réalité B (scénario alternatif "Et si...")';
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
    const relSourceIds=[...new Set([...specs.flatMap(sp=>sp.nodes.flatMap(n=>n.s)),...facts.articles.flatMap(a=>a.sourceIds)])];
    const relSources=sources.filter(s=>relSourceIds.includes(s.id)).map(s=>({id:s.id,t:s.title}));
    const draft=await ai.json(
      `Rédige deux éditions de Parallel Times (${realityLabel}, bifurcation : "${graph.divergence}") pour les horizons +${pair[0]} an(s) et +${pair[1]} ans. `
      +'EXIGENCE DE PERTINENCE ET DE RÉALISME (PRIORITAIRE) : '
      +'- Chaque article doit donner l’impression de lire un VRAI journal du futur (style Le Monde / The Economist / Courrier International) : clair, incarné, surprenant mais 100 % crédible. '
      +'- ZÉRO DÉLIRE SF : pas d’extraterrestres, pas d’effondrement médiéval, pas de société sans langage ni de cerveaux-serveurs. Parle de vraies vies : logement, travail, factures, santé, voyages, villes, écoles, géopolitique, sport, musique, cinéma. '
      +'- DIVERSITÉ OBLIGATOIRE DES 6 ARTICLES : [0] LA UNE porte sur l’évolution centrale de la trajectoire ; les 5 autres rubriques ([1] Géopolitique, [2] Économie & marchés, [3] Tech & science, [4] Climat & société, [5] Sport & culture) doivent traiter 5 SUJETS VRAIMENT DIFFÉRENTS en prolongeant aussi les autres actualités réelles du Jour 0 (liste fournie). INTERDIT de faire 6 articles qui répètent la même idée ! '
      +'- TITRES CLAIRS, INTRIGANTS ET NATURELS (<=85 car.) : donnent envie de lire sans être caricaturaux. JAMAIS de préfixe de rubrique ("Géopolitique :", "Tech :", etc.). Aucun titre répété entre deux horizons. '
      +'- LONGUEUR : Une = 3 paragraphes fluides et concrets ; articles secondaires = 2 paragraphes fluides et concrets. Zéro cliché creux ("nouvelle ère", "monde en mutation", "résilience créative", "enjeux de demain"). '
      +'- Pas de citation inventée d’une personne réelle. Utilise uniquement des sourceIds existants et des nodeIds dans allowedNodeIds de l’horizon. '
      +`- MARCHÉS (5 valeurs fictives crédibles pour l’époque), MÉTÉO (Paris, New York, Nairobi, Tokyo réaliste pour la saison du ${date} adaptée au réchauffement simulé), et 1 PUBLICITÉ FICTIVE réaliste et malicieuse reflétant la vie quotidienne de cette époque. `
      +'Contexte des 2 horizons : '+JSON.stringify(specs)
      +' Thèmes du Jour 0 à faire évoluer dans les rubriques : '+JSON.stringify(allFactsBrief)
      +' Sources autorisées : '+JSON.stringify(relSources),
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
      {temperature:0.7}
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
