import { useEffect, useState } from 'react';
import Button from '../common/Button.jsx';

const heroSlides = [
  {
    label: 'Academics',
    theme: 'academics',
    title: 'Focused learning with clear academic goals.',
    text: 'Strong classroom routines, guided practice, and regular feedback keep students moving ahead.',
    stat: 'Concept clarity',
    detail: 'Daily practice with personal attention',
    highlights: ['Reading routines', 'Math confidence', 'Regular feedback'],
    accent: '#f3cc16',
    accentSoft: 'rgba(243, 204, 22, 0.2)',
    image:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1800&q=80',
  },
  {
    label: 'Smart Classrooms',
    theme: 'smart',
    title: 'Modern classrooms for curious minds.',
    text: 'Digital lessons, visual learning, and interactive teaching make concepts easier to understand.',
    stat: 'Visual learning',
    detail: 'Technology that supports better understanding',
    highlights: ['Digital lessons', 'Interactive boards', 'Activity-based learning'],
    accent: '#22a7d8',
    accentSoft: 'rgba(34, 167, 216, 0.2)',
    image:
      'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1800&q=80',
  },
  {
    label: 'Sports',
    theme: 'sports',
    title: 'Strength on the field. Confidence for life.',
    text: 'Structured sports, teamwork, discipline, and healthy competition help every child grow stronger.',
    stat: 'Team spirit',
    detail: 'Fitness, focus, and fair play in every game',
    highlights: ['Outdoor games', 'Fitness drills', 'Healthy competition'],
    accent: '#8fbd21',
    accentSoft: 'rgba(143, 189, 33, 0.2)',
    image:
      'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1800&q=80',
  },
  {
    label: 'Events',
    theme: 'events',
    title: 'Every stage builds courage and creativity.',
    text: 'Celebrations, assemblies, competitions, and cultural programs give students space to participate.',
    stat: 'Creative voice',
    detail: 'Programs that help students speak, perform, and lead',
    highlights: ['Cultural programs', 'Competitions', 'Stage confidence'],
    accent: '#cf1685',
    accentSoft: 'rgba(207, 22, 133, 0.2)',
    image:
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1800&q=80',
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentSlide = heroSlides[activeSlide];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      className={`hero hero--${currentSlide.theme}`}
      style={{
        '--hero-accent': currentSlide.accent,
        '--hero-accent-soft': currentSlide.accentSoft,
      }}
    >
      <div className="hero__media" aria-hidden="true">
        {heroSlides.map((slide, index) => (
          <div
            className={`hero__slide ${index === activeSlide ? 'hero__slide--active' : ''}`}
            key={slide.label}
            style={{ backgroundImage: `url(${slide.image})` }}
          />
        ))}
      </div>
      <div className="container hero__content">
        <div className="hero__copy">
          <p className="eyebrow">{currentSlide.label}</p>
          <h1>{currentSlide.title}</h1>
          <p>{currentSlide.text}</p>
          <div className="hero__actions">
            <Button to="/admission">Apply Now</Button>
            <Button to="/about/school" variant="secondary">
              Know Our School
            </Button>
          </div>
        </div>
        <div className="hero__spotlight" aria-label={`${currentSlide.label} highlights`}>
          <span className="hero__spotlight-label">{currentSlide.label}</span>
          <strong>{currentSlide.stat}</strong>
          <p>{currentSlide.detail}</p>
          <div className="hero__chips">
            {currentSlide.highlights.map((highlight) => (
              <span key={highlight}>{highlight}</span>
            ))}
          </div>
        </div>
        <div className="hero__controls" aria-label="Hero slides">
          {heroSlides.map((slide, index) => (
            <button
              className={`hero__control ${index === activeSlide ? 'hero__control--active' : ''}`}
              type="button"
              key={slide.label}
              onClick={() => setActiveSlide(index)}
              aria-label={`Show ${slide.label}`}
              aria-pressed={index === activeSlide}
            >
              {slide.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
