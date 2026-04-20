import PageTransition from '../../components/common/PageTransition.jsx';
import SectionTitle from '../../components/common/SectionTitle.jsx';

const supportItems = ['Counselling', 'Transport', 'Medical care', 'Library', 'Sports coaching', 'Parent helpdesk'];

export default function Support() {
  return (
    <PageTransition>
      <section className="section section--soft">
        <div className="container">
          <SectionTitle
            eyebrow="Support"
            title="Care beyond the classroom"
            text="Students and families receive practical help throughout the school year."
          />
          <div className="pill-grid">
            {supportItems.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
