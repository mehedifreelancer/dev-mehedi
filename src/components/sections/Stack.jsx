import Section from '../ui/Section';
import Reveal from '../ui/Reveal';
import { skillGroups } from '../../data/skills';
import { profile } from '../../data/profile';
import photo from '../../assets/profile-alt.webp';

// One vertical, endlessly scrolling column of skills. The list is rendered
// twice so the -50% translate loops seamlessly.
function Column({ group, index }) {
  const anim = index % 2 ? 'animate-marquee-down' : 'animate-marquee-up';
  return (
    <div className="flex min-w-0 flex-col">
      <div className="mb-3 flex items-baseline justify-between gap-2 px-1">
        <h3 className="truncate text-sm font-semibold">{group.title}</h3>
        <span className="font-mono text-[11px] text-muted">{group.skills.length}</span>
      </div>
      <div className="group relative h-[300px] overflow-hidden rounded-2xl border border-line bg-surface/50 px-2 [mask-image:linear-gradient(to_bottom,transparent,#000_14%,#000_86%,transparent)] motion-reduce:h-auto motion-reduce:[mask-image:none] sm:h-[440px]">
        <ul className={`flex flex-col pt-2 group-hover:[animation-play-state:paused] motion-reduce:animate-none ${anim}`}>
          {[...group.skills, ...group.skills].map(({ name, icon: Icon, color }, i) => {
            const dup = i >= group.skills.length;
            return (
              <li
                key={`${name}-${i}`}
                aria-hidden={dup || undefined}
                className={`pb-2 ${dup ? 'motion-reduce:hidden' : ''}`}
              >
                <div className="flex flex-col items-center gap-2 rounded-xl border border-line bg-surface-2 px-2 py-4 text-center transition-colors hover:border-accent/50">
                  <Icon size={26} style={{ color }} aria-hidden="true" />
                  <span className="text-[11px] leading-tight text-fg/90 sm:text-xs">{name}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default function Stack() {
  return (
    <Section
      id="stack"
      index="03"
      label="tech stack"
      title={
        <>
          Stacks and tools I’ve <span className="grad-text">worked with</span>
        </>
      }
      intro="Front-end is where I’m strongest and most focused. The back-end tools are ones I’ve used to ship real products — which is why I build front ends that fit the whole system."
      className="overflow-hidden"
    >
      <div className="grid items-center gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        {/* portrait */}
        <Reveal className="relative mx-auto w-full max-w-[340px] lg:max-w-none">
          <div aria-hidden="true" className="grad-bg absolute inset-0 translate-x-4 translate-y-4 rotate-3 rounded-[2rem] opacity-60" />
          <div aria-hidden="true" className="absolute -inset-8 -z-10 rounded-full bg-accent/10 blur-[80px]" />
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface">
            <img
              src={photo}
              alt={`${profile.name} — close-up portrait`}
              width="700"
              height="862"
              loading="lazy"
              className="aspect-[700/862] w-full object-cover contrast-[1.05] grayscale"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-accent-2/35 mix-blend-color" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
            <div aria-hidden="true" className="grid-bg absolute inset-0 opacity-40 mix-blend-overlay" />
          </div>

          {/* code card */}
          <div className="glass absolute -right-3 -bottom-10 w-[280px] rounded-2xl p-4 font-mono text-[11px] leading-relaxed whitespace-nowrap shadow-2xl sm:-right-10 sm:w-[310px] sm:text-xs">
            <div className="mb-2 flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            </div>
            <p>
              <span className="text-accent-2">const</span> <span className="text-fg">mehedi</span> = {'{'}
            </p>
            <p className="pl-4">
              <span className="text-accent">core</span>: [<span className="text-glow">'React'</span>,{' '}
              <span className="text-glow">'Next.js'</span>],
            </p>
            <p className="pl-4">
              <span className="text-accent">experienced</span>: [<span className="text-glow">'Node.js'</span>,{' '}
              <span className="text-glow">'Laravel'</span>],
            </p>
            <p className="pl-4">
              <span className="text-accent">mindset</span>: <span className="text-glow">'end-to-end'</span>,
            </p>
            <p>{'};'}</p>
          </div>
        </Reveal>

        {/* vertical sliders */}
        <Reveal delay={0.1} className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {skillGroups.map((g, i) => (
            <Column key={g.title} group={g} index={i} />
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
