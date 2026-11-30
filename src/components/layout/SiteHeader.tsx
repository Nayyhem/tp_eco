import { profile } from '@/data/profile';

const navigation = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#apropos', label: 'À propos' },
  { href: '#competences', label: 'Compétences' },
  { href: '#experiences', label: 'Expériences' },
  { href: '#formation', label: 'Formation' },
  { href: '#projets', label: 'Projets' },
  { href: '#contact', label: 'Contact' },
];

export function SiteHeader() {
  const initials = profile.name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('');

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#accueil">
          <span className="brand-mark" aria-hidden="true">
            {initials}
          </span>
          <span>{profile.name}</span>
        </a>
        <nav aria-label="Navigation principale">
          <ul className="nav-list">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
