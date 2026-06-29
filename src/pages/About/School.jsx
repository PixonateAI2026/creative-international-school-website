import PageTransition from '../../components/common/PageTransition.jsx';
import SectionTitle from '../../components/common/SectionTitle.jsx';
import { assetPath } from '../../utils/assets.js';

const schoolFacts = [
  { value: '2017', label: 'Established with a clear academic vision' },
  { value: 'Nursery - Grade 10', label: 'Classes' },
];



export default function School() {
  return (
    <PageTransition>
      <section
        className="page-hero page-hero--school"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(37, 40, 41, 0.86), rgba(0, 136, 141, 0.42), rgba(207, 22, 133, 0.2)), url('${assetPath('/gallery/2025-26-science-exhibition-25/01.jpg')}')`,
        }}
      >
        <div className="container">
          <p className="eyebrow">About</p>
          <h1>Creative International School</h1>
          <p>A happy, dynamic campus built for excellence, confidence, and ethical growth.</p>
        </div>
      </section>

      <section className="section school-about">
        <div className="container school-about__grid">
          <div className="school-about__content">
            <SectionTitle
              eyebrow="About Us"
              title="A modern learning environment in Shahada"
              text="Creative International School is located in Shahada, Nandurbar district, with state of art infrastructure and amenities required for an excellent learning environment."
            />
            <p>
              Creative International School was established in the year 2017. The school has
              classes from Nursery up to 10th, with a student-focused learning environment for
              steady academic and personal growth.
            </p>
            <p>
              Creative International School is recognized by the Government of Maharashtra and
              follows all regulations while maintaining high standards of education.
            </p>
          </div>

          <div className="school-about__panel" aria-label="School highlights">
            {schoolFacts.map((fact) => (
              <div className="school-about__fact" key={fact.value}>
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft school-values">
        <div className="container">
          <SectionTitle
            eyebrow="Our Direction"
            title="Learning with purpose, care, and future readiness"
            text="Our vision and mission guide how students learn, participate, communicate, and grow every day."
          />

          <div className="school-values__grid">
            <article className="school-values__card school-values__card--vision">
              <span>Our Vision</span>
              <h3>Happy, dynamic, and globally competent learners</h3>
              <p>
                To create a happy and dynamic school where children achieve excellence and become
                globally competent, high performing, and ethical citizens.
              </p>
            </article>

            <article className="school-values__card school-values__card--mission">
              <span>Our Mission</span>
              <h3>Skills for success in the 21st century</h3>
              <p>
                At Creative International School, we provide opportunities to develop skills
                necessary for success through digital learning, personal attention, sports,
                collaboration, communication, and critical thinking.
              </p>
            </article>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
