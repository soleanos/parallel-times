# // PARALLEL TIMES — THE WORLD AHEAD

> Un monde réel. Deux futurs possibles. Quatre horizons futurs. Une nouvelle histoire chaque jour.

**Version 0.2.0 — socle MVP fonctionnel, mode démonstration.** Média de fiction prospective, entièrement statique, sans base de données ni backend de production. Les contenus de démonstration sont fictifs, y compris le Jour 0. Le générateur Gemini réel est fourni mais volontairement désactivé et n'a pas été exécuté contre Google. La spécification produit V2 est incluse intégralement.

![Maquette de référence](reference/Maquette.png)

## Démarrer en deux commandes

Prérequis : Node.js 22+ (Python 3 uniquement pour les flux RSS, les tests RSS et les médias optionnels). Le build natif et la consultation ne requièrent **aucun paquet npm** ni clé API.

```bash
npm run build
npm run dev
```

Ouvrir http://127.0.0.1:4321/ dans un navigateur. `dist/` contient le site déjà compilé dans l'archive : `npm run dev` suffit également. Le serveur local n'est qu'un serveur de fichiers de développement et n'est pas déployé. Ne pas ouvrir directement `dist/index.html` via `file://` : les modules JavaScript peuvent être bloqués par le navigateur. La maquette HTML autonome historique est dans `reference/Prototype.html`.

## Commandes

```bash
npm test                         # tests unitaires et adaptateur simulé
npm run validate                 # valide éditions et images
npm run generate -- 2026-12-09   # produit une nouvelle édition DEMO (sans IA)
npm run build                    # génère HTML, archives, JSON et assets
npm run dev                      # serveur local statique
```

Les dates de démo ne correspondent pas à des faits réels. Une édition déjà présente est réutilisée sans appel. Pour tester une édition live à la même date qu'une fixture, déplacer explicitement la fixture avant de générer ; le pipeline ne remplace jamais silencieusement une édition.

### Médias locaux facultatifs

```bash
python -m pip install Pillow==11.3.0
npm run share    # 8 cartes JPEG par édition, metadata OG des Unes
npm run video    # MP4 vertical 30 secondes, FFmpeg installé et polices DejaVu
```

Sur Windows, exécuter directement `python scripts/share.py` puis `node scripts/link-share.mjs` si `python3` n'est pas disponible. La vidéo repose sur quatre écrans éditoriaux statiques, sans voix ni génération vidéo IA. Ces scripts n'envoient rien sur les réseaux sociaux. Les cartes sont optionnelles et le site fonctionne sans elles.

## Fonctionnalités présentes

- Deux réalités, cinq dates, huit journaux futurs, 48 articles futurs et six articles Jour 0 dans la fixture.
- Interface éditoriale fidèle à la référence, responsive, thème sombre, ticker contrôlable, modales et pages permanentes.
- Comparateur de réalités, graphe causal parcourable, projections d'indicateurs par replay déterministe, atlas schématique.
- Bourse, météo et publicité fictives ; profil de vie local, choix local, quiz, favoris et recherche dans l'édition.
- Archives statiques, liens vers sources existantes en mode live, métadonnées, cartes et vidéo facultatives.
- Ingestion RSS, validation structurelle, requêtes Gemini JSON, sous-graphes de contexte, cache SHA-256, garde-fou budgétaire durable, génération d'images optionnelle.
- CI et workflow GitHub Pages quotidien, sans serveur ni appel IA par visiteur.

Voir [l'état précis d'implémentation](docs/IMPLEMENTATION_STATUS.md) : les ambitions de la spec ne sont pas toutes livrées comme des fonctionnalités validées en production.

## Déployer sur GitHub Pages (sans IA dans un premier temps)

1. Créer un dépôt personnel GitHub, idéalement public si tu acceptes que son code, ses données et son registre d'usage soient publics. Copier les fichiers de ce ZIP, **hors `dist/`**, dans le dépôt. Conserver `.github/`, `.gitignore`, `.env.example`.
2. Initialiser Git si besoin, puis pousser sur `main` :
   ```bash
   git init
   git add .
   git commit -m "Initial Parallel Times"
   git branch -M main
   git remote add origin https://github.com/VOTRE_COMPTE/parallel-times.git
   git push -u origin main
   ```
3. GitHub → Settings → Pages → Build and deployment → Source : **GitHub Actions**.
4. Settings → Secrets and variables → Actions → Variables : `SITE_URL=https://VOTRE_COMPTE.github.io/parallel-times` (adapter si domaine personnalisé). Ce réglage donne des URL absolues pour le partage, RSS et sitemap.
5. Lancer le workflow **Publish Parallel Times** avec `generate=false`. Aucune dépense Gemini. L'édition de démonstration est publiée.

Un workflow unique sérialise les commits et le déploiement. La génération n'est pas activée sans configuration. Les permissions `contents: write` doivent être compatibles avec la protection de `main`. Les workflows n'ont pas été exécutés sur ton compte ; il faut valider ce premier déploiement. GitHub Pages comporte des limites de taille, de bande passante et d'usage commercial. Pas de garantie de publication à heure fixe.

## Activer Gemini (uniquement après la validation du site)

Lire [COST_MANAGEMENT.md](docs/COST_MANAGEMENT.md) et [OPERATIONS.md](docs/OPERATIONS.md). En particulier : Google AI Pro et l'API sont des mécanismes de facturation distincts ; les crédits ne sont pas un plafond garanti. **Ne pas utiliser une clé liée à un projet payant en mode gratuit.**

- Ajouter `GEMINI_API_KEY` dans **Secrets**, jamais dans les Variables ni les fichiers du site.
- Configurer les variables `GEMINI_TEXT_MODEL`, `ENABLE_DAILY_GENERATION=true`, `BILLING_MODE=free`, `FREE_PROJECT_CONFIRMED=true` uniquement si le projet est réellement gratuit, sans facturation payante. Vérifier ses quotas et les modèles disponibles. Les identifiants de modèles ne sont pas présumés.
- Approuver explicitement au moins deux éditeurs dans `config/sources.json` après vérification des flux, conditions et URLs. Le collecteur exige cinq dépêches récentes, deux éditeurs au minimum et HTTPS. Les entrées candidates sont désactivées par défaut.
- Lancer manuellement `Publish Parallel Times` avec `generate=true`. Le scheduler `17 5 * * *` UTC suit ensuite la configuration. En cas d'erreur, l'ancien site reste disponible.

Le mode crédits nécessite une confirmation du solde datée du jour UTC et des tarifs applicables. Aucune automatisation payante sans confirmation ; ne pas compter sur les alertes Google comme un arrêt de facturation. Une mise à jour manuelle de la confirmation est nécessaire tant qu'une vérification de solde fiable n'est pas intégrée. Le code est conservateur, pas une garantie de zéro euro facturé.

## Architecture

```mermaid
flowchart LR
  RSS[RSS approuvés] --> F[Extraction des faits]
  F --> G[World Graph]
  G --> P[Replay des deltas et sous-graphes]
  P --> E[8 éditions futures]
  E --> V[Contrôles structurels]
  V --> JSON[Édition JSON]
  JSON --> SSG[Compilation HTML statique]
  SSG --> Pages[GitHub Pages]
  Budget[Budget Guard + cache] -.-> F
  Budget -.-> G
  Budget -.-> E
```

`shared/model.mjs` est le cœur de validation et de projection. `generator/` concentre tout ce qui peut consommer des ressources IA ; il n'est pas publié. `public/editions/` constitue le stockage. `scripts/build.mjs` génère des pages HTML individuelles (sans hash obligatoire pour les articles). Le navigateur ne contient ni clé ni client Gemini. `src/shell.html`, `public/assets/site.css` et `app.mjs` reprennent l'identité visuelle validée.

### Choix de compilation

La spec vise Astro + React + TypeScript + Zod. Le registre npm était inaccessible dans l'environnement de création ; le chemin de référence testé utilise un SSG Node.js natif, des modules JavaScript et des validateurs locaux. Un adaptateur Astro optionnel et les types TypeScript sont inclus, mais la migration en véritables composants/îlots et le build Astro n'ont pas été testés. Pour expérimenter l'adaptateur : `npm install` puis `npm run build:astro` (nécessite l'accès npm). Ne pas substituer `dist-astro/` à `dist/` en production avant validation.

## Documentation

- [PRODUCT_SPEC.md](docs/PRODUCT_SPEC.md) — **spécification V2 intégrale**, source de vérité de la vision.
- [PRODUCT_SPEC_V1.md](docs/PRODUCT_SPEC_V1.md) — historique.
- [IMPLEMENTATION_STATUS.md](docs/IMPLEMENTATION_STATUS.md) — livré, testé, restant.
- [COST_MANAGEMENT.md](docs/COST_MANAGEMENT.md) — zéro surcoût visé, règles strictes.
- [OPERATIONS.md](docs/OPERATIONS.md) — exploitation et incidents.
- [ARCHITECTURE.md](docs/ARCHITECTURE.md) — contrats, choix, sécurité.
- [AGENTS.md](AGENTS.md) — règles destinées à Antigravity et aux autres agents.

Le site ne prétend pas prédire le futur. Aucun vote communautaire ni indicateur réel ne doit être fabriqué. Avant ouverture au public, vérifier la politique de sources, les droits des médias, les mentions légales et les conditions de l'hébergeur.
