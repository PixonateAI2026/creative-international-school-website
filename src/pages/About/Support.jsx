import PageTransition from '../../components/common/PageTransition.jsx';
import SectionTitle from '../../components/common/SectionTitle.jsx';

const supportServices = [
  {
    title: 'Hygienic & Healthy Food',
    label: 'Nutrition',
    image: 'https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&w=900&q=80',
    text: 'Children get fresh food while developing good eating habits and dining etiquette.',
  },
  {
    title: 'Health - Regular Medical Checkup',
    label: 'Wellbeing',
    image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80',
    text:
      'A clean campus, first aid support, and a full-time nurse help students during medical emergencies and general illness. Medical, dental, and eye checkups are organised at school, with student health reports generated in the ERP system. Mother-daughter and father-son puberty lectures are conducted by doctors for better awareness and mutual understanding between parents and children.',
  },
  {
    title: 'Physical Education - Sports',
    label: 'Fitness',
    image: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=900&q=80',
    text:
      'Sports are a crucial part of student growth and help develop mental health and physical fitness. Through participation in sports and games, students gain skills, experience, and confidence that support personality development.',
  },
  {
    title: 'Career Counselling',
    label: 'Guidance',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80',
    text:
      'Students receive guidance to understand their strengths, interests, study choices, and future career pathways with better clarity.',
  },
];

export default function Support() {
  return (
    <PageTransition>
      <section className="section support-page">
        <div className="container">
          <SectionTitle
            eyebrow="Support"
            title="Care, health, and growth beyond the classroom"
            text="Students receive everyday support through healthy food habits, medical care, sports, and a clean, safe campus environment."
          />

          <div className="support-service-grid">
            {supportServices.map((service) => (
              <article className="support-service-card" key={service.title}>
                <div className="support-service-card__media">
                  <img src={service.image} alt={service.title} />
                  <span>{service.label}</span>
                </div>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
