import { skillCategories } from '@/data/skills';
import { Section } from '@/components/ui/Section';

export function Skills() {
  return (
    <Section id="competences" title="Compétences">
      <p className="section-intro">
        Compétences présentées par catégorie, sans jauge ni pourcentage.
      </p>
      <div className="card-grid">
        {skillCategories.map((category) => (
          <article className="card" key={category.name}>
            <h3>{category.name}</h3>
            <ul>
              {category.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
