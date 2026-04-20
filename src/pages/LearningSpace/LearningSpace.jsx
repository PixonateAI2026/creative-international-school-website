import { Link } from 'react-router-dom';
import PageTransition from '../../components/common/PageTransition.jsx';
import SectionTitle from '../../components/common/SectionTitle.jsx';
import { learningSpaces } from '../../data/learningSpaces.js';

export default function LearningSpace() {
  const remainder = learningSpaces.length % 3;
  const gridClassName = `learning-space-grid ${
    remainder === 1 ? 'learning-space-grid--remainder-one' : ''
  } ${remainder === 2 ? 'learning-space-grid--remainder-two' : ''}`.trim();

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
        <div className="container learning-space-page">
          <SectionTitle
            title="Learning Areas"
            text="Every space encourages attention, participation, curiosity, and hands-on learning."
          />
          <div className={gridClassName}>
            {learningSpaces.map((space) => (
              <Link className="learning-space-card" to={`/learning-space/${space.slug}`} key={space.slug}>
                <img src={space.image} alt={space.title} />
                <div>
                  <span>{space.eyebrow}</span>
                  <h3>{space.title}</h3>
                  <p>{space.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
