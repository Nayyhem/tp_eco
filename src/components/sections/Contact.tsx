import { cvFileName, profile } from '@/data/profile';
import { Section } from '@/components/ui/Section';

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p>
        Je recherche un stage de 12 à 14 semaines à partir du 15 mars 2027. N’hésitez pas à me
        contacter par email ou par téléphone.
      </p>
      <ul className="contact-list">
        <li>
          <span>Email</span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </li>
        <li>
          <span>Téléphone</span>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
        </li>
        <li>
          <span>Localisation</span>
          <span>{profile.location} — Permis B</span>
        </li>
        <li>
          <span>GitHub</span>
          <a href={profile.github} rel="noopener noreferrer">
            {profile.github}
          </a>
        </li>
        <li>
          <span>CV</span>
          <a href={profile.cvUrl} download={cvFileName}>
            Télécharger le CV au format PDF
          </a>
        </li>
      </ul>
    </Section>
  );
}
