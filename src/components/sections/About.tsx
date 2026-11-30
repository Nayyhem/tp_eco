import { profile } from '@/data/profile';
import { Section } from '@/components/ui/Section';

export function About() {
  const { about } = profile;

  return (
    <Section id="apropos" title="À propos">
      <div className="prose">
        <h3>Parcours</h3>
        {about.career.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        <h3>Objectifs professionnels</h3>
        <ul>
          {about.goals.map((goal) => (
            <li key={goal}>{goal}</li>
          ))}
        </ul>

        <h3>Centres d’intérêt</h3>
        <ul>
          {about.interests.map((interest) => (
            <li key={interest}>{interest}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
