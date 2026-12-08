# Architecture — implémentation 0.2.0

La spec V2 décrit la cible ; ce document décrit le code livré.

## Contrat et déterminisme

`shared/contracts.ts` décrit les structures. `shared/model.mjs` valide, impose les horizons et réalités, l'intégrité des références, la chronologie stricte (DAG causal), la séparation des branches et les bornes d'indicateurs. Le graphe possède un état initial partagé et des nœuds de transformation à deltas. `project()` rejoue ces deltas. `ancestors()` extrait les causes pour le contexte de rédaction. Les articles référencent des identifiants de sources et de nœuds. Les dates sont calculées depuis la date d'édition avec traitement des années bissextiles.

Le générateur effectue les requêtes Gemini depuis Node, jamais depuis le frontend. L'interface REST `generateContent` demande une sortie JSON structurée ; des contrôles métier locaux s'appliquent ensuite. Les journaux, archives, article et graphe sont compilés depuis la même édition JSON. Les textes HTML sont échappés ; URLs HTTPS et chemins d'images autorisés sont validés. Les entrées RSS sont bornées et les DTD/entités XML externes interdites. Aucun secret n'entre dans les prompts, données statiques, fichiers cache ou logs.

## ADR 001 — SSG natif de référence

Décision : compiler avec Node 22 et les modules natifs dans le livrable, sans installation npm. Motif : le registre npm est inaccessible, mais l'architecture statique et les URL partageables peuvent être validées de manière reproductible. Coût : composants Astro/React et Zod non migrés ; l'adaptateur Astro reste expérimental. Pas de serveur de production. Revenir à la cible Astro si cela apporte une valeur réelle, après vérification du build et des dépendances.

## ADR 002 — budget fail-closed

Aucun mode de facturation présumé. En mode crédit, les réservations sont persistées dans Git avant les requêtes. Les limites internes ne valent pas preuve de la facture Google ; la vérification manuelle et un projet sans facturation restent nécessaires pour zéro surcoût. Aucun fallback vers un modèle payant.

## ADR 003 — prototype et production séparés

La fixture du 8 décembre 2026 est explicitement fictive. Les pages de démo sont non indexables ; les articles futurs ont la mention fiction et `noindex,follow` par défaut, par prudence. Les contenus factuels de mode live affichent les sources, mais ne sont pas une vérification indépendante des faits. Les graphiques de simulation ne sont pas des mesures scientifiques.
