import PageTransition from '../../components/common/PageTransition.jsx';

export default function Director() {
  return (
    <PageTransition>
      <section className="section profile-section">
        <div className="container split">
          <img
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80"
            alt="School director"
          />
          <div>
            <p className="eyebrow">Director</p>
            <h1>Guiding growth with discipline and care</h1>
            <p>
              Our director’s office works closely with academic leaders, teachers, students, and
              families to keep the school purposeful, safe, and future-ready.
            </p>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
