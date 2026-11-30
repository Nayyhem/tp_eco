# Rapport d'écoconception

**Date :** 30 novembre 2026  
**Périmètre :** page d'accueil du portfolio, export statique servi en local  
**Méthode :** mesures Lighthouse 12.8.2 + calcul avec la bibliothèque `ecoindex@1.0.7` (implémentation JS de la méthode GreenIT.fr / EcoIndex)

## Score EcoIndex calculé

| Indicateur                 | Valeur                                                                        |
| -------------------------- | ----------------------------------------------------------------------------- |
| Éléments DOM               | 204 lors du calcul EcoIndex (environ 247 balises dans la version actuelle)    |
| Requêtes HTTP              | 3                                                                             |
| Données transférées        | 16,49 Ko (16 884 octets) lors du calcul ; 16,6 Ko (16 616 octets) aujourd'hui |
| **EcoIndex**               | **88,26 / 100 — note A** (calcul initial, non recalculé depuis)               |
| Émissions estimées         | 1,23 g eq. CO₂ par page vue (calcul initial)                                  |
| Consommation d'eau estimée | 1,85 cl d'eau bleue par page vue (calcul initial)                             |

Ces valeurs ont été **calculées localement** à partir des trois paramètres mesurés par Lighthouse, en utilisant `computeEcoIndex`, `getEcoIndexGrade`, `computeGreenhouseGasesEmissionfromEcoIndex` et `computeWaterConsumptionfromEcoIndex` de `ecoindex@1.0.7`. La méthode pondère le DOM (3), les requêtes (2) et le poids transféré (1) via des quantiles issus de HTTP Archive. Le score date de la version initiale : après le remplacement du contenu fictif par le CV réel, le nombre d'éléments a augmenté et le score doit être recalculé sur l'URL publiée ; aucun nouveau chiffre n'est avancé ici.

> Source de la méthode : [EcoIndex.fr — comment ça marche](https://www.ecoindex.fr/comment-ca-marche/) (CC BY-NC-ND). Il s'agit d'un ordre de grandeur, pas d'une ACV complète. Le service en ligne ecoindex.fr et l'extension GreenIT Analysis n'ont pas été utilisés ici : aucun score issu de ces outils n'est donc rapporté.

## Décisions de conception et leur justification

| Décision                                                        | Impact évité                                                                                  |
| --------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Une seule page HTML avec ancres natives                         | 7 navigations et 7 documents HTML évités                                                      |
| `output: 'export'`, aucun serveur Node, aucune base de données  | CPU/RAM serveur et infrastructure inutiles supprimés                                          |
| Aucun `"use client"`, nettoyage des scripts d'hydratation       | ~175 Ko de JS compressé et son exécution supprimés                                            |
| CSS natif global, pas de Tailwind ni de framework UI            | aucun CSS inutilisé, aucune étape de compilation de styles supplémentaire                     |
| Polices système                                                 | aucune requête de police, aucun fichier WOFF2                                                 |
| Aucune image par défaut                                         | aucun octet d'image, aucun décodage ; emplacement prévu si une photo est fournie              |
| SVG de favicon de 259 octets                                    | pas de PNG multiples ni d'ICO lourd                                                           |
| Thème sombre piloté uniquement par `prefers-color-scheme`       | aucun script de bascule, aucun stockage local                                                 |
| Aucune animation, aucun carrousel, aucune parallaxe             | aucun travail de composition GPU continu ; `prefers-reduced-motion` respecté par construction |
| JSON-LD inline                                                  | aucune requête supplémentaire pour les données structurées                                    |
| Aucun script analytique, aucune police externe, aucun CDN tiers | aucune requête tierce, aucun traceur                                                          |
| PDF chargé uniquement au clic                                   | 42 Ko non transférés lors d'une visite normale                                                |

## Mesures de cadrage

| Objectif           | Cible              | Mesure                                |
| ------------------ | ------------------ | ------------------------------------- |
| Poids initial      | < 500 Ko           | 16,6 Ko bruts / ~5 Ko gzip ✅         |
| JavaScript initial | < 30 Ko compressés | 0 Ko ✅                               |
| Requêtes HTTP      | réduites           | 3 ✅                                  |
| LCP                | ≤ 2,5 s            | 0,9 s (audit initial) ✅              |
| CLS                | ≤ 0,1              | 0 (audit initial) ✅                  |
| INP                | ≤ 200 ms           | non mesuré (voir rapport performance) |

Le rapport complet est dans `docs/audit-performance.md`.

## Compromis assumés

- **En-tête collant** : position `sticky` sans `backdrop-filter` ; coût de peinture minime, gain de navigation réel.
- **JSON-LD inline** : choix délibéré pour éviter une requête ; la CSP doit utiliser un hash, à recalculer à chaque build (voir `docs/deployment.md`).
- **PDF de 42 Ko** : taille liée à la police embarquée pour garantir un PDF étiqueté PDF/UA-1 ; il n'est demandé que sur action explicite.
- **Aucune photo embarquée** : le monogramme CSS occupe l'emplacement. Si une photo est ajoutée, privilégier WebP/AVIF avec dimensions explicites et `fetchPriority="high"`.
- **Contenu plus long** : le CV réel ajoute des sections et des éléments DOM par rapport à la version auditionnée ; l'impact reste marginal (quelques kilo-octets de HTML), mais l'EcoIndex doit être recalculé sur la version publiée.
- **Aucune mesure CPU/RAM directe** : les outils utilisés ne permettent pas une mesure fiable de la consommation énergétique d'un terminal. Les affirmations se limitent aux proxies mesurables (JS, requêtes, poids, TBT).

## Pistes si le site évolue

1. Ajouter une interaction ? Isoler un composant client minimal et mesurer son coût avant de l'accepter.
2. Ajouter une image ? La convertir en AVIF/WebP, la dimensionner, la compresser, puis relancer Lighthouse et EcoIndex.
3. Ajouter un outil de mesure d'audience ? Préférer des agrégats côté serveur ou un hébergeur fournissant des statistiques sans script navigateur.
4. Déplacer le site derrière un CDN avec Brotli et cache immuable, puis revérifier les scores sur l'URL publique.

## Check-list vérifiée

- [x] Compilation, lint, typage et formatage sans erreur
- [x] Toutes les pages/ressources exportées testées (HTML, 404, robots, sitemap, PDF, favicon)
- [x] Responsive testé à 390 / 768 / 1440 px
- [x] Navigation clavier et skip-link testés
- [x] Contrastés mesurés en thèmes clair et sombre
- [x] Liens internes et attributs `rel` des liens externes vérifiés
- [x] Poids, requêtes et JavaScript mesurés
- [x] Lighthouse exécuté et résultats consignés (version initiale)
- [x] EcoIndex calculé à partir de mesures réelles (version initiale)
- [x] Test du build avec `NEXT_PUBLIC_BASE_PATH` (GitHub Pages en sous-chemin)
- [ ] GreenIT Analysis / WebPageTest : non exécutés dans cet environnement
- [ ] Lighthouse et EcoIndex à relancer sur l'URL publique après déploiement
