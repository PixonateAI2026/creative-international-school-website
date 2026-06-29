import PageTransition from '../../components/common/PageTransition.jsx';
import { assetPath } from '../../utils/assets.js';

const directorFocus = [
  { title: 'Basic education with strong foundations', label: '01' },
  { title: 'Communication skills', label: '02' },
  { title: 'Art and craft hobbies', label: '03' },
  { title: 'Dance and music for mental wellbeing', label: '04' },
  { title: 'Sports for physical education', label: '05' },
];

export default function Director() {
  return (
    <PageTransition>
      <section className="section director-page">
        <div className="container director-page__grid">
          <div className="director-page__media">
            <img
              src={assetPath('/faculty/Director.png')}
              alt="School director"
            />
            <div className="director-page__label">
              <strong>Director</strong>
              <span>Creative International School</span>
            </div>
          </div>

          <div className="director-page__content">
            <p className="eyebrow">Director's Message</p>
            <h1>Education prepares children for life with courage and confidence</h1>

            <div className="leadership-message">
              <blockquote>
                Education does not only prepare you to be successful in your profession. It prepares
                you to face the problems that come across in life, handle them successfully, and
                lead a happy life.
              </blockquote>

              <p>
                We have to empower all young minds to embrace learning, achieve their personal best,
                and build their emotional, social, and physical wellbeing.
              </p>

              <p>
                Based in a semi-rural town, our major focus is to provide basic education along
                with hand holding for extracurricular activities like communication skills, art and
                craft hobbies, dance and music for mental wellbeing, and sports to excel in physical
                education.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft director-focus-section">
        <div className="container">
          <div className="director-focus-section__header">
            <p className="eyebrow">Our Focus</p>
            <h2>Balanced growth for every learner</h2>
          </div>

          <div className="director-focus-grid">
            {directorFocus.map((item) => (
              <article className="director-focus-card" key={item.title}>
                <span>{item.label}</span>
                <h3>{item.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
