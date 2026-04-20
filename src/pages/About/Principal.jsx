import PageTransition from '../../components/common/PageTransition.jsx';

export default function Principal() {
  return (
    <PageTransition>
      <section className="section profile-section">
        <div className="container split">
          <img
            src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80"
            alt="School principal"
          />
          <div>
            <p className="eyebrow">Principal</p>
            <h1>Every child deserves attention and challenge</h1>
            <p>
              The principal leads teaching practice, student wellbeing, assessments, and parent
              partnership with a focus on steady improvement.
            </p>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
