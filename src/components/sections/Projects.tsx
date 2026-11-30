import { projects } from '@/data/projects';
import { Section } from '@/components/ui/Section';

export function Projects() {
  return (
    <Section id="projets" title="Projets">
      <div className="entry-list">
        {projects.map((project) => (
          <article className="entry" key={project.name}>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <h4>Objectifs</h4>
            <ul>
              {project.objectives.map((objective) => (
                <li key={objective}>{objective}</li>
              ))}
            </ul>
            <h4>Technologies</h4>
            <p>{project.technologies.join(' · ')}</p>
            {project.github ? (
              <p className="inline-links">
                <a href={project.github} rel="noopener noreferrer">
                  Voir mes projets sur GitHub
                </a>
              </p>
            ) : null}
          </article>
        ))}
      </div>
    </Section>
  );
}
