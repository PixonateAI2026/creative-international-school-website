import { useState } from 'react';
import PageTransition from '../../components/common/PageTransition.jsx';
import SectionTitle from '../../components/common/SectionTitle.jsx';
import { faculty } from '../../data/faculty.js';

const designationOrder = {
  Principal: 1,
  'Co-Ordinator': 2,
  Teacher: 3,
  Supervisor: 4,
  Clerk: 5,
};

const sortedFaculty = [...faculty].sort((a, b) => {
  const rankA = designationOrder[a.designation] || 99;
  const rankB = designationOrder[b.designation] || 99;

  if (rankA !== rankB) {
    return rankA - rankB;
  }

  return a.name.localeCompare(b.name);
});

const initialFacultyCount = 8;

export default function Faculty() {
  const [showAll, setShowAll] = useState(false);
  const visibleFaculty = showAll ? sortedFaculty : sortedFaculty.slice(0, initialFacultyCount);

  return (
    <PageTransition>
      <section className="section faculty-page">
        <div className="container">
          <SectionTitle
            eyebrow="School Faculty"
            title="Our Pillars of Strength"
            text="Meet the faculty members who support learning, discipline, activities, and everyday growth."
          />

          <div className="faculty-photo-grid">
            {visibleFaculty.map((member) => (
              <article className="faculty-photo-card" key={member.name}>
                <img src={member.photo} alt={member.name} />
                <div>
                  <h3>{member.name}</h3>
                  <p>{member.designation}</p>
                </div>
              </article>
            ))}
          </div>

          {!showAll && sortedFaculty.length > initialFacultyCount ? (
            <div className="faculty-actions">
              <button className="see-more" type="button" onClick={() => setShowAll(true)}>
                See More
              </button>
            </div>
          ) : null}
        </div>
      </section>
    </PageTransition>
  );
}
