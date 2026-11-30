// Mémoire d’une page — projet CV Next.js (cours « Écologie et IT »).
// Recompilation : typst compile docs/memo.typ docs/memo.pdf
#set document(title: "Mémoire — Next.js et site éco-responsable", author: "Quentin Baillet")
#set page(paper: "a4", margin: (x: 2cm, y: 1.6cm))
#set text(font: "Liberation Sans", size: 9.5pt, lang: "fr")
#set par(leading: 0.55em)
#set heading(numbering: none)
#show heading.where(level: 1): it => block(above: 0em, below: 0.55em, strong(it.body))

= Mémoire — Next.js pour un CV éco-responsable

*Quentin Baillet · BUT Informatique, IUT de Lens*

== 1. Intérêt de Next.js pour un site éco-responsable

- *Rendu statique à la construction* : `output: 'export'` produit des fichiers HTML/CSS ; aucune base de données ni serveur Node.js n’est nécessaire à l’exécution, donc pas de calcul serveur par visite.
- *React Server Components par défaut* : le contenu est rendu sur la machine de compilation ; aucun état client n’est envoyé au navigateur lorsqu’aucune interaction n’est requise.
- *HTML pré-rendu et SEO intégré* : Metadata API, sitemap et robots sont générés à la compilation ; les moteurs lisent le contenu sans exécuter JavaScript.
- *Routage par fichiers et ancres natives* : une seule page de CV suffit ; la navigation ne provoque aucun téléchargement supplémentaire.
- *Contrôle fin du bundle* : en l’absence de composants clients, le runtime injecté peut être retiré de l’export ; le site ne transmet que le HTML et le CSS nécessaires.
- *Déploiement statique* : l’export fonctionne sur GitHub Pages ou un hébergeur équivalent, sans infrastructure toujours active.

== 2. Bonnes pratiques mises en œuvre dans le site

- *Export statique* (`output: 'export'`, `trailingSlash`) : `next build` génère un dossier `out/` prêt à publier, sans backend.
- *Zéro JavaScript navigateur* : aucun `"use client"` ; un script post-export supprime les scripts d’hydratation et les charges RSC inutiles (environ 175 Ko compressés évités).
- *CSS natif et polices système* : aucun framework UI, aucune police téléchargée, pas de CSS inutilisé.
- *Une seule page, ancres natives* : sept sections, une seule requête HTML et aucune navigation superflue.
- *Ressources minimales* : favicon SVG de 259 octets, aucun script tiers, aucune analytique, PDF du CV chargé uniquement au clic.
- *Accessibilité* : HTML sémantique, un seul `h1`, skip-link, navigation clavier, contrastes conformes WCAG AA, `prefers-reduced-motion` et thème sombre via `prefers-color-scheme`.
- *Qualité et mesures* : TypeScript strict, Oxlint et Prettier dans la CI de build ; poids, requêtes, Lighthouse et EcoIndex consignés dans `docs/`.

Bilan : une page de CV lisible sans JavaScript, accessible et légère (quelques kilo-octets transférés), sans dépendance à un service externe.
