import PageTransition from '../../components/common/PageTransition.jsx';
import SectionTitle from '../../components/common/SectionTitle.jsx';
import { faculty } from '../../data/faculty.js';

export default function Faculty() {
  return (
    <PageTransition>
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Faculty"
            title="Teachers who know their learners"
            text="Subject knowledge, classroom warmth, and regular feedback shape the school day."
          />
          <div className="faculty-grid">
            {faculty.map((teacher) => (
              <article className="faculty-card" key={teacher.name}>
                <h3>{teacher.name}</h3>
                <p>{teacher.subject}</p>
                <span>{teacher.experience}</span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
