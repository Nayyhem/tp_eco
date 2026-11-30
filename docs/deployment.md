# Déploiement

Le site est un export statique : aucun serveur Node.js, aucune base de données, aucune fonction serverless. Le répertoire à publier est `out/`.

## 1. Build de production

```bash
pnpm install --frozen-lockfile
NEXT_PUBLIC_SITE_URL=https://votre-domaine.fr pnpm build
```

Pour une publication sous un sous-chemin (GitHub Pages projet `https://pseudo.github.io/mon-cv/`) :

```bash
NEXT_PUBLIC_SITE_URL=https://pseudo.github.io/mon-cv \
NEXT_PUBLIC_BASE_PATH=/mon-cv \
pnpm build
```

`pnpm build` exécute Oxlint, TypeScript, `next build`, puis le nettoyage post-export. Vérifier que `out/index.html` ne contient aucun `<script>` exécutable :

```bash
grep -o '<script[^>]*>' out/index.html
# Attendu : une seule balise, de type application/ld+json
```

Le fichier vide `out/.nojekyll` est généré automatiquement pour que GitHub Pages serve correctement le dossier `_next/`.

## 2. Publication

| Hébergeur              | Commande de build                              | Répertoire à publier |
| ---------------------- | ---------------------------------------------- | -------------------- |
| Cloudflare Pages       | `pnpm build`                                   | `out`                |
| Netlify                | `pnpm build`                                   | `out`                |
| GitHub Pages           | workflow `.github/workflows/deploy.yml` fourni | artifacts `out/`     |
| Vercel (mode statique) | `pnpm build`                                   | `out`                |
| Serveur web classique  | copier `out/`                                  | document root        |

### GitHub Pages en automatique

1. Créer un dépôt public et pousser ce dossier (le workflow est dans `.github/workflows/deploy.yml`).
2. Dans les paramètres du dépôt → _Pages_ → _Build and deployment_, choisir **GitHub Actions**.
3. Le workflow installe pnpm/Node 22, construit avec `NEXT_PUBLIC_SITE_URL=https://<pseudo>.github.io/<depot>` et `NEXT_PUBLIC_BASE_PATH=/<depot>`, puis publie `out/`.
4. Vérifier l’URL indiquée dans l’onglet _Actions_ (le dépôt doit être public ou le compte disposer de GitHub Pages privé).

Le workflow calcule le sous-chemin à partir du nom du dépôt. Pour un dépôt nommé `<pseudo>.github.io` ou un domaine personnalisé à la racine, supprimer `NEXT_PUBLIC_BASE_PATH` du workflow et utiliser l’URL racine correspondante.

Avec un serveur local :

```bash
python3 -m http.server 4173 --directory out
# http://localhost:4173/
```

Configurer la page d'erreur 404 du serveur vers `out/404.html` (Next.js génère aussi `404/index.html`).

## 3. Compression et cache

À activer **côté hébergeur/CDN**, car un export statique ne peut pas définir ses propres en-têtes HTTP :

- **Brotli** (ou Gzip en repli) pour `text/html`, `text/css`, `text/xml`, `image/svg+xml`, `application/pdf`.
- **Cache immuable** pour `/_next/static/*` (le nom du fichier CSS contient un hash) : `Cache-Control: public, max-age=31536000, immutable`.
- **Cache court** pour `/` et `/404.html` : `max-age=0, s-maxage=3600` ou revalidation.
- **Cache court** pour `/documents/cv-quentin-baillet.pdf` et `/icons/favicon.svg` : par exemple `max-age=86400`.

## 4. En-têtes de sécurité recommandés

```text
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Cross-Origin-Resource-Policy: same-origin
```

CSP stricte possible car le site n'exécute aucun script. La seule balise `<script>` restante est le JSON-LD (non exécutable, mais couvert par `script-src`). **Recalculer son hash après chaque build** : le contenu du JSON-LD dépend de `NEXT_PUBLIC_SITE_URL` et des données du profil.

```bash
node -e "const h=require('fs').readFileSync('out/index.html','utf8');const c=h.match(/<script type=\"application\/ld\+json\">([\s\S]*?)<\/script>/)[1];console.log('sha256-'+require('crypto').createHash('sha256').update(c).digest('base64'))"
```

Puis, avec la valeur obtenue :

```text
Content-Security-Policy: default-src 'none'; base-uri 'none'; object-src 'none'; form-action 'none'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'none'; script-src 'self' 'sha256-<HASH>'
```

## 5. Après déploiement

1. Vérifier que l’URL publique affiche le bon CV et que le lien « Télécharger le CV (PDF) » pointe vers `https://<domaine>/documents/cv-quentin-baillet.pdf`.
2. Vérifier `robots.txt` et `sitemap.xml` (ils utilisent `NEXT_PUBLIC_SITE_URL`).
3. Relancer Lighthouse et EcoIndex sur l’URL publique et consigner les résultats réels (voir `docs/audit-performance.md`).
