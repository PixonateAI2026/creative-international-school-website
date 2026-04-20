import { Link } from 'react-router-dom';
import { navigation } from '../../data/navigation.js';
import { schoolContact } from '../../utils/contact.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <h2>Creative International School</h2>
          <p>Curious minds, steady values, and confident futures.</p>
        </div>
        <div>
          <h3>Explore</h3>
          {navigation.map((item) => (
            <Link key={item.label} to={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <div>
          <h3>Contact</h3>
          <p>{schoolContact.address}</p>
          <p>{schoolContact.phone}</p>
          <p>{schoolContact.email}</p>
        </div>
      </div>
      <div className="footer__bottom">© 2026 Creative International School</div>
    </footer>
  );
}
