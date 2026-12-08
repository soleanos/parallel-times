# Exploitation

## Publication

Workflow `Publish Parallel Times` : push main, cron UTC quotidien, ou lancement manuel. Sans `ENABLE_DAILY_GENERATION=true`, il déploie les fichiers disponibles sans appeler Gemini. Avec `generate=true`, le workflow collecte, génère, valide, compile, commit puis déploie. Le token du workflow n'a pas besoin de déclencher un second workflow. Les écritures et les déploiements sont sérialisés. Vérifier les règles de protection de branche et les permissions Actions.

## Sources

Les trois entrées candidates de `config/sources.json` sont inactives. Vérifier URL, dates, redirections, licence/conditions et droits de réutilisation, puis passer `approved` à true. Le collecteur refuse les redirections et ne contourne pas les paywalls ; les URLs RSS doivent être des hôtes publics de confiance définis dans la config. Éviter les sources dont le RSS ne donne pas suffisamment de contexte. Les résumés factuels générés sont des synthèses non vérifiées indépendamment ; contrôle éditorial recommandé avant activation publique.

## Échec

En cas d'erreur de quota, budget, validation, RSS ou build, la publication précédente reste visible. Consulter le log GitHub Actions. Ne pas supprimer le registre `ops/budget.json`. Les fichiers `.cache` contiennent les résultats intermédiaires, pas de clés. Les clés des caches comprennent la configuration et le contenu du prompt ; si une source change, le cache n'est pas réutilisé. Un échec pendant la génération peut entraîner une perte du cache non sauvegardé, mais les réservations Git persistent. Redéployer avec `generate=false` après un commit réussi. Pour suspendre, `ENABLE_DAILY_GENERATION=false` et désactiver le workflow planifié si besoin.

## Corrections et rétention

Une édition présente n'est jamais écrasée par le générateur. Procédure de correction provisoire : ouvrir un PR, modifier explicitement les données en conservant la date, exécuter les validations, documenter la correction dans le commit. Le mécanisme de révisions éditoriales et la politique de purge/migration des anciennes images restent à développer. Surveiller la croissance de l'historique Git et les limites Pages.

## Tests navigateur

Installer Playwright Python et Chromium (adapter `executable_path` dans `tests/browser.py` à ton OS), puis `npm run build` et `python tests/browser.py`. Le test ouvre un serveur local temporaire sur 4382. Les tests hors réseau sont dans `tests/browser-inline.py`. Les captures de référence sont des preuves de test du DOM isolé, pas d'un site effectivement déployé.
