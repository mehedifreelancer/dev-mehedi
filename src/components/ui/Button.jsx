import { Link } from 'react-router-dom';

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60';

const variants = {
  primary:
    'grad-bg text-white shadow-[0_8px_30px_-8px] shadow-accent-2/60 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-10px] hover:shadow-accent/70',
  outline:
    'border border-line bg-surface/50 text-fg hover:-translate-y-0.5 hover:border-accent/60 hover:bg-surface-2',
  ghost: 'text-muted hover:text-fg',
};

export default function Button({ to, href, variant = 'primary', className = '', children, ...props }) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (to) {
    return (
      <Link to={to} className={cls} {...props}>
        {children}
      </Link>
    );
  }
  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}
