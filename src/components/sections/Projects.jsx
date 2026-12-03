import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import ProjectCard from '../ui/ProjectCard';
import CategoryTabs from '../ui/CategoryTabs';
import { featuredProjects, projects } from '../../data/projects';

export default function Projects() {
  const [category, setCategory] = useState('All');
  const list =
    category === 'All'
      ? featuredProjects
      : projects.filter((p) => p.category === category).slice(0, 6);

  return (
    <Section
      id="projects"
      index="01"
      label="selected work"
      title="Projects I’m proud of"
      intro="Enterprise dashboards, full-stack products and hand-crafted front-ends — from Nidle to KiddoValley."
    >
      <Reveal className="mb-10">
        <CategoryTabs value={category} onChange={setCategory} id="home-tabs" />
      </Reveal>

      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <Reveal className="mt-12 text-center">
        <Button to="/projects" variant="outline">
          See all {projects.length} projects
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </Button>
      </Reveal>
    </Section>
  );
}
