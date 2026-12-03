import { Link } from 'react-router-dom';
import { ArrowUpRight, Lock } from 'lucide-react';
import { asset } from '../../lib/assets';
import Badge from './Badge';

export default function ProjectCard({ project }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
  };
  const extra = project.stack.length - 4;

  return (
    <Link
      to={`/projects/${project.slug}`}
      onMouseMove={onMove}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_60px_-20px] hover:shadow-accent-2/40"
    >
      <div className="spotlight pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-surface-2">
        <img
          src={asset('projects', project.image)}
          alt={`${project.title} screenshot`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-80" />
        <div className="absolute top-3 left-3 flex gap-1.5">
          <Badge tone="accent" className="bg-ink/70 backdrop-blur">
            {project.category}
          </Badge>
          {project.status && (
            <Badge className="border-emerald-400/30 bg-ink/70 text-emerald-300! backdrop-blur">
              {project.status}
            </Badge>
          )}
        </div>
        <span className="absolute top-3 right-3 grid h-9 w-9 translate-y-1 place-items-center rounded-full bg-ink/70 text-fg opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={18} />
        </span>
      </div>

      <div className="relative flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-fg transition-colors group-hover:text-accent">
          {project.title}
        </h3>
        <p className="mt-1 flex items-center gap-1.5 font-mono text-xs text-accent/90">
          {project.role}
          {project.private && (
            <span className="inline-flex items-center gap-1 text-muted">
              · <Lock size={11} /> private
            </span>
          )}
        </p>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{project.summary}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {project.stack.slice(0, 4).map((s) => (
            <Badge key={s}>{s}</Badge>
          ))}
          {extra > 0 && <Badge>+{extra}</Badge>}
        </div>
      </div>
    </Link>
  );
}
