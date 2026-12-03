import { Download, Mail } from 'lucide-react';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import { profile } from '../../data/profile';
import { companies } from '../../data/experience';
import { testimonials } from '../../data/testimonials';

const stats = [
  { value: `${profile.yearsExperience}+`, label: 'Years of experience' },
  { value: `${profile.projectsShipped}+`, label: 'Projects shipped' },
  { value: companies.length, label: 'Companies' },
  { value: testimonials.length, label: 'Five-star client reviews' },
];

export default function About() {
  return (
    <Section
      id="about"
      index="02"
      label="about me"
      title={
        <>
          Front-end craft, <span className="grad-text">full-stack</span> understanding.
        </>
      }
    >
      <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted md:text-lg">
          {profile.about.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
          <div className="flex flex-wrap gap-3 pt-4">
            <Button href={profile.cv} download="Mehedi-Hasan-CV.pdf">
              <Download size={16} /> Download CV
            </Button>
            <Button to="/#contact" variant="outline">
              <Mail size={16} /> Get in touch
            </Button>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.08}
              className="group relative overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/40"
            >
              <div className="absolute -top-10 -right-10 h-28 w-28 rounded-full bg-accent-2/10 blur-2xl transition-colors group-hover:bg-accent/20" />
              <p className="font-display text-4xl font-bold md:text-5xl">
                <span className="grad-text">{s.value}</span>
              </p>
              <p className="mt-2 text-sm text-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
