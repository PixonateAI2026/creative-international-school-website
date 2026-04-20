export default function TestimonialCard({ testimonial }) {
  return (
    <article className="testimonial-card">
      <div className="testimonial-card__author">
        {testimonial.image ? (
          <img src={testimonial.image} alt={testimonial.name} />
        ) : null}
        <div>
          <h3>{testimonial.name}</h3>
          <span>{testimonial.role}</span>
        </div>
      </div>
      <p>“{testimonial.quote}”</p>
    </article>
  );
}
