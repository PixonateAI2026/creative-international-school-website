import PageTransition from '../../components/common/PageTransition.jsx';
import SectionTitle from '../../components/common/SectionTitle.jsx';
import ContactForm from '../../components/sections/ContactForm.jsx';
import { schoolContact } from '../../utils/contact.js';

function ContactIcon({ type }) {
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
    website: (
      <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm5.9 6h-2.7a13 13 0 0 0-1-3.1A7 7 0 0 1 17.9 9ZM12 5.1c.5.7 1 1.9 1.3 3.9h-2.6c.3-2 .8-3.2 1.3-3.9ZM5.3 13a7.7 7.7 0 0 1 0-2h3.4a16.3 16.3 0 0 0 0 2H5.3Zm.8 2h2.7c.2 1.2.5 2.3 1 3.1A7 7 0 0 1 6.1 15Zm2.7-6H6.1a7 7 0 0 1 3.7-3.1A13 13 0 0 0 8.8 9Zm3.2 9.9c-.5-.7-1-1.9-1.3-3.9h2.6c-.3 2-.8 3.2-1.3 3.9Zm1.6-5.9h-3.2a13.5 13.5 0 0 1 0-2h3.2a13.5 13.5 0 0 1 0 2Zm.6 5.1c.5-.8.8-1.9 1-3.1h2.7a7 7 0 0 1-3.7 3.1Zm1.1-5.1a16.3 16.3 0 0 0 0-2h3.4a7.7 7.7 0 0 1 0 2h-3.4Z" />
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
                <ContactIcon type="location" />
                <p>{schoolContact.address}</p>
              </article>
              <article>
                <ContactIcon type="phone" />
                <p>
                  <a href={`tel:${schoolContact.phone}`}>{schoolContact.phone}</a>
                  <br />
                  <a href={`tel:${schoolContact.mobile}`}>{schoolContact.mobile}</a>
                </p>
              </article>
              <article>
                <ContactIcon type="email" />
                <p>
                  <a href={`mailto:${schoolContact.email}`}>{schoolContact.email}</a>
                </p>
              </article>
              <article>
                <ContactIcon type="website" />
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
                <a href={schoolContact.facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook">
                  <ContactIcon type="facebook" />
                </a>
                <a href={schoolContact.youtubeUrl} target="_blank" rel="noreferrer" aria-label="YouTube">
                  <ContactIcon type="youtube" />
                </a>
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
