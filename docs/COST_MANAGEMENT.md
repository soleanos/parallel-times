# Subscription-First : aucun surcoût visé

**Par défaut, tous les appels sont désactivés.** Une édition mock et le build n'appellent aucun fournisseur. La clé Gemini doit rester exclusivement dans un secret GitHub.

## Modes

- `disabled` : aucun appel ; site déjà compilable.
- `free` : l'opérateur confirme un projet API réellement gratuit, sans facturation attachée (`FREE_PROJECT_CONFIRMED=true`). Jusqu'à 13 tentatives de texte par jour, zéro image payante. Le logiciel ne peut pas vérifier à lui seul l'état de facturation Google. Ne pas déclarer gratuit un projet facturé.
- `credits` : le crédit doit être confirmé par l'opérateur. `CREDIT_PERIOD_START`, `CREDIT_PERIOD_END` (date de fin exclusive), `CREDIT_CONFIRMED_AT` (date UTC courante), `CONFIRMED_AVAILABLE_USD` (fonds réellement réservés), les prix `TEXT_INPUT_USD_PER_MTOK`, `TEXT_OUTPUT_USD_PER_MTOK`, `IMAGE_MAX_USD` et les modèles sont obligatoires pour les appels concernés. `DURABLE_GIT_LEDGER=true` impose le commit + push d'une réservation avant chaque appel. Les plafonds codés sont 5 USD sur la période et 0,16 USD/jour. Jusqu'à deux images si autorisées (`MAX_DAILY_IMAGES`, 0 par défaut). Le solde saisi doit représenter le budget total réservé sur la période, pas un montant ajouté à chaque jour.

L'abonnement Google AI Pro ne signifie pas API illimitée. Les éventuels crédits doivent être activés, associés au projet et éligibles à l'API ; les dates de renouvellement sont à vérifier dans le compte. Le crédit peut être partagé avec d'autres applications. Le registre estime de façon conservatrice (octets UTF-8 comme approximation haute des tokens d'entrée, maximum de sortie, marge de 25 %) mais ne connaît pas la facture exacte ni les tokens de raisonnement et éventuels frais additionnels. Les réservations ne sont pas libérées automatiquement. Les images peuvent avoir un coût variable. Pour garantir opérationnellement l'absence de dépense supplémentaire, utiliser un projet gratuit non facturé et arrêter les appels avant tout changement. Ne jamais activer une recharge automatique ou un mode payant sans autorisation.

Les alertes de budget Google ne constituent pas une limite ferme. Voir https://ai.google.dev/gemini-api/docs/pricing et https://cloud.google.com/billing/docs/how-to/budgets. Les tarifs et IDs modèles doivent être confirmés avant utilisation.

## Flux normal

Deux appels (faits, graphe) puis huit appels de rédaction. Le moteur calcule états, graphes, comparaisons et pages sans IA. Chaque résultat JSON est mis en cache par empreinte exacte du modèle, du prompt, de la configuration et du schéma. Les réservations sont durables en CI avant le réseau. Les erreurs ne déclenchent pas de retry payant automatique. Si plafond atteint, échec sans nouvelle publication ; les images optionnelles peuvent manquer et utiliser un asset existant. En mode crédit, une nouvelle confirmation quotidienne est requise ; l'autonomie payante n'est pas activée par défaut. Flex et Batch restent des pistes à mesurer séparément, sans promesse de remise.
