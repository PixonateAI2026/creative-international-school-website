import PageTransition from '../../components/common/PageTransition.jsx';
import SectionTitle from '../../components/common/SectionTitle.jsx';

export default function LearningSpace() {
  return (
    <PageTransition>
      <section className="page-hero page-hero--learning">
        <div className="container">
          <p className="eyebrow">Learning Space</p>
          <h1>Rooms for reading, making, testing, and playing</h1>
          <p>Labs, library corners, activity rooms, and sports areas support active learning.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionTitle title="Learning Areas" text="Every space encourages attention, participation, and curiosity." />
          <div className="feature-grid">
            <article className="feature">
              <h3>Library</h3>
              <p>Daily reading habits, reference work, storytelling, and quiet study.</p>
            </article>
            <article className="feature">
              <h3>Labs</h3>
              <p>Science, mathematics, and computer activities with supervised practice.</p>
            </article>
            <article className="feature">
              <h3>Sports</h3>
              <p>Fitness, teamwork, competition, and confidence through regular play.</p>
            </article>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
