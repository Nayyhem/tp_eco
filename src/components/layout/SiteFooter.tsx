import { cvFileName, profile } from '@/data/profile';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>CV en ligne de {profile.name} — BUT Informatique, IUT de Lens.</p>
        <nav aria-label="Liens de pied de page">
          <ul className="footer-links">
            <li>
              <a href={profile.cvUrl} download={cvFileName}>
                CV (PDF)
              </a>
            </li>
            <li>
              <a href={profile.github} rel="noopener noreferrer">
                GitHub
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
