import TestimonialCard from './TestimonialCard.jsx';

export default function TestimonialScroller({ testimonials, className = '' }) {
  const scrollerItems = [...testimonials, ...testimonials];

  return (
    <div className={`testimonial-scroller ${className}`.trim()} aria-label="Parent testimonials">
      <div className="testimonial-scroller__edge testimonial-scroller__edge--left" aria-hidden="true" />
      <div className="testimonial-scroller__track">
        {scrollerItems.map((testimonial, index) => (
          <div
            className="testimonial-scroller__item"
            key={`${testimonial.name}-${index}`}
            aria-hidden={index >= testimonials.length}
          >
            <TestimonialCard testimonial={testimonial} />
          </div>
        ))}
      </div>
      <div className="testimonial-scroller__edge testimonial-scroller__edge--right" aria-hidden="true" />
    </div>
  );
}
