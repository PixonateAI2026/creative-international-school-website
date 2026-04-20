import AboutPreview from '../../components/sections/AboutPreview.jsx';
import Button from '../../components/common/Button.jsx';
import Features from '../../components/sections/Features.jsx';
import Hero from '../../components/sections/Hero.jsx';
import Infrastructure from '../../components/sections/Infrastructure.jsx';
import PageTransition from '../../components/common/PageTransition.jsx';
import PhotoGalleryPreview from '../../components/sections/PhotoGalleryPreview.jsx';
import SectionTitle from '../../components/common/SectionTitle.jsx';
import TestimonialCard from '../../components/sections/TestimonialCard.jsx';
import { testimonials } from '../../data/testimonials.js';

export default function Home() {
  return (
    <>
      <Hero />
      <PageTransition className="home-reveal">
        <AboutPreview />
      </PageTransition>
      <PageTransition className="home-reveal">
        <Features />
      </PageTransition>
      <PageTransition className="home-reveal">
        <Infrastructure />
      </PageTransition>
      <PageTransition className="home-reveal">
        <section className="home-video-section" aria-label="School video">
          <iframe
            src="https://www.youtube-nocookie.com/embed/86YoF1zzZOc?start=10&rel=0&modestbranding=1"
            title="Creative International School video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </section>
      </PageTransition>
      <PageTransition className="home-reveal">
        <section className="section">
          <div className="container">
            <SectionTitle
              eyebrow="Parent Testimonials"
              title="Trusted by students and parents"
              text="Hear what parents have to say about us."
            />
            <div className="testimonial-grid">
              {testimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.name} testimonial={testimonial} />
              ))}
            </div>
            <div className="section-actions">
              <Button to="/testimonials" variant="outline">View All Testimonials</Button>
            </div>
          </div>
        </section>
      </PageTransition>
      <PageTransition className="home-reveal">
        <PhotoGalleryPreview />
      </PageTransition>
    </>
  );
}
