import PageTransition from '../../components/common/PageTransition.jsx';
import SectionTitle from '../../components/common/SectionTitle.jsx';
import ContactForm from '../../components/sections/ContactForm.jsx';
import { schoolContact } from '../../utils/contact.js';

export default function Contact() {
  return (
    <PageTransition>
      <section className="section contact-page">
        <div className="container split">
          <div>
            <SectionTitle
              eyebrow="Contact"
              title="Visit or write to us"
              text="The office team will help with admissions, transport, certificates, and general enquiries."
            />
            <div className="contact-list">
              <p>{schoolContact.address}</p>
              <p>{schoolContact.phone}</p>
              <p>{schoolContact.email}</p>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </PageTransition>
  );
}
