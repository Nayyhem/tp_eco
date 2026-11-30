import { experiences } from '@/data/experiences';
import { Section } from '@/components/ui/Section';

export function Experience() {
  return (
    <Section id="experiences" title="Expériences professionnelles">
      <ol className="entry-list">
        {experiences.map((experience) => (
          <li className="entry" key={`${experience.company}-${experience.role}`}>
            <h3>{experience.role}</h3>
            <p className="entry-meta">
              {experience.company} · {experience.period}
            </p>
            <h4>Missions</h4>
            <ul>
              {experience.missions.map((mission) => (
                <li key={mission}>{mission}</li>
              ))}
            </ul>
            {experience.technologies?.length ? (
              <>
                <h4>Technologies utilisées</h4>
                <p>{experience.technologies.join(' · ')}</p>
              </>
            ) : null}
            {experience.results?.length ? (
              <>
                <h4>Résultats</h4>
                <ul>
                  {experience.results.map((result) => (
                    <li key={result}>{result}</li>
                  ))}
                </ul>
              </>
            ) : null}
          </li>
        ))}
      </ol>
    </Section>
  );
}
