import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';
import { projects } from '../data/projects';
import { asset } from '../lib/assets';
import { useTitle } from '../lib/hooks';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  useTitle(project?.title ?? 'Not found');

  if (!project) return <NotFound />;

  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const host = project.links[0]
    ? new URL(project.links[0].url).host
    : project.private
      ? 'private · internal application'
      : 'not publicly deployed';
  const facts = [
    { label: 'My role', value: project.role },
    { label: 'Company', value: project.company },
    { label: 'Category', value: project.category },
    { label: 'Status', value: project.status ?? 'Completed' },
  ].filter((f) => f.value);

  return (
    <>
      <PageHeader>
        <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent">
          <ArrowLeft size={16} /> All projects
        </Link>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Badge tone="accent">{project.category}</Badge>
          {project.status && (
            <Badge className="border-emerald-400/30 text-emerald-300!">{project.status}</Badge>
          )}
          {project.private && (
            <Badge>
              <Lock size={11} className="mr-1" /> Private
            </Badge>
          )}
        </div>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold sm:text-5xl">{project.title}</h1>
        <p className="mt-4 max-w-2xl text-muted md:text-lg">{project.summary}</p>
        {project.links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.links.map((l, i) => (
              <Button key={l.url} href={l.url} variant={i === 0 ? 'primary' : 'outline'}>
                {l.label} <ArrowUpRight size={16} />
              </Button>
            ))}
          </div>
        )}
      </PageHeader>

      <section className="container-x pb-24">
        {/* browser frame */}
        <Reveal className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_40px_120px_-40px] shadow-accent-2/40">
          <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-4 hidden truncate rounded-md bg-ink/60 px-3 py-1 font-mono text-xs text-muted sm:block">
              {host}
            </span>
          </div>
          <img
            src={asset('projects', project.image)}
            alt={`${project.title} screenshot`}
            className="max-h-[640px] w-full object-cover object-top"
          />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <Reveal>
            <h2 className="font-mono text-sm text-accent">// overview</h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-muted md:text-lg">
              {project.description.map((d) => (
                <p key={d.slice(0, 24)}>{d}</p>
              ))}
            </div>
            {(project.private || project.category === 'Full-Stack') && (
              <p className="mt-8 flex items-start gap-3 rounded-xl border border-line bg-surface p-4 text-sm text-muted">
                <Lock size={16} className="mt-0.5 shrink-0 text-accent" />
                <span>
                  {project.private
                    ? 'The live URL is kept private for security. I’m happy to walk you through it — '
                    : 'Want to see the admin side? Demo access is available on request — '}
                  <Link to="/#contact" className="text-accent hover:underline">
                    get in touch
                  </Link>
                  .
                </span>
              </p>
            )}
          </Reveal>

          <Reveal delay={0.1} className="h-fit space-y-6 rounded-2xl border border-line bg-surface p-6">
            <div>
              <h3 className="text-xs tracking-wider text-muted uppercase">Tech stack</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>
            </div>
            <dl className="space-y-4">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-xs tracking-wider text-muted uppercase">{f.label}</dt>
                  <dd className="mt-1 font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
            {project.links.length > 0 && (
              <div>
                <h3 className="text-xs tracking-wider text-muted uppercase">Links</h3>
                <ul className="mt-2 space-y-1.5">
                  {project.links.map((l) => (
                    <li key={l.url}>
                      <a href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-accent hover:underline">
                        {l.label} <ArrowUpRight size={14} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>
        </div>

        {/* prev / next */}
        <nav aria-label="More projects" className="mt-20 grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
          <Link to={`/projects/${prev.slug}`} className="group rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent/40">
            <span className="flex items-center gap-2 text-xs text-muted">
              <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" /> Previous
            </span>
            <span className="mt-2 block font-semibold group-hover:text-accent">{prev.title}</span>
          </Link>
          <Link to={`/projects/${next.slug}`} className="group rounded-2xl border border-line bg-surface p-5 text-right transition-colors hover:border-accent/40">
            <span className="flex items-center justify-end gap-2 text-xs text-muted">
              Next <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </span>
            <span className="mt-2 block font-semibold group-hover:text-accent">{next.title}</span>
          </Link>
        </nav>
      </section>
    </>
  );
}
