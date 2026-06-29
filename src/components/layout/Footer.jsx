import { Link } from 'react-router-dom';
import { navigation } from '../../data/navigation.js';
import { schoolContact } from '../../utils/contact.js';
import logo from '../../assets/images/logo.png';

function Icon({ viewBox = '0 0 24 24', children }) {
  return (
    <svg viewBox={viewBox} aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

const footerSocialLinks = [
  {
    label: 'Facebook',
    href: schoolContact.facebookUrl,
    color: '#1877f2',
    icon: (
      <Icon>
        <path d="M13.57 21v-8.2h2.75l.41-3.2h-3.16V7.56c0-.93.26-1.56 1.6-1.56H16.7V3.14c-.75-.08-1.5-.14-2.25-.14-2.23 0-3.75 1.36-3.75 3.86V9.6H8.18v3.2h2.52V21h2.87Z" />
      </Icon>
    ),
  },
  {
    label: 'YouTube',
    href: schoolContact.youtubeUrl,
    color: '#ff0000',
    icon: (
      <Icon>
        <path d="M21.58 7.19a2.76 2.76 0 0 0-1.94-1.95C17.92 4.78 12 4.78 12 4.78s-5.92 0-7.64.46A2.76 2.76 0 0 0 2.42 7.2 29 29 0 0 0 2 12a29 29 0 0 0 .42 4.81 2.76 2.76 0 0 0 1.94 1.95c1.72.46 7.64.46 7.64.46s5.92 0 7.64-.46a2.76 2.76 0 0 0 1.94-1.95A29 29 0 0 0 22 12a29 29 0 0 0-.42-4.81ZM9.95 15.5v-7L16 12l-6.05 3.5Z" />
      </Icon>
    ),
  },
];

export default function Footer() {
  const quickLinks = navigation.filter((item) => !item.children);
  const aboutLinks = navigation.find((item) => item.label === 'About')?.children ?? [];

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <img src={logo} alt="Creative International School logo" />
            <span>
              <strong>Creative International School</strong>
              <small>Shahada, Nandurbar</small>
            </span>
          </Link>
          <p>Curious minds, steady values, and confident futures.</p>
          <div className="footer__social" aria-label="Social links">
            {footerSocialLinks.map((item) => (
              <a
                href={item.href}
                key={item.label}
                style={{ color: item.color }}
                target="_blank"
                rel="noreferrer"
                aria-label={item.label}
                title={item.label}
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="footer__links">
          <h3>Quick Links</h3>
          {quickLinks.map((item) => (
            <Link key={item.label} to={item.href}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="footer__links">
          <h3>About</h3>
          {aboutLinks.slice(0, 5).map((item) => (
            <Link key={item.label} to={item.href}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="footer__contact">
          <h3>Contact</h3>
          <a href={schoolContact.mapUrl} target="_blank" rel="noreferrer">
            <Icon>
              <path d="M12 2.5c-3.3 0-6 2.7-6 6 0 4.5 6 11 6 11s6-6.5 6-11c0-3.3-2.7-6-6-6Zm0 8.2a2.2 2.2 0 1 1 0-4.4 2.2 2.2 0 0 1 0 4.4Z" />
            </Icon>
            <span>{schoolContact.address}</span>
          </a>
          <a href={`tel:${schoolContact.phone}`}>
            <Icon>
              <path d="M6.6 4.2 8.8 4c.5 0 1 .3 1.1.8l.6 2.5c.1.4-.1.9-.5 1.1l-1.2.7c.9 1.8 2.3 3.2 4.1 4.1l.7-1.2c.2-.4.7-.6 1.1-.5l2.5.6c.5.1.8.6.8 1.1l-.2 2.2c0 .6-.5 1-1.1 1C9.5 16.4 4 10.9 4 5.3c0-.6.4-1.1 1-1.1h1.6Z" />
            </Icon>
            <span>{schoolContact.phone}</span>
          </a>
          <a href={`mailto:${schoolContact.email}`}>
            <Icon>
              <path d="M4.5 5h15c.8 0 1.5.7 1.5 1.5v11c0 .8-.7 1.5-1.5 1.5h-15c-.8 0-1.5-.7-1.5-1.5v-11C3 5.7 3.7 5 4.5 5Zm.7 2 6.8 5 6.8-5H5.2Zm13.8 2.1-6.4 4.7c-.4.3-.8.3-1.2 0L5 9.1V17h14V9.1Z" />
            </Icon>
            <span>{schoolContact.email}</span>
          </a>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© 2026 Creative International School</span>
        <span>Designed for learning, values, and growth.</span>
      </div>
    </footer>
  );
}
