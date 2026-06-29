import PageTransition from '../../components/common/PageTransition.jsx';
import SectionTitle from '../../components/common/SectionTitle.jsx';
import { assetPath } from '../../utils/assets.js';

const disclosureDocuments = [
  {
    name: 'Recognition Certificate',
    file: 'Recognition Certificate.pdf',
  },
  {
    name: 'SARAS Mandatory Disclosure Details',
    file: 'Mandatory-Disclosure-Details-_-SARAS-4.0.pdf',
  },
  {
    name: 'Affiliation Letter',
    file: 'Affiliation-Letter.pdf',
  },
  {
    name: 'School Building Certificate',
    file: 'School Building Certificate.pdf',
  },
  {
    name: 'Affidavit for CBSE Final',
    file: 'AFFIDAVIT FOR CBSE FINAL.pdf',
  },
  {
    name: 'Student Strength',
    file: 'Student Strength.pdf',
  },
  {
    name: 'School Management Committee',
    file: 'School Management Committee.pdf',
  },
  {
    name: 'School Grievance Committee',
    file: 'School Grievance Committee.pdf',
  },
  {
    name: 'Fire Safety Certificate',
    file: 'Fire Safety Certificate.pdf',
  },
  {
    name: 'Trust Registration',
    file: ' Trust Registration.pdf',
  },
  {
    name: 'Land Certificate',
    file: 'Land Certificate.pdf',
  },
  {
    name: 'Safe Drinking Water Certificate',
    file: 'Safe Drinking Water Certificate.pdf',
  },
  {
    name: 'PTA Committee',
    file: 'PTA Committee.pdf',
  },
  {
    name: 'DEO Certificate',
    file: ' DEO Certificate.pdf',
  },
  {
    name: 'POSCO Committee',
    file: 'POSCO Committee.pdf',
  },
  {
    name: 'Annual Academic Calendar 2023',
    file: 'Annual Academic Calendar 2023.pdf',
  },
  {
    name: 'Natural Class Growth',
    file: ' Natural Class Growth.pdf',
  },
  {
    name: 'NOC for Affiliation of CBSE',
    file: 'NOC for Affiliation of CBSE .pdf',
  },
  {
    name: 'Trust Committee',
    file: 'Trust Committee.pdf',
  },
  {
    name: 'Fees Structure',
    file: 'fees structure.pdf',
  },
];

function getDisclosureHref(file) {
  return assetPath(`/disclosures/${encodeURIComponent(file)}`);
}

export default function Disclosure() {
  return (
    <PageTransition>
      <section className="page-hero page-hero--disclosure">
        <div className="container">
          <p className="eyebrow">Mandatory Disclosure</p>
          <h1>Public Documents</h1>
          <p>Official school documents for the academic session 2025-26.</p>
        </div>
      </section>
      <section className="section section--soft">
        <div className="container">
          <SectionTitle
            eyebrow="Documents"
            title="Mandatory Disclosure"
            // text="Select a document name to open the PDF in your browser."
          />
          <div className="disclosure-grid">
            {disclosureDocuments.map((document) => (
              <a
                className="disclosure-card"
                href={getDisclosureHref(document.file)}
                key={document.name}
                target="_blank"
                rel="noreferrer"
              >
                <span>{document.name}</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 3h7v7h-2.2V6.8l-8.9 8.9-1.6-1.6 8.9-8.9H14V3ZM5.6 5.3h5.2v2.2H6.7v9.8h9.8v-4.1h2.2v5.2c0 .6-.5 1.1-1.1 1.1h-12c-.6 0-1.1-.5-1.1-1.1v-12c0-.6.5-1.1 1.1-1.1Z" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
