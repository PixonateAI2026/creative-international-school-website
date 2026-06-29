import Button from '../common/Button.jsx';
import SectionTitle from '../common/SectionTitle.jsx';

const highlights = [
  'Recognized by the Government of Maharashtra',
  'Balanced focus on academics, values, and activities',
];

export default function AboutPreview() {
  return (
    <section className="section section--split about-preview">
      <div className="container about-preview__grid">
        <div className="about-preview__content">
          <SectionTitle
            eyebrow="About Us"
            title="A caring campus built for confident learning"
            text="Creative International School in Shahada, Nandurbar brings strong academics, practical activities, and everyday discipline together in one student-focused environment."
          />
          {/* <p className="about-preview__lead">
            Established in 2017, the school currently runs from Nursery to Std. 8 and is preparing
            for higher classes with a clear path toward CBSE affiliation.
          </p> */}
          <div className="about-preview__highlights">
            {highlights.map((highlight) => (
              <span key={highlight}>{highlight}</span>
            ))}
          </div>
          <div className="stats about-preview__stats">
            <div className="about-preview__stat about-preview__stat--gold">
              <strong>9+</strong>
              <span>Years</span>
            </div>
            <div className="about-preview__stat about-preview__stat--teal">
              <strong>Nursery - Grade 10</strong>
              <span>Classes</span>
            </div>
            <div className="about-preview__stat about-preview__stat--pink">
              <strong>2017</strong>
              <span>Established</span>
            </div>
          </div>
          <div className="about-preview__actions">
            <Button to="/about/school">Explore Our School</Button>
            <Button to="/admission" variant="outline">
              Admission Details
            </Button>
          </div>
        </div>
        <div className="about-preview__media">
          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1100&q=80"
            alt="Teacher guiding students in a bright classroom"
          />
          <div className="about-preview__badge">
            <strong>Purposeful learning</strong>
            <span>Academics, creativity, discipline, and care.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
