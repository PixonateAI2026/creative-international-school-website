import { Link, useParams } from 'react-router-dom';
import PageTransition from '../../components/common/PageTransition.jsx';
import { learningSpaces } from '../../data/learningSpaces.js';

export default function LearningSpaceDetail() {
  const { slug } = useParams();
  const space = learningSpaces.find((item) => item.slug === slug);

  if (!space) {
    return (
      <PageTransition>
        <section className="section learning-detail-page">
          <div className="container">
            <p className="eyebrow">Learning Space</p>
            <h1>Learning space not found</h1>
            <Link className="button button--outline" to="/learning-space">
              Back to Learning Space
            </Link>
          </div>
        </section>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <section className="section learning-detail-page">
        <div className="container learning-detail-page__grid">
          <div className="learning-detail-page__media">
            <img src={space.image} alt={space.title} />
            <span>{space.eyebrow}</span>
          </div>

          <div className="learning-detail-page__content">
            <p className="eyebrow">Learning Space</p>
            <h1>{space.title}</h1>
            <p className="learning-detail-page__lead">{space.summary}</p>
            <div className="learning-detail-page__panel">
              <p>{space.text}</p>
            </div>
            <Link className="button button--outline" to="/learning-space">
              Back to Learning Space
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
