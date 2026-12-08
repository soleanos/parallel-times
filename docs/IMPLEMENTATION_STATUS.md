# État d'implémentation — 0.2.0

Ce livrable est un socle MVP exploitable en mode démonstration, pas l'intégralité des 37 chapitres terminée et vérifiée en production. La spec V2 reste intacte dans `PRODUCT_SPEC.md`.

| Domaine | État |
|---|---|
| UI média, responsive, thème, ticker, timeline, uchronie | Implémenté, interactions testées en Chromium hors réseau |
| Comparateur, graphe causal, données, quiz, vie future, favoris/recherche | Implémenté, testé en DOM isolé |
| Archives, 54 pages statiques, HTML de partage, RSS/sitemap avec SITE_URL | Implémenté, build local validé |
| Atlas | Carte SVG schématique de quatre villes, pas de frontières prospectives, pas de globe 3D |
| Graphe typé et deltas d'état | Implémenté, validation et replay testés |
| Sous-graphe de contexte, cache SHA-256 | Implémenté ; cache testé avec requêtes simulées |
| Génération quotidienne RSS → Gemini → édition | Implémenté et validé en direct pour le 2026-12-08 (5 flux RSS approuvés, 6 appels groupés sur `gemini-3.1-flash-lite`) |
| Budget Guard | Tests locaux + registre `ops/budget.json` ; mode `free` vérifié ; mode `credits` à confirmer manuellement avant activation |
| Génération image | Adaptateur REST optionnel fourni (`MAX_DAILY_IMAGES=0` par défaut pour rester économe) ; assets WebP éditoriaux réutilisés |
| CI/CD | Workflows configurés avec `SITE_URL` auto-dérivé ; GitHub Pages activé en mode workflow |
| Cartes sociales | 8 cartes JPEG de démonstration produites sans IA ; script facultatif |
| Vidéo | Script optionnel FFmpeg/Pillow fourni ; vérifier localement dépendances et rendu |
| Astro / React / Zod | SSG Node natif choisi pour build hors réseau ; adaptateur Astro expérimental, types TS, contrôles locaux. Migration réelle à réaliser |
| Évaluation IA | Tests déterministes, pas de benchmark comparatif de modèles ni validation journalistique indépendante |
| Incremental Generation | Cache de tâches identiques et sous-graphes ; pas encore de simulation persistante multi-journées ni patchs automatiques de contenu |
| Flex/Batch/explicit context caching | Non activés : disponibilité et configuration fournisseur à vérifier |
| Recherche | Recherche locale dans une édition, pas Pagefind multi-archives |
| Viralisation | Liens, métadonnées, cartes ; aucune publication sociale automatique ni métrique fictive |
| Performance et WCAG | Design responsive et contrôles de base ; Lighthouse, axe, WCAG AA complet non validés |

## Vérifications réellement effectuées

- `npm run validate`, `npm run build`, `npm test`.
- `npm run share` : cartes générées.
- `python tests/browser-inline.py` : UI, horizon, réalité, lecture, favoris, comparaison, graphe, recherche, atlas, archives, profil, quiz et absence de débordement à 390 px ; code UI injecté dans un document isolé, sans réseau. Les captures sont dans `reference/`.
- La navigation Chromium directe vers le serveur HTTP et les fichiers locaux est bloquée par la politique de l'environnement (`ERR_BLOCKED_BY_ADMINISTRATOR`). Le test HTTP `tests/browser.py` reste à relancer sur une machine autorisée. Les liens/pages sont générés et peuvent être contrôlés localement.
- Registre npm inaccessible (`EAI_AGAIN`). Aucun build Astro ni installation npm prétendu réussi.
- Aucun appel payant, aucune clé réelle, aucun push GitHub ni déploiement effectué.

## Suite recommandée

1. Déployer l'édition de démo et exécuter les tests HTTP sur ta machine.
2. Décider si le SSG natif suffit ou terminer la migration Astro + composants React, verrouiller les dépendances.
3. Vérifier les flux et leurs conditions ; choisir un projet Google strictement gratuit ou un crédit réellement réservé. Lancer un test live limité avec le compte réel et contrôler la qualité, les coûts et les tokens.
4. Ajouter un corpus d'évaluation, les contrôles sémantiques et de sécurité éditoriale, la politique de corrections et rétention des archives.
5. Implémenter les fonctionnalités avancées de la spec (simulation persistante, Pagefind, globe, animation, benchmark et optimisation fournisseurs) après mesure réelle de la valeur.
