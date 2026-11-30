import type { SkillCategory } from '@/types';

/** Langages, outils et bibliothèques utilisés dans la formation et les projets du CV. */
export const skillCategories: readonly SkillCategory[] = [
  {
    name: 'Langages',
    skills: ['HTML / CSS', 'Java', 'Python', 'SQL / PostgreSQL', 'Bash', 'Go', 'PHP'],
  },
  {
    name: 'Tests et automatisation',
    skills: ['Robot Framework', 'Automatisation de tests', 'Comparaison de règles métier'],
  },
  {
    name: 'Bibliothèques et frameworks',
    skills: ['GoQuery', 'Tailwind CSS', 'JavaFX / FXML', 'Next.js (site CV)'],
  },
  {
    name: 'Outils',
    skills: ['Git', 'GitHub', 'JetBrains', 'Visual Studio Code', 'Microsoft 365'],
  },
];
