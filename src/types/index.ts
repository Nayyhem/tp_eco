/** Optional portrait. Left undefined by default: no image = no downloaded bytes. */
export interface Portrait {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Profile {
  name: string;
  title: string;
  summary: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  cvUrl: string;
  portrait?: Portrait;
  about: {
    career: readonly string[];
    goals: readonly string[];
    interests: readonly string[];
  };
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  missions: readonly string[];
  technologies?: readonly string[];
  results?: readonly string[];
}

export interface EducationItem {
  diploma: string;
  school: string;
  period: string;
  details: string;
}

export interface Project {
  name: string;
  description: string;
  objectives: readonly string[];
  technologies: readonly string[];
  github?: string;
  demo?: string;
}

export interface SkillCategory {
  name: string;
  skills: readonly string[];
}
