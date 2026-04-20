import PageTransition from '../../components/common/PageTransition.jsx';
import SectionTitle from '../../components/common/SectionTitle.jsx';

const disclosureDocuments = [
  {
    name: 'Student Strength',
    href: '/disclosures/Student%20Strength.pdf',
  },
  {
    name: 'School Management Committee',
    href: '/disclosures/School%20Management%20Committee.pdf',
  },
  {
    name: 'School Grievance Committee',
    href: '/disclosures/School%20Grievance%20Committee.pdf',
  },
  {
    name: 'Fire Safety Certificate',
    href: '/disclosures/Fire%20Safety%20Certificate.pdf',
  },
  {
    name: 'Safe Drinking Water Certificate',
    href: '/disclosures/Safe%20Drinking%20Water%20Certificate.pdf',
  },
  {
    name: 'PTA Committee',
    href: '/disclosures/PTA%20Committee.pdf',
  },
  {
    name: 'POSCO Committee',
    href: '/disclosures/POSCO%20Committee.pdf',
  },
  {
    name: 'Fees Structure',
    href: '/disclosures/fees%20structure.pdf',
  },
];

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
                href={document.href}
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
