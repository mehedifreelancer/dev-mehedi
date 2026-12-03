import { Link } from 'react-router-dom';
import { Briefcase, CalendarDays, MapPin, ArrowUpRight, GraduationCap } from 'lucide-react';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';
import { companies, education } from '../../data/experience';
import { asset } from '../../lib/assets';

function Logo({ src, name }) {
  if (!src) {
    const initials = name
      .split(/\s+/)
      .filter((w) => /^[A-Z]/.test(w))
      .slice(0, 2)
      .map((w) => w[0])
      .join('');
    return (
      <span className="grad-bg grid h-12 w-12 shrink-0 place-items-center rounded-xl font-display text-lg font-bold text-white">
        {initials}
      </span>
    );
  }
  return (
    <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl border border-line bg-white p-1">
      <img src={asset('companies', src)} alt={`${name} logo`} loading="lazy" className="h-full w-full object-contain" />
    </span>
  );
}

const chip =
  'inline-flex items-center gap-1 rounded-full border border-line bg-surface-2 px-3 py-1 font-mono text-xs text-muted transition-colors hover:border-accent/50 hover:text-accent';

export default function Experience() {
  return (
    <Section
      id="experience"
      index="04"
      label="experience"
      title="Where I’ve sharpened my skills"
      intro="Seven years across product companies and a US consultancy — leading front-end work, with real back-end experience along the way."
      className="bg-gradient-to-b from-transparent via-surface/40 to-transparent"
    >
      <div className="grid gap-14 lg:grid-cols-[1.35fr_0.65fr]">
        {/* timeline */}
        <ol className="relative space-y-6 border-l border-line pl-8">
          <span
            aria-hidden="true"
            className="absolute top-0 -left-px h-40 w-px bg-gradient-to-b from-accent to-transparent"
          />
          {companies.map((c, i) => (
            <Reveal as="li" key={c.name} delay={i * 0.06} className="relative">
              <span
                className={`absolute top-7 -left-[41px] grid h-[18px] w-[18px] place-items-center rounded-full border bg-ink ${
                  c.current ? 'border-emerald-400/70' : 'border-accent/60'
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${c.current ? 'animate-pulse bg-emerald-400' : 'bg-accent'}`} />
              </span>
              <div className="rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent/40 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-center gap-4">
                    <Logo src={c.logo} name={c.name} />
                    <div>
                      <h3 className="text-lg leading-snug font-semibold">{c.name}</h3>
                      <p className="mt-0.5 flex items-center gap-1.5 text-sm text-accent">
                        <Briefcase size={13} /> {c.role}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted sm:flex-col sm:items-end sm:text-right">
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <CalendarDays size={12} /> {c.period}
                      {c.current && (
                        <span className="ml-1 rounded-full bg-emerald-400/10 px-2 py-0.5 text-emerald-300">Current</span>
                      )}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={12} /> {c.location}
                    </span>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">{c.summary}</p>
                {c.projects?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {c.projects.map((p) =>
                      p.to ? (
                        <Link key={p.label} to={p.to} className={chip}>
                          {p.label} <ArrowUpRight size={12} />
                        </Link>
                      ) : (
                        <a key={p.label} href={p.url} target="_blank" rel="noopener noreferrer" className={chip}>
                          {p.label} <ArrowUpRight size={12} />
                        </a>
                      ),
                    )}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </ol>

        <div className="space-y-12">
          {/* education */}
          <div>
            <Reveal>
              <h3 className="font-mono text-sm text-muted">// education</h3>
            </Reveal>
            <div className="mt-6 space-y-3">
              {education.map((e, i) => (
                <Reveal
                  key={e.degree}
                  delay={i * 0.06}
                  className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-5"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                    <GraduationCap size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold leading-snug">{e.degree}</p>
                    {e.school && <p className="mt-0.5 text-sm text-muted">{e.school}</p>}
                    <p className="mt-1 font-mono text-xs text-accent/80">{e.year}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
