import PageTransition from '../../components/common/PageTransition.jsx';
import SectionTitle from '../../components/common/SectionTitle.jsx';

export default function School() {
  return (
    <PageTransition>
      <section className="page-hero page-hero--school">
        <div className="container">
          <p className="eyebrow">About</p>
          <h1>Creative International School</h1>
          <p>Rooted in values, strengthened by academics, and open to the world.</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <SectionTitle
            title="Our School"
            text="Creative International School supports learners from foundational years through senior classes with a culture of inquiry, respect, and consistent effort."
          />
          <p>
            Classrooms are designed for participation. Students read, solve, build, present, play,
            reflect, and improve through guided routines. The school values punctuality, kindness,
            neat work, honest questions, and responsibility.
          </p>
        </div>
      </section>
    </PageTransition>
  );
}
