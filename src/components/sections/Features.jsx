import SectionTitle from '../common/SectionTitle.jsx';

const features = [
  {
    title: 'Safe and Secure Environment',
    text: 'A caring campus culture, attentive supervision, and clear routines help students feel safe every day.',
    image:
      'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Highly Qualified and Visionary Management',
    text: 'Experienced leadership guides the school with clear standards, future planning, and accountable systems.',
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Holistic Development',
    text: 'Academics, values, health, arts, activities, and sports work together for balanced student growth.',
    image:
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Strong Fundamental Concepts',
    text: 'Learning focuses on fundamental concepts, creativity, and critical thinking from the early years onward.',
    image:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80',
  },
];

export default function Features() {
  return (
    <section className="section section--soft features-section">
      <div className="container">
        <SectionTitle
          eyebrow="Why Choose Us"
          title="Creative International School"
          text="A modern learning environment with thoughtful facilities, caring teachers, and programs that support every child."
        />
        <div className={`feature-grid ${features.length === 4 ? 'feature-grid--four' : ''}`.trim()}>
          {features.map((feature) => (
            <article className="feature" key={feature.title}>
              <img src={feature.image} alt={feature.title} />
              <div className="feature__body">
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
