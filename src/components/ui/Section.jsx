import Reveal from './Reveal';

export default function Section({ id, index, label, title, intro, children, className = '' }) {
  return (
    <section id={id} className={`relative py-24 md:py-32 ${className}`}>
      <div className="container-x">
        <Reveal className="mb-12 max-w-2xl md:mb-16">
          <p className="font-mono text-sm text-accent">
            <span className="text-muted">{index} /</span> {label}
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">{title}</h2>
          {intro && <p className="mt-4 text-base text-muted md:text-lg">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
