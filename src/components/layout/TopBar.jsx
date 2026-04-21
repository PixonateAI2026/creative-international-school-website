import { Link } from 'react-router-dom';
import { schoolContact } from '../../utils/contact.js';

const topbarLinks = [
  {
    label: 'Google Map',
    href: schoolContact.mapUrl,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.5c-3.6 0-6.5 2.8-6.5 6.3 0 4.7 6.5 12.7 6.5 12.7s6.5-8 6.5-12.7c0-3.5-2.9-6.3-6.5-6.3Zm0 9a2.6 2.6 0 1 1 0-5.2 2.6 2.6 0 0 1 0 5.2Z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: schoolContact.facebookUrl,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 8.2V6.9c0-.6.4-.9 1-.9h1.4V3.5c-.7-.1-1.5-.2-2.2-.2-2.3 0-3.9 1.4-3.9 4v.9H7.8V11h2.5v9.5h3.1V11H16l.4-2.8H14Z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: schoolContact.youtubeUrl,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21.4 7.1a3 3 0 0 0-2.1-2.1C17.5 4.5 12 4.5 12 4.5s-5.5 0-7.3.5a3 3 0 0 0-2.1 2.1A31 31 0 0 0 2.1 12c0 1.7.1 3.4.5 4.9a3 3 0 0 0 2.1 2.1c1.8.5 7.3.5 7.3.5s5.5 0 7.3-.5a3 3 0 0 0 2.1-2.1c.4-1.5.5-3.2.5-4.9s-.1-3.4-.5-4.9ZM10 15.4V8.6l5.8 3.4-5.8 3.4Z" />
      </svg>
    ),
  },
];

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <div className="topbar__contact" aria-label="School contact information">
          <a href={`tel:${schoolContact.phone}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6.6 10.8a15.6 15.6 0 0 0 6.6 6.6l2.2-2.2c.3-.3.8-.4 1.2-.3 1.3.4 2.7.6 4.1.6.7 0 1.3.6 1.3 1.3v3.5c0 .7-.6 1.3-1.3 1.3C10.4 21.6 2.4 13.6 2.4 3.3 2.4 2.6 3 2 3.7 2h3.5c.7 0 1.3.6 1.3 1.3 0 1.4.2 2.8.6 4.1.1.4 0 .9-.3 1.2l-2.2 2.2Z" />
            </svg>
            <span>{schoolContact.phone}</span>
          </a>
          <a href={`mailto:${schoolContact.email}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 5h16c1.1 0 2 .9 2 2v10c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V7c0-1.1.9-2 2-2Zm8 7.4L4.7 7H4v.6l8 5.9 8-5.9V7h-.7L12 12.4Z" />
            </svg>
            <span>{schoolContact.email}</span>
          </a>
        </div>
        <div className="topbar__links" aria-label="Quick links">
          <Link className="topbar__disclosure" to="/about/disclosure">
            Mandatory Disclosure
          </Link>
          <a
            className="topbar__disclosure"
            href="/disclosures/Mandatory-Disclosure-Details-_-SARAS-4.0.pdf"
            target="_blank"
            rel="noreferrer"
          >
            SARAS
          </a>
          {topbarLinks.map((item) => (
            <a
              className="topbar__icon-link"
              href={item.href}
              key={item.label}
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
    </div>
  );
}
