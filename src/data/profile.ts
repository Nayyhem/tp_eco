import type { Profile } from '@/types';

/** PDF généré depuis `docs/cv-quentin-baillet.typ` (voir README). */
export const cvFileName = 'cv-quentin-baillet.pdf';

/** Canonical / OG / sitemap base URL. Override with NEXT_PUBLIC_SITE_URL at build time. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com').replace(
  /\/$/,
  '',
);

/** Prefix for assets when the site is published under a GitHub Pages subpath. */
export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/$/, '');

export const profile: Profile = {
  name: 'Quentin Baillet',
  title: 'Étudiant BUT Informatique — recherche de stage',
  summary:
    'Étudiant en troisième année de BUT Informatique à l’IUT de Lens, je recherche un stage de 12 à 14 semaines à partir du 15 mars 2027. Je mobilise mes compétences en développement, tests et automatisation.',
  location: 'Wingles (62410), France',
  email: 'bquentin62@orange.fr',
  phone: '06 19 12 06 18',
  github: 'https://github.com/Nayyhem',
  cvUrl: `${basePath}/documents/${cvFileName}`,
  // portrait: {
  //   src: '/images/portrait.webp',
  //   alt: 'Portrait de Quentin Baillet.',
  //   width: 640,
  //   height: 640,
  // },
  about: {
    career: [
      'Actuellement en troisième année du BUT Informatique (2024 — 2027) à l’IUT de Lens.',
      'Stage de tests et automatisation chez Worldline (avril — juin 2026) : extraction et comparaison de règles métier, détection d’écarts et rapports de validation.',
      'Baccalauréat général à dominante mathématiques et informatique (2024), mention Assez bien.',
    ],
    goals: [
      'Réaliser un stage de 12 à 14 semaines à partir du 15 mars 2027.',
      'Mettre en pratique mes compétences en développement, tests et automatisation sur un projet professionnel.',
      'Concevoir des outils fiables qui facilitent la validation et réduisent les tâches répétitives.',
    ],
    interests: ['Programmation', 'Jeux vidéos', 'Musculation', 'Dessin'],
  },
};
