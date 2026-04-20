import { Link } from 'react-router-dom';

export default function Button({ children, to, variant = 'primary', type = 'button' }) {
  const className = `button button--${variant}`;

  if (to) {
    return (
      <Link className={className} to={to}>
        {children}
      </Link>
    );
  }

  return (
    <button className={className} type={type}>
      {children}
    </button>
  );
}
