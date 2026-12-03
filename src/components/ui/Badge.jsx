export default function Badge({ children, tone = 'default', className = '' }) {
  const tones = {
    default: 'border-line bg-surface-2/80 text-muted',
    accent: 'border-accent/30 bg-accent/10 text-accent',
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[11px] leading-none ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
