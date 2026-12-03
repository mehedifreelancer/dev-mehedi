import { motion } from 'motion/react';
import { ArrowRight, Download, MapPin } from 'lucide-react';
import { SiReact, SiNextdotjs } from 'react-icons/si';
import Button from '../ui/Button';
import Socials from '../ui/Socials';
import Typewriter from '../ui/Typewriter';
import { profile } from '../../data/profile';
import photo from '../../assets/profile.webp';

const glyphs = [
  { t: '</>', c: 'top-[18%] left-[6%] text-2xl', d: 0 },
  { t: '{ }', c: 'top-[70%] left-[3%] text-xl', d: 1.2 },
  { t: '=>', c: 'top-[12%] right-[42%] text-lg', d: 2.1 },
  { t: '( )', c: 'bottom-[12%] right-[38%] text-lg', d: 0.6 },
  { t: ';', c: 'top-[30%] right-[4%] text-3xl', d: 1.6 },
];

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
});

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-28 pb-20 md:pt-36 lg:min-h-[100svh] lg:pb-28">
      {/* ---------- background ---------- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute -top-40 -left-40 h-[520px] w-[520px] animate-blob rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute top-1/4 -right-40 h-[560px] w-[560px] animate-blob-slow rounded-full bg-accent-2/25 blur-[130px]" />
        <div className="noise absolute inset-0" />
        {glyphs.map((g) => (
          <span
            key={g.t}
            className={`absolute hidden animate-float font-mono text-accent/15 md:block ${g.c}`}
            style={{ animationDelay: `${g.d}s` }}
          >
            {g.t}
          </span>
        ))}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
        {/* ---------- text ---------- */}
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <motion.div
            {...fadeUp(0.05)}
            className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs text-muted sm:text-sm"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            {profile.currently}
          </motion.div>

          <motion.p {...fadeUp(0.12)} className="mt-7 font-mono text-sm text-accent sm:text-base">
            Hello, world — I’m
          </motion.p>
          <motion.h1
            {...fadeUp(0.18)}
            className="mt-3 text-5xl leading-[1.02] font-bold sm:text-6xl xl:text-7xl"
          >
            {profile.name}
          </motion.h1>
          <motion.p
            {...fadeUp(0.26)}
            className="mt-4 flex min-h-[4rem] items-center justify-center font-display text-xl font-semibold sm:min-h-[2.5rem] sm:text-2xl lg:justify-start xl:text-[1.75rem]"
          >
            <Typewriter words={profile.roles} />
          </motion.p>
          <motion.p {...fadeUp(0.34)} className="mx-auto mt-6 max-w-xl text-base text-muted sm:text-lg lg:mx-0">
            {profile.pitch}
          </motion.p>

          <motion.div
            {...fadeUp(0.42)}
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
          >
            <Button to="/#projects">
              View my work
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Button>
            <Button href={profile.cv} variant="outline" download="Mehedi-Hasan-CV.pdf">
              <Download size={16} />
              Download CV
            </Button>
          </motion.div>

          <motion.div
            {...fadeUp(0.5)}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
          >
            <Socials />
            <span className="hidden h-6 w-px bg-line sm:block" />
            <span className="inline-flex items-center gap-1.5 text-sm text-muted">
              <MapPin size={15} className="text-accent" />
              {profile.location}
            </span>
          </motion.div>
        </div>

        {/* ---------- portrait ---------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="relative order-1 mx-auto w-[280px] sm:w-[340px] lg:order-2 lg:w-[400px] xl:w-[430px]"
        >
          {/* orbit rings */}
          <div aria-hidden="true" className="absolute -inset-10 sm:-inset-14">
            <div className="ring-mask absolute inset-0 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,var(--color-accent)_90deg,transparent_160deg,var(--color-accent-2)_260deg,transparent_330deg)] opacity-70" />
            <div className="absolute inset-8 animate-spin-slower rounded-full border border-dashed border-line" />
            <span className="absolute top-1/2 -left-1 h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_16px_4px] shadow-accent/60" />
          </div>

          {/* glow */}
          <div aria-hidden="true" className="absolute inset-6 rounded-full bg-accent-2/40 blur-[70px]" />

          {/* arch frame */}
          <div className="relative rounded-t-full bg-gradient-to-b from-accent/70 via-accent-2/40 to-transparent p-[1.5px] [mask-image:linear-gradient(to_bottom,#000_70%,transparent_98%)]">
            <div className="overflow-hidden rounded-t-full bg-[#0b1322]">
              <img
                src={photo}
                alt={`Portrait of ${profile.name}`}
                width="900"
                height="900"
                fetchpriority="high"
                className="aspect-[4/5] w-full object-cover object-[50%_20%]"
              />
            </div>
          </div>

          {/* floating badges */}
          <div className="glass absolute top-[22%] -left-6 animate-float rounded-2xl px-4 py-3 shadow-2xl sm:-left-12">
            <p className="font-display text-3xl leading-none font-bold">
              <span className="grad-text">{profile.yearsExperience}+</span>
            </p>
            <p className="mt-1 text-[11px] tracking-wide text-muted uppercase">Years building</p>
          </div>
          <div className="glass absolute -right-4 bottom-[16%] flex animate-float-late items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl sm:-right-10">
            <div className="flex -space-x-1.5">
              <span className="grid h-8 w-8 place-items-center rounded-full border border-line bg-surface-2">
                <SiReact className="text-[#61DAFB]" size={16} />
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-full border border-line bg-surface-2">
                <SiNextdotjs className="text-fg" size={15} />
              </span>
            </div>
            <div className="text-left">
              <p className="text-sm leading-tight font-semibold">React · Next.js</p>
              <p className="text-[11px] text-muted">Back-end experienced</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <a
        href="#projects"
        aria-label="Scroll to projects"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[11px] text-muted transition-colors hover:text-accent lg:flex"
      >
        <span className="flex h-9 w-5 justify-center rounded-full border border-line pt-1.5">
          <span className="h-2 w-0.5 animate-float rounded-full bg-accent" />
        </span>
        scroll
      </a>
    </section>
  );
}
