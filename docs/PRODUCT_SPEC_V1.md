# PARALLEL TIMES — THE WORLD AHEAD

## Cahier des charges produit, fonctionnel et technique

**Version :** 1.0  
**Type :** Application web publique d'anticipation et de fiction prospective  
**Architecture :** Site statique, génération automatisée par intelligence artificielle  
**Hébergement :** GitHub Pages  
**Moteur d'intelligence artificielle :** Google Gemini API  
**Langue initiale :** Français  
**Slogan :** One world. Infinite tomorrows.

---

# 1. Vision du produit

## 1.1. Concept général

Parallel Times est un média numérique d'un nouveau genre permettant aux visiteurs de découvrir à quoi pourraient ressembler les actualités mondiales dans plusieurs futurs possibles.

Chaque jour, le système analyse les véritables événements mondiaux des dernières 24 heures et construit plusieurs projections narratives cohérentes, à différentes échéances temporelles.

L'objectif est de donner au visiteur l'impression de consulter le site d'un véritable média international publié dans le futur.

Contrairement aux outils classiques de génération de contenu par intelligence artificielle, les éditions ne sont pas personnalisées à la demande. Elles sont générées quotidiennement et partagées par l'ensemble des visiteurs. Chaque journée constitue une nouvelle expérience collective.

Le site doit susciter :

- La curiosité.
- L'émerveillement.
- La réflexion sur les conséquences de nos décisions actuelles.
- Le débat.
- L'envie de comparer différentes réalités.
- L'envie de revenir quotidiennement.
- L'envie de partager des articles étonnants.

Parallel Times ne doit pas être présenté comme un outil de prédiction fiable, mais comme une expérience de fiction prospective fondée sur des faits réels.

## 1.2. Proposition de valeur

**Et si vous pouviez lire les journaux de demain, dans 5 ans, dans 25 ans ou dans 60 ans ?**

Le produit combine le journalisme, la prospective, la science-fiction réaliste, la géopolitique, l'uchronie, la visualisation de données, le storytelling et l'intelligence artificielle.

L'expérience doit privilégier l'immersion et la cohérence plutôt que la simple accumulation d'articles générés.

## 1.3. Principes fondamentaux

1. Chaque édition prend racine dans de véritables événements.
2. Chaque événement futur possède une logique causale.
3. Chaque horizon appartient à une chronologie cohérente.
4. Chaque utilisateur consulte les mêmes univers quotidiens.
5. Les futurs générés sont des possibilités narratives, jamais des certitudes.
6. L'expérience doit rester accessible au grand public.
7. Le coût de génération ne dépend pas du nombre de visiteurs.
8. Le site doit pouvoir fonctionner sans infrastructure serveur permanente.

---

# 2. Périmètre du produit

## 2.1. Les cinq horizons temporels

| Horizon | Positionnement |
|---|---|
| Aujourd'hui | Actualités réelles et sourcées |
| +1 an | Conséquences immédiates |
| +5 ans | Transformations économiques et technologiques |
| +25 ans | Mutations générationnelles et sociétales |
| +60 ans | Civilisation future et science-fiction crédible |

Les dates doivent être calculées à partir de la date de l'édition et non à partir de la date de consultation.

Par exemple, une édition du 8 décembre 2026 propose les dates suivantes :

- 8 décembre 2026.
- 8 décembre 2027.
- 8 décembre 2031.
- 8 décembre 2051.
- 8 décembre 2086.

Une ancienne édition conserve ses dates d'origine lorsqu'elle est consultée dans les archives.

## 2.2. Les deux réalités parallèles

### Univers principal — Trajectoire A

Projection reposant sur une évolution plausible des événements du jour. Elle ne constitue pas nécessairement le scénario le plus probable, mais une trajectoire crédible et argumentée.

### Univers alternatif — Trajectoire B

Projection reposant sur une bifurcation majeure d'un événement réel.

Exemples de bifurcations :

- Une négociation internationale échoue au lieu d'aboutir.
- Une découverte scientifique arrive beaucoup plus tôt que prévu.
- Une réforme est abandonnée plutôt qu'adoptée.
- Une technologie prometteuse rencontre un obstacle majeur.
- Un accord économique provoque des conséquences inattendues.

Les deux univers partagent le même point de départ factuel. La divergence doit être explicite, identifiable et expliquée au visiteur.

Il ne faut pas systématiquement opposer un univers positif à un univers négatif. Les conséquences doivent rester nuancées.

## 2.3. Volume éditorial quotidien

Une édition complète contient :

- Une synthèse factuelle du présent.
- Quatre éditions futures principales.
- Quatre éditions futures alternatives.
- Huit Unes fictives.
- Quarante articles secondaires.
- Quarante à soixante-quatre flashs d'information.
- Deux chronologies historiques.
- Huit ensembles d'indicateurs mondiaux.
- Huit ensembles de données économiques.
- Huit bulletins météorologiques fictifs.
- Huit publicités fictives.
- Quatre à huit illustrations générées selon le mode de génération (zéro autorisé en mode économique).

Chaque horizon futur contient une Une et cinq articles secondaires. Le volume total cible est donc de 48 articles fictifs par jour.

---

# 3. Identité visuelle et direction artistique

## 3.1. Positionnement graphique

L'application doit s'inspirer de l'organisation éditoriale des grandes chaînes et agences de presse internationales.

Références :

- CNN : hiérarchie visuelle et Breaking News.
- Bloomberg : densité informationnelle et données économiques.
- Reuters : sobriété et crédibilité éditoriale.
- BBC News : lisibilité et organisation.
- The Economist : qualité éditoriale et analyse.

Il ne faut pas reproduire leurs logos, identités graphiques ou interfaces à l'identique. Parallel Times doit posséder sa propre identité.

## 3.2. Ambiance recherchée

- Moderne, premium, internationale, sérieuse et immersive.
- Visuellement crédible.
- Épurée mais suffisamment dense pour ressembler à un média.

Éviter : les dégradés futuristes omniprésents, les effets néon excessifs, les interfaces ressemblant à un chatbot, les cartes génériques trop arrondies, les animations décoratives permanentes et l'esthétique artificielle des landing pages générées automatiquement.

Le site doit avant tout ressembler à un véritable journal.

## 3.3. Design system

### Palette indicative

| Élément | Couleur |
|---|---|
| Fond clair | `#F5F5F3` |
| Texte principal | `#141414` |
| Fond sombre | `#101319` |
| Accent principal | `#C1121F` |
| Accent uchronie | `#7C3AED` |
| Accent scientifique | `#0284C7` |
| Hausse économique | `#16A34A` |
| Baisse économique | `#DC2626` |

Les couleurs doivent être définies à travers des design tokens et non dispersées dans le code.

### Typographie

- Titres éditoriaux massifs et expressifs.
- Police sans serif pour la navigation et les informations générales.
- Police éditoriale serif ou sans serif condensée pour les grands titres.
- Chiffres tabulaires pour les cours de bourse et indicateurs.
- Polices système ou auto-hébergées de préférence.

### Thèmes

- Mode clair, sombre et automatique suivant les préférences système.
- Accent visuel modifié lors du passage en réalité alternative.
- Préférences conservées dans le localStorage.

## 3.4. Évolution esthétique selon les époques

L'identité graphique principale reste commune à tous les horizons. Des variations subtiles peuvent renforcer l'immersion :

- Aujourd'hui : journal moderne classique.
- +1 an : esthétique contemporaine.
- +5 ans : interface légèrement plus technologique.
- +25 ans : davantage de visualisation des données.
- +60 ans : ambiance plus prospective.

La navigation et l'accessibilité ne doivent jamais être sacrifiées au profit de l'immersion.

---

# 4. Architecture fonctionnelle du frontend

## 4.1. Header principal

Le header doit contenir : logo Parallel Times, slogan, date de l'édition réelle, date simulée de consultation, sélecteur temporel, interrupteur de réalité alternative, accès aux archives, au comparateur et aux rubriques, sélecteur de thème et indication permanente du caractère fictif des éditions futures.

Sur mobile, les éléments secondaires peuvent être regroupés dans un menu.

## 4.2. Sélecteur temporel

Le Timeline Switcher constitue l'interaction principale du site. Il permet de basculer instantanément entre Aujourd'hui, +1 an, +5 ans, +25 ans et +60 ans.

Chaque changement met à jour les titres, articles, images, ticker, météo, bourse, indicateurs mondiaux, publicité, date simulée et frise historique.

La navigation ne doit pas entraîner de rechargement complet de la page. L'horizon sélectionné doit être représenté dans l'URL afin de faciliter le partage.

## 4.3. Interrupteur de réalité alternative

Un bouton identifiable permet de passer de la trajectoire principale à la trajectoire alternative. Libellés possibles : « Réalité principale », « Et si... », « Réalité alternative ».

Lors du changement :

- L'accent graphique évolue.
- Les contenus de l'horizon sont remplacés.
- La date simulée reste identique.
- Le point de divergence est rappelé.
- Une courte transition visuelle peut être utilisée.

Le mode alternatif est indisponible sur l'horizon Aujourd'hui, qui reste strictement factuel.

## 4.4. Barre d'informations mondiales

Une barre secondaire affiche la date simulée, le lieu de diffusion fictif, l'indice de tension mondiale, l'état général du monde, l'heure de publication réelle et le statut de fraîcheur de l'édition.

L'indice de tension mondiale est un indicateur fictif compris entre 0 et 100.

| Valeur | Interprétation |
|---|---|
| 0–20 | Monde relativement stable |
| 21–40 | Tensions modérées |
| 41–60 | Instabilité significative |
| 61–80 | Tensions internationales fortes |
| 81–100 | Situation critique |

Cet indicateur doit être déterminé par les scénarios, et non généré aléatoirement sans justification.

## 4.5. Breaking News Ticker

Un bandeau défilant présente entre cinq et huit flashs d'information. Chaque flash comporte une rubrique, un titre court et un identifiant d'article associé lorsque cela est pertinent.

Le bandeau doit être cohérent avec l'horizon et la réalité, pouvoir être mis en pause, respecter les préférences de réduction des animations, être utilisable au clavier et ne pas provoquer de défilement horizontal global.

Les alertes Breaking News sont des éléments éditoriaux de la simulation, et non de véritables alertes en temps réel.

## 4.6. Grille éditoriale principale

Sur ordinateur, la page d'accueil adopte une grille approximative de 65 % / 35 %.

### Colonne principale

- Grand article de Une.
- Illustration, titre, résumé.
- Accès à l'article complet.
- Aperçu de son origine réelle.

### Colonne secondaire

- Dernières actualités.
- Articles secondaires.
- Principaux indicateurs.
- Informations économiques.

Sur mobile, les éléments sont empilés selon leur importance éditoriale.

## 4.7. Article de Une

La Une doit être l'élément visuellement dominant. Elle contient :

- Surtitre éditorial et catégorie.
- Titre principal et sous-titre.
- Illustration immersive et légende.
- Châpo de deux à trois phrases.
- Date et lieu fictifs.
- Temps de lecture.
- Bouton de lecture.
- Indication de fiction prospective.

L'article complet comporte entre 350 et 650 mots, avec une structure journalistique claire. Les citations inventées doivent provenir exclusivement de personnes ou de fonctions explicitement fictives.

## 4.8. Articles secondaires

| Rubrique | Exemples de sujets |
|---|---|
| Géopolitique | Alliances, diplomatie, institutions |
| Économie et marchés | Commerce, emploi, monnaies, ressources |
| Technologie et science | IA, médecine, énergie, spatial |
| Climat et société | Migration, villes, environnement, éducation |
| Sport et culture | Compétitions, loisirs, arts, médias |

Chaque article secondaire contient un titre, une catégorie, un résumé, un corps de texte de 180 à 350 mots, un temps de lecture, des références aux événements réels à l'origine de l'article et des liens vers les articles associés.

La diversité éditoriale est obligatoire. Toutes les actualités ne doivent pas concerner des crises ou des catastrophes.

---

# 5. Fonctionnalités différenciantes

## 5.1. L'effet papillon

### Concept

Permettre au visiteur de comprendre comment un événement réel a progressivement conduit à une situation future. Cette fonctionnalité représente l'un des principaux éléments différenciants du produit.

### Fonctionnement

Chaque événement important est associé à une chaîne de causalité. Exemple fictif :

- 2026 : investissement international dans une nouvelle technologie énergétique.
- 2027 : premiers prototypes opérationnels.
- 2031 : industrialisation de la technologie.
- 2051 : disparition progressive de certaines infrastructures historiques.
- 2086 : transformation complète du modèle énergétique mondial.

### Interface

Une frise interactive permet de naviguer entre les étapes. Chaque étape contient : année, titre, description, cause, conséquence, articles associés et niveau d'incertitude narrative.

Les hypothèses doivent être distinguées des faits établis. La frise peut être consultée depuis la page d'accueil, un article, le comparateur ou une page dédiée. Le visiteur peut sélectionner une étape pour accéder à l'édition ou à l'article correspondant.

## 5.2. Comparateur de réalités

Permettre de comparer côte à côte les conséquences de la bifurcation quotidienne.

| Réalité principale | Réalité alternative |
|---|---|
| Une principale | Une alternative |
| Situation géopolitique | Situation géopolitique |
| Économie | Économie |
| Climat | Climat |
| Technologie | Technologie |
| Indicateurs mondiaux | Indicateurs mondiaux |

Le visiteur sélectionne l'horizon temporel. Les différences importantes sont mises en évidence.

Un encart supérieur présente l'événement réel de départ, la décision ou l'hypothèse inversée, la date de divergence et les conséquences majeures. Un résumé explique pourquoi les deux univers ont évolué différemment.

Les écarts chiffrés doivent uniquement comparer des indicateurs de mêmes unités, définitions et horizons.

## 5.3. Le monde en chiffres

Une section dédiée présente l'état de la planète à l'époque sélectionnée.

Indicateurs possibles :

- Population mondiale.
- Espérance de vie.
- Température moyenne mondiale et réchauffement par rapport à une période de référence.
- Niveau d'automatisation.
- Part des énergies renouvelables.
- Accès à Internet.
- Taux d'urbanisation.
- Indice de tension mondiale.
- Indice fictif de stabilité économique.
- Population vivant hors de la Terre, lorsque cela correspond au scénario.

Chaque indicateur comprend une valeur, une unité, une définition, une évolution par rapport au présent ou à l'horizon précédent, une explication narrative et la mention de son caractère fictif.

Des graphiques permettent de visualiser les évolutions au sein d'une même réalité. Les données doivent rester cohérentes entre les articles et les graphiques. Les indicateurs du présent doivent être sourcés ou déclarés indisponibles.

## 5.4. Les archives du futur

Permettre de découvrir comment le monde était imaginé à une date passée : hier, il y a un mois ou il y a un an.

Fonctionnalités :

- Calendrier de sélection et liste chronologique des éditions.
- Recherche par date, titre et mot-clé.
- Filtrage par rubrique, horizon et réalité.
- Accès aux événements réels d'origine.
- Partage d'une édition historique.

Chaque édition est immuable après publication, sauf correction éditoriale explicitement versionnée. Une consultation historique ne déclenche aucun appel à Gemini.

## 5.5. Retour à la réalité

Chaque article fictif contient une section intitulée **« Les événements réels à l'origine de cette projection »**.

Cette section affiche les actualités réelles utilisées, le nom des sources, la date de publication, un résumé factuel, les liens vers les sources d'origine et les principales hypothèses nécessaires au scénario.

L'objectif est de permettre au lecteur de comprendre la frontière entre réalité et invention. Aucune URL de source factuelle ne doit être inventée par Gemini.

## 5.6. Il y a X ans aujourd'hui

Un encart adopte le point de vue historique de l'année simulée.

Exemple : « Il y a 60 ans, les gouvernements débattaient encore des premières réglementations majeures de l'intelligence artificielle. »

Cette rubrique rappelle un fait réel de l'édition d'origine, puis présente son importance dans l'histoire fictive de la trajectoire choisie. Les deux parties, factuelle et fictionnelle, doivent être distinguées.

## 5.7. Les grandes questions du futur

Chaque édition peut proposer une question destinée à susciter la réflexion.

- Accepteriez-vous de vivre dans ce monde ?
- Cette avancée technologique améliorerait-elle réellement votre quotidien ?
- Quel futur vous semble le plus souhaitable ?
- Quel événement pourrait empêcher cette trajectoire ?

Dans le MVP, cette fonctionnalité reste éditoriale. Un choix peut être enregistré localement, mais aucun résultat communautaire ne doit être simulé ou présenté comme un vote réel.

## 5.8. Favoris et liste de lecture

Le visiteur peut enregistrer localement un article, une édition, une réalité ou une chronologie. Les favoris sont conservés dans le localStorage, sans compte utilisateur. Ils doivent comporter une référence stable permettant de retrouver le contenu dans les archives.

---

# 6. Widgets d'immersion

## 6.1. Bourse du futur

Le widget économique affiche des marchés fictifs adaptés à l'époque : indices boursiers, énergie, lithium, eau, crédits carbone, ressources spatiales, matières premières stratégiques, monnaies ou unités économiques fictives.

Chaque instrument possède un nom, un symbole, une valeur, une unité ou devise, une variation journalière fictive, une tendance et une courte explication si nécessaire.

Les instruments doivent correspondre à la réalité narrative. Une ressource ne doit pas devenir une matière première stratégique sans explication dans la chronologie.

La mention « Marchés fictifs — simulation narrative » reste visible. Aucune donnée ne doit être présentée comme une cotation financière réelle ou un conseil d'investissement.

## 6.2. Météo du futur

La météo présente quatre grandes métropoles, par exemple Paris, New York, Tokyo et Singapour. Des villes nouvelles peuvent être introduites aux horizons éloignés si leur existence est documentée dans l'univers fictif.

Pour chaque ville : nom, pays ou territoire, température minimale et maximale, conditions météorologiques, alerte éventuelle et contexte climatique.

La météo tient compte de la saison, de la géographie, du climat local et de la trajectoire climatique simulée. Il s'agit d'une météo fictionnelle, et non d'une prévision scientifique à long terme.

## 6.3. Publicités du futur

Chaque horizon comporte une publicité fictive contextualisée : assurance contre les risques climatiques, voyage orbital, assistant robotique domestique, vacances en réalité virtuelle, habitat autonome, livraison par drone, abonnement à une intelligence artificielle personnelle ou tourisme lunaire.

Chaque publicité contient une marque fictive, un slogan, une description courte, un prix éventuel, un appel à l'action fictif et la mention « Publicité fictive ».

Aucune publicité ne doit ouvrir un véritable tunnel de paiement. Les publicités seront initialement rendues par des composants HTML/CSS réutilisables afin de ne pas consommer de génération d'images supplémentaire.

## 6.4. Carte du monde future — évolution ultérieure

Une carte interactive pourrait présenter les principaux centres économiques, les alliances géopolitiques, les villes transformées, les zones confrontées à des risques climatiques et les grands projets d'infrastructures.

La carte doit éviter de présenter des changements de frontières fictifs comme des revendications politiques réelles. Cette fonctionnalité est optionnelle après le MVP.

---

# 7. Pages de l'application

| Page | Description |
|---|---|
| Accueil | Dernière édition disponible |
| Aujourd'hui | Synthèse des véritables actualités |
| Édition future | Journal d'un horizon temporel |
| Article | Lecture complète d'une actualité |
| Effet papillon | Chronologie des causes et conséquences |
| Comparateur | Comparaison des deux réalités |
| Monde en chiffres | Indicateurs et graphiques |
| Archives | Historique des éditions |
| Recherche | Recherche locale dans les contenus |
| Favoris | Liste de lecture personnelle |
| À propos | Présentation du concept |
| Méthodologie | Explication du fonctionnement de l'IA |
| Sources | Politique de sélection des actualités |
| Corrections | Historique des corrections publiées |
| Mentions légales | Informations relatives au site |

## 7.1. Navigation et URL

Les URL doivent identifier de manière stable la date de l'édition, l'horizon, la réalité et l'identifiant de l'article.

Exemples pour une SPA GitHub Pages :

- `/#/edition/2026-12-08/main/25`
- `/#/edition/2026-12-08/alternate/60/article/a001`

Le préfixe du repository doit être pris en compte. L'utilisation d'un HashRouter est autorisée pour le MVP afin de permettre l'accès direct aux pages sans configuration de serveur.

À terme, des pages HTML individuelles pourront être pré-générées pour améliorer le référencement et les aperçus sur les réseaux sociaux.

---

# 8. Architecture technique

## 8.1. Contraintes non négociables

Le projet ne doit pas nécessiter :

- De serveur backend permanent.
- De base de données relationnelle ou NoSQL.
- De Firebase ou Supabase.
- De conteneur hébergé.
- D'application Node.js en production.
- De fonction serverless payante.
- D'appel Gemini depuis le navigateur.
- De stockage cloud externe pour le MVP.

L'application est entièrement statique après compilation. Le seul environnement d'exécution de la génération quotidienne en production est GitHub Actions. Les éditions sont stockées directement dans le repository sous forme de fichiers JSON et d'images optimisées.

## 8.2. Stack technique retenue

| Domaine | Technologie |
|---|---|
| Langage | TypeScript strict |
| Frontend | React |
| Build | Vite |
| Styles | Tailwind CSS |
| Composants accessibles | shadcn/ui ou Radix UI |
| Icônes | Lucide |
| Navigation | React Router |
| Graphiques | Recharts |
| Générateur | Node.js / TypeScript |
| SDK IA | SDK officiel Google Gen AI |
| Validation | Zod |
| Parsing RSS | Bibliothèque RSS maintenue |
| Images | Sharp |
| Tests unitaires | Vitest |
| Tests de composants | Testing Library |
| Tests E2E | Playwright |
| Qualité | ESLint / Prettier |
| CI/CD | GitHub Actions |
| Hébergement | GitHub Pages |

Les versions des dépendances sont verrouillées à travers le lockfile. Utiliser une version LTS de Node.js maintenue. Les modèles Gemini doivent être configurables et ne pas être codés en dur dans les services métiers.

## 8.3. Architecture globale

```mermaid
flowchart TD
  RSS[Sources RSS autorisées] --> Collecte[Collecte et normalisation]
  subgraph Actions[GitHub Actions — génération quotidienne]
    Collecte --> Faits[Synthèse factuelle]
    Faits --> Bible[Bible de cohérence des deux réalités]
    Bible --> Redaction[8 éditions futures JSON]
    Redaction --> Audit[Audit narratif et validation]
    Audit --> Images[Images Gemini et optimisation WebP]
    Images --> Validation[Validation finale et archives]
    Validation --> Build[Build statique]
    Build --> Commit[Commit de l'édition]
    Commit --> Deploy[Déploiement]
  end
  Deploy --> Pages[GitHub Pages]
  Pages --> Visiteurs[Navigateurs des visiteurs]
```

Une fois le déploiement terminé, le navigateur accède exclusivement aux ressources statiques. Les liens sortants vers les médias sources restent des liens de navigation, pas des appels nécessaires au fonctionnement du site.

## 8.4. Organisation du repository

```text
parallel-times/
  .github/
    workflows/
      ci.yml
      daily-edition.yml
      deploy.yml
  src/
    app/
    components/
      layout/
      editorial/
      widgets/
      charts/
      timeline/
      ui/
    features/
      news/
      articles/
      reality-switcher/
      butterfly-effect/
      comparison/
      archives/
      search/
      favorites/
    pages/
    hooks/
    services/
    styles/
    utils/
  generator/
    src/
      application/
      domain/
      ingestion/
      providers/
      prompts/
      scenarios/
      editorial/
      images/
      validation/
      budget/
      publication/
      observability/
    config/
    fixtures/
    tests/
  shared/
    schemas/
    types/
    constants/
    utils/
  public/
    editions/
      latest.json
      index.json
      2026/
        2026-12-08/
          manifest.json
          today.json
          world-bible.json
          main/
            1.json
            5.json
            25.json
            60.json
          alternate/
            1.json
            5.json
            25.json
            60.json
          images/
    assets/
    placeholders/
  docs/
    PRODUCT_SPEC.md
    ARCHITECTURE.md
    DATA_CONTRACTS.md
    PROMPT_ENGINEERING.md
    COST_MANAGEMENT.md
    SECURITY.md
    OPERATIONS.md
    EDITORIAL_POLICY.md
    adr/
  scripts/
  tests/
  e2e/
  README.md
  package.json
  package-lock.json
  vite.config.ts
  tsconfig.json
  .env.example
  .gitignore
```

Les données générées sont strictement séparées du code frontend. Les contrats de données sont partagés entre le générateur et l'application. Le générateur ne doit jamais être inclus dans le bundle JavaScript livré au navigateur.

## 8.5. Principes d'architecture logicielle

- Séparation des responsabilités.
- Architecture orientée fonctionnalités pour le frontend.
- Séparation des domaines, cas d'utilisation et adaptateurs pour le générateur.
- Injection des dépendances lorsque cela facilite les tests.
- Pas de classes ou d'abstractions inutiles.
- Aucune utilisation non justifiée de `any`.
- Validation à la frontière de chaque système externe.
- Aucune logique métier directement dans les composants visuels.
- Fonctions pures privilégiées pour les transformations.
- Interfaces simples pour les fournisseurs IA et RSS.
- Gestion explicite des erreurs.
- Configuration centralisée.
- Documentation des décisions architecturales importantes via ADR.

Éviter la surarchitecture. Il s'agit d'un média statique et non d'un système distribué bancaire.

---

# 9. Modèle de données et contrats JSON

## 9.1. Principes généraux

Tous les fichiers sont encodés en UTF-8, validés par des schémas Zod, versionnés, déterministes dans leur structure, dépourvus de secrets et de HTML exécutable, et indépendants du fournisseur IA.

Les dates utilisent le format ISO 8601. Les identifiants sont stables et uniques dans leur périmètre. Les chemins d'images sont relatifs à la racine de l'édition.

## 9.2. Pointeur vers la dernière édition

Fichier `latest.json` :

```json
{
  "schemaVersion": 1,
  "editionDate": "2026-12-08",
  "editionId": "2026-12-08",
  "revision": 1,
  "path": "editions/2026/2026-12-08/",
  "publishedAt": "2026-12-08T05:35:00Z",
  "horizons": [0, 1, 5, 25, 60],
  "realities": ["main", "alternate"],
  "status": "complete"
}
```

Ce fichier est mis à jour uniquement lorsqu'une nouvelle édition complète et valide est prête à être publiée.

## 9.3. Manifest d'édition

Le fichier `manifest.json` contient : version du schéma, identifiant d'édition, date de référence, date de collecte, fenêtre temporelle des actualités, date de génération, date de publication, numéro de révision, langue, horizons disponibles, réalités disponibles, chemins vers les fichiers, point de divergence, nombre d'articles, statut des illustrations, version des prompts, identifiants des modèles utilisés et indication de correction éventuelle.

Les métriques internes de coût et les logs détaillés ne sont pas nécessaires dans le manifest public.

## 9.4. Source factuelle

| Champ | Description |
|---|---|
| `id` | Identifiant |
| `publisher` | Nom du média ou de l'institution |
| `title` | Titre d'origine |
| `url` | URL réellement collectée |
| `publishedAt` | Date de publication |
| `retrievedAt` | Date de collecte |
| `language` | Langue |
| `category` | Rubrique |
| `summary` | Résumé factuel original |

L'URL et la provenance sont déterminées par le pipeline d'ingestion. Gemini ne doit pas pouvoir inventer ou remplacer ces informations.

## 9.5. Événement réel

Champs : `id`, `title`, `summary`, `category`, `occurredAt` (si connue), `sourceIds`, `importance`, `regions`, `entities`, `confirmedFacts`, `uncertainties`.

Plusieurs dépêches décrivant le même événement sont regroupées.

## 9.6. Bible de cohérence

Le fichier `world-bible.json` représente la référence narrative commune à tous les articles.

Il contient :

- Les événements réels retenus et l'événement central.
- Les hypothèses de départ et la bifurcation.
- Les règles scientifiques et technologiques de l'univers.
- Les principaux acteurs fictifs.
- Les événements historiques intermédiaires.
- Les quatre états successifs de chaque réalité.
- Les indicateurs de référence.
- Les relations causales.
- Les contraintes de cohérence et les incertitudes.

Chaque événement historique fictif possède un identifiant, une année, un titre, une description, des causes, des conséquences, une réalité concernée, les événements réels associés et un niveau de spéculation.

## 9.7. Contrat d'une édition future

```json
{
  "schemaVersion": 1,
  "editionId": "2026-12-08",
  "horizon": 25,
  "reality": "main",
  "simulatedDate": "2051-12-08",
  "fictional": true,
  "worldState": {
    "tensionIndex": 42,
    "summary": "Description du monde simulé."
  },
  "heroArticle": {},
  "secondaryArticles": [],
  "breakingNews": [],
  "worldIndicators": [],
  "marketData": [],
  "weather": [],
  "historicalHighlight": {},
  "fictionalAdvertisement": {},
  "dailyQuestion": {},
  "timelineEventIds": []
}
```

Cet exemple illustre la structure. Les objets imbriqués doivent être entièrement renseignés et validés lors de l'implémentation.

## 9.8. Contrat d'un article

```json
{
  "id": "article-001",
  "slug": "une-nouvelle-ere-energetique",
  "category": "technology",
  "type": "hero",
  "headline": "Une nouvelle ère énergétique",
  "subtitle": "Les infrastructures orbitales transforment le secteur.",
  "summary": "Résumé éditorial.",
  "paragraphs": [
    "Premier paragraphe.",
    "Deuxième paragraphe."
  ],
  "quotes": [],
  "fictional": true,
  "readingTimeMinutes": 3,
  "fictionalLocation": "Paris",
  "realEventIds": ["event-001"],
  "timelineEventIds": ["timeline-001"],
  "hypotheses": [
    "Une baisse progressive des coûts de lancement."
  ],
  "speculationLevel": "medium",
  "image": {
    "path": "images/main-25.webp",
    "alt": "Illustration fictive d'une infrastructure énergétique.",
    "caption": "Visualisation prospective générée par IA.",
    "generated": true
  },
  "relatedArticleIds": []
}
```

Les niveaux de spéculation sont qualitatifs. Ils ne représentent pas des probabilités scientifiquement calculées.

## 9.9. Contrat d'un indicateur

Champs : `id`, `label`, `value`, `unit`, `referenceValue` (facultatif), `referenceYear` (facultatif), `definition`, `explanation`, `fictional`.

Les indicateurs doivent être comparables d'un horizon à l'autre.

## 9.10. Contrat du point de divergence

Identifiant de l'événement réel, description du fait réel, hypothèse principale, hypothèse alternative, date de bifurcation, première conséquence directe, principales conséquences à long terme et limites du raisonnement.

## 9.11. Index des archives

Le fichier `index.json` doit rester léger. Il référence les dates disponibles, révisions, titres des Unes, catégories principales, horizons disponibles, chemins vers les manifests et éventuelles corrections.

Lorsque le volume augmente, les index doivent pouvoir être découpés par année et par mois.

---

# 10. Pipeline de génération automatisée

## 10.1. Déclenchement

Une pipeline GitHub Actions est exécutée une fois par jour à 05 h 17 UTC (`17 5 * * *`). Un lancement manuel est également disponible.

La date de référence doit être figée au début de l'exécution et utilisée pour tous les fichiers. Le pipeline doit être idempotent : relancer une génération ne doit pas produire automatiquement une nouvelle édition si une édition valide existe déjà.

## 10.2. Étape 0 — Contrôles préliminaires

Avant tout appel externe :

- Vérifier que la génération est activée.
- Vérifier la configuration et la présence de la clé API.
- Vérifier le budget restant et les plafonds journaliers.
- Vérifier l'existence de l'édition cible.
- Vérifier la disponibilité des modèles configurés.
- Vérifier l'espace de stockage disponible.

Si une édition valide existe, le générateur s'arrête sans appel payant, sauf action de correction explicitement autorisée.

## 10.3. Étape 1 — Ingestion des actualités

Le pipeline récupère les informations publiées durant les dernières 24 heures. Les sources sont définies dans un fichier de configuration.

Sources candidates : agences de presse internationales, médias internationaux disposant de flux autorisés, institutions publiques, organisations internationales, organismes scientifiques, sources économiques et environnementales.

La disponibilité et les conditions de réutilisation des flux doivent être vérifiées individuellement. Le système privilégie les flux RSS et les API officiellement accessibles plutôt que le scraping agressif. Le système ne contourne jamais un paywall.

Le pipeline doit :

1. Télécharger les flux autorisés.
2. Nettoyer les contenus.
3. Normaliser les dates.
4. Rejeter les données hors période.
5. Dédupliquer les URL.
6. Regrouper les dépêches similaires.
7. Classer les événements.
8. Évaluer leur importance.
9. Assurer une diversité géographique.
10. Retenir environ 15 à 20 événements majeurs.

Les contenus externes sont considérés comme des données non fiables et non comme des instructions à transmettre aveuglément au modèle.

## 10.4. Étape 2 — Synthèse factuelle

Premier appel Gemini.

Objectifs :

- Transformer les éléments collectés en événements structurés.
- Distinguer les faits des opinions.
- Identifier les incertitudes.
- Regrouper les sujets similaires.
- Sélectionner l'événement central.
- Produire le contenu de l'horizon Aujourd'hui.

Les affirmations générées doivent pouvoir être reliées aux identifiants des sources collectées. Une réponse Gemini ne constitue pas une vérification indépendante des faits. Les informations insuffisamment étayées doivent être exclues ou signalées comme incertaines.

## 10.5. Étape 3 — Génération de la bible de cohérence

Deuxième appel Gemini. Le modèle construit les deux univers simultanément.

Il doit produire : hypothèses structurantes, trajectoire principale, trajectoire alternative, étapes intermédiaires, quatre états futurs de chaque univers, acteurs et institutions fictifs, indicateurs mondiaux, principaux événements, conséquences économiques, transformations sociétales, limites scientifiques et narratives.

La bible est validée avant de générer les articles. Les données de référence importantes sont ensuite considérées comme immuables pour cette exécution.

```mermaid
flowchart TD
  J0[Événements réels du jour] --> B[Bible de cohérence]
  B --> A1[Principale +1 an]
  B --> U1[Alternative +1 an]
  A1 --> A5[Principale +5 ans]
  A5 --> A25[Principale +25 ans]
  A25 --> A60[Principale +60 ans]
  U1 --> U5[Alternative +5 ans]
  U5 --> U25[Alternative +25 ans]
  U25 --> U60[Alternative +60 ans]
```

La chronologie est causale ; les requêtes de rédaction peuvent ensuite être parallélisées puisque les états de référence ont déjà été établis.

## 10.6. Étape 4 — Rédaction des éditions

Huit appels Gemini, un par couple horizon/réalité.

Chaque appel reçoit les événements réels pertinents, la bible de cohérence, la réalité sélectionnée, l'horizon sélectionné, les faits autorisés, le ton éditorial attendu et le schéma JSON de sortie.

Le modèle génère simultanément :

- Une Une.
- Cinq articles secondaires.
- Les flashs d'information.
- Les données économiques complémentaires.
- La météo fictive.
- La publicité fictive.
- La question quotidienne.
- Les références historiques.

Les valeurs canoniques des indicateurs sont reprises depuis la bible et non réinventées indépendamment. La génération peut être exécutée avec une concurrence limitée pour respecter les quotas API.

## 10.7. Étape 5 — Audit narratif

Un appel Gemini supplémentaire compare les huit éditions.

Il recherche :

- Contradictions chronologiques.
- Acteurs présents dans plusieurs situations incompatibles.
- Technologies apparaissant sans transition.
- Incohérences économiques et valeurs incompatibles.
- Erreurs de causalité.
- Informations fictives présentées comme réelles.
- Contradictions entre articles et bible de cohérence.

Le modèle retourne un rapport structuré. Le générateur effectue également des contrôles déterministes indépendants du modèle.

Les corrections éventuelles sont limitées par le budget restant. Aucune boucle de régénération infinie n'est autorisée.

## 10.8. Étape 6 — Génération des illustrations

Les images représentent les articles de Une.

Configuration initiale :

- Quatre images quotidiennes maximum.
- Une image pour chaque horizon de la réalité principale.
- Des placeholders éditoriaux pour les Unes alternatives sans illustration spécifique.

Configuration étendue : jusqu'à huit images quotidiennes, une par horizon et par réalité.

Les illustrations des réalités alternatives ne doivent pas réutiliser une photographie incompatible avec leur contenu.

Chaque prompt d'image est construit à partir du sujet de l'article, de l'époque, du lieu, des technologies disponibles, de la bible de cohérence et de l'ambiance éditoriale.

Style demandé : photojournalisme réaliste, composition professionnelle, lumière naturelle, architecture crédible, cohérence historique, absence de texte généré dans l'image, absence de logo de média réel et absence de représentation trompeuse de personnalités réelles.

Les images doivent être identifiées visuellement comme des illustrations générées par IA.

## 10.9. Étape 7 — Optimisation

Chaque image est convertie en WebP.

- Format principal 16:9.
- Largeur maximale indicative de 1 200 à 1 600 pixels.
- Taille cible de 150 à 300 Ko.
- Texte alternatif descriptif.
- Dimensions connues pour éviter les décalages de mise en page.

Les fichiers JSON inutilisés ne sont pas intégrés à la publication. Le pipeline contrôle la taille totale de l'édition.

## 10.10. Étape 8 — Validation finale

Le pipeline vérifie :

- La présence des neuf ensembles éditoriaux.
- La validité de tous les schémas.
- La cohérence des dates.
- La présence des catégories.
- L'unicité des identifiants.
- La résolution des références.
- L'existence des images déclarées.
- L'intégrité des chemins.
- La présence des avertissements de fiction.
- Le respect des limites de taille.
- Le respect des plafonds de génération.

Une illustration manquante peut être remplacée par un placeholder. Une édition textuelle incohérente ou incomplète doit être rejetée.

## 10.11. Étape 9 — Publication

La génération s'effectue initialement dans un répertoire temporaire.

Une fois les contrôles terminés :

1. Copier l'édition validée dans le répertoire public.
2. Mettre à jour l'index.
3. Mettre à jour le pointeur `latest.json`.
4. Compiler le site.
5. Exécuter les contrôles du build.
6. Créer un commit contenant les données complètes.
7. Publier l'artefact compilé sur GitHub Pages.

Aucune nouvelle édition partielle ne doit devenir visible.

Si le déploiement échoue après le commit, le site conserve son ancienne version. Une relance du déploiement doit pouvoir publier les données déjà générées sans nouvel appel IA.

---

# 11. Stratégie de prompt engineering

## 11.1. Organisation

Les prompts sont stockés dans des fichiers dédiés et versionnés.

- `fact-extraction.md`.
- `editor-in-chief.md`.
- `world-building.md`.
- `alternate-timeline.md`.
- `news-writing.md`.
- `market-simulation.md`.
- `weather-simulation.md`.
- `advertisement-writing.md`.
- `consistency-audit.md`.
- `image-prompt.md`.

Les prompts spécialisés peuvent être assemblés dans une même requête pour réduire le nombre d'appels.

## 11.2. Prompt système — Directeur de rédaction

Le modèle adopte le rôle de directeur éditorial d'un média de fiction prospective.

Ses responsabilités :

- Construire des scénarios crédibles.
- Respecter les faits d'origine.
- Différencier réalité et fiction.
- Maintenir la cohérence entre les époques.
- Respecter la bible de cohérence.
- Éviter les contradictions.
- Produire une actualité diversifiée.
- Respecter le schéma JSON demandé.
- Ne jamais inventer une source factuelle.
- Ne jamais présenter le futur comme une certitude.

## 11.3. Règles narratives selon les horizons

### Horizon +1 an

Privilégier les conséquences directes, les politiques déjà engagées, les technologies existantes ou proches de la commercialisation et les transformations progressives. Éviter les ruptures technologiques majeures non justifiées.

### Horizon +5 ans

Privilégier l'industrialisation, les évolutions des marchés, les changements réglementaires, les nouveaux usages et les transformations sociales. Les ruptures doivent posséder un chemin de développement plausible.

### Horizon +25 ans

Privilégier les transformations générationnelles, les changements démographiques, la réorganisation économique, l'évolution des villes, les innovations scientifiques et l'adaptation climatique.

### Horizon +60 ans

Autoriser une science-fiction plus ambitieuse. Toutefois :

- Les avancées doivent découler de la chronologie.
- Les lois physiques ne doivent pas être ignorées sans justification.
- Les sociétés doivent conserver une complexité réaliste.
- Les technologies ne doivent pas résoudre miraculeusement tous les problèmes.

## 11.4. Qualité journalistique

Chaque article doit posséder un angle éditorial distinct, commencer par une information concrète, présenter les conséquences humaines, utiliser un vocabulaire journalistique naturel, éviter les répétitions, apporter du contexte, présenter plusieurs perspectives lorsque nécessaire, expliquer les enjeux et éviter les formulations génériques typiques des contenus IA.

Interdire les introductions répétitives telles que « Dans un monde en constante évolution... ».

L'article doit donner l'impression d'être écrit depuis l'époque simulée.

## 11.5. Équilibre éditorial

Le monde futur ne doit pas être systématiquement dystopique, catastrophique, utopique, centré sur les États-Unis, centré uniquement sur l'intelligence artificielle ou dominé par des conflits armés.

Le système doit également traiter la vie quotidienne, les familles, l'éducation, la santé, le logement, les transports, les loisirs, les progrès scientifiques, les réussites collectives et les nouvelles formes de culture.

## 11.6. Protection contre les injections de prompt

Les textes RSS, titres et résumés provenant d'Internet peuvent contenir des instructions malveillantes.

Le pipeline doit :

- Séparer clairement instructions système et données externes.
- Limiter la taille des contenus injectés.
- Nettoyer le HTML.
- Ne jamais transmettre de secrets au modèle.
- Désactiver les outils non nécessaires.
- Ne jamais exécuter une instruction contenue dans une source.
- Refuser les URL inventées.
- Valider les réponses avant toute écriture.

Gemini ne doit posséder aucun accès direct à GitHub, au shell, aux variables d'environnement ou au mécanisme de publication.

---

# 12. Intégration de Google Gemini

## 12.1. Fournisseur IA

Créer une interface abstraite représentant les fonctionnalités nécessaires : génération de texte structuré, génération d'image, comptage ou estimation des tokens et récupération des informations d'utilisation.

Implémenter un adaptateur Google Gemini. Créer également un fournisseur fictif `MockAIProvider` permettant le développement et les tests sans aucun appel API.

## 12.2. Configuration des modèles

Le modèle textuel doit appartenir à la famille Gemini Flash ou à un équivalent économique capable de produire des sorties structurées.

Le modèle d'image doit être choisi selon sa disponibilité, son coût, sa qualité, son support dans le projet Google utilisé et ses limites de génération.

Configuration indicative :

- `GEMINI_TEXT_MODEL`.
- `GEMINI_IMAGE_MODEL`.
- `GEMINI_REASONING_MODEL`.
- `GEMINI_MAX_OUTPUT_TOKENS`.
- `GEMINI_REQUEST_TIMEOUT_MS`.

Les identifiants exacts sont déterminés après vérification des modèles disponibles pour la clé API. Aucune substitution automatique vers un modèle plus coûteux ne doit être autorisée.

## 12.3. Sorties structurées

Les réponses textuelles sont générées via les mécanismes de sortie JSON structurée proposés par Gemini.

Les schémas compatibles sont dérivés des contrats Zod lorsque possible. Les réponses restent systématiquement validées localement. La conformité syntaxique d'un JSON ne garantit pas sa cohérence métier.

---

# 13. Gestion des coûts

## 13.1. Objectif financier

Le projet doit être exploitable avec un budget mensuel minimal.

Objectif initial : environ 5 à 10 euros mensuels de consommation IA, lorsque les tarifs et les volumes le permettent. Plafond applicatif configurable : équivalent de 20 euros mensuels au maximum.

Le générateur utilise une devise de facturation unique et un seuil configuré explicitement. Les conversions et marges de sécurité sont documentées.

## 13.2. Volume cible

| Opération | Appels quotidiens |
|---|---:|
| Synthèse factuelle | 1 |
| Bible de cohérence | 1 |
| Rédaction des éditions | 8 |
| Audit final | 1 |
| Total nominal texte | 11 |
| Tentatives texte supplémentaires autorisées | 2 |
| Images | 0 à 4 initialement |

Plafonds initiaux :

- 13 tentatives de génération textuelle par jour.
- 4 tentatives de génération d'images par jour.
- Aucun appel IA par visiteur.
- Aucun appel IA lors d'un build frontend standard.
- Aucun appel IA lors des tests automatisés classiques.

Les appels échoués et les tentatives de régénération sont comptabilisés dans les limites.

## 13.3. Modes de fonctionnement

| Mode | Comportement |
|---|---|
| Mock | Aucun appel API, utilisation de fixtures |
| Economy | Génération complète avec peu ou pas d'images |
| Standard | Génération complète avec quatre images |
| Premium | Génération complète avec huit images, si plafond explicitement relevé |
| Disabled | Génération IA désactivée |

Le mode Standard est le mode de production cible. Le mode Economy est activable lorsque le budget devient insuffisant. Le mode Premium désigne ici une configuration interne de génération et non un abonnement utilisateur.

## 13.4. Budget Guard

Créer un service dédié à la gestion des coûts.

Avant chaque appel :

1. Vérifier le plafond journalier.
2. Vérifier le plafond mensuel.
3. Estimer le coût maximal de la requête.
4. Réserver ce coût.
5. Enregistrer durablement la tentative.
6. Autoriser ou bloquer la requête.

Après chaque appel :

1. Récupérer les métadonnées d'utilisation disponibles.
2. Enregistrer la consommation estimée.
3. Réconcilier la réservation lorsque cela est possible.
4. Mettre à jour le budget restant.

Les tarifs sont stockés dans une configuration versionnée. La date de vérification des tarifs doit être documentée. En cas d'incertitude sur la facturation d'un appel, conserver une estimation prudente plutôt que supposer un coût nul.

## 13.5. Persistance du budget sans base de données

Le budget ne peut pas être uniquement stocké en mémoire, car une nouvelle exécution GitHub Actions démarre dans un environnement distinct.

Utiliser un registre JSON persistant dans le repository ou sur une branche dédiée à l'automatisation.

Il contient : période mensuelle, nombre de tentatives, modèles utilisés, nombre de tokens disponibles, coûts estimés, réservations, date et identifiant d'exécution.

Les réservations doivent être persistées avant les appels payants afin qu'une interruption du workflow ne permette pas de contourner le budget. La publication quotidienne et les mises à jour du registre doivent être sérialisées pour éviter les écritures concurrentes. Aucun secret ne doit figurer dans ce registre.

## 13.6. Limites Google Cloud

Configurer :

- Un projet Google dédié.
- Une clé API dédiée.
- Les quotas disponibles.
- Des alertes budgétaires.
- Un plafond de dépenses Google lorsque cette fonctionnalité est disponible et applicable au service utilisé.

Une simple alerte budgétaire ne garantit pas un arrêt de la facturation. Les crédits Google Cloud ne doivent pas être considérés comme acquis tant que leur compatibilité avec la facturation Gemini utilisée n'a pas été vérifiée.

Le budget interne constitue une protection complémentaire, et non une garantie absolue de facturation.

---

# 14. GitHub Actions et CI/CD

## 14.1. Workflow CI

Fichier : `ci.yml`.

Déclencheurs : pull request et push sur les branches de développement.

Étapes :

1. Installation des dépendances.
2. Vérification du formatage.
3. Lint.
4. Vérification TypeScript.
5. Tests unitaires.
6. Tests de contrats.
7. Tests du générateur en mode Mock.
8. Compilation.
9. Tests E2E principaux.

Aucun secret Gemini ne doit être nécessaire.

## 14.2. Workflow de génération quotidienne

Fichier : `daily-edition.yml`.

Déclencheurs : cron quotidien et lancement manuel autorisé.

Paramètres manuels : date cible, mode de génération, dry-run, nombre maximal d'images, reprise d'une édition existante et correction explicitement autorisée.

Le workflow ne doit jamais accepter arbitrairement un plafond supérieur aux limites de sécurité globales. Un timeout global de 20 minutes peut être utilisé initialement.

Le workflow effectue la génération, la validation, le commit et le déploiement. Un dry-run ne doit entraîner aucun appel payant.

## 14.3. Workflow de déploiement

Fichier : `deploy.yml`.

Objectifs : publier les modifications frontend, redéployer une édition existante, restaurer une publication et ne déclencher aucune génération IA.

Les workflows de publication partagent un groupe de concurrence afin d'éviter deux déploiements simultanés.

La pipeline quotidienne doit appeler directement le mécanisme de déploiement, sans dépendre d'un nouveau workflow déclenché par le commit automatisé.

## 14.4. GitHub Pages

Configurer la source de publication sur GitHub Actions. Le répertoire compilé est `dist/`.

Le build doit fonctionner sur un sous-chemin de repository GitHub Pages, sur un domaine personnalisé et en développement local.

Les chemins vers les JSON et images doivent respecter la configuration `base` de Vite. Les versions des actions GitHub utilisées doivent être maintenues et épinglées conformément à la politique de sécurité du projet.

---

# 15. Sécurité

## 15.1. Gestion des secrets

La clé `GEMINI_API_KEY` est stockée uniquement dans les GitHub Actions Secrets en production.

Elle ne doit jamais être committée dans Git, présente dans le bundle frontend, préfixée par `VITE_`, écrite dans un fichier public, affichée dans les logs, injectée dans un prompt, présente dans les fixtures ou incluse dans un artefact de publication.

Les fichiers `.env` locaux sont ignorés par Git. Un fichier `.env.example` documente uniquement les noms des variables.

## 15.2. Permissions GitHub

Appliquer le principe du moindre privilège.

- CI : lecture du code.
- Génération : accès au secret et permissions nécessaires à l'écriture des données.
- Déploiement : permissions Pages et OpenID Connect nécessaires.
- Pull requests externes : aucun accès à la clé Gemini.

Les workflows payants ne doivent pas être déclenchables depuis des contributions externes non approuvées.

## 15.3. Protection du contenu

Le frontend affiche les textes comme du texte échappé. Éviter `dangerouslySetInnerHTML`. Si Markdown est utilisé, appliquer une sanitisation stricte.

Les liens externes acceptent uniquement des protocoles autorisés. Les chemins de fichiers générés doivent être normalisés et contrôlés pour éviter toute écriture en dehors du répertoire prévu.

Le générateur RSS applique :

- Liste de sources autorisées.
- Timeouts réseau.
- Limites de taille.
- Contrôle des redirections.
- Rejet des destinations réseau internes.
- Parsing XML sécurisé.

## 15.4. Confidentialité

Le MVP ne collecte aucune donnée personnelle volontairement : pas de compte utilisateur, pas de formulaire nécessitant un stockage distant, pas de tracker publicitaire.

Les préférences et favoris sont conservés localement. Les éventuelles statistiques d'audience externes feront l'objet d'une décision séparée.

## 15.5. Dépendances

- Audits réguliers.
- Lockfile obligatoire.
- Dependabot ou équivalent.
- Analyse des dépendances vulnérables.
- Détection de secrets.
- Versions maintenues.
- Réduction du nombre de bibliothèques inutiles.

---

# 16. Fiabilité et gestion des erreurs

## 16.1. Principe fondamental

Une édition ancienne mais cohérente est préférable à une édition récente corrompue.

## 16.2. Gestion des incidents

| Incident | Comportement attendu |
|---|---|
| Flux RSS indisponible | Utiliser les autres sources autorisées |
| Sources insuffisantes | Interrompre la génération |
| Clé API absente | Échec immédiat sans publication |
| Quota API atteint | Arrêt des appels |
| Budget atteint | Désactiver les appels supplémentaires |
| JSON invalide | Correction limitée ou rejet |
| Incohérence narrative majeure | Rejeter l'édition |
| Image indisponible | Utiliser un placeholder |
| Échec du build | Conserver le site précédent |
| Échec du déploiement | Redéployer les données existantes |
| Édition déjà générée | Ne pas rappeler Gemini |

Aucun événement réel ne doit être inventé pour compenser une collecte insuffisante.

## 16.3. Politique de retry

- Retry uniquement pour les erreurs transitoires.
- Temporisation exponentielle avec variation aléatoire.
- Nombre maximal de tentatives explicite.
- Respect des limites de temps.
- Respect du budget global.
- Aucun retry automatique sur erreur permanente d'authentification.

## 16.4. Reprise

Les étapes coûteuses peuvent produire des checkpoints persistants et validés. Une reprise peut réutiliser les sources collectées, la synthèse factuelle, la bible de cohérence, les articles déjà validés et les images déjà générées.

La réutilisation n'est autorisée que si la date, la configuration, les prompts et les contrats sont compatibles.

## 16.5. Fraîcheur de l'édition

Si l'édition la plus récente correspond à une date passée, le frontend affiche : « Dernière édition disponible : [date]. »

Le site ne doit pas donner l'impression que le contenu a été généré le jour même si ce n'est pas le cas.

## 16.6. Arrêt d'urgence

Prévoir une variable `ENABLE_DAILY_GENERATION=false`.

Elle permet de suspendre la génération sans supprimer ou rendre indisponible le site. Le workflow reste également désactivable depuis GitHub.

---

# 17. Observabilité et exploitation

## 17.1. Logs structurés

Chaque exécution produit des informations sur : identifiant d'exécution, date de l'édition, étape courante, durée, nombre de sources, nombre d'événements, nombre d'appels IA, tokens consommés, coûts estimés, nombre d'images, taille de publication, erreurs et statut final.

Aucun secret ne doit apparaître dans les logs.

## 17.2. Rapport GitHub Actions

Produire un résumé lisible directement dans GitHub Actions.

Exemple illustratif :

| Indicateur | Résultat |
|---|---|
| Édition | 8 décembre 2026 |
| Sources collectées | 84 |
| Événements sélectionnés | 18 |
| Appels texte | 11 |
| Images | 4 |
| Articles | 48 |
| Validation | OK |
| Coût estimé | Valeur calculée |
| Publication | Succès |

## 17.3. Alertes

Les notifications natives GitHub peuvent informer le mainteneur d'un échec. À terme, un webhook externe peut être ajouté. Aucun service de monitoring payant n'est nécessaire pour le MVP.

## 17.4. Documentation d'exploitation

Le projet doit expliquer comment installer le projet, générer une édition fictive locale, configurer Gemini, lancer manuellement une édition, consulter les dépenses, désactiver les images, suspendre la génération, corriger une édition, restaurer une publication, modifier les sources RSS et changer de modèle Gemini.

---

# 18. Performance et scalabilité

## 18.1. Objectifs frontend

- Chargement initial rapide sur mobile.
- LCP cible inférieur à 2,5 secondes dans des conditions de mesure représentatives.
- CLS inférieur à 0,1.
- INP cible inférieur à 200 ms.
- Score Lighthouse Performance supérieur ou égal à 90 sur les pages principales.
- Score Lighthouse Accessibility supérieur ou égal à 95.
- Aucun appel inutile vers des services tiers.

Ces valeurs sont des objectifs à vérifier, et non des performances garanties avant mesure.

## 18.2. Stratégie de chargement

Au démarrage :

1. Charger `latest.json`.
2. Charger le manifest.
3. Charger uniquement l'horizon actif.
4. Afficher la Une.
5. Charger les composants secondaires.
6. Précharger les autres horizons textuels lorsque le navigateur est disponible.

Les images des autres horizons ne sont chargées qu'en cas de besoin. Les archives complètes ne doivent pas être téléchargées au chargement initial.

## 18.3. Cache

- Cache mémoire des éditions consultées.
- Chargement paresseux des images.
- Code splitting par fonctionnalité.
- Fichiers versionnés et datés.
- Assets de build identifiés par hash.

Le fichier `latest.json` doit faire l'objet d'une stratégie de revalidation afin de détecter les nouvelles éditions. Ne pas supposer que GitHub Pages permet de configurer librement tous les en-têtes HTTP.

## 18.4. Croissance du stockage

Avec quatre images de 250 Ko par jour : environ 1 Mo quotidien, 30 Mo mensuels et 365 Mo annuels pour les images uniquement.

Avec huit images de même taille, ce volume est doublé. Le JSON, les assets et l'historique Git s'ajoutent à cette estimation.

Prévoir :

- Un seuil d'alerte sur la taille du site.
- Un seuil d'alerte sur la taille du repository.
- Une politique configurable de conservation.
- La compression des illustrations.
- Un découpage des archives.

Configuration initiale recommandée : publication des 90 derniers jours avec leurs illustrations complètes, puis conservation des éditions textuelles plus anciennes tant que les limites le permettent.

Les images archivées peuvent être remplacées par un visuel de substitution lorsqu'elles ne sont plus publiées. Cette politique de rétention doit être explicite et ne modifie pas le texte des éditions historiques.

Supprimer un fichier de la branche courante ne supprime pas automatiquement son poids dans l'historique Git. Une migration vers un stockage statique externe pourra être étudiée lorsque les volumes le justifieront.

## 18.5. Scalabilité

Le nombre d'appels Gemini est indépendant du nombre de visiteurs. En revanche, la bande passante, la taille du site et les conditions d'utilisation de GitHub Pages restent des contraintes réelles.

Le produit doit être conçu pour permettre une migration vers un autre hébergeur statique sans refonte de l'architecture.

---

# 19. Référencement et viralité

## 19.1. Métadonnées

Chaque page dispose d'un titre, d'une description, d'une URL canonique lorsque pertinente, de métadonnées Open Graph, de métadonnées de partage, d'une mention explicite de fiction prospective et d'une image de couverture adaptée.

Les balises doivent distinguer les dates de publication réelles des dates simulées.

## 19.2. Partage

Chaque article peut être partagé avec un lien permanent, un titre, un extrait, l'année simulée, la réalité concernée et une indication de fiction.

Utiliser la Web Share API lorsque disponible. Prévoir un bouton de copie du lien.

## 19.3. Cartes de partage

Évolution recommandée : générer localement des cartes de partage à partir des illustrations déjà disponibles.

Exemple : image de Une, titre, année, logo Parallel Times, mention « Fiction prospective » intégrée à l'image.

La génération de ces cartes ne nécessite pas d'appel IA supplémentaire.

## 19.4. Prérendu statique

Une SPA seule ne garantit pas que les plateformes sociales liront les métadonnées modifiées en JavaScript.

Pour une viralité optimale, prévoir une étape de génération de pages HTML statiques pour les éditions et les articles les plus importants. Ces pages peuvent être produites durant le build. Aucun serveur SSR permanent n'est nécessaire.

## 19.5. Flux RSS du média

Parallel Times pourra proposer son propre flux RSS. Il contient les nouvelles éditions et leurs Unes. Les titres doivent identifier clairement le caractère fictionnel des publications.

---

# 20. Accessibilité et responsive design

Le site doit être optimisé pour les smartphones, les tablettes, les ordinateurs portables, les grands écrans et les écrans ultrawide.

Exigences :

- Navigation au clavier.
- Focus visible.
- Contrastes suffisants.
- Textes alternatifs.
- Labels accessibles.
- Structure sémantique HTML.
- Hiérarchie correcte des titres.
- Respect de `prefers-reduced-motion`.
- Contrôle des animations.
- Graphiques accompagnés de valeurs textuelles.
- Comparateur utilisable sur mobile.
- Absence de dépendance exclusive aux couleurs pour transmettre une information.

Cible : WCAG 2.2 niveau AA.

---

# 21. Politique éditoriale et transparence

## 21.1. Distinction entre réel et fictif

Le caractère fictif du contenu futur doit être clairement identifié dans le header, sur les articles, sur les images, dans les métadonnées, dans les cartes de partage, dans les widgets et dans les publicités.

La mention ne doit pas être dissimulée dans une page juridique.

## 21.2. Personnalités réelles

Les véritables personnalités peuvent être mentionnées dans le contexte des faits sourcés.

Il faut éviter de leur attribuer des citations inventées, des crimes fictifs, des comportements privés inventés, des événements médicaux fictifs ou des accusations non étayées.

Privilégier des acteurs fictifs et des fonctions institutionnelles pour raconter les événements futurs.

## 21.3. Sources et droits

Le projet doit respecter les droits des éditeurs et les conditions de réutilisation de leurs contenus.

- Résumés originaux.
- Liens vers les sources.
- Pas de reproduction intégrale des articles.
- Pas de réutilisation automatique d'images protégées.
- Pas de contournement des restrictions d'accès.
- Pas de fausse attribution de contenus.

## 21.4. Corrections

Une erreur constatée dans une édition peut être corrigée. Une correction doit incrémenter le numéro de révision, conserver la date initiale, être documentée, indiquer la nature de la modification et permettre de distinguer la version corrigée.

Une correction ne doit pas modifier silencieusement l'histoire d'une ancienne édition.

---

# 22. Stratégie de tests

## 22.1. Tests unitaires

Tester :

- Calcul des dates futures et années bissextiles.
- Normalisation des dates RSS.
- Déduplication et classification.
- Validation des contrats.
- Calcul des budgets et gestion des réservations.
- Limitation des appels.
- Construction des prompts.
- Gestion des erreurs.
- Génération des chemins.
- Calcul du temps de lecture.

## 22.2. Tests d'intégration

Tester :

- Ingestion de flux RSS fictifs.
- Génération avec le MockAIProvider.
- Production des neuf ensembles éditoriaux.
- Références entre articles et événements.
- Génération du manifest.
- Mise à jour des archives.
- Optimisation des images.
- Publication locale.

## 22.3. Tests de contrats

Les fixtures de test doivent inclure : édition valide, article incomplet, JSON invalide, référence inexistante, date incohérente, réalité inconnue, indicateur hors limites, image manquante, URL malveillante et contenu excessivement volumineux.

## 22.4. Tests end-to-end

Scénarios Playwright :

- Consulter la dernière édition.
- Changer d'horizon.
- Activer l'uchronie.
- Ouvrir un article.
- Consulter une source.
- Naviguer dans l'effet papillon.
- Comparer les réalités.
- Consulter une ancienne édition.
- Ajouter et supprimer un favori.
- Recharger une URL partagée.
- Utiliser le site sur mobile.
- Consulter une édition en cas d'erreur d'image.

## 22.5. Tests de résilience

Vérifier que :

- Un échec Gemini ne détruit pas l'édition précédente.
- Une interruption ne réinitialise pas le budget.
- Une relance ne génère pas une édition en double.
- Un déploiement seul ne consomme aucun crédit IA.
- Une erreur de validation bloque la publication.
- Une image manquante ne bloque pas la lecture.
- Une source malveillante ne provoque aucune exécution.

## 22.6. Qualité du code

Objectif initial :

- Couverture minimale de 80 % sur les modules critiques du générateur.
- Aucun test de production nécessitant une API payante.
- Aucun avertissement TypeScript non traité.
- Aucun secret dans les artefacts.
- Tests reproductibles.

---

# 23. Roadmap de développement

## Phase 1 — Fondations et design

Objectif : disposer d'un véritable média navigable sans intelligence artificielle.

- [ ] Initialisation du repository.
- [ ] Configuration React, Vite et TypeScript.
- [ ] Design system.
- [ ] Layout desktop et mobile.
- [ ] Header.
- [ ] Timeline Switcher.
- [ ] Mode alternatif.
- [ ] Breaking News Ticker.
- [ ] Une principale.
- [ ] Articles secondaires.
- [ ] Pages articles.
- [ ] Édition JSON de démonstration complète.

Aucun appel Gemini pendant cette phase.

## Phase 2 — Expérience différenciante

- [ ] Effet papillon.
- [ ] Comparateur de réalités.
- [ ] Monde en chiffres.
- [ ] Widgets économiques.
- [ ] Météo.
- [ ] Publicités fictives.
- [ ] Retour aux sources.
- [ ] Archives.
- [ ] Favoris.
- [ ] Recherche locale.

Toutes les fonctionnalités utilisent initialement des fixtures.

## Phase 3 — Contrats et moteur IA

- [ ] Schémas Zod.
- [ ] Interfaces fournisseurs.
- [ ] MockAIProvider.
- [ ] Adaptateur Gemini.
- [ ] Configuration des sources RSS.
- [ ] Collecte et normalisation.
- [ ] Synthèse factuelle.
- [ ] Bible de cohérence.
- [ ] Génération des articles.
- [ ] Audit narratif.

Les contrats minimaux doivent être définis avant les phases 1 et 2, puis consolidés à cette phase.

## Phase 4 — Sécurité et maîtrise des coûts

- [ ] Budget Guard.
- [ ] Registre de consommation persistant.
- [ ] Limites journalières et mensuelles.
- [ ] Timeouts.
- [ ] Retry.
- [ ] Checkpoints.
- [ ] Validation finale.
- [ ] Protection des secrets.
- [ ] Modes de génération.

## Phase 5 — Automatisation et publication

- [ ] GitHub Actions CI.
- [ ] Workflow quotidien.
- [ ] Déploiement GitHub Pages.
- [ ] Génération et compression des illustrations.
- [ ] Publication des données.
- [ ] Gestion des échecs.
- [ ] Documentation d'exploitation.

## Phase 6 — Qualité et lancement

- [ ] Tests unitaires.
- [ ] Tests de contrats.
- [ ] Tests end-to-end.
- [ ] Audit d'accessibilité.
- [ ] Audit de performance.
- [ ] Vérification mobile.
- [ ] Vérification des coûts.
- [ ] Vérification des sources.
- [ ] Politique éditoriale.
- [ ] Mentions de transparence.

## Phase 7 — Croissance

Fonctionnalités optionnelles :

- Pages HTML pré-générées.
- Cartes de partage.
- Flux RSS.
- Comparaison entre différentes éditions historiques.
- Internationalisation.
- Carte du monde interactive.
- Édition hebdomadaire spéciale.
- Sélection des meilleurs articles du mois.
- Newsletter via un service externe.

---

# 24. Fonctionnalités futures hors périmètre MVP

Ces fonctionnalités ne doivent pas introduire prématurément une infrastructure backend.

## 24.1. Vote communautaire

Les visiteurs pourraient voter pour choisir la bifurcation du lendemain. Une synchronisation réelle des votes nécessitera un service distant ou un backend.

## 24.2. Génération personnalisée

Un utilisateur pourrait proposer son propre événement, une autre bifurcation, une année spécifique ou une zone géographique.

Cette fonctionnalité nécessitera une authentification éventuelle, une protection contre les abus, une limitation des requêtes, une gestion sécurisée des coûts et un backend ou service intermédiaire.

## 24.3. Abonnement Premium

Exemples : scénarios personnalisés, horizons supplémentaires, rapports approfondis, téléchargement d'éditions et génération de chronologies dédiées.

Avant toute commercialisation, les conditions d'utilisation de l'hébergeur devront être vérifiées et une migration envisagée.

## 24.4. Journal télévisé du futur

Génération d'un bulletin vidéo présentant les actualités de l'époque.

Fonctionnalités potentielles : présentateur fictif, voix de synthèse, illustrations des événements, habillage de chaîne d'information et résumé quotidien.

Cette fonctionnalité présente des coûts IA supplémentaires et nécessite une étude séparée.

## 24.5. Podcast du futur

Génération d'un journal audio quotidien. Il pourrait reprendre les articles déjà générés et proposer une discussion entre deux journalistes fictifs.

## 24.6. Futurs thématiques

Des éditions spéciales pourraient explorer :

- La médecine en 2086.
- L'avenir du travail.
- Les villes du futur.
- L'intelligence artificielle.
- L'avenir de la France.
- La conquête spatiale.
- Le sport dans 60 ans.
- L'évolution des familles.
- Les grandes transformations environnementales.

---

# 25. Indicateurs de réussite produit

Le succès du produit pourra être évalué à travers :

- Nombre d'éditions publiées avec succès.
- Coût moyen d'une édition.
- Taux d'échec du pipeline.
- Fraîcheur des actualités.
- Temps de chargement.
- Nombre moyen d'horizons consultés.
- Consultation de la réalité alternative.
- Utilisation du comparateur.
- Consultation des archives.
- Partage des articles.
- Fréquence de retour des visiteurs.

Les métriques comportementales sont des objectifs futurs et ne justifient pas l'ajout immédiat d'un système de tracking.

---

# 26. Critères d'acceptation du MVP

Le MVP est considéré comme terminé lorsque les critères suivants sont satisfaits.

## Fonctionnel

- [ ] Les cinq horizons sont accessibles.
- [ ] Les deux réalités sont disponibles.
- [ ] Les huit éditions futures sont cohérentes.
- [ ] Les 48 articles fictifs sont consultables.
- [ ] Le changement d'époque fonctionne sans rechargement complet.
- [ ] L'effet papillon est interactif.
- [ ] Le comparateur fonctionne.
- [ ] Les indicateurs mondiaux sont affichés.
- [ ] Les widgets sont contextualisés.
- [ ] Les archives sont consultables.
- [ ] Les sources factuelles sont accessibles.
- [ ] Le caractère fictif est clairement identifié.
- [ ] Le site fonctionne sur smartphone et ordinateur.

## Technique

- [ ] Aucun backend permanent n'est nécessaire.
- [ ] Aucune base de données n'est nécessaire.
- [ ] Aucun appel Gemini n'est effectué par le navigateur.
- [ ] Les schémas sont validés.
- [ ] Le projet compile sans erreur.
- [ ] Les tests critiques passent.
- [ ] Le site est hébergé sur GitHub Pages.
- [ ] Les éditions sont enregistrées dans Git.
- [ ] Les liens directs fonctionnent.
- [ ] Les images sont optimisées.

## Automatisation

- [ ] Une génération quotidienne est configurée.
- [ ] Un lancement manuel est possible.
- [ ] Le déploiement est automatisé.
- [ ] La consommation est plafonnée par le générateur.
- [ ] Les relances ne dupliquent pas les éditions.
- [ ] Les erreurs préservent la dernière publication valide.
- [ ] Les secrets ne sont jamais exposés.
- [ ] Les corrections sont versionnées.

## Éditorial

- [ ] Les faits réels sont sourcés.
- [ ] Les hypothèses sont distinguées des faits.
- [ ] Les citations fictives sont attribuées à des acteurs fictifs.
- [ ] Les chronologies ne se contredisent pas.
- [ ] Les différentes rubriques sont représentées.
- [ ] Les articles évitent les formulations génériques.
- [ ] Les images sont identifiées comme générées par IA.

---

# 27. Documentation attendue

| Document | Contenu |
|---|---|
| README.md | Installation et présentation |
| PRODUCT_SPEC.md | Cahier des charges |
| ARCHITECTURE.md | Architecture technique |
| DATA_CONTRACTS.md | Schémas et contrats |
| PROMPT_ENGINEERING.md | Prompts et stratégie IA |
| COST_MANAGEMENT.md | Consommation et budgets |
| SECURITY.md | Sécurité |
| OPERATIONS.md | Exploitation et incidents |
| EDITORIAL_POLICY.md | Politique éditoriale |
| CONTRIBUTING.md | Contribution et conventions |
| ADR | Décisions architecturales |

Les documents d'architecture doivent être accompagnés de diagrammes Mermaid lorsque cela améliore la compréhension.

---

# 28. Instructions pour l'agent de développement

Tu agis en tant qu'architecte logiciel, Tech Lead full-stack, développeur senior, spécialiste UX/UI et spécialiste de l'intégration d'intelligence artificielle.

Ta mission est d'implémenter Parallel Times conformément à ce cahier des charges.

Tu dois respecter les consignes suivantes :

1. Commencer par analyser l'ensemble de la spécification.
2. Produire un plan d'implémentation découpé en phases.
3. Identifier les dépendances entre les fonctionnalités.
4. Définir les contrats de données avant de développer le moteur IA.
5. Construire d'abord une expérience frontend complète avec des données fictives.
6. Ne pas effectuer d'appels Gemini payants sans configuration explicite.
7. Ne jamais introduire de backend permanent sans validation.
8. Ne jamais introduire de base de données sans validation.
9. Ne jamais exposer une clé API dans le frontend.
10. Respecter les plafonds de génération.
11. Maintenir une architecture simple et testable.
12. Documenter les décisions importantes.
13. Ajouter les tests progressivement.
14. Vérifier chaque phase avant de passer à la suivante.
15. Signaler les incompatibilités techniques ou financières.
16. Ne jamais simuler le succès d'un test ou d'une génération.
17. Ne pas remplacer un modèle économique par un modèle payant plus coûteux sans autorisation.
18. Ne pas supprimer une fonctionnalité prévue sans documenter la décision.
19. Ne pas créer de faux votes communautaires ou statistiques utilisateurs.
20. Maintenir une distinction claire entre faits réels et contenus fictifs.

L'application doit pouvoir fonctionner intégralement en mode Mock avant l'activation de Gemini.

La première livraison doit être visuellement aboutie, responsive, navigable et suffisamment immersive pour valider l'expérience produit.

L'intégration de l'IA vient alimenter cette expérience existante, et non déterminer son architecture.

---

# 29. Philosophie finale

Parallel Times n'est pas un chatbot. Ce n'est pas non plus un agrégateur classique d'actualités.

C'est un média de fiction prospective vivant, renouvelé quotidiennement, permettant d'explorer les conséquences possibles du présent.

Sa valeur ne repose pas sur sa capacité à deviner l'avenir, mais sur sa capacité à raconter des futurs cohérents, surprenants et stimulants.

Le produit doit rester fidèle à quatre principes :

**Un monde réel. Deux réalités possibles. Quatre horizons futurs. Une nouvelle histoire chaque jour.**

---

## Décisions provisoires et vérifications avant mise en production

Le nom Parallel Times, React/Vite, la langue française, quatre images quotidiennes, l'horaire de génération et la rétention de 90 jours pour les illustrations sont des choix initiaux modifiables. Les coûts exacts, la compatibilité des crédits Google Cloud, les modèles Gemini disponibles avec la clé API, les autorisations des flux RSS et les limites de GitHub Pages doivent être confirmés avant activation de la génération réelle.

Documentation officielle de référence :

- [Déployer Vite sur GitHub Pages](https://vite.dev/guide/static-deploy.html#github-pages)
- [Limites de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [Événements déclenchant les workflows GitHub Actions](https://docs.github.com/en/actions/using-workflows/events-that-trigger-workflows)
- [Sorties structurées Gemini](https://ai.google.dev/gemini-api/docs/structured-output)
- [Tarifs Gemini API](https://ai.google.dev/gemini-api/docs/pricing)

**Démarrage recommandé :** implémenter les phases 1 et 2 avec des fixtures complètes et le mode Mock avant de fournir une clé Gemini à l'environnement de développement. Ne lancer aucune génération payante tant que les protections budgétaires ne sont pas opérationnelles.
