import { useState } from 'react';
import PageTransition from '../../components/common/PageTransition.jsx';
import Button from '../../components/common/Button.jsx';
import SectionTitle from '../../components/common/SectionTitle.jsx';
import { assetPath } from '../../utils/assets.js';

const currentYearPamphlets = [
  '/gallery/2026-27-admission-pamplet/01.jpg',
  '/gallery/2026-27-admission-pamplet/02.jpg',
  '/gallery/2026-27-admission-pamplet/03.jpg',
].map(assetPath);

const requiredDocuments = [
  'Aadhar Card',
  'L.C Certificate',
  'Photo',
  'Birth Certificate',
  'Report Card',
];

export default function Admission() {
  const [showPamphlet, setShowPamphlet] = useState(false);

  return (
    <PageTransition>
      <section className="page-hero page-hero--admission">
        <div className="container">
          <p className="eyebrow">Admission</p>
          <h1>Admissions Open for 2026-27</h1>
          <p>Begin your child’s learning journey with Creative International School.</p>
        </div>
      </section>

      <section className="section admission">
        <div className="container admission__stack">
          <div className="admission-form-panel">
            <SectionTitle eyebrow="Admission Form" title="Student Admission Form" />
            <form className="contact-form admission-form" onSubmit={(event) => event.preventDefault()}>
              <label>
                Student Name
                <input type="text" name="studentName" placeholder="Student full name" />
              </label>
              <label>
                Class for Admission
                <input type="text" name="className" placeholder="Nursery to 10th" />
              </label>
              <label>
                Parent Mobile Number
                <input type="tel" name="parentMobile" placeholder="Parent mobile number" />
              </label>
              <label>
                Address
                <textarea name="address" rows="4" placeholder="Residential address" />
              </label>
              <Button type="submit">Submit Form</Button>
            </form>
          </div>

          <div className="admission__grid">
            <div className="admission__content">
            <SectionTitle
              eyebrow="Admission Process"
              
              
            />
            <div className="admission__highlights" aria-label="Admission highlights">
              <span>Campus visit</span>
              <span>Document guidance</span>
              <span>Fee confirmation</span>
            </div>
            <ol className="steps">
              <li>
                <span>01</span>
                <strong>Submit enquiry</strong>
                Share the student details and preferred class with our team.
              </li>
              <li>
                <span>02</span>
                <strong>Campus visit and interaction</strong>
                Visit the school, meet the team, and understand the learning environment.
              </li>
              <li>
                <span>03</span>
                <strong>Required Document List</strong>
                <ul className="required-documents">
                  {requiredDocuments.map((document) => (
                    <li key={document}>{document}</li>
                  ))}
                </ul>
              </li>
              <li>
                <span>04</span>
                <strong>Fee confirmation</strong>
                Confirm the admission after fee and seat availability details are shared.
              </li>
            </ol>
            <div className="admission__actions">
              <Button to="/contact">Enquire Now</Button>
              <button
                className="see-more"
                type="button"
                onClick={() => setShowPamphlet((current) => !current)}
              >
                {showPamphlet ? 'Show Less' : 'See More'}
              </button>
            </div>
          </div>
            <figure className="admission__preview">
              <img
                className="admission__image"
                src={currentYearPamphlets[1]}
                alt="Admission pamphlet 2026-27"
              />
            </figure>
          </div>

        </div>

        {showPamphlet ? (
          <div className="container admission-pamphlet">
            <SectionTitle
              eyebrow="Admission Pamphlet"
              title="Admission Pamphlet 2026-27"
            />
            <div className="admission-pamphlet__grid">
              {currentYearPamphlets.map((image, index) => (
                <figure className="admission-pamphlet__item" key={image}>
                  <img src={image} alt={`Admission pamphlet 2026-27 page ${index + 1}`} />
                </figure>
              ))}
            </div>
          </div>
        ) : null}
      </section>
    </PageTransition>
  );
}
