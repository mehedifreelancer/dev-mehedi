import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Search, X } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import ProjectCard from '../components/ui/ProjectCard';
import CategoryTabs from '../components/ui/CategoryTabs';
import { categories, projects } from '../data/projects';
import { useTitle } from '../lib/hooks';

export default function ProjectsPage() {
  useTitle('Projects');
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const counts = useMemo(
    () =>
      Object.fromEntries(
        categories.map((c) => [c, c === 'All' ? projects.length : projects.filter((p) => p.category === c).length]),
      ),
    [],
  );

  const q = query.trim().toLowerCase();
  const list = projects.filter(
    (p) =>
      (category === 'All' || p.category === category) &&
      (!q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))),
  );

  return (
    <>
      <PageHeader>
        <p className="font-mono text-sm text-accent">
          <span className="text-muted">~/</span>projects
        </p>
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl md:text-6xl">
          All <span className="grad-text">projects</span>
        </h1>
        <p className="mt-4 max-w-2xl text-muted md:text-lg">
          Everything I’ve built that I can share — full-stack platforms, React apps and front-end builds.
        </p>
      </PageHeader>

      <section className="container-x pb-24">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <CategoryTabs value={category} onChange={setCategory} id="all-tabs" counts={counts} />
          <label className="relative block w-full lg:w-80">
            <span className="sr-only">Search projects</span>
            <Search size={16} className="absolute top-1/2 left-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or tech, e.g. Laravel"
              className="w-full rounded-full border border-line bg-surface/60 py-3 pr-10 pl-11 [&::-webkit-search-cancel-button]:appearance-none text-sm placeholder:text-muted/60 focus:border-accent/70 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-muted hover:text-fg"
              >
                <X size={16} />
              </button>
            )}
          </label>
        </div>

        {list.length ? (
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((p) => (
                <motion.div
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProjectCard project={p} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="rounded-2xl border border-dashed border-line py-20 text-center">
            <p className="text-lg font-semibold">No projects match “{query}”</p>
            <p className="mt-2 text-sm text-muted">Try another keyword or category.</p>
          </div>
        )}
      </section>
    </>
  );
}
