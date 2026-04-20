import SectionTitle from '../common/SectionTitle.jsx';

const infrastructureHighlights = [
  
];

export default function Infrastructure() {
  return (
    <section className="section infrastructure-wrapper">
      <div className="container infrastructure-section">
        <div className="infrastructure-section__content">
          <SectionTitle
            eyebrow="State-of-art"
            title="Infrastructure"
            text="Creative International School is located in Shahada, Nandurbar district. Our campus has state of art infrastructure equipped with all amenities required for excellent learning environment."
          />
          <div className="infrastructure-section__highlights">
            {infrastructureHighlights.map((highlight) => (
              <span key={highlight}>{highlight}</span>
            ))}
          </div>
          
        </div>
        <div className="infrastructure-section__media">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80"
            alt="Modern school infrastructure"
          />
          <div className="infrastructure-section__badge">
            <strong>Excellent learning environment</strong>
            <span>Designed for comfort, focus, and growth.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
