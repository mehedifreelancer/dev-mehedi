import { Link } from 'react-router-dom';

export default function Logo({ className = '' }) {
  return (
    <Link
      to="/"
      aria-label="Mehedi Hasan — home"
      className={`group font-mono text-[15px] font-semibold tracking-tight ${className}`}
    >
      <span className="text-accent transition-colors group-hover:text-accent-2">&lt;</span>
      <span className="text-fg">dev</span>
      <span className="grad-text">-mehedi</span>
      <span className="text-accent transition-colors group-hover:text-accent-2"> /&gt;</span>
    </Link>
  );
}
