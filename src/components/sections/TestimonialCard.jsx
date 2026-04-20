export default function TestimonialCard({ testimonial }) {
  const initials = testimonial.name
    .split(' ')
    .filter((part) => !['Mr.', 'Mrs.', 'Dr.'].includes(part))
    .slice(0, 2)
    .map((part) => part[0])
    .join('');

  return (
    <article className="testimonial-card">
      <div className="testimonial-card__author">
        {testimonial.image ? (
          <img src={testimonial.image} alt={testimonial.name} />
        ) : (
          <span className="testimonial-card__avatar">{initials}</span>
        )}
        <div>
          <h3>{testimonial.name}</h3>
          <span>{testimonial.role}</span>
        </div>
      </div>
      <p>“{testimonial.quote}”</p>
    </article>
  );
}
