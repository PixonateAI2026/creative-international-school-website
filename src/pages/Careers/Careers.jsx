import PageTransition from '../../components/common/PageTransition.jsx';
import SectionTitle from '../../components/common/SectionTitle.jsx';
import { schoolContact } from '../../utils/contact.js';

export default function Careers() {
  return (
    <PageTransition>
      <section className="section section--soft">
        <div className="container">
          <SectionTitle
            eyebrow="Careers"
            title="Join Creative International School"
            text="Teachers and support staff interested in working with the school can contact the office with their profile and experience details."
          />
          
      
        </div>
      </section>
    </PageTransition>
  );
}
