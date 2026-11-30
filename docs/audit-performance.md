# Rapport d'audit des performances

**Date :** 30 novembre 2026  
**Cible :** `http://localhost:4173/` (export statique servi par `python3 -m http.server`, sans compression ni CDN)  
**Outil :** Lighthouse 12.8.2, Chromium Headless 145 (émulation mobile par défaut)  
**Build :** Next.js 16.4.6 / React 19.3.1, `pnpm build` avec nettoyage post-export

> Les scores Lighthouse et les métriques de terrain ci-dessous ont été mesurés sur la version initiale de la page (même architecture, contenu de démonstration). Le contenu a ensuite été remplacé par le CV réel ; la structure, les ressources et le nombre de requêtes sont inchangés, mais les scores doivent être revalidés sur l’URL publique. Les poids et le nombre d’éléments indiqués dans la section « Poids et requêtes » ont été recalculés après cette mise à jour.

## Lighthouse (mesure initiale)

| Catégorie      | Score         |
| -------------- | ------------- |
| Performance    | **100 / 100** |
| Accessibilité  | **100 / 100** |
| Best Practices | **100 / 100** |
| SEO            | **100 / 100** |

| Métrique                 | Valeur mesurée                               | Objectif    |
| ------------------------ | -------------------------------------------- | ----------- |
| First Contentful Paint   | 0,8 s                                        | —           |
| Largest Contentful Paint | 0,9 s                                        | ≤ 2,5 s ✅  |
| Total Blocking Time      | 0 ms (40 ms lors d'une exécution précédente) | —           |
| Cumulative Layout Shift  | 0                                            | ≤ 0,1 ✅    |
| Speed Index              | 0,8 s                                        | —           |
| Requêtes réseau          | 3 (HTML, CSS, favicon)                       | réduites ✅ |
| Poids total transféré    | 16 884 octets (~16 KiB)                      | < 500 Ko ✅ |
| Éléments DOM             | 204                                          | —           |

### Core Web Vitals

- **LCP : 0,9 s** et **CLS : 0** mesurés en laboratoire.
- **INP : non mesuré.** Lighthouse 12 ne fournit pas cette métrique en audit de laboratoire et aucun trafic réel n'est disponible. Le site ne charge aucun JavaScript applicatif, ce qui supprime la cause habituelle d'INP élevé ; une mesure de terrain reste nécessaire pour le confirmer.

## Poids et requêtes du chargement initial (version actuelle)

| Ressource                     | Taille brute | Gzip      |
| ----------------------------- | ------------ | --------- |
| `index.html` (JSON-LD inclus) | 11 908 B     | 3 292 B   |
| CSS global                    | 4 449 B      | 1 601 B   |
| `favicon.svg`                 | 259 B        | —         |
| **JavaScript initial**        | **0 B**      | **0 B**   |
| **Total initial (brut)**      | **16 616 B** | **~5 Ko** |

Le PDF du CV (`42 152 B`) n'est chargé que lors d'un clic sur un lien de téléchargement. Aucune police, image, vidéo, script tiers ou requête API n'est chargée. Le HTML contient environ 247 balises d'ouverture (comptage brut, méthode différente du compteur DOM de Lighthouse).

### Effet du nettoyage post-export

Avant `scripts/prune-static-runtime.mjs`, Next.js 16 générait des scripts d'hydratation et des charges RSC pour un total d'environ 175 Ko compressés. Le nettoyage retire 70 balises `<script>`/préchargements sur 4 fichiers HTML et 17 fichiers JS/RSC inutiles. Le site fonctionne uniquement avec HTML, CSS et des ancres natives : cette suppression n'a aucune conséquence fonctionnelle (vérifié dans le navigateur).

## Contrastes (WCAG 2.2 AA)

Calculés à partir des tokens CSS de la palette inspirée de GitHub Primer, avec la formule de contraste WCAG :

| Paire                      | Clair   | Sombre  |
| -------------------------- | ------- | ------- |
| Texte / fond               | 15,80:1 | 16,02:1 |
| Texte atténué / fond       | 6,11:1  | 6,50:1  |
| Accent / fond              | 5,19:1  | 6,11:1  |
| Accent / surface           | 4,88:1  | 5,58:1  |
| Texte bouton / fond accent | 4,52:1  | 4,63:1  |
| Focus / fond               | 5,19:1  | 6,11:1  |
| Navigation / barre         | 9,49:1  | 5,94:1  |
| Focus / barre              | 14,65:1 | 17,30:1 |

Minimum relevé : 4,52:1 (texte blanc sur le bouton vert), au-dessus du seuil AA de 4,5:1. Les autres paires dépassent 4,88:1.

## Tests navigateur complémentaires

Effectués avec Playwright/Chromium sur l'export statique (version initiale, structure identique) :

- **Structure :** 1 `<header>`, 2 `<nav>`, 1 `<main>`, 1 `<footer>`, 1 seul `h1`, hiérarchie `h1 → h2 → h3 → h4` cohérente, 7 sections identifiées.
- **Clavier :** le premier `Tab` atteint le skip-link « Aller au contenu principal » ; `Entrée` déplace le focus sur `<main>` ; les ancres de navigation changent le hash (ex. `#contact`).
- **Liens :** 23 liens dans la version actuelle, dont 8 liens externes (tous avec `rel="noopener noreferrer"`) et 8 ancres internes, résolues vers des `id` existants.
- **Responsive :** aucun débordement horizontal à 390, 768 et 1440 px (`scrollWidth === innerWidth`).
- **Erreurs console :** aucune.
- **Scripts :** une seule balise `<script>`, de type `application/ld+json` (données structurées, non exécutées).

## Reproduire l'audit

```bash
pnpm install --frozen-lockfile
pnpm build
python3 -m http.server 4173 --directory out &
CHROME_PATH=/chemin/vers/chrome npx --yes lighthouse@12 http://localhost:4173/ \
  --chrome-flags="--headless=new --no-sandbox --disable-dev-shm-usage" \
  --only-categories=performance,accessibility,best-practices,seo \
  --output=json --output-path=/tmp/lighthouse.json --quiet
```

Les scores dépendent de la machine, du navigateur et des conditions réseau : les reproduire sur l'URL publique avant toute communication officielle.

## Limites connues

- Audit réalisé en local, sans CDN ni compression serveur : les chiffres de transfert sont ceux d'un serveur simple.
- Lighthouse mobile par défaut ; un audit desktop peut donner des valeurs légèrement différentes.
- Aucun audit GreenIT Analysis (extension navigateur) ni WebPageTest n'a été exécuté dans cet environnement ; aucun résultat n'est rapporté pour ces outils.
- Aucune mesure CPU/RAM directe : les affirmations se limitent aux proxies mesurables (JS, requêtes, poids, TBT).
