import PageTransition from '../../components/common/PageTransition.jsx';
import SectionTitle from '../../components/common/SectionTitle.jsx';
import TestimonialCard from '../../components/sections/TestimonialCard.jsx';
import { testimonials } from '../../data/testimonials.js';

export default function Testimonials() {
  return (
    <PageTransition>
      <section className="page-hero page-hero--testimonials">
        <div className="container">
          <p className="eyebrow">Testimonials</p>
          <h1>Parent Testimonials</h1>
          <p>Families share their experience with Creative International School.</p>
        </div>
      </section>
      <section className="section testimonials-page">
        <div className="container">
          <SectionTitle
            eyebrow="Parent Voices"
            title="Trusted by families"
            text="Parents value the care, communication, learning culture, and confidence their children build here."
          />
          <div className="testimonials-page__summary">
            <span>Real parent experiences</span>
            <span>Learning with care</span>
            <span>Confidence beyond classrooms</span>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
