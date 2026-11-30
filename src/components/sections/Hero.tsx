import { cvFileName, profile } from '@/data/profile';

export function Hero() {
  const { portrait } = profile;
  const initials = profile.name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('');

  return (
    <section id="accueil" className="hero" aria-labelledby="accueil-title">
      <div className="container hero-inner">
        <div className="hero-content">
          <h1 id="accueil-title">{profile.name}</h1>
          <p className="hero-title">{profile.title}</p>
          <p className="hero-summary">{profile.summary}</p>
          <p className="hero-location">{profile.location}</p>
          <ul className="actions">
            <li>
              <a className="button button-primary" href={profile.cvUrl} download={cvFileName}>
                Télécharger le CV (PDF)
              </a>
            </li>
            <li>
              <a className="button button-secondary" href={`mailto:${profile.email}`}>
                Me contacter par email
              </a>
            </li>
          </ul>
        </div>
        <div className="portrait" aria-hidden={portrait ? undefined : true}>
          {portrait ? (
            // Static export: a local, dimensioned image is enough, no image library needed.
            // oxlint-disable-next-line @next/next/no-img-element
            <img
              src={portrait.src}
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
              fetchPriority="high"
            />
          ) : (
            <span className="portrait-initials">{initials}</span>
          )}
        </div>
      </div>
    </section>
  );
}
