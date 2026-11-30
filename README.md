# CV en ligne écoresponsable — Quentin Baillet

Site de CV en une seule page, construit avec Next.js (App Router), React et TypeScript strict. Le contenu est issu du CV de Quentin Baillet : BUT Informatique à l’IUT de Lens, stage chez Worldline, projets personnels et projets d’IUT. Le PDF téléchargeable (`public/documents/cv-quentin-baillet.pdf`) est généré depuis `docs/cv-quentin-baillet.typ`.

Le dossier `../nextjs-dashboard/` contient le projet du tutoriel Next.js (Tailwind, PostgreSQL, next-auth) et reste intact : son architecture est incompatible avec un CV statique et sobre.

## Architecture

- **Une seule page HTML pré-rendue** (`src/app/page.tsx`) avec sept sections anchorées : accueil, à propos, compétences, expériences, formation, projets, contact.
- **Exclusivement des React Server Components** : aucun `"use client"`, aucun état global, aucune bibliothèque d’UI, d’icônes ou d’animation.
- **`output: 'export'`** : `next build` produit des fichiers statiques dans `out/`, sans serveur Node.js ni base de données. `NEXT_PUBLIC_BASE_PATH` permet une publication sous un sous-chemin (GitHub Pages).
- **Étape de nettoyage post-export** (`scripts/prune-static-runtime.mjs`) : Next.js injecte ~175 Ko de JavaScript compressé même sans composant client. Le script retire les scripts d’hydratation et les charges RSC inutiles, tout en conservant le JSON-LD : **0 Ko de JavaScript côté navigateur**.
- **CSS natif global** (`src/app/globals.css`) : palette inspirée de GitHub Primer (bleu des liens, vert des boutons, barre d'en-tête sombre, surfaces gris clair), polices système, thème clair par défaut, thème sombre via `prefers-color-scheme`, `:focus-visible`, skip-link et `prefers-reduced-motion`.
- **Données centralisées** dans `src/data/`, typées dans `src/types/index.ts`.
- **SEO** : Metadata API, Open Graph, canonical, favicon SVG, JSON-LD `Person`, `sitemap.xml` et `robots.txt` générés à l’export.

## Commandes

```bash
pnpm install --frozen-lockfile
pnpm dev            # serveur de développement
pnpm lint           # Oxlint
pnpm typecheck      # TypeScript strict
pnpm format         # Prettier
pnpm format:check   # vérification du formatage
pnpm build          # lint + typecheck + next build + nettoyage statique
pnpm preview        # servir out/ sur http://localhost:3000
```

`pnpm build` échoue en cas d’erreur de lint, de typage ou de compilation. Dépendances : `next`, `react`, `react-dom`, `typescript`, `@types/*`, `oxlint`, `prettier` uniquement. Aucune bibliothèque n’est chargée par le navigateur.

## Personnaliser le contenu

1. Modifier les fichiers de `src/data/` (profil, formation, expérience, projets, compétences). Les types sont dans `src/types/index.ts`.
2. Photo facultative : décommenter `portrait` dans `src/data/profile.ts`, placer une image WebP/AVIF dans `public/images/` et renseigner dimensions et `alt`. Sans photo, aucun octet d’image n’est transféré.
3. CV PDF : modifier `docs/cv-quentin-baillet.typ`, puis régénérer (Typst ≥ 0.13) :

   ```bash
   typst compile --pdf-standard ua-1 docs/cv-quentin-baillet.typ public/documents/cv-quentin-baillet.pdf
   ```

4. Avant déploiement, renseigner `NEXT_PUBLIC_SITE_URL` (et `NEXT_PUBLIC_BASE_PATH` si nécessaire) — voir `.env.example`. Ces valeurs alimentent canonical, Open Graph, sitemap, robots, JSON-LD et les liens vers le PDF.

## Livrables du cours

- **Site déployé** : exporter `out/` ou utiliser le workflow GitHub Pages fourni (`.github/workflows/deploy.yml`). Voir `docs/deployment.md`.
- **Mémoire d’une page** : `docs/memo.pdf` (source `docs/memo.typ`), en deux parties : intérêt de Next.js pour un site éco-responsable et bonnes pratiques mises en œuvre.
- **Analyses** : `docs/audit-performance.md` (Lighthouse, Core Web Vitals, poids) et `docs/ecoconception.md` (EcoIndex, choix de conception).

## Accessibilité et résultats

HTML sémantique (un seul `h1`, titres hiérarchisés, listes), skip-link fonctionnel, navigation clavier vérifiée dans Chromium, liens explicites avec `rel="noopener noreferrer"` sur les liens externes, contrastes ≥ 4,52:1 en clair comme en sombre (WCAG AA), aucune animation décorative.

Le chargement initial représente ~16,6 Ko bruts (~5 Ko gzip), 3 requêtes et 0 Ko de JavaScript ; le détail figure dans `docs/audit-performance.md`.
