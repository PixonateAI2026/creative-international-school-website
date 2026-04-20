import { Link } from 'react-router-dom';
import { navigation } from '../../data/navigation.js';
import { schoolContact } from '../../utils/contact.js';
import logo from '../../assets/images/logo.png';

function FooterIcon({ type }) {
  const icons = {
    location: (
      <path d="M12 2.5c-3.3 0-6 2.7-6 6 0 4.5 6 11 6 11s6-6.5 6-11c0-3.3-2.7-6-6-6Zm0 8.2a2.2 2.2 0 1 1 0-4.4 2.2 2.2 0 0 1 0 4.4Z" />
    ),
    phone: (
      <path d="M6.6 4.2 8.8 4c.5 0 1 .3 1.1.8l.6 2.5c.1.4-.1.9-.5 1.1l-1.2.7c.9 1.8 2.3 3.2 4.1 4.1l.7-1.2c.2-.4.7-.6 1.1-.5l2.5.6c.5.1.8.6.8 1.1l-.2 2.2c0 .6-.5 1-1.1 1C9.5 16.4 4 10.9 4 5.3c0-.6.4-1.1 1-1.1h1.6Z" />
    ),
    email: (
      <path d="M4.5 5h15c.8 0 1.5.7 1.5 1.5v11c0 .8-.7 1.5-1.5 1.5h-15c-.8 0-1.5-.7-1.5-1.5v-11C3 5.7 3.7 5 4.5 5Zm.7 2 6.8 5 6.8-5H5.2Zm13.8 2.1-6.4 4.7c-.4.3-.8.3-1.2 0L5 9.1V17h14V9.1Z" />
    ),
    facebook: (
      <path d="M14 8.3h2V5h-2.4C10.7 5 9 6.8 9 9.6V12H7v3.4h2V21h3.6v-5.6H15l.5-3.4h-2.9V9.9c0-1 .4-1.6 1.4-1.6Z" />
    ),
    youtube: (
      <path d="M21.6 7.2c-.2-.8-.8-1.4-1.6-1.6C18.6 5.2 12 5.2 12 5.2s-6.6 0-8 .4c-.8.2-1.4.8-1.6 1.6C2 8.6 2 12 2 12s0 3.4.4 4.8c.2.8.8 1.4 1.6 1.6 1.4.4 8 .4 8 .4s6.6 0 8-.4c.8-.2 1.4-.8 1.6-1.6.4-1.4.4-4.8.4-4.8s0-3.4-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
    ),
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {icons[type]}
    </svg>
  );
}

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
            <a href={schoolContact.facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook">
              <FooterIcon type="facebook" />
            </a>
            <a href={schoolContact.youtubeUrl} target="_blank" rel="noreferrer" aria-label="YouTube">
              <FooterIcon type="youtube" />
            </a>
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
            <FooterIcon type="location" />
            <span>{schoolContact.address}</span>
          </a>
          <a href={`tel:${schoolContact.phone}`}>
            <FooterIcon type="phone" />
            <span>{schoolContact.phone}</span>
          </a>
          <a href={`mailto:${schoolContact.email}`}>
            <FooterIcon type="email" />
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
