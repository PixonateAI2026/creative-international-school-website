import { Link } from 'react-router-dom';
import { schoolContact } from '../../utils/contact.js';
import { assetPath } from '../../utils/assets.js';

function Icon({ viewBox = '0 0 24 24', children }) {
  return (
    <svg viewBox={viewBox} aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

const topbarLinks = [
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
    label: 'Instagram',
    href: schoolContact.instagramUrl,
    color: '#e1306c',
    icon: (
      <Icon>
        <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 1.8A3.2 3.2 0 0 0 3.8 7v10A3.2 3.2 0 0 0 7 20.2h10a3.2 3.2 0 0 0 3.2-3.2V7A3.2 3.2 0 0 0 17 3.8H7Zm5 2.7A5.5 5.5 0 1 1 6.5 12 5.5 5.5 0 0 1 12 6.5Zm0 1.8A3.7 3.7 0 1 0 15.7 12 3.7 3.7 0 0 0 12 8.3Zm5.75-2.55a1.3 1.3 0 1 1-1.3 1.3 1.3 1.3 0 0 1 1.3-1.3Z" />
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
  {
    label: 'Google Map',
    href: schoolContact.mapUrl,
    color: '#34a853',
    icon: (
      <Icon>
        <path d="M12 2.25c-3.73 0-6.75 2.95-6.75 6.6 0 5.17 6.75 12.9 6.75 12.9s6.75-7.73 6.75-12.9c0-3.65-3.02-6.6-6.75-6.6Zm0 9.35a2.75 2.75 0 1 1 0-5.5 2.75 2.75 0 0 1 0 5.5Z" />
      </Icon>
    ),
  },
];

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <div className="topbar__contact" aria-label="School contact information">
          <a href={`tel:${schoolContact.phone}`}>
            <Icon>
              <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1.5 1.5 0 0 1 1.53-.36c1.12.37 2.31.57 3.56.57A1.5 1.5 0 0 1 22 16.89V20a1.5 1.5 0 0 1-1.5 1.5C10.28 21.5 2.5 13.72 2.5 4.5A1.5 1.5 0 0 1 4 3h3.11a1.5 1.5 0 0 1 1.5 1.5c0 1.25.2 2.44.57 3.56a1.5 1.5 0 0 1-.36 1.53l-2.2 2.2Z" />
            </Icon>
            <span>{schoolContact.phone}</span>
          </a>
          <a href={`mailto:${schoolContact.email}`}>
            <Icon>
              <path d="M3 5.25h18A2.25 2.25 0 0 1 23.25 7.5v9A2.25 2.25 0 0 1 21 18.75H3A2.25 2.25 0 0 1 .75 16.5v-9A2.25 2.25 0 0 1 3 5.25Zm0 1.5a.75.75 0 0 0-.75.75v.23l9.3 5.74a.9.9 0 0 0 .9 0l9.3-5.74V7.5a.75.75 0 0 0-.75-.75H3Zm18 10.5a.75.75 0 0 0 .75-.75V9.49l-8.51 5.25a2.4 2.4 0 0 1-2.48 0L2.25 9.49v7.01c0 .41.34.75.75.75h18Z" />
            </Icon>
            <span>{schoolContact.email}</span>
          </a>
        </div>
        <div className="topbar__links" aria-label="Quick links">
          <Link className="topbar__disclosure" to="/about/disclosure">
            Mandatory Disclosure
          </Link>
          <a
            className="topbar__disclosure"
            href={assetPath('/disclosures/Mandatory-Disclosure-Details-_-SARAS-4.0.pdf')}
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
    </div>
  );
}
