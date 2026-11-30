import { education } from '@/data/education';
import { Section } from '@/components/ui/Section';

export function Education() {
  return (
    <Section id="formation" title="Formation">
      <ol className="entry-list">
        {education.map((item) => (
          <li className="entry" key={item.diploma}>
            <h3>{item.diploma}</h3>
            <p className="entry-meta">
              {item.school} · {item.period}
            </p>
            {item.details ? <p>{item.details}</p> : null}
          </li>
        ))}
      </ol>
    </Section>
  );
}
