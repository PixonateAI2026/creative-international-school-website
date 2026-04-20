import useScrollReveal from '../../hooks/useScrollReveal.js';

export default function PageTransition({ children, className = '' }) {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
