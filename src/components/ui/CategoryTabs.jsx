import { motion } from 'motion/react';
import { categories } from '../../data/projects';

export default function CategoryTabs({ value, onChange, id = 'tabs', counts }) {
  return (
    <div role="tablist" aria-label="Filter projects" className="inline-flex flex-wrap gap-1 rounded-full border border-line bg-surface/60 p-1">
      {categories.map((c) => {
        const active = c === value;
        return (
          <button
            key={c}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(c)}
            className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
              active ? 'text-white' : 'text-muted hover:text-fg'
            }`}
          >
            {active && (
              <motion.span
                layoutId={`${id}-pill`}
                className="grad-bg absolute inset-0 -z-0 rounded-full"
                transition={{ type: 'spring', stiffness: 400, damping: 34 }}
              />
            )}
            <span className="relative">
              {c}
              {counts && <span className="ml-1.5 font-mono text-xs opacity-70">{counts[c]}</span>}
            </span>
          </button>
        );
      })}
    </div>
  );
}
