import PageTransition from '../../components/common/PageTransition.jsx';
import { assetPath } from '../../utils/assets.js';

const principalValues = [
  { title: 'Hard work with consistency', label: 'Effort' },
  { title: 'Courage during challenges', label: 'Courage' },
  { title: 'Grace in success', label: 'Balance' },
  { title: 'Strength after failure', label: 'Resilience' },
];

export default function Principal() {
  return (
    <PageTransition>
      <section className="section principal-page">
        <div className="container principal-page__grid">
          <div className="principal-page__content">
            <p className="eyebrow">Principal's Message</p>
            <h1>Preparing students to face every challenge boldly</h1>

            <div className="leadership-message">
              <blockquote>
                Success comes to those who work hard and stays with those who do not rest on the
                laurels of the past.
              </blockquote>

              <p>
                As it is rightly said, problems will come in life, but we need to prepare our
                students to face challenges boldly and handle success meticulously.
              </p>

              <p>
                It is very easy to be happy and successful in life, but the real challenge is when
                we have to face failure and come out of it.
              </p>
            </div>
          </div>

          <div className="principal-page__media">
            <img
              src={assetPath('/faculty/Anita-Chaudhari.png')}
              alt="Ms. Anita Chaudhari, principal"
            />
            <div className="principal-page__badge">
              <h3>PRINCIPAL</h3>
              <strong> Ms. Anita Chaudhari </strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft principal-values-section">
        <div className="container">
          <div className="principal-values-section__header">
            <p className="eyebrow">Leadership Values</p>
            <h2>Confidence built through effort and resilience</h2>
          </div>

          <div className="principal-values-grid">
            {principalValues.map((value) => (
              <article className="principal-value-card" key={value.title}>
                <span>{value.label}</span>
                <h3>{value.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
