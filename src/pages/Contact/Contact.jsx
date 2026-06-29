import PageTransition from '../../components/common/PageTransition.jsx';
import SectionTitle from '../../components/common/SectionTitle.jsx';
import ContactForm from '../../components/sections/ContactForm.jsx';
import { schoolContact } from '../../utils/contact.js';

function Icon({ viewBox = '0 0 24 24', children }) {
  return (
    <svg viewBox={viewBox} aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

const contactSocialLinks = [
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

export default function Contact() {
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(schoolContact.address)}&output=embed`;

  return (
    <PageTransition>
      <section className="page-hero page-hero--contact">
        <div className="container">
          <p className="eyebrow">Contact Us</p>
          <h1>Your Passport to Educational and Professional Brilliance</h1>
          <p>Contact us and we will unlock a whole world of opportunities for you!</p>
        </div>
      </section>

      <section className="section contact-page">
        <div className="container contact-page__grid">
          <div className="contact-page__content">
            <SectionTitle title="Contact Info" />
            <div className="contact-list">
              <article>
                <Icon>
                  <path d="M12 2.5c-3.3 0-6 2.7-6 6 0 4.5 6 11 6 11s6-6.5 6-11c0-3.3-2.7-6-6-6Zm0 8.2a2.2 2.2 0 1 1 0-4.4 2.2 2.2 0 0 1 0 4.4Z" />
                </Icon>
                <p>{schoolContact.address}</p>
              </article>
              <article>
                <Icon>
                  <path d="M6.6 4.2 8.8 4c.5 0 1 .3 1.1.8l.6 2.5c.1.4-.1.9-.5 1.1l-1.2.7c.9 1.8 2.3 3.2 4.1 4.1l.7-1.2c.2-.4.7-.6 1.1-.5l2.5.6c.5.1.8.6.8 1.1l-.2 2.2c0 .6-.5 1-1.1 1C9.5 16.4 4 10.9 4 5.3c0-.6.4-1.1 1-1.1h1.6Z" />
                </Icon>
                <p>
                  <a href={`tel:${schoolContact.phone}`}>{schoolContact.phone}</a>
                  <br />
                  <a href={`tel:${schoolContact.mobile}`}>{schoolContact.mobile}</a>
                </p>
              </article>
              <article>
                <Icon>
                  <path d="M4.5 5h15c.8 0 1.5.7 1.5 1.5v11c0 .8-.7 1.5-1.5 1.5h-15c-.8 0-1.5-.7-1.5-1.5v-11C3 5.7 3.7 5 4.5 5Zm.7 2 6.8 5 6.8-5H5.2Zm13.8 2.1-6.4 4.7c-.4.3-.8.3-1.2 0L5 9.1V17h14V9.1Z" />
                </Icon>
                <p>
                  <a href={`mailto:${schoolContact.email}`}>{schoolContact.email}</a>
                </p>
              </article>
              <article>
                <Icon>
                  <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm5.9 6h-2.7a13 13 0 0 0-1-3.1A7 7 0 0 1 17.9 9ZM12 5.1c.5.7 1 1.9 1.3 3.9h-2.6c.3-2 .8-3.2 1.3-3.9ZM5.3 13a7.7 7.7 0 0 1 0-2h3.4a16.3 16.3 0 0 0 0 2H5.3Zm.8 2h2.7c.2 1.2.5 2.3 1 3.1A7 7 0 0 1 6.1 15Zm2.7-6H6.1a7 7 0 0 1 3.7-3.1A13 13 0 0 0 8.8 9Zm3.2 9.9c-.5-.7-1-1.9-1.3-3.9h2.6c-.3 2-.8 3.2-1.3 3.9Zm1.6-5.9h-3.2a13.5 13.5 0 0 1 0-2h3.2a13.5 13.5 0 0 1 0 2Zm.6 5.1c.5-.8.8-1.9 1-3.1h2.7a7 7 0 0 1-3.7 3.1Zm1.1-5.1a16.3 16.3 0 0 0 0-2h3.4a7.7 7.7 0 0 1 0 2h-3.4Z" />
                </Icon>
                <p>
                  <a href={schoolContact.websiteUrl} target="_blank" rel="noreferrer">
                    {schoolContact.website}
                  </a>
                </p>
              </article>
            </div>
            <div className="contact-social">
              <h3>Get Social</h3>
              <div>
                {contactSocialLinks.map((item) => (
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
          </div>
          <div className="contact-form-panel">
            <div className="contact-form-panel__header">
              <h2>Get in Touch with Us</h2>
            </div>
            <ContactForm />
          </div>
        </div>

        <div className="contact-map" aria-label="School location map">
          <iframe
            src={mapEmbedUrl}
            title="Creative International School location map"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="contact-map__card">
            <span>Find Us</span>
            <strong>Creative International School</strong>
            <p>{schoolContact.address}</p>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
