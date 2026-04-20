import SectionTitle from '../common/SectionTitle.jsx';

const features = [
  {
    title: 'Digital Based Smart Classes',
    text: 'Interactive lessons, visual explanations, and digital tools make classroom learning clearer and more engaging.',
    image:
      'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Ultra Modern Facilities',
    text: 'Well-planned spaces support academics, activities, sports, creativity, and everyday student comfort.',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Child Health Check-up',
    text: 'Regular health awareness and check-ups help students stay safe, active, and ready to learn.',
    image:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Highly Qualified & Visionary Management',
    text: 'Experienced leadership guides the school with clear standards, future planning, and accountable systems.',
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Dedicated & Empathetic Teachers',
    text: 'Caring teachers give personal attention, encourage questions, and support steady academic growth.',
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
        <div className={`feature-grid ${features.length === 5 ? 'feature-grid--five' : ''}`.trim()}>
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
