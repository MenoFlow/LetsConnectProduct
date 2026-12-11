# Améliorations Desktop — lot actuel

- [x] Harmoniser la largeur des espaces et ajouter une navigation latérale repliable.
- [x] Organiser les filtres du catalogue dans une colonne desktop et ajouter le tri avant pagination.
- [x] Renforcer la lisibilité des tableaux et indicateurs sans modifier les règles métier.
- [x] Exécuter les tests et contrôler le rendu disponible : 77 tests passent ; contrôles navigateur sur données de test pour les trois rôles et catalogue à 1280, 1440, 1920 et 390 px. Les appels serveur réels ne sont pas vérifiés dans ce lot.

## Lot terminé — étapes 3, 4 et 5

- [x] Ajouter le tri par colonne, l’alignement numérique et l’export CSV aux quatre gestions admin, avec les confirmations et permissions conservées.
- [x] Ajouter un panneau de contexte rétractable à la messagerie et limiter la largeur des bulles.
- [x] Ajouter le raccourci / aux recherches et des tendances KPI calculées sur des périodes comparables.
- [x] Exécuter les tests et contrôler les écrans desktop et mobile sur données de test : 84 tests ; exports complets des 14 utilisateurs, 9 entreprises, 26 produits et 7 catégories ; affichage validé à 1440 px et messagerie à 390 px.

Les changements restent exclusivement dans fullstack ; les services serveur et la prévisualisation principale ne sont pas modifiés.

## Lot en cours — seed de démonstration complet

- [ ] Enrichir les comptes, entreprises, produits et relations pour couvrir tous les rôles et statuts.
- [ ] Ajouter paniers, favoris, conversations, messages, activité et journaux d’audit cohérents.
- [ ] Rendre le chargement validé, transactionnel et réellement idempotent, dates incluses.
- [ ] Documenter les volumes et comptes, puis vérifier deux exécutions sur une base PostgreSQL jetable.
