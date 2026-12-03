import { Star, Quote, ArrowUpRight } from 'lucide-react';
import { SiFiverr } from 'react-icons/si';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';
import { testimonials } from '../../data/testimonials';
import { profile } from '../../data/profile';
import { asset } from '../../lib/assets';

function Card({ t }) {
  const img = asset('clients', t.image);
  return (
    <figure className="flex w-[300px] shrink-0 flex-col rounded-2xl border border-line bg-surface p-6 sm:w-[360px]">
      <div className="flex items-center justify-between">
        <div className="flex gap-0.5 text-glow" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
          ))}
        </div>
        <Quote size={22} className="text-accent/30" />
      </div>
      <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-fg/90">“{t.text}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4">
        {img ? (
          <img src={img} alt="" loading="lazy" className="h-10 w-10 rounded-full object-cover" />
        ) : (
          <span className="grad-bg grid h-10 w-10 place-items-center rounded-full font-semibold text-white uppercase">
            {t.name[0]}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{t.name}</p>
          <p className="flex items-center gap-1.5 text-xs text-muted">
            <img src={asset('flags', t.flag)} alt="" className="h-2.5 w-auto rounded-[2px]" />
            {t.country}
          </p>
        </div>
        <SiFiverr size={36} className="text-[#1DBF73]" aria-label="via Fiverr" />
      </figcaption>
    </figure>
  );
}

function Row({ items, reverse }) {
  return (
    <div className="group overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
      <div
        className={`flex w-max gap-5 py-2 group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap ${
          reverse ? 'animate-marquee-rev' : 'animate-marquee'
        }`}
      >
        {items.map((t) => (
          <Card key={t.name} t={t} />
        ))}
        {items.map((t) => (
          <div key={`${t.name}-dup`} aria-hidden="true" className="motion-reduce:hidden">
            <Card t={t} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  const half = Math.ceil(testimonials.length / 2);
  return (
    <Section
      id="testimonials"
      index="06"
      label="testimonials"
      title="Client Testimonials"
      intro="What clients from Australia, the UK, Canada, Ireland and beyond said about working with me — every one of them five stars."
      className="overflow-hidden"
    >
      <Reveal className="-mx-4 space-y-5 sm:-mx-6">
        <Row items={testimonials.slice(0, half)} />
        <Row items={testimonials.slice(half)} reverse />
      </Reveal>
      <Reveal className="mt-10 text-center">
        <a
          href={profile.reviewsSource}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
        >
          View the original reviews <ArrowUpRight size={15} />
        </a>
      </Reveal>
    </Section>
  );
}
