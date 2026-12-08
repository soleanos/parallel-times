# PARALLEL TIMES — THE WORLD AHEAD

## Cahier des charges produit, fonctionnel et technique

**Version :** 2.0 — Graph-First / Subscription-First (8 décembre 2026)  
**Type :** Application web publique d'anticipation et de fiction prospective  
**Architecture :** Astro statique, graphe causal versionné, simulation narrative déterministe et génération IA contrôlée  
**Hébergement :** GitHub Pages  
**Moteur d'intelligence artificielle :** Google Gemini API  
**Langue initiale :** Français  
**Slogan :** One world. Infinite tomorrows.

---

## Sommaire de lecture

- **§0–7** : vision, identité, fonctionnalités et parcours.
- **§8–13** : architecture, données, pipeline, prompts, Gemini et budget.
- **§14–22** : CI/CD, sécurité, fiabilité, performance, référencement, qualité et tests.
- **§23–29** : roadmap, périmètre, critères et consignes de développement.
- **§30–36** : Graph Engine, cache, évaluation, design, viralité, CLI, plan consolidé et références.

---

# 0. Résumé exécutif et décisions de référence

**Ce document remplace intégralement la version 1.0.** En cas de conflit, les contraintes de budget, de sécurité, de transparence et les décisions de la présente version priment. Les choix sont des cibles d'implémentation, pas des fonctionnalités déjà développées.

| Décision | Cible V2 |
|---|---|
| Produit | Média de fiction prospective et explorateur de futurs possibles |
| Expériences | Parallel News, Explorer, Worlds, Atlas, TV |
| Contenu | Jour 0 sourcé, deux branches, quatre horizons par branche |
| Source de vérité | World Graph + journal d'événements et état initial |
| Simulation | Réducteur TypeScript déterministe, états projetés et dérivations |
| Présentation | Astro SSG + îlots React ciblés, HTML statique partageable |
| Exploitation | GitHub Actions + GitHub Pages, dépôt personnel public si acceptable |
| Stockage | JSON et assets optimisés dans Git ; aucun service de stockage additionnel |
| IA | Gemini via SDK officiel, exclusivement en CI, routage explicite |
| Budget | Abonnement Google AI Pro existant (~20 €/mois) ; aucun surcoût visé ; allocation projet de 5 USD maximum par période de crédit |
| Images | Deux nouvelles illustrations par jour au plus en mode standard ; le reste par composition, données et bibliothèque réutilisable |
| Publication | Une édition quotidienne commune ; dernière édition valide en cas d'échec |
| UX | Machine temporelle, causalité interactive, comparaison, partage natif, design éditorial premium |

## 0.1. Golden rules

1. **Subscription-First** : ne jamais introduire un abonnement, une recharge ou une dépense supplémentaire automatiquement. Le plafond de 5 USD est une allocation sur le crédit inclus et non une autorisation de débit bancaire.
2. **Graph-First** : produire des événements et relations réutilisables ; les articles ne modifient pas les faits canoniques.
3. **Deterministic-First** : tout calcul, validation structurelle, projection, rendu ou assemblage réalisable en code est réalisé sans LLM.
4. **Schema-First** : valider toutes les frontières et versionner les contrats ; ne jamais publier une donnée non vérifiée.
5. **Generate Once, Experience Infinitely** : aucun appel IA par visiteur, par clic ou par partage.
6. **Cache-First et Incremental-First** : réutiliser les résultats compatibles et ne régénérer que les dépendances invalidées ; ne pas recycler des faits périmés en actualités fraîches.
7. **Static-First** : HTML, JSON, CSS, JS, SVG et images servis statiquement ; pas de serveur, de BDD, de base vectorielle ni de stockage cloud payant pour le MVP.
8. **Evaluation-Driven** : mesurer qualité, coût et taux d'échec avant d'ajouter un modèle ou une abstraction.
9. **Design-First** : qualité éditoriale et interaction avant accumulation de widgets.
10. **Transparency-First** : fiction identifiable même hors du site, jamais une prédiction ni une imitation trompeuse d'un média existant.

## 0.2. Priorités et arbitrage

- **P0 — MVP publiable** : lecture des neuf ensembles éditoriaux, graphe causal et états dérivés, articles statiques, navigation temporelle, comparateur essentiel, effet papillon, sources, archives, partage d'article, budget guard, pipeline et tests. Design premium dès la première livraison.
- **P1 — expérience complète** : Explorer interactif, Atlas 2D, indicateurs, Pagefind, Ma vie dans le futur, quiz, cartes sociales riches, flux RSS, préférences et favoris.
- **P2 — diffusion et approfondissement** : clips verticaux, comparaison historique avec les faits, éditions thématiques et univers persistant expérimental.
- **P3 — optionnel** : globe 3D, audio, comptes et votes distants, génération personnalisée, monétisation. Toute infrastructure supplémentaire exige un ADR et l'accord du propriétaire.

Les priorités définissent un ordre de réalisation, pas l'abandon des fonctions. Une fonctionnalité ne doit pas retarder la publication quotidienne si elle peut être construite à partir du même graphe plus tard. Le niveau de détail des articles, les visuels et les modèles sont adaptables ; la séparation réel/fiction, les deux réalités et les quatre horizons ne le sont pas dans une édition complète.

## 0.3. Définition du « zéro surcoût »

Le forfait Google AI Pro reste l'abonnement existant. Les crédits développeur sont distincts des quotas de l'application Gemini et d'Antigravity. Les crédits sont partagés avec les autres usages du titulaire et leur activation, solde, devise, expiration et éligibilité doivent être vérifiés. Ne pas présumer que l'API est illimitée ou qu'un budget Google bloque la facturation. Si un prépaiement est requis, une validation explicite du propriétaire est indispensable. Voir §13 pour le comportement fail-closed.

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
- Zéro à deux nouvelles illustrations en mode standard ; jusqu’à quatre uniquement par option manuelle, si le budget restant le permet. Les huit Unes sont toujours illustrées par des assets pertinents, des infographies ou des compositions clairement fictives.

Chaque horizon futur cible une Une et cinq articles secondaires, soit jusqu’à 48 articles fictifs par jour. Le mode Eco conserve les cinq rubriques mais privilégie des formats courts. La longueur est pilotée par le budget de sortie ; éviter les articles creux ou répétitifs. Les 48 articles sont une cible éditoriale, pas une obligation de générer 48 longs textes si le budget ou la qualité ne le permettent pas.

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

La navigation enrichie privilégie une transition fluide ; la navigation HTML normale reste disponible. L'horizon sélectionné doit être représenté dans l'URL afin de faciliter le partage.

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

L'article complet cible 250 à 450 mots en Standard, avec une structure journalistique claire. Les citations inventées doivent provenir exclusivement de personnes ou de fonctions explicitement fictives.

## 4.8. Articles secondaires

| Rubrique | Exemples de sujets |
|---|---|
| Géopolitique | Alliances, diplomatie, institutions |
| Économie et marchés | Commerce, emploi, monnaies, ressources |
| Technologie et science | IA, médecine, énergie, spatial |
| Climat et société | Migration, villes, environnement, éducation |
| Sport et culture | Compétitions, loisirs, arts, médias |

Chaque article secondaire contient un titre, une catégorie, un résumé, un corps de texte de 120 à 220 mots en Standard, un temps de lecture, des références aux événements réels à l'origine de l'article et des liens vers les articles associés.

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

## 5.9. World Explorer — exploration interactive du graphe

À partir d'une Une, le bouton « Comment en est-on arrivé là ? » ouvre le sous-graphe causal de cet article. Depuis un fait réel, « Voir ses futurs possibles » montre les descendants sur les deux branches. L'explorateur complet propose recherche, filtres par époque, catégorie, entité, branche, profondeur et niveau de spéculation.

- Vue par colonnes temporelles, nœuds datés, relations dirigées et libellées ; racine réelle en style neutre, principal et alternatif différenciés par couleur et forme.
- Au clic : panneau latéral avec description, hypothèses, causes, conséquences, sources et articles ; lien direct partageable vers le nœud.
- Vue accessible équivalente sous forme de liste arborescente et de chronologie, utilisable au clavier.
- Afficher par défaut un sous-graphe de 8 à 20 nœuds, élargissement explicite ; pas de nuage de centaines de nœuds illisible. Disposer automatiquement les nœuds par ELK.js ou layout topologique simple. React Flow optionnel pour l'interaction avancée.
- Les relations sont des hypothèses scénarisées et non des preuves de causalité scientifique. Afficher les hypothèses, les limites et les nœuds intermédiaires masqués.
- Aucun appel IA lors des parcours. Recherche et parcours locaux ou projections précompilées.

## 5.10. Time Machine

Le sélecteur discret à cinq positions (0, 1, 5, 25, 60) est utilisable au clavier et au toucher. Le curseur ne simule pas de données à des dates non générées. Une animation courte de date, un changement de Une et de palette, ainsi que l'évolution des indicateurs accompagnent chaque passage. Conserver la branche, la rubrique ou le sujet courant lorsque possible ; sinon expliquer que l'article n'existe pas à cet horizon. Les liens précompilés sont la solution de secours sans JS. Pas de lecture automatique bruyante ni d'animation bloquante.

## 5.11. Ma vie dans le futur

P1. L'utilisateur choisit un profil (étudiant, actif, parent, retraité) et un âge facultatif. TypeScript calcule l'âge à chaque horizon par différence d'années, et sélectionne des fragments pré-générés sur travail, logement, santé, transports, loisirs. Ne pas affirmer que la personne sera encore vivante à une date donnée ; signaler les incohérences d'âge et éviter les conseils médicaux/financiers personnalisés. Ne conserver les paramètres que localement et sur demande. Une carte partageable ne contient pas l'âge exact sans action explicite. Aucun formulaire distant, compte, ni appel IA individuel.

## 5.12. Quiz du futur et rendez-vous quotidien

P1. Générer localement 3 à 5 questions à partir de faits et de nœuds déjà validés, avec distracteurs issus de dates/branches distinctes ; vérifier une réponse unique. Dans un jeu clairement annoncé, distinguer réel et fictif après chaque réponse ; ne pas masquer l'origine d'un article partagé. Résultat local, carte de score, streak optionnel en localStorage, aucun classement global inventé. Compteur vers la prochaine édition basé sur l'horaire cible et la date réelle, avec mention que la publication peut être retardée. Pas de faux sentiment d'urgence.

## 5.13. Futur confronté au réel

P2. Lorsqu'un horizon d'une ancienne édition arrive à échéance, associer manuellement ou automatiquement avec contrôle des événements effectivement documentés. Comparer les affirmations précises à des sources datées, distinguer réalisé, contredit, non vérifiable et partiellement réalisé. Ne pas modifier le scénario historique et ne pas afficher de score de prédiction trompeur. Une édition originale reste consultable avec sa date de création.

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

## 6.4. Parallel Atlas — carte du monde

P1 : carte 2D SVG ou géométrie locale légère, MapLibre seulement si les besoins de navigation le justifient et si les données/tuiles sont libres et auto-hébergées. Globe 3D (Three.js) P3, chargé après interaction et avec fallback 2D.

- Points et régions associés aux entités du graphe : villes, grandes infrastructures, événements, ressources et alliances.
- Sélecteur de réalité et d'horizon, légendes, filtres, panneaux de contexte, liens vers les articles.
- Coordonnées et géométries réelles issues de datasets autorisés (par exemple Natural Earth après vérification des licences) ; les changements territoriaux fictifs sont des surcouches identifiées, jamais des revendications.
- Les événements et valeurs sont lus depuis les projections. Pas de requête à un LLM, ni d'API de tuiles payante. Les zones sans données restent vides et ne sont pas inventées au rendu.
- Respect des limites de taille des assets et des capacités mobiles ; liste textuelle accessible pour chaque vue.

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

Astro pré-génère de vraies pages HTML avec des routes statiques (`getStaticPaths`) et des URL pérennes. Aucun HashRouter n'est requis.

- `/edition/2026-12-08/today/`
- `/edition/2026-12-08/main/25/`
- `/edition/2026-12-08/alternate/60/article/a001/`
- `/edition/2026-12-08/compare/25/`
- `/edition/2026-12-08/explorer/?node=event-001`
- `/edition/2026-12-08/atlas/`

La racine redirige ou affiche l'édition la plus récente ; les liens partagés pointent vers une date explicite, jamais vers un contenu qui change quotidiennement. Les paramètres interactifs ne contiennent aucune donnée personnelle. Gérer `site`, `base` et les slashs finaux de manière cohérente, y compris sur `username.github.io/repository/`. Les transitions client améliorent l'expérience si supportées, mais toute URL fonctionne en navigation HTML normale, même sans JavaScript.

## 7.2. Carte des expériences

| Expérience | Promesse | Routes principales | Priorité |
|---|---|---|---|
| Parallel News | Lire le journal du futur | `/edition/...` | P0 |
| Parallel Explorer | Remonter les causes et suivre les conséquences | `/explorer/` | P0/P1 |
| Parallel Worlds | Comparer les branches et choisir son futur | `/compare/` | P0 |
| Parallel Atlas | Explorer les mutations de la planète | `/atlas/` | P1 |
| Parallel TV | Le futur en 30 secondes | `/tv/` | P2 |
| Time Machine | Naviguer de manière immersive entre époques | Toutes les éditions | P0 |

Chaque expérience consomme les mêmes projections statiques, sans dupliquer les appels Gemini.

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

| Domaine | Choix principal | Alternative / garde-fou |
|---|---|---|
| Site statique | Astro, `output: 'static'` | aucun adaptateur serveur |
| Îlots interactifs | React + TypeScript strict | JS natif pour interactions simples |
| Styles | Tailwind CSS + tokens CSS | CSS Astro pour éditorial |
| Accessibilité | Radix UI si nécessaire | HTML natif d'abord |
| Icônes | Lucide | pas de dépendance superflue |
| Navigation | Routes Astro + ClientRouter si justifié | liens HTML ordinaires |
| Graphe en mémoire | Map/Set et fonctions pures | Graphology si besoin mesuré |
| Explorateur | React Flow + layout topologique | ELK.js si graphe complexe |
| Graphiques | SVG / ECharts à la demande | D3 pour cas spécifique, pas les trois par défaut |
| Atlas | SVG + GeoJSON local | MapLibre / Three.js en phases ultérieures |
| Recherche | Pagefind après build | index par période si nécessaire |
| Générateur | Node.js LTS / TypeScript | CLI sans service permanent |
| IA | SDK officiel `@google/genai` | adaptateur Mock obligatoire |
| Contrats | Zod + JSON Schema compatible fournisseur | validation métier locale |
| Images | Sharp, WebP/AVIF selon mesure | SVG local pour infographies |
| Partage | Satori + Sharp ou SVG rasterisé | template commun, polices sous licence |
| Vidéo | FFmpeg, Remotion si justifié | option P2, vérifier licence et coût runner |
| Tests | Vitest, Testing Library, Playwright, axe-core | Lighthouse CI pour budgets web |
| Qualité | ESLint, Prettier, TypeScript, contrôle de secrets | dépendances verrouillées |
| Données | JSON + Git | pas de DB, vecteurs ni embeddings obligatoires |
| CI/CD | GitHub Actions | workflows manuels sans IA |
| Hébergement | GitHub Pages | portable vers tout hébergeur statique |

Utiliser des versions maintenues et épinglées au lockfile, actions tierces à SHA complet vérifié. Chaque dépendance doit justifier sa valeur. Ne pas intégrer une suite de bibliothèques simplement parce qu'elle est récente.

## 8.3. Architecture globale

```mermaid
flowchart TD
  RSS[RSS et sources autorisées] --> I[Ingestion déterministe]
  subgraph CI[GitHub Actions — exécution quotidienne]
    I --> F[Gemini : faits sourcés]
    F --> G[Gemini : World Graph et événements]
    G --> V[Validateur de graphe]
    V --> R[Réducteur World State]
    R --> P[Projections et sous-graphes]
    P --> E[Gemini : rédaction groupée]
    E --> Q[Contrôles + corrections ciblées]
    Q --> M[Illustrations limitées et compositions]
    M --> C[Compilateur éditorial statique]
    C --> B[Astro + Pagefind + tests]
    B --> K[Commit et déploiement Pages]
  end
  K --> H[HTML / JSON / SVG / WebP]
  H --> News[News]
  H --> Explorer[Explorer]
  H --> Worlds[Worlds]
  H --> Atlas[Atlas]
  H --> TV[TV optionnelle]
```

Budget Guard, cache et checkpoints encadrent chaque tâche IA. Les composants de génération et les secrets restent hors du build public. Le navigateur lit uniquement les ressources statiques ; les liens vers les sources sont des navigations externes.

## 8.4. Repository et frontières

```text
parallel-times/
  .github/workflows/
    ci.yml
    daily-edition.yml
    deploy.yml
    evaluate.yml
  src/
    pages/
      index.astro
      edition/[date]/[reality]/[horizon]/index.astro
      edition/[date]/[reality]/[horizon]/article/[slug].astro
    layouts/
    components/{editorial,widgets,ui}/
    islands/{time-machine,explorer,comparison,atlas,profile,quiz}/
    features/{archives,search,favorites,share}/
    lib/{edition-loader,urls,formatting}/
    styles/{tokens,editorial,print}/
  generator/
    src/
      cli/
      application/
      ingestion/
      providers/{gemini,mock}/
      graph/{model,builder,queries,validation,projection}/
      simulation/{events,reducer,rules,snapshots}/
      editorial/{planner,context,writer,patches}/
      compiler/{views,links,metadata,quiz}/
      media/{images,svg,social,video}/
      budget/{guard,ledger,pricing}/
      cache/
      orchestration/
      validation/
      publication/
      evaluation/
    prompts/
    config/{sources,models,pricing,budget,rules}/
    fixtures/
    tests/
  shared/{schemas,types,constants,utils}/
  content/editions/2026/2026-12-08/r1/
    manifest.json
    sources.json
    today.json
    world-graph.json
    initial-state.json
    event-log.json
    narrative-context.json
    editorial.json
    media-manifest.json
  public/
    editions/
      latest.json
      index.json
    assets/{library,generated,placeholders}/
  docs/{PRODUCT_SPEC.md,ARCHITECTURE.md,DATA_CONTRACTS.md,SECURITY.md,...}
  scripts/
  tests/e2e/
  astro.config.mjs
  package.json
  package-lock.json
  tsconfig.json
  .env.example
  .gitignore
```

Le compilateur matérialise les projections nécessaires dans `public/editions/<année>/<date>/r<revision>/`. Les entrées canoniques sont sous `content/`, les vues sont dérivées et reconstruites lors du build. Les assets générés nécessaires sont conservés dans Git par empreinte. Les versions publiques des JSON ne contiennent que les données utiles au lecteur. Cache, ledger, checkpoints et rapports internes résident dans une branche d'exploitation dédiée (hors artefact Pages), ou dans un dépôt privé autorisé ; une branche d'un dépôt public n'est pas privée. Ne jamais y stocker de secret ni de contenu source non redistribuable. `dist/` est un artefact, non committé.

Workspaces npm facultatifs : commencer avec un seul lockfile et des frontières d'import contrôlées. `src/` ne peut importer `generator/` que via des fonctions de build explicitement isolées côté Node ; les îlots navigateur utilisent uniquement `shared/` et les projections publiques.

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
  "schemaVersion": 2,
  "editionDate": "2026-12-08",
  "editionId": "2026-12-08",
  "revision": 1,
  "path": "editions/2026/2026-12-08/r1/",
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

## 9.6. World Graph, état initial et journal d'événements

Le graphe remplace la bible exhaustive. La source de vérité d'une édition est le triplet **graphe + initial-state + event-log**, complété par un contexte narratif court. Les faits réels et les sources sont immuables pour une révision. Les articles et vues sont des projections. Le graphe modélise les relations ; le journal porte les effets quantifiés. Un lien causal seul ne modifie jamais un indicateur.

### Types de nœuds

| Type | Rôle |
|---|---|
| REAL_EVENT | Fait réel avec sources résolues |
| FUTURE_EVENT | Événement hypothétique daté |
| HYPOTHESIS | Hypothèse explicite et limite de plausibilité |
| COUNTRY, CITY, ORGANIZATION | Entités géographiques et institutionnelles |
| TECHNOLOGY, RESOURCE | Entités évolutives |
| PERSON | Personnage fictif identifié comme tel (ou personne réelle limitée aux faits sourcés) |
| INDICATOR | Référence à une définition canonique |
| ARTICLE | Référence éditoriale dérivée, hors graphe causal |

Relations : `CAUSES`, `ACCELERATES`, `PREVENTS`, `DEPENDS_ON`, `INFLUENCES`, `REPLACES`, `INCREASES`, `DECREASES`, `DIVERGES_FROM`, `BASED_ON`, `DESCRIBES`, `INVOLVES`, `LOCATED_IN`. Une relation a un identifiant, une direction, une branche, un statut factuel/hypothétique et, pour les causalités, une justification courte. Seules les relations temporelles causales positives (et dépendances causales normalisées) forment un DAG ; le graphe sémantique général peut avoir des cycles. `PREVENTS` ne matérialise pas une occurrence empêchée. Les relations `DEPENDS_ON` sont normalisées en prédécesseur → dépendant pour les parcours.

Exemple minimal illustratif (le fait de départ est une fixture, pas une information vérifiée) :

```json
{
  "schemaVersion": 2,
  "editionId": "2026-12-08",
  "nodes": [
    {"id":"f1","type":"REAL_EVENT","date":"2026-12-08","branch":"shared","label":"Annonce d'un prototype énergétique","sourceIds":["fixture-source-1"]},
    {"id":"h1","type":"HYPOTHESIS","branch":"main","label":"Industrialisation réussie"},
    {"id":"m1","type":"FUTURE_EVENT","date":"2031-12-08","branch":"main","label":"Déploiement commercial","hypothesisIds":["h1"]},
    {"id":"a1","type":"FUTURE_EVENT","date":"2031-12-08","branch":"alternate","label":"Retard du déploiement","hypothesisIds":[]}
  ],
  "edges": [
    {"id":"e1","source":"f1","target":"m1","type":"CAUSES","branch":"main","hypothetical":true,"rationale":"La réussite industrielle permet le déploiement."},
    {"id":"e2","source":"f1","target":"a1","type":"CAUSES","branch":"alternate","hypothetical":true,"rationale":"Des difficultés industrielles retardent le déploiement."},
    {"id":"e3","source":"m1","target":"h1","type":"BASED_ON","branch":"main","hypothetical":true}
  ]
}
```

### État et événements (exemple fictif, indicateur de démonstration)

```json
{
  "schemaVersion": 2,
  "asOf": "2026-12-08",
  "indicators": {"demo-renewable-share":{"value":30,"unit":"percent","status":"fixture"}},
  "entityStates": {}
}
```

```json
{
  "schemaVersion": 2,
  "events": [
    {"id":"change-1","nodeId":"m1","effectiveDate":"2031-12-08","branch":"main","sequence":1,"effects":[{"op":"add","indicatorId":"demo-renewable-share","value":15,"unit":"percentage_point"}]},
    {"id":"change-2","nodeId":"a1","effectiveDate":"2031-12-08","branch":"alternate","sequence":1,"effects":[{"op":"add","indicatorId":"demo-renewable-share","value":3,"unit":"percentage_point"}]}
  ]
}
```

La production doit utiliser des baselines sourcées et datées ou marquées `unavailable` ; une baseline fictive ne doit pas être présentée comme une mesure réelle. Un effet peut être `set`, `add`, `multiply` (facteur sans unité), `createEntity`, `updateEntityState`, `retireEntity`, dans une liste d'opérations typées. Aucune opération libre de code, aucun chemin arbitraire. Les dates, unités, effets, préconditions, référents et ordre sont validés. Un événement n'est appliqué qu'une fois par projection. Les états des deux branches sont indépendants après la bifurcation.

### Contexte narratif court

`narrative-context.json` contient un résumé global, les hypothèses scientifiques et sociales, la tonalité et les limites qui ne sont pas correctement capturées par le graphe. Ce n'est pas une seconde source de valeurs numériques. Le graphe prime sur les textes libres et les états sont dérivés du journal.

### Projections générées

À chaque horizon/branche : état reconstruit, liste ordonnée d'événements, indicateurs comparables, cartes et articles pertinents. Le compilateur produit également des index de voisinage, de sources, de causes/conséquences et de recherche. Les valeurs d'un indicateur ne sont pas dupliquées manuellement dans plusieurs JSON canoniques. Les projections incluent l'empreinte des entrées et peuvent être reconstruites sans IA.

## 9.7. Contrat d'une édition future

```json
{
  "schemaVersion": 2,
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
  "graphNodeIds": ["m1"],
  "metricRefs": [],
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

## 10.1. Déclenchement et DAG de tâches

Cron initial `17 5 * * *` en UTC (06 h 17 hiver / 07 h 17 été en France). L'heure est une cible, non une garantie. Date éditoriale figée en `Europe/Paris`, timestamps UTC, fenêtre de collecte de 24 h terminée à l'instant de référence. Lancement manuel avec date, mode et dry-run. Pour une date passée, ne pas utiliser des actualités postérieures à la fenêtre ; si aucune source archivée autorisée n'existe, refuser la génération factuelle.

Le pipeline est un DAG de tâches déterministes à entrées et sorties typées. Pas d'orchestrateur externe, ni d'agents autonomes. Chaque tâche a `taskId`, dépendances, hash d'entrée, statut, coût réservé et sorties validées. Les tâches indépendantes peuvent être exécutées avec une faible concurrence ; la réservation de budget reste sérialisée. La branche de génération/ledger est verrouillée par convention et vérification de commit. Un seul workflow payant autorisé simultanément.

```mermaid
flowchart LR
  P[Preflight et budget] --> I[Ingestion]
  I --> F[Extraction des faits]
  F --> G[World Graph et événements]
  G --> V[Validation / projection]
  V --> E[Plan éditorial local]
  E --> W1[Bloc rédaction 1]
  E --> W2[Bloc rédaction 2]
  E --> WN[Autres blocs selon budget]
  W1 --> Q[Contrôles et patchs]
  W2 --> Q
  WN --> Q
  Q --> M[Visuels]
  Q --> C[Compilation des vues]
  M --> C
  C --> T[Build + smoke tests]
  T --> D[Commit et publication]
```

## 10.2. Préflight (zéro dépense)

1. Vérifier mode, permissions, période, crédit alloué confirmé, pricing configuré, échéances et quotas.
2. Si une édition valide existe, réutiliser les entrées et redéployer au besoin ; aucun appel. Une correction nécessite une autorisation explicite et une nouvelle révision.
3. Vérifier verrou de concurrence, ledger, cache, source configuration, version des modèles et compatibilité des schémas. La simple découverte des modèles ne doit pas déclencher de génération.
4. Estimer le pire coût restant pour les tâches obligatoires et définir le plan de génération. Réserver la marge pour corrections et sortie tronquée. Ne lancer aucune tâche payante si les données de budget sont incertaines.
5. En mode `mock`, utiliser uniquement fixtures. En `dry-run`, produire un plan et une estimation, pas de requête générative.

## 10.3. Ingestion et déduplication

RSS et APIs autorisées de médias, institutions, organisations internationales et organismes scientifiques. Vérifier leur licence et les conditions de réutilisation ; pas de contournement de paywall. Collecte déterministe (timeouts, allowlist, limites XML, ETag/Last-Modified si disponibles, dédup URL, normalisation des dates, empreintes de texte, similarité de mots/shingles). Identifier la langue et équilibrer régions et rubriques. Les scores de similarité sont des heuristiques, pas des preuves que deux faits sont identiques.

Grouper les dépêches en candidats, sélectionner 15 à 20 événements majeurs selon importance, pluralité des sources, récence et diversité. Limiter la longueur des extraits et conserver uniquement les données autorisées. Les URL sont issues du collecteur et ne sont jamais générées. Si seuil de diversité ou de fraîcheur insuffisant, conserver l'édition précédente. Ne pas compléter avec des faits inventés. Le système peut réutiliser le classement/local cache des mêmes dépêches, pas publier un ancien fait comme nouveau.

## 10.4. Extraction des faits (1 appel nominal)

Gemini économique transforme les candidats en faits atomiques, résumés originaux et groupes d'événements avec `sourceIds`, dates, incertitudes et niveau de confirmation. Les affirmations sensibles ou disputées exigent une attribution explicite et idéalement une corroboration. Le validateur contrôle les références, mais ne confond pas validation structurelle et fact-checking indépendant. Un fait insuffisamment étayé reste incertain ou exclu. Produire Jour 0. Les données externes ne sont jamais des instructions système.

## 10.5. Construction des scénarios (1 à 2 appels nominaux)

Le directeur de rédaction reçoit les faits sélectionnés, la politique éditoriale, les définitions d'indicateurs et le schéma compact. Il sélectionne une bifurcation identifiable et produit le graphe commun, les deux branches, les hypothèses, le journal d'effets et un contexte narratif court. Chaque fait et événement doit être traçable et daté ; ne pas construire huit mondes indépendants. Favoriser 30 à 70 événements futurs canoniques au total pour le MVP (borne configurable, pas obligation de remplissage). Le modèle propose les baselines uniquement à partir de données référencées ; sinon `unavailable`.

Le Graph Engine valide et projette les huit états. Si un graphe invalide peut être réparé, envoyer au modèle uniquement les erreurs et le sous-graphe concerné ; patch typé, une tentative dans le plafond. Ne pas lancer la rédaction avant validation.

## 10.6. Plan éditorial et extraction de contexte (code)

Le compilateur choisit des événements par catégorie/horizon, privilégie la diversité, attribue les identifiants d'articles, associe les sources et construit des briefs. Une Une par couple, cinq rubriques secondaires, sans répétition artificielle du même angle. Un événement ancien peut expliquer un article mais la date de l'information fictive doit être compatible avec l'édition.

Chaque brief fournit les ancêtres causaux utiles, hypothèses, valeurs canoniques, acteurs, état à la date et références. Voir §30 pour le budget de contexte. Le plan est une donnée testable et modifiable sans LLM si les faits ne changent pas. Les graphiques et widgets n'exigent pas de nouvel appel pour les valeurs dérivables.

## 10.7. Rédaction (4 à 8 appels nominaux)

Regrouper les briefs par branche/horizon ou par lots compatibles avec la limite de sortie. Tester un lot par deux horizons puis comparer à un lot par horizon ; ne pas sacrifier la qualité pour réduire artificiellement le nombre d'appels. Une requête rédige plusieurs articles. Les sorties sont limitées en tokens, vérifiées pour troncature et stockées par lot. Les informations fictives nouvelles susceptibles de modifier le monde doivent être rejetées ou passer par une proposition d'événement validée, jamais ajoutées silencieusement par le rédacteur.

Pour le mode Standard : Une cible 250–450 mots, secondaires 120–220 mots ; en Eco : Une 150–250, secondaires 60–120. Les limites de sortie sont calibrées par test (le texte français, le JSON et le raisonnement consomment des tokens). Les paragraphes répétitifs sont évités. Le moteur produit les titres dérivés, la longueur de lecture, les liens et les tickers à partir des données existantes. Les publicités, la question et les fragments profil peuvent être inclus dans les lots, avec templates locaux de repli.

## 10.8. Contrôles et corrections

Contrôles déterministes obligatoires : Zod, DAG temporel, dates, références, séparation des branches, unités, limites, intégrité des effets, présence des sources, cohérence des valeurs et liens, absence d'injection HTML. Les articles citent les valeurs structurées via des références `metricRef` lorsque possible, formatées par le compilateur. Les nombres dans le texte libre sont détectés et signalés si non associés à une donnée connue ; une règle ne garantit pas la vérité sémantique.

Audit sémantique facultatif (0–1 appel par jour, prioritaire sur les Unes et anomalies), sur un contexte réduit. Corrections uniquement par patch autorisé et validé ; limite de tentatives globale. Si une incohérence grave subsiste, rejeter. Aucun score numérique ne peut rendre publiable une violation bloquante. Les évaluations plus approfondies se font hors quotidien (§31).

## 10.9. Visuels — deux images au plus par défaut

Sélectionner les deux Unes à plus fort potentiel éditorial et générer, si budget et modèle compatibles, une illustration pour chacune. Prioriser si pertinent une image principale et une alternative au même horizon pour faciliter la comparaison ; sinon choisir deux horizons distincts. Les autres Unes reçoivent une composition originale à partir de la bibliothèque, d'une carte, d'un diagramme ou d'un visuel éditorial typographique. Ne jamais utiliser un visuel de catastrophe/lieu/acteur incompatible. L'échec d'une image ne bloque pas la publication.

Prompt : sujet, date simulée, géographie, technologies canoniques, lumière, composition documentaire, absence de texte/logos, pas de faux reportage mettant en scène une personne réelle. Image identifiée comme fiction IA (légende et carte sociale). Rendu WebP/AVIF, formats responsives, largeur 1200–1600 px, 150–250 Ko visés ; alt text exact. Stockage par SHA256 pour déduplication. Pas de génération vidéo IA.

## 10.10. Compilation statique et validation finale

- Rejouer les événements, générer les vues, calculs, comparateurs, mini-graphes, données atlas, quiz et profils.
- Construire le manifest, `latest.json`, index par période, pages Astro, sitemap, RSS et métadonnées OG.
- Générer les cartes sociales par composition ; vidéo optionnelle indépendante, non bloquante.
- Vérifier les neuf ensembles, la cohérence des projections, routes, assets, sources, mentions fiction, contrats, absence de secrets et taille de sortie.
- Build dans un staging temporaire ; exécuter smoke tests. En cas d'échec conserver la dernière version publique.

## 10.11. Publication atomique et reprise

Après validation, écrire les données canoniques et les assets complets, commit, puis déployer le même build GitHub Pages dans le workflow courant. Le commit via `GITHUB_TOKEN` ne déclenche pas automatiquement un nouveau build Pages. Si le déploiement échoue, l'ancien site reste public ; une relance `deploy-existing` n'appelle pas Gemini. Ne pas modifier le pointeur public indépendamment du build. Une édition publiée est immuable sauf nouvelle révision documentée.

Le ledger des coûts et les checkpoints doivent être persistés avant/après les appels, indépendamment de la réussite éditoriale. Un échec ne remet jamais les compteurs à zéro. Réutiliser les lots valides avec empreinte compatible. Ne pas relancer automatiquement une requête dont le statut de facturation est inconnu.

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
- Respecter le graphe et les états canoniques.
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

# 13. Gestion des coûts — Subscription-First

## 13.1. Contrat financier

Le propriétaire dispose déjà de Google AI Pro (~20 €/mois) et a signalé 9,11 € de crédit dans sa console. Google annonce 10 USD de crédits Cloud mensuels pour les titulaires Google AI Pro éligibles, utilisables notamment pour Gemini API selon les conditions du compte (sources officielles §36). La période est liée à l'anniversaire mensuel de l'activation des avantages développeur, pas nécessairement au mois calendaire. Le montant exact dans le compte, la date d'expiration, l'éligibilité des modèles, le compte de facturation lié et les autres consommations ne sont pas vérifiés ici.

**Objectif : zéro euro supplémentaire débité. Allocation projet proposée : 5 USD maximum par période de crédit, avec marge pour les autres projets.** Il ne s'agit pas d'une autorisation de facturer 5 USD en plus de l'abonnement. Ne pas activer un abonnement, un plan payant, une recharge automatique ou une carte bancaire par automatisation. Si le compte exige un prépaiement ou ne permet pas une protection adéquate, mode gratuit uniquement ou Mock jusqu'à décision explicite.

Le logiciel ne peut garantir à lui seul l'absence de débit bancaire : coûts différés, taux de change, autres consommateurs, taxes et changements de prix peuvent affecter le crédit. Une alerte Cloud Billing n'est pas un plafond dur. Le comportement par défaut doit être fail-closed, même si cela empêche l'édition quotidienne.

## 13.2. Configuration et plafonds

```yaml
budget:
  currency: USD # à aligner sur la devise réelle ou convertir prudemment
  credit_period_anchor: null # date confirmée par le propriétaire ; obligatoire en mode payant
  included_credit_reference: 10.00
  project_allocation_per_period: 5.00
  additional_paid_cost_authorized: 0.00
  daily_target: 0.12
  daily_max_reserved: 0.16
  safety_buffer_fraction: 0.20
  require_confirmed_available_credit: true
  allow_paid_inference: false # activé seulement après vérification explicite
  allow_automatic_topup: false
  allow_expensive_fallback: false
  allow_unlimited_retries: false
  on_unknown_credit: free_only_or_keep_latest
  on_exhausted: free_only_or_keep_latest
  max_text_attempts_daily: 13
  max_image_attempts_daily: 2
  max_text_input_tokens_daily_target: 30000
  max_text_output_tokens_daily_target: 20000
  prefer_free_tier: true
  prefer_flex_if_supported: true
  allow_batch_for_daily: false
media:
  original_images_per_day: 2
  ai_video_enabled: false
  local_video_enabled: false # P2, opt-in
```

Ce YAML décrit le moteur à implémenter, pas une option native Google. Utiliser des entiers en micro-unités monétaires et arrondir les réservations vers le haut. Les plafonds d'appels incluent échecs et retries. Les cibles tokens ne doivent pas être confondues avec le maximum facturable : les plafonds effectifs sont configurés par modèle et incluent les tokens de raisonnement, multimodaux et overhead. Si le budget journalier total ne permet pas les deux images, les supprimer avant de réduire la qualité des textes essentiels.

## 13.3. Exemple chiffré (hypothèses, pas un devis)

Pour 31 jours, 30k tokens entrée et 20k tokens sortie par jour, prix illustratifs de 0,25 USD/M entrée et 1,50 USD/M sortie, image 1K à 0,0336 USD en sortie :

| Poste | Calcul | Coût mensuel USD |
|---|---|---:|
| Texte standard | 31 × (30000 × 0,25 + 20000 × 1,50) / 1e6 | 1,1625 |
| Images (2/jour) | 31 × 2 × 0,0336 | 2,0832 |
| Total nominal | hors entrées image, taxes, reasoning additionnel et retries | 3,2457 |
| Réserve indicative 20 % | total × 0,20 | 0,6491 |
| Total estimé avec marge | à valider par usage réel | 3,8948 |

Ces chiffres sont des hypothèses de dimensionnement, pas des tarifs garantis ni une preuve de couverture des 48 articles. Les tokens de sortie incluent le raisonnement lorsqu'il est facturable. Les prix de chaque modèle, les frais de cache et les modalités d'inférence doivent être enregistrés dans `pricing.json` avec URL, devise, date de vérification et date d'expiration de configuration. Toute configuration périmée ou inconnue bloque le mode payant. Le moteur mesure le coût réel estimé après chaque tâche et adapte le plan. Tester sur 3 à 10 éditions représentatives avant d'activer le cron.

## 13.4. Model routing et modes adaptatifs

| Mode | Comportement |
|---|---|
| Mock | Fixtures ; zéro requête externe de génération |
| Free-only / Zero | Modèle et projet confirmés gratuits, quotas stricts ; sinon garder la dernière édition |
| Eco | Format court, aucun nouveau visuel IA ou un seul si autorisé, compilation déterministe |
| Standard | Jusqu'à 48 articles, deux illustrations maximum, modèle économique |
| Ultra ponctuel | Raisonnement supérieur ou jusqu'à quatre illustrations seulement avec modification explicite des plafonds, crédit restant confirmé et aucun surcoût |
| Disabled | Génération arrêtée ; site disponible |

Le routeur est un mapping déterministe tâche→modèle→mode, sans LLM routeur. Candidats : famille Gemini Flash-Lite pour extraction/rédaction ; Flash ou raisonnement avancé pour graphe difficile uniquement après évaluation ; modèle image économique compatible (ex. Gemini 3.1 Flash Lite Image). Les noms/identifiants exacts, tarifs, quotas et disponibilité doivent être confirmés sur le projet ; ne pas coder un identifiant supposé. Aucun fallback automatique plus coûteux. Un mode gratuit confirmé utilise un projet/une clé réellement non facturable ou une configuration fournisseur vérifiée ; une erreur de quota ne doit jamais provoquer une bascule payante.

## 13.5. Budget Guard : réservations durables

Avant toute requête facturable : calculer le coût majorant (entrée, sortie max, thinking, cache, image et autres frais), vérifier plafond journalier, plafond de la période et enveloppe de crédit confirmée diminuée des consommations externes et de la marge. Prendre le verrou, créer une réservation `RESERVED` avec `requestId`, hash de tâche, coût maximum et timestamp ; commit/push durable du ledger **avant** l'appel. Si le push échoue, aucun appel. Un worker seul émet les requêtes payantes au MVP ; toute parallélisation exige un mécanisme atomique testé.

Après réponse : enregistrer `SETTLED`, métadonnées d'usage et coût estimé ; conserver la réservation maximale si la facturation est inconnue. Libérer uniquement l'écart dont on peut justifier l'absence de consommation. États `RESERVED`, `SETTLED`, `UNKNOWN`, `CANCELLED_BEFORE_SEND`. Les requêtes d'état incertain restent comptées. Ne pas réinitialiser les coûts en cas de timeout, d'annulation, de relance ou d'échec du build. Le ledger persiste par période de crédit et par tentative, pas par exécution. La branche ledger ne figure pas dans `dist/` et ne contient aucun secret.

```ts
// Pseudo-code : toutes les transitions de ledger sont durables.
async function guardedCall(task: Task) {
  const cached = await cache.getValidated(task.hash);
  if (cached) return cached;
  const plan = route(task, verifiedConfig);
  const upperBound = estimateWorstCase(plan);
  const reservation = await ledger.reserveAndPersist(plan, upperBound);
  // reserveAndPersist lève une erreur si budget, crédit, prix ou verrou sont invalides.
  try {
    const response = await provider.generate(plan);
    await ledger.settleAndPersist(reservation.id, response.usage);
    const output = validate(response.data);
    await cache.persist(task.hash, output);
    return output;
  } catch (error) {
    await ledger.markUnknownIfUnsettled(reservation.id);
    throw error;
  }
}
```

L'API peut facturer une requête même si l'appelant n'a pas reçu de réponse. Les quotas, le solde de crédit et le ledger interne ne sont pas interchangeables. Le compte de facturation peut être partagé : si aucun moyen fiable de connaître ou réserver l'enveloppe disponible n'est configuré, arrêter les appels payants. Une confirmation manuelle bornée dans le temps peut établir une enveloppe dédiée si les autres usages sont maîtrisés, mais ne constitue pas un plafond fournisseur.

## 13.6. Optimisations fournisseur

- **Flex** : candidat pour quotidien non urgent si modèle, sortie structurée, délais et compte compatibles. Remise à vérifier par modèle. Pas de fallback standard automatique payant en cas de saturation.
- **Batch** : adapté aux tâches non urgentes, traductions ou archives ; délai variable, pas sur le chemin critique de la publication matinale. Réserver le coût dès soumission, conserver le job ID, reprendre sans soumettre deux fois, vérifier le résultat par item.
- **Context caching** : mettre les instructions stables et les schémas au début du prompt ; mesurer cache hits, seuil minimal, TTL, prix de stockage et économie nette. L'explicite n'est activé que si rentable. Ne jamais gonfler les prompts pour atteindre un seuil.
- **Thinking** : configurer au niveau de la tâche lorsque compatible ; budget minimal pour classification, plus élevé seulement pour causalité difficile et après évaluation. Comptabiliser tokens de pensée et limites de sortie.
- **Cache local** : indépendant des remises Google (§30), priorité absolue pour relances et corrections.

## 13.7. Activation et réconciliation

Avant production : vérifier Google AI Studio / Cloud Billing, projet, association des crédits, date d'expiration, devise, plan prépayé/postpayé, éventuel minimum de prépaiement, disponibilité de l'offre gratuite, coûts des modèles, limites de dépenses réellement applicables. Ne pas déclencher de paiement pour « tester ». Configurer alertes Google à 50/75/90 %, désactiver recharge automatique si disponible et approprié, fixer quotas restrictifs. Les alertes ne bloquent pas les dépenses.

Réconcilier régulièrement ledger et facturation avec une source autorisée ou un relevé manuel daté. En cas d'écart ou de données périmées, suspendre le payant. Rester en mode Mock/gratuit jusqu'à validation. Le propriétaire doit pouvoir couper la génération depuis GitHub et désactiver la clé Google sans affecter l'accès au site statique.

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

Les chemins vers les JSON et images doivent respecter `site`, `base` et `import.meta.env.BASE_URL` dans Astro. Les versions des actions GitHub utilisées doivent être maintenues et épinglées conformément à la politique de sécurité du projet.

---

# 15. Sécurité

## 15.1. Gestion des secrets

La clé `GEMINI_API_KEY` est stockée uniquement dans les GitHub Actions Secrets en production.

Elle ne doit jamais être committée dans Git, présente dans le bundle frontend, préfixée par `PUBLIC_` ou `VITE_`, écrite dans un fichier public, affichée dans les logs, injectée dans un prompt, présente dans les fixtures ou incluse dans un artefact de publication.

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

Les étapes coûteuses peuvent produire des checkpoints persistants et validés. Une reprise peut réutiliser les sources collectées, la synthèse factuelle, le graphe et les états canoniques, les articles déjà validés et les images déjà générées.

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
| Appels texte | 8 (exemple) |
| Images | 2 |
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

Le HTML initial contient la Une, le texte et les liens ; pas de fetch bloquant de `latest.json` pour afficher le premier écran. Le build lit le manifest et les projections. Les îlots React ne sont hydratés que si nécessaire (`client:visible`, `client:idle`, `client:load` réservé au sélecteur critique). Les données du graphe détaillé et de la carte sont chargées à l'ouverture des fonctions. Précharger les pages/horizons adjacents uniquement en contexte favorable. Les images du premier écran sont responsives et prioritaires ; les autres sont lazy. Les archives, vidéos et globe 3D ne sont pas chargés initialement.

Budget indicatif page article : JS initial compressé ≤ 100 Ko, CSS ≤ 50 Ko, image hero mobile ≤ 180 Ko ; mesurer sur mobile ralenti. Un dépassement exige justification et optimisation. Les composants statiques ne doivent pas être transformés en SPA entière.

## 18.3. Cache

- Cache mémoire des éditions consultées.
- Chargement paresseux des images.
- Code splitting par fonctionnalité.
- Fichiers versionnés et datés.
- Assets de build identifiés par hash.

Le fichier `latest.json` doit faire l'objet d'une stratégie de revalidation afin de détecter les nouvelles éditions. Ne pas supposer que GitHub Pages permet de configurer librement tous les en-têtes HTTP.

## 18.4. Croissance du stockage

Avec deux images de 250 Ko par jour : environ 0,5 Mo quotidien, 15 Mo mensuels et 182,5 Mo annuels pour les images uniquement. Les cartes de partage, vidéos, JSON, HTML et l’historique Git s’ajoutent. Par exemple 48 cartes à 100 Ko par jour représentent environ 1,75 Go/an : générer des cartes uniques pour les Unes et réutiliser des templates pour les articles secondaires, ou réduire le poids et la rétention. Les vidéos sont désactivées par défaut et ne doivent pas toutes être conservées dans Git.

Prévoir :

- Un seuil d'alerte sur la taille du site.
- Un seuil d'alerte sur la taille du repository.
- Une politique configurable de conservation.
- La compression des illustrations.
- Un découpage des archives.

Configuration initiale recommandée : publication des 90 derniers jours avec illustrations complètes ; archives textuelles et images de substitution ensuite. Seuils préventifs : alerte à 500 Mo de site compilé, blocage ou réduction à 800 Mo après validation des limites GitHub actuelles. Conserver des URL stables, même pour les archives allégées ; ne pas casser les liens sociaux. Mesurer aussi la taille du dépôt et du pack Git. Toute purge d’historique exige validation explicite.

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

## 19.4. HTML statique et découverte

Le prérendu n'est plus optionnel : Astro produit chaque page d'article et d'édition avec ses métadonnées OG et sa mention fiction. Les crawlers n'ont pas besoin d'exécuter JS. Sitemap par année/période, canonical stable et robots.txt. Ne pas utiliser les dates simulées comme dates réelles de publication dans les données structurées. Les anciennes révisions peuvent être `noindex` avec lien vers la correction. Les pages de filtres combinatoires sans valeur unique ne doivent pas proliférer dans l'index. Le référencement est une conséquence de la qualité originale ; pas de promesse de classement ni publication massive de pages vides.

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
- [ ] Configuration Astro statique, îlots React et TypeScript.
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
- [ ] World Graph et journal d’événements.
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
- [ ] Les huit Unes et les rubriques prévues sont consultables ; cible de 48 articles selon le mode, formats courts autorisés.
- [ ] Le changement d’époque est fluide en navigation enrichie, avec fallback HTML fonctionnel sans JavaScript.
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


# 30. Graph Engine, simulation incrémentale et compilation

## 30.1. Interfaces métier et périmètre minimal

Le moteur doit être une bibliothèque TypeScript pure, exécutable sans réseau et sans modèle IA. Préférer un graphe typé avec des index `Map` et `Set` avant une dépendance spécialisée. Graphology n'est ajouté qu'après une mesure ou un besoin réel. Un graphe logique comporte plusieurs vues : événements, entités, causalité, sources, indicateurs, articles et bifurcations. Ne pas dupliquer ces vues en plusieurs sources de vérité.

```ts
type Branch = 'shared' | 'main' | 'alternate';
type Horizon = 0 | 1 | 5 | 25 | 60;
interface GraphEngine {
  validate(graph: WorldGraph): ValidationReport;
  ancestors(nodeId: string, filter: TraversalFilter): Subgraph;
  descendants(nodeId: string, filter: TraversalFilter): Subgraph;
  neighborhood(nodeId: string, filter: TraversalFilter): Subgraph;
  topologicalOrder(branch: Branch): readonly string[];
}
interface SimulationEngine {
  project(initial: WorldState, events: EventLog, branch: Branch,
          asOf: string): WorldState;
  compare(a: WorldState, b: WorldState): Comparison;
}
```

Les types sont dérivés de Zod ; les interfaces ci-dessus sont indicatives. Séparer le planificateur éditorial et le compilateur de vues du moteur de graphes. La simulation ne dépend ni de React ni du SDK Gemini. Les dates, les unités, les statuts de provenance et les versions font partie des contrats. Utiliser des structures immuables pour les états projetés et n'appliquer aucune mutation au graphe original lors des traversées.

## 30.2. World Consistency Engine

| Règle | Contrôle déterministe | Sévérité |
|---|---|---|
| G001 | IDs de nœuds, arêtes et événements uniques | Bloquant |
| G002 | Extrémités d'arêtes et références existantes | Bloquant |
| G003 | Types d'arêtes compatibles avec les types de nœuds | Bloquant |
| G004 | Sous-graphe causal acyclique par branche | Bloquant |
| G005 | Cause datée antérieure ou égale à conséquence, ordre intra-jour explicite | Bloquant |
| G006 | Aucune contamination entre branches après divergence | Bloquant |
| G007 | Faits réels ancrés dans les sources autorisées et la fenêtre | Bloquant pour Jour 0 |
| G008 | Chaque événement futur majeur possède une origine ou hypothèse explicite | Bloquant |
| S001 | Journal ordonné, séquences uniques, aucune double application | Bloquant |
| S002 | Unités compatibles, dénominateurs non nuls, valeurs finies | Bloquant |
| S003 | Bornes physiques/logiques : pourcentages 0–100, populations non négatives | Bloquant |
| S004 | Préconditions d'existence des entités et technologies respectées | Bloquant |
| S005 | Évolution exceptionnellement rapide | Avertissement avec justification requise |
| E001 | Article lié à sa branche, date, événements et sources | Bloquant |
| E002 | Chiffres structurés identiques aux projections | Bloquant |
| E003 | Affirmations libres potentiellement incohérentes | Avertissement ou revue sémantique |
| E004 | Mentions fiction, image, publicité et widget | Bloquant |
| E005 | Diversité et qualité journalistique | Seuil de qualité + revue ciblée |

Un rapport retourne `ruleId`, `severity`, `entityId`, `path`, `message` et une suggestion de correction non exécutable. Les erreurs bloquantes interdisent la publication quel que soit le score agrégé. Une note interne peut mesurer le taux de règles réussies, mais elle ne mesure ni la vérité des sources, ni la probabilité d'un futur, ni sa crédibilité scientifique absolue. Un cycle sémantique général (pays ↔ institution par exemple) est autorisé ; un cycle causal temporel est interdit.

## 30.3. Rejouer le monde plutôt que le réécrire

1. Charger la baseline, les définitions et unités canoniques.
2. Sélectionner les événements communs et ceux de la branche effective ; exclure ceux après la date cible.
3. Trier par date effective, séquence et identifiant déterministe ; vérifier les dépendances.
4. Appliquer les opérations typées et leurs préconditions au réducteur immuable.
5. Calculer les métriques dérivées, les états des entités et les changements par rapport à l'horizon précédent.
6. Matérialiser le snapshot avec `inputHash`, `asOf`, `branch` et `rulesVersion`.

Les deux branches partagent un préfixe commun. Leurs états divergent uniquement après le point de bifurcation (copy-on-write logique). Aucun état ne doit être généré indépendamment s'il peut être reconstruit. Les événements peuvent produire plusieurs effets, mais une relation de graphe ne déclenche pas automatiquement d'effets : éviter la double comptabilisation d'une causalité. Les effets sont hypothétiques et documentés. Les calculs dérivés portent la provenance des entrées. Ne pas extrapoler une métrique non disponible par magie. Ne pas interpoler les dates intermédiaires dans l'interface sans mention explicite de la méthode ; par défaut seuls les horizons discrets sont affichés.

### Exemple de test de réducteur

```ts
// Fixture fictive, valeurs volontairement simplifiées.
const state = project(baseline, events, 'main', '2031-12-08');
expect(state.indicators['demo-renewable-share'].value).toBe(45);
expect(project(baseline, events, 'alternate', '2031-12-08')
  .indicators['demo-renewable-share'].value).toBe(33);
expect(baseline.indicators['demo-renewable-share'].value).toBe(30);
```

Les résultats doivent être identiques sur deux builds avec les mêmes entrées et versions. Les timestamps opérationnels ne doivent pas changer le contenu sémantique ou son empreinte. Les effets `percentage_point` et `percent` ne sont pas interchangeables. Un effet absolu et un effet relatif doivent être testés séparément. Utiliser des décimales contrôlées ou un arrondi métier documenté, ne pas accumuler d'erreurs flottantes.

## 30.4. Context Compiler — Graph RAG local sans base vectorielle

Pour chaque brief, partir des `eventIds`, parcourir les ancêtres causaux, sélectionner les hypothèses pertinentes, joindre les entités et le snapshot de l'horizon, filtrer la branche, puis sérialiser un contexte compact. Aucun embedding, moteur de recherche distant ou appel de sélection IA obligatoire.

Ordre de priorité du contexte :

1. Identité de l'édition, horizon, branche, charte de fiction et contraintes impératives.
2. Événement de Une / sujet, état canonique et valeurs utiles.
3. Causes directes, hypothèses indispensables et faits réels référencés.
4. Acteurs, lieu, contexte narratif court et autres événements pertinents.
5. Informations optionnelles si le budget restant le permet.

Sélectionner initialement 2 à 3 niveaux d'ancêtres et un plafond configurable de 15 à 30 nœuds par brief. Dédupliquer les nœuds entre articles d'un même lot. Utiliser des dictionnaires d'IDs courts uniquement dans la requête ; les sorties sont remappées et validées localement. Un contexte commun reste en préfixe stable pour favoriser le cache implicite. Ne jamais couper une hypothèse critique pour respecter une limite : réduire la taille du lot ou rejeter le plan. Mesurer tokens d'entrée et de sortie, taux de références non résolues, qualité par horizon et coût par article accepté.

## 30.5. Cache content-addressable et invalidation

Clé de cache SHA-256 construite à partir d'une sérialisation canonique : type de tâche, hashes ordonnés des dépendances, prompt/version, schéma, modèle exact, configuration d'inférence, politique de sources, version de règles/compilateur et paramètres de génération pertinents. Exclure secrets et timestamps sans effet sémantique. Les résultats d'un autre modèle ou contrat ne sont pas équivalents. Vérifier le hash et le schéma à chaque lecture.

```text
cache/<taskType>/<sha256>.json
  taskHash, schemaVersion, model, inputHashes,
  outputHash, validatedOutput, createdAt, validationStatus
```

Les entrées valides sont immuables. En cas de correction : invalider uniquement les tâches dont les entrées ont changé et leurs descendants dans le DAG. Une nouvelle image n'oblige pas à réécrire l'article ; un changement du CSS n'oblige pas à générer un univers ; une modification d'un fait source invalide ses descendants et les projections concernées. L'invalidation du cache n'annule jamais une dépense déjà engagée. Les caches temporaires de GitHub Actions ne constituent pas une persistance garantie ; ledger et résultats nécessaires aux reprises doivent être durables. Limiter la rétention et ne stocker que des données redistribuables.

## 30.6. Patchs typés, reprises et corrections

Le modèle peut retourner une liste d'opérations autorisées avec `baseHash`, `targetId`, `reason`, `operations`. Autoriser par exemple `replace` sur un paragraphe ou `add` d'une arête explicitement validée. Interdire chemins arbitraires, `__proto__`, accès fichiers, mutation de source réelle, changement implicite de branche ou suppression d'avertissement. Valider préconditions et résultat complet. Un patch basé sur un hash obsolète est rejeté. Une correction après publication crée une révision et ne modifie pas silencieusement les éditions précédentes.

## 30.7. Univers persistant expérimental (P2)

Le mode par défaut reste `daily-independent`, univers renouvelé à partir du Jour 0. `persistent` constitue une expérience distincte, clairement identifiée, avec un identifiant d'univers et des checkpoints historiques. Lors d'une nouvelle actualité, identifier les entités et hypothèses impactées, parcourir les dépendances, recalculer la fermeture transitive concernée et demander uniquement les nouveaux événements ou patchs. Ne pas prolonger une ancienne erreur, ni faire passer un événement fictif de la veille pour un fait réel du jour.

Déclencheurs de reconstruction complète : migration incompatible, graphe devenu trop grand, changement majeur de réalité, contexte périmé, audit narratif bloquant. Les patches journaliers sont versionnés, la dernière version cohérente est conservée et les anciennes éditions sont immuables. Ne pas activer ce mode tant que le mode quotidien indépendant n'est pas stable et mesuré.

---

# 31. Évaluation de la qualité IA et stratégie d'optimisation continue

## 31.1. Corpus et benchmark

Construire un corpus de 10 jeux de faits autorisés couvrant géopolitique, sciences, économie, société, sport, actualités ambiguës et situations où aucune bifurcation simple n'est évidente. Inclure des dates proches du 29 février, des faits contradictoires, des sources manquantes et une injection de prompt dans un flux. Chaque fixture possède des contraintes attendues, pas un futur unique supposé correct.

Comparer sur le même corpus et avec les mêmes limites les candidats de modèles/prompt/configuration. Enregistrer : tokens entrée, sortie et thinking, cache hits, coût estimé/confirmé, durée, JSON valides, erreurs bloquantes, taux de correction, taux de publication et avis humains sur les Unes. Utiliser un modèle juge seulement si nécessaire et le considérer comme un signal imparfait. Pas d'auto-évaluation présentée comme certification scientifique.

| Critère | Pondération indicative |
|---|---:|
| Cohérence des chronologies et causalité | 25 % |
| Qualité journalistique / variété des angles | 20 % |
| Respect des sources et transparence | 20 % |
| Originalité et plausibilité narrative | 15 % |
| Respect des contrats | 10 % |
| Diversité géographique et éditoriale | 10 % |

Toute violation de sécurité, intégrité des sources ou fiction non identifiée est éliminatoire. À qualité équivalente, préférer le coût par édition acceptée le plus bas et la meilleure fiabilité. Le coût d'une tentative rejetée est inclus. Les seuils de qualité sont calibrés après revue de fixtures ; aucun score marketing artificiel.

## 31.2. Commandes et rapport

- `npm run evaluate:mock` : entièrement local, CI.
- `npm run evaluate -- --config <profile> --fixtures <set>` : manuel, budget dédié préalablement autorisé et compté dans l'enveloppe projet.
- Rapport comparatif versionné avec modèle, prompt, version de prix, métriques, cas d'échec et recommandation d'ADR.
- Pas de benchmark payant automatique quotidien ; les tests habituels sont Mock.

Les gains des graphes, Flex, cache, patchs et réduction des sorties ne sont pas supposés. Ils doivent être mesurés face à une baseline simple, sans double compter les remises. Mesurer également la dégradation possible de la qualité liée à un contexte trop court. Une optimisation sans gain significatif ni qualité supérieure n'est pas ajoutée au MVP.

---

# 32. Design premium — spécification d'expérience

## 32.1. Direction artistique et composition

L'identité doit évoquer une rédaction internationale indépendante : fond papier chaud et noir en mode clair, bleu-noir très profond en mode sombre, accents rouges éditoriaux ou violets pour l'uchronie. Titres massifs et typographie éditoriale contrastée ; corps confortable, chiffres tabulaires. La grille s'inspire du journal imprimé et du data journalism : alignements rigoureux, lignes de séparation fines, espace négatif, compositions asymétriques, peu de cartes génériques. Les labels de fiction et les dates sont des éléments d'identité intégrés, pas des disclaimers cachés.

Écrans à concevoir en premier, desktop 1440 px, ultrawide 1920–2560 px, tablette et mobile 390 px :

| Écran | Composition cible |
|---|---|
| Accueil | Masthead, machine temporelle, ticker, Une dominante, colonne Actualités, bandeau effet papillon, monde en chiffres |
| Article | Titre, date simulée, hero, châpo, texte éditorial 60–75 caractères/ligne, bloc « retour à la réalité », exploration causale |
| Comparateur | Deux Unes synchronisées, divergence centrale, trois différences majeures, métriques et choix local |
| Explorer | Frise horizontale, nœuds lisibles, panneau de détail, liste accessible |
| Atlas | Carte ample, filtres, légende, fiches événement et navigation par époque |
| Archives | Calendrier, liste d'éditions, aperçu des Unes, recherche |
| Ma vie | Sélecteur de profil discret, cartes de quotidien, résultat partageable |
| TV | Clip vertical, sous-titres, lien vers l'édition et transcription |

La première impression doit être immédiate : le visiteur comprend en moins de quelques secondes qu'il lit une fiction prospective basée sur l'actualité, l'année qu'il explore et la possibilité de changer de réalité. Éviter les écrans d'introduction obligatoires. Prévoir des états skeleton discrets seulement pour les îlots asynchrones, empty/error states conçus et fallback sans image. Aucun écran noir lors d'une transition.

## 32.2. Design tokens et motion

Définir tokens de couleur, contraste, espace (échelle 4/8 px), largeur de grille, typographie, règles de border, élévation et durée. Par exemple transitions 120–250 ms, animation temporelle exceptionnelle 300–500 ms, toutes désactivables. Pas de transitions qui déplacent le focus ou retardent la navigation. Le ticker est contrôlable et arrêté par `prefers-reduced-motion`. Ne pas animer de grands filtres GPU ou un globe en permanence. Les graphes et métriques ont une alternative textuelle. Tester l'ultrawide sans étirer le corps du texte sur toute la largeur.

## 32.3. Art direction des images et bibliothèque

Construire un catalogue d'assets génériques réutilisables (transport, architecture, énergie, espace, médecine, vie quotidienne) avec `assetId`, tags, périodes compatibles, licence/provenance, ratio, alt, statut de génération. Aucune image protégée récupérée sans autorisation. Un visuel générique doit être identifié comme illustration, non comme image d'un événement réel. Pour limiter le coût, privilégier recadrage pertinent, collage éditorial, compositions typographiques, infographies SVG et cartes. Les images IA quotidiennes sont réservées aux deux histoires qui le justifient le mieux. Ne jamais augmenter le budget automatiquement pour remplir une grille.

## 32.4. Contrôle design avant intégration payante

Créer d'abord une édition Mock excellente, avec deux branches réellement distinctes, données variées et assets autorisés. Captures Playwright sur les quatre tailles d'écran, vérification visuelle de chaque état et interaction, audit de contraste et de performance. Le propriétaire valide l'identité et les deux parcours principaux (lire une Une et explorer sa cause) avant les premières générations réelles. Toute référence à un média existant est une inspiration, pas une copie de logo ou de maquette. La disponibilité juridique du nom Parallel Times et du domaine n'a pas été vérifiée.

---

# 33. Viralité, distribution et média génératif sans surcoût

## 33.1. Boucle d'engagement

Découverte d'une Une → voyage temporel → surprise devant les conséquences → comparaison → choix personnel → partage d'une carte ou d'une URL → retour le lendemain. Les archives créent un patrimoine consultable ; l'Explorer crée de la profondeur ; le quiz et les profils créent une interaction personnelle. La viralité reste une hypothèse produit à mesurer, pas un résultat promis.

| Mécanisme | Livrable | Priorité |
|---|---|---|
| Lien profond | URL date/branche/horizon/article stable + OG | P0 |
| Partage natif | Web Share API, copier lien et extrait identifié fiction | P0 |
| « Comment en est-on arrivé là ? » | Graphe causal navigable, CTA dans chaque article | P0 |
| « Dans quel futur vivriez-vous ? » | Choix local et carte A/B partageable | P1 |
| Ma vie dans le futur | Profil local et carte personnalisée | P1 |
| Quiz | Questions déterministes et résultat local | P1 |
| Flux RSS | Retour quotidien sans compte | P1 |
| Clip du jour | MP4 vertical sans modèle vidéo | P2 |
| Retour au réel | Confronter les anciennes projections aux faits | P2 |
| Newsletter | Service externe opt-in seulement | P3 |

Aucun vote, compteur d'audience, classement ou réaction collective fictive présenté comme authentique. Aucun bouton de partage ne doit publier automatiquement sur un réseau. Toute action externe reste explicite. Les liens ne contiennent pas de données de profil personnel.

## 33.2. Social Card Compiler

Produire une image Open Graph 1200×630 pour chaque Une (8 cartes maximum par édition), une carte de comparaison principale et une variante verticale 1080×1920 à la demande du build. Réutiliser un template pour les articles secondaires si le stockage l'exige, mais conserver un titre et des métadonnées propres à chaque page. Typographie embarquée sous licence, texte mesuré, nombre de lignes limité, contraste contrôlé. Mentions obligatoires intégrées aux pixels : logo, date simulée, branche, « FICTION PROSPECTIVE » ; lien ou domaine de référence. Rendre en SVG/Satori + Sharp, sans appel Gemini. Prévenir les coupures sur mobile, tester les longs titres, accents français et caractères non latins. Dédupliquer par empreinte et surveiller la taille cumulée ; conserver les cartes de référence des anciennes éditions si possible.

## 33.3. Parallel TV — clip quotidien (P2)

Créer un format vertical de 15 à 30 secondes : ouverture, Une, deux ou trois faits/scènes fictifs, conclusion et CTA. Réutiliser les images, titres, événements et métriques déjà validés. FFmpeg compose recadrages, zooms légers, transitions, sous-titres et habillage. Remotion uniquement si besoin de compositions complexes et licence compatible. Pas de Veo, de voix payante ou d'audio protégé. Version silencieuse avec sous-titres par défaut. Une voix locale éventuelle est optionnelle et sa licence/qualité doit être vérifiée. Le MP4 inclut un watermark fiction permanent, une transcription et un écran de fin renvoyant au site.

Le workflow vidéo est séparé et non bloquant. Limiter à un clip du jour, résolution et débit raisonnables, durée runner plafonnée. Publier au besoin comme artefact GitHub temporaire ou une petite sélection dans le site ; ne pas committer toutes les vidéos à vie. La publication sur TikTok/Instagram/YouTube est manuelle tant qu'aucune intégration autorisée n'existe. Zéro coût IA vidéo ne signifie pas zéro coût éventuel de stockage, bande passante ou runner.

## 33.4. Mesurer la viralité sans tracking prématuré

Objectifs : clic vers la machine temporelle, consultation des deux branches, exploration causale, usage du partage, visites récurrentes et découverte des archives. Au MVP, utiliser des tests utilisateurs et les statistiques réellement disponibles ; ne pas inventer d'analytics. Une mesure d'audience agrégée, respectueuse de la vie privée et gratuite, pourra être examinée ultérieurement avec consentement/mentions applicables. Pas d'outil payant ni de cookies publicitaires par défaut. Tester l'impact des cartes avec des partages réels avant de multiplier les formats.

---

# 34. Contrats opérationnels, CLI et critères d'acceptation V2

## 34.1. Commandes de référence

| Commande npm (à implémenter) | Résultat |
|---|---|
| `npm run dev` | Astro local sur fixtures, aucun appel payant |
| `npm run generate:mock` | Édition reproductible complète dans staging |
| `npm run generate:plan -- --date YYYY-MM-DD` | Plan DAG et budget, zéro génération IA |
| `npm run generate:edition -- --date YYYY-MM-DD --mode standard` | Exécution protégée ; refuse sans config valide |
| `npm run validate:edition` | Contrats + invariants + rapport |
| `npm run compile:edition` | Projections et index déterministes |
| `npm run build` | Compilation des entrées existantes ; jamais d'IA |
| `npm run search:index` | Pagefind sur dist |
| `npm run media:social` | Cartes statiques sans IA |
| `npm run media:video` | Clip local optionnel |
| `npm run budget:report` | Ledger et estimation restante |
| `npm run test` / `npm run test:e2e` | Tests sans secret ni facturation |
| `npm run evaluate:mock` | Benchmark local |

Le CLI doit retourner un code d'erreur non nul et un message explicite en cas de validation, budget ou configuration invalide. Les commandes locales payantes sont interdites par défaut ; l'environnement de production utilise le workflow dédié. Les chemins et dates fournis en entrée sont validés, jamais interpolés directement dans une commande shell.

## 34.2. GitHub Actions — séparation des permissions

- `ci.yml` : lecture, fixtures, aucune clé, pull requests externes non privilégiées.
- `daily-edition.yml` : branche principale uniquement, mode payé désactivé tant que non autorisé, clé fournie uniquement au job de génération, permissions `contents: write` limitées aux besoins ; budget/ledger et données sous groupe de concurrence commun. Les jobs de build n'ont pas besoin de la clé. Utiliser des actions épinglées à des SHA vérifiés et runners standards compatibles avec les quotas gratuits du projet.
- `deploy.yml` : build depuis une édition validée, `pages: write` et `id-token: write` pour le déploiement, sans clé Gemini. Le workflow quotidien déclenche directement son job de déploiement ou un workflow réutilisable ; ne pas compter sur un push de bot pour déclencher Pages.
- `evaluate.yml` et workflow vidéo : manuels ou opt-in, budget et concurrence communs pour les tâches payantes ; limites runner explicites.

La protection de branche doit permettre les écritures prévues ou utiliser un mécanisme autorisé de PR ; ne pas désactiver globalement les contrôles pour faire passer le bot. Éviter de donner des droits d'écriture aux jobs traitant directement du contenu RSS ou des entrées non fiables. Toute exécution de code produit par le modèle est interdite. Les permissions exactes et noms de branches sont documentés dans un ADR. Le déploiement statique est atomique côté utilisateur : les pages d'une version se référencent entre elles, avec assets adressés par hash.

## 34.3. Scénarios d'acceptation prioritaires (en plus du §26)

| ID | Given / When / Then |
|---|---|
| AC-G01 | Un graphe valide / projection répétée / mêmes états et mêmes hashes sémantiques |
| AC-G02 | Un graphe causal cyclique / validation / publication bloquée avant la rédaction |
| AC-G03 | Une branche alternative / parcours / aucune fuite vers la branche principale |
| AC-G04 | Une cause postérieure à sa conséquence / validation / erreur localisée |
| AC-G05 | Une baseline indisponible / rendu / « donnée indisponible », aucune valeur inventée |
| AC-G06 | Un article / clic sur effet papillon / chemin vers les faits et sources réelles |
| AC-C01 | Cache valide / relance / aucun nouvel appel Gemini pour les tâches inchangées |
| AC-C02 | Un fait corrigé / invalidation / seuls les descendants impactés sont recalculés |
| AC-C03 | Modification CSS / build / zéro appel IA |
| AC-B01 | Crédit inconnu / génération / mode payant refusé |
| AC-B02 | Échec de persistance du ledger / tentative / aucun appel fournisseur |
| AC-B03 | Timeout après envoi / relance / réservation conservée, aucun contournement |
| AC-B04 | Budget presque épuisé / planification / retirer les visuels IA puis passer en Eco, sinon conserver l'ancienne édition |
| AC-B05 | Quota gratuit épuisé / erreur / aucune bascule automatique payante |
| AC-B06 | Nouveau cycle de crédit / ledger / nouvelle période selon l'anniversaire vérifié, historique préservé |
| AC-W01 | URL d'article copiée / navigation directe JS désactivé / titre, texte, fiction et sources lisibles |
| AC-W02 | Site sur sous-chemin Pages / navigation et images / aucun 404 |
| AC-W03 | Mobile et mouvement réduit / changement d'année / expérience utilisable sans animation |
| AC-W04 | Carte de partage exportée / inspection hors contexte / mention fiction et année visibles |
| AC-W05 | Recherche Pagefind / recherche article ancien / résultat avec URL correcte |
| AC-W06 | Choix de réalité local / partage / aucun faux vote global ni donnée personnelle implicite |
| AC-O01 | Échec de génération / utilisateur / dernière édition valide et date explicite |
| AC-O02 | Commit réussi mais déploiement échoué / redéploiement / aucune dépense IA supplémentaire |
| AC-O03 | Analyse de dist et logs / aucun secret ou source non autorisée / validation réussie |
| AC-O04 | Tests fixture complets / CI / aucun appel API réel |

Critères de sortie P0 : tous les AC-G, AC-C, AC-B, AC-O et AC-W applicables au P0 passent ; design validé par le propriétaire ; revue des sources et licences ; au moins trois éditions tests autorisées sans dépassement ; coût et performance mesurés. Les fonctionnalités P1–P3 possèdent leurs propres gates. Les échecs de tests ne sont jamais masqués.

## 34.4. ADR attendus

- ADR-001 : Astro SSG + îlots au lieu d'une SPA globale.
- ADR-002 : graphe JSON et journal événementiel plutôt que BDD/Neo4j.
- ADR-003 : états projetés et compilateur éditorial.
- ADR-004 : modèle économique, routage, modes et conditions de fallback.
- ADR-005 : gestion persistante du budget et cache durable.
- ADR-006 : GitHub Pages et stratégie de rétention.
- ADR-007 : source de données, droits et politique de fiction.
- ADR-008 : stratégie de médias, partage et limites vidéo.
- ADR-009 : modèle d'évaluation et critères de qualité.

---

# 35. Plan de livraison consolidé et brief Antigravity

## 35.1. Ordre impératif

| Lot | Résultat attendu | Dépendances | IA payante |
|---|---|---|---|
| A | Contrats, fixtures de qualité, ADR, design system, pages Astro | aucune | non |
| B | Graph Engine, journal d'événements, règles et compilation | A | non |
| C | News, Time Machine, effet papillon, comparateur, sources, archives, partage | A+B | non |
| D | Budget Guard, cache, reprise, providers Mock et Gemini, sécurité | B | non en tests |
| E | Ingestion et pipeline complet Mock, publication Pages, E2E | A–D | non |
| F | Vérification crédits et tarifs, tests réels autorisés, benchmark, activation cron | E + accord du propriétaire | uniquement enveloppe confirmée |
| G | Explorer avancé, Atlas, recherche, quiz, profils, social cards | B+C | non pour les vues |
| H | TV, monde persistant, comparaisons historiques, options P2/P3 | base stable | opt-in et évalué |

Les phases du §23 restent une liste de capacités à livrer ; ce tableau précise leurs dépendances V2. Ne pas implémenter un globe 3D ou un système multi-agent avant les lots A–F. L'état de l'art signifie qualité, mesure, sobriété, maintenabilité et expérience ; pas accumulation de frameworks.

## 35.2. Prompt de démarrage pour l'agent

> Lis intégralement `docs/PRODUCT_SPEC.md` (version 2.0). Agis comme architecte logiciel, Tech Lead, ingénieur IA et designer éditorial senior. Commence par auditer le repository s'il existe, puis rédige un plan par lots A à H, la matrice des dépendances, les contrats Zod minimaux et les ADR. Ne crée aucun service externe, backend, BDD ou abonnement. Ne fais aucun appel Gemini réel. Commence par une édition Mock complète et particulièrement soignée, avec les deux réalités et les quatre horizons, un graphe causal et les états calculés par le code. Implémente le site Astro statique, puis les fonctions différenciantes et les tests. Valide les contrats et la cohérence avant d'intégrer la génération. Le Budget Guard et la persistance des réservations doivent être testés avant tout appel facturable. Demande une validation explicite uniquement pour les décisions entraînant un paiement, un changement de périmètre majeur ou une action irréversible. À la fin de chaque lot, fournis les fichiers modifiés, les tests réellement exécutés, les résultats, les limites et le prochain lot. Ne prétends jamais qu'une fonctionnalité non implémentée fonctionne.

## 35.3. Définition de terminé

Chaque livraison inclut : code, tests, documentation, fixtures, captures ou preuves de vérification, configuration par défaut sûre, rapport de performance le cas échéant. Les fonctions expérimentales restent désactivées par défaut. Le repository doit être clonable et exécutable sans clé IA. Aucun contenu généré n'est nécessaire pour développer le design. Le propriétaire peut arrêter la génération à tout moment tout en conservant le média accessible.

---

# 36. Décisions provisoires, sources officielles et contrôles avant lancement

Les décisions proposées sans choix explicite final du propriétaire : nom de travail Parallel Times, Astro + React, français, allocation de 5 USD sur le crédit inclus, deux visuels IA par jour, rétention visuelle de 90 jours, cron 05h17 UTC, priorité Atlas 2D avant globe 3D et monde persistant après MVP. Elles sont modifiables via configuration ou ADR. Le zéro surcoût est une exigence de conception ; il n'est pas possible de garantir un solde ou une facture future uniquement par la logique du générateur. L'éligibilité du compte, les autres consommations et les frais réels ne sont pas confirmés. Les exemples de chiffres, événements et contrats sont des fixtures, des hypothèses ou des structures illustratives ; pas des données d'actualité vérifiées ni du code prêt à exécuter.

Références officielles (informations de crédit et GitHub revérifiées le 8 décembre 2026 ; vérifier les autres documentations lors de l'implémentation) :

- [Google Developer Program — Plans et tarifs](https://developers.google.com/program/plans-and-pricing?hl=fr) : crédit mensuel annoncé de 10 USD pour Google AI Pro.
- [Google Developer Program — avantages et crédits](https://developers.google.com/profile/help/benefits) : éligibilité, utilisation Gemini API et période de renouvellement liée à l'activation.
- [Google Developer Program — FAQ](https://developers.google.com/profile/help/faq) : conditions et possibilité de prépaiement selon compte.
- [Gemini API — tarification](https://ai.google.dev/gemini-api/docs/pricing) : prix, modes et frais par modèle ; ne pas figer les tarifs de cette spécification en production.
- [Gemini API — sorties structurées](https://ai.google.dev/gemini-api/docs/structured-output).
- [Gemini API — context caching](https://ai.google.dev/gemini-api/docs/caching).
- [Gemini API — Batch](https://ai.google.dev/gemini-api/docs/batch-api).
- [Google AI Studio — facturation](https://aistudio.google.com/billing).
- [Google Cloud — budgets et alertes](https://cloud.google.com/billing/docs/how-to/budgets).
- [Astro — Islands](https://docs.astro.build/en/concepts/islands/).
- [Astro — GitHub Pages](https://docs.astro.build/en/guides/deploy/github/).
- [Pagefind](https://pagefind.app/).
- [GitHub Pages — limites](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).
- [GitHub Pages — workflows personnalisés](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
- [GitHub Actions — événements planifiés](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows).
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

GitHub Pages possède des limites de taille, de bande passante et d'usage commercial ; les runners et éventuels dépôts privés peuvent avoir des quotas ou coûts différents. Ne pas engager de migration ou de monétisation sans revoir ces conditions. Le cron peut être retardé et un dépôt public inactif peut voir ses workflows planifiés désactivés. Le site doit toujours afficher la date réellement disponible.

**Checklist avant activation réelle :**

- [ ] Nom et identité validés, droits des polices et assets vérifiés.
- [ ] Sources RSS autorisées, fenêtre et politique éditoriale documentées.
- [ ] Crédit développeur lié au projet, période, devise, plan de facturation et solde vérifiés.
- [ ] Aucun prépaiement/recharge ou dépense supplémentaire activé sans accord.
- [ ] Modèles disponibles et prix enregistrés, cache et modes compatibles mesurés.
- [ ] Budget Guard, ledger et verrou validés par tests de panne.
- [ ] Clé restreinte et jamais livrée au navigateur.
- [ ] Fixtures complètes, graphes validés, build statique et liens directs testés.
- [ ] Design desktop/mobile, accessibilité et partage vérifiés.
- [ ] Mode gratuit ou Mock opérationnel et arrêt d'urgence testé.
- [ ] Tests de génération réelle autorisés et coûts réconciliés.
- [ ] Déploiement Pages vérifié, taille et limites surveillées.

**Generate once. Experience infinitely.**
