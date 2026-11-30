import type { Project } from '@/types';

const githubProfile = 'https://github.com/Nayyhem';

export const projects: readonly Project[] = [
  {
    name: 'Portfolio CV écoresponsable (ce site)',
    description:
      'Site de CV en une seule page statique, réalisé avec Next.js en export statique, CSS natif et zéro JavaScript côté navigateur.',
    objectives: [
      'Présenter le parcours, les compétences et les projets sans backend ni dépendance inutile.',
      'Limiter le poids transféré et les requêtes réseau.',
      'Rester accessible au clavier et lisible thème clair comme thème sombre.',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'CSS natif'],
  },
  {
    name: 'Vérificateur de liens',
    description: 'Outil web de détection et d’analyse de liens morts, avec interface moderne.',
    objectives: ['Détecter les liens morts', 'Analyser les résultats dans une interface web'],
    technologies: ['Go', 'GoQuery', 'net/http', 'HTML', 'Tailwind CSS'],
    github: githubProfile,
  },
  {
    name: 'Générateur de mots de passe',
    description: 'Application générant des mots de passe sécurisés et personnalisables.',
    objectives: [
      'Générer des mots de passe sécurisés',
      'Permettre la personnalisation des paramètres',
    ],
    technologies: ['Go'],
    github: githubProfile,
  },
  {
    name: 'Bomberman',
    description: 'Jeu avec interface FXML réalisé à l’IUT de Lens.',
    objectives: ['Implémenter les mécaniques du jeu', 'Concevoir l’interface avec FXML'],
    technologies: ['Java', 'JavaFX', 'FXML'],
    github: githubProfile,
  },
  {
    name: 'Puissance 4',
    description: 'Jeu en réseau avec interface FXML réalisé à l’IUT de Lens.',
    objectives: ['Permettre une partie à distance', 'Concevoir l’interface avec FXML'],
    technologies: ['Java', 'JavaFX', 'FXML'],
    github: githubProfile,
  },
  {
    name: 'Échecs',
    description: 'Jeu web avec règles et affichage interactif réalisé à l’IUT de Lens.',
    objectives: [
      'Implémenter les règles du jeu',
      'Rendre le plateau interactif dans le navigateur',
    ],
    technologies: ['Java', 'HTML', 'CSS'],
    github: githubProfile,
  },
  {
    name: 'Gestion de calendrier',
    description: 'Application web avec génération HTML dynamique réalisée à l’IUT de Lens.',
    objectives: ['Gérer des événements de calendrier', 'Générer les pages HTML dynamiquement'],
    technologies: ['Java', 'HTML', 'Tailwind CSS'],
    github: githubProfile,
  },
];
