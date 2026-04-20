import PageTransition from '../../components/common/PageTransition.jsx';
import Button from '../../components/common/Button.jsx';
import SectionTitle from '../../components/common/SectionTitle.jsx';

export default function Admission() {
  return (
    <PageTransition>
      <section className="section admission">
        <div className="container split">
          <div>
            <SectionTitle
              eyebrow="Admission"
              title="Admissions open for 2026-27"
              text="Meet the admissions team, visit the campus, and complete the application with the required documents."
            />
            <ol className="steps">
              <li>Submit enquiry</li>
              <li>Campus visit and interaction</li>
              <li>Document verification</li>
              <li>Fee confirmation</li>
            </ol>
            <Button to="/contact">Enquire Now</Button>
          </div>
          <img
            src="https://images.unsplash.com/photo-1588075592446-265fd1e6e76f?auto=format&fit=crop&w=900&q=80"
            alt="Teacher helping students during admission interaction"
          />
        </div>
      </section>
    </PageTransition>
  );
}
