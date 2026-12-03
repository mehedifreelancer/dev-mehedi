import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Server } from 'lucide-react';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';
import { expertise, endToEnd } from '../../data/skills';

function Bar({ name, level, icon: Icon, color, delay, muted }) {
  return (
    <li>
      <div className="mb-2 flex items-center justify-between gap-3 text-sm">
        <span className="flex items-center gap-2.5 font-medium">
          <Icon size={16} style={{ color }} aria-hidden="true" />
          {name}
        </span>
        <span className="font-mono text-xs text-muted">{level}%</span>
      </div>
      <div
        className="h-2 overflow-hidden rounded-full bg-surface-2"
        role="progressbar"
        aria-label={name}
        aria-valuenow={level}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <motion.div
          className={`relative h-full rounded-full ${muted ? 'bg-gradient-to-r from-accent-2/70 to-accent-2' : 'grad-bg'}`}
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay }}
        />
      </div>
    </li>
  );
}

function Tag({ children, strong }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] ${
        strong ? 'grad-bg text-white' : 'border border-accent-2/40 bg-accent-2/10 text-[#a5b4fc]'
      }`}
    >
      {strong ? <Sparkles size={12} /> : <Server size={12} />}
      {children}
    </span>
  );
}

export default function Expertise() {
  const { frontend, backend, workflow } = expertise;
  return (
    <Section
      id="expertise"
      index="05"
      label="stack vs expertise"
      title={
        <>
          Strong in <span className="grad-text">front-end</span>. Experienced in back-end.
        </>
      }
      intro="Front-end is my focus and my strongest skill set. Back-end is hands-on experience I’ve shipped with — so I understand a product end to end, not just the screen."
    >
      <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr]">
        {/* front-end: strong & focused */}
        <Reveal className="relative overflow-hidden rounded-2xl border border-accent/30 bg-surface p-6 shadow-[0_30px_80px_-40px] shadow-accent/40 sm:p-8">
          <div aria-hidden="true" className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-accent/15 blur-3xl" />
          <div className="relative flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-2xl font-semibold">{frontend.title}</h3>
            <Tag strong>{frontend.tag}</Tag>
          </div>
          <p className="relative mt-2 text-sm text-muted">{frontend.blurb}</p>
          <ul className="relative mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {frontend.items.map((item, i) => (
              <Bar key={item.name} {...item} delay={0.1 + i * 0.05} />
            ))}
          </ul>
        </Reveal>

        <div className="grid gap-6">
          {/* back-end: experienced */}
          <Reveal delay={0.1} className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-2xl font-semibold">{backend.title}</h3>
              <Tag>{backend.tag}</Tag>
            </div>
            <p className="mt-2 text-sm text-muted">{backend.blurb}</p>
            <ul className="mt-8 space-y-6">
              {backend.items.map((item, i) => (
                <Bar key={item.name} {...item} muted delay={0.15 + i * 0.06} />
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <h3 className="text-lg font-semibold">{workflow.title}</h3>
            <ul className="mt-6 space-y-6">
              {workflow.items.map((item, i) => (
                <Bar key={item.name} {...item} muted delay={0.2 + i * 0.06} />
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      {/* end-to-end strip */}
      <Reveal delay={0.1} className="mt-6 rounded-2xl border border-line bg-surface/60 p-6 sm:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="text-lg font-semibold">End-to-end product understanding</h3>
          <p className="flex items-center gap-4 font-mono text-[11px] text-muted">
            <span className="flex items-center gap-1.5">
              <span className="grad-bg h-2 w-2 rounded-full" /> core strength
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-accent-2/70" /> experienced
            </span>
          </p>
        </div>
        <ol className="mt-6 flex flex-wrap items-center gap-2">
          {endToEnd.map((step, i) => (
            <li key={step.label} className="flex items-center gap-2">
              <span
                className={`rounded-full px-4 py-2 text-sm font-medium ${
                  step.level === 'core'
                    ? 'grad-bg text-white shadow-[0_6px_20px_-8px] shadow-accent/60'
                    : 'border border-accent-2/40 bg-accent-2/10 text-[#c7d2fe]'
                }`}
              >
                {step.label}
              </span>
              {i < endToEnd.length - 1 && <ArrowRight size={14} className="text-muted" aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
