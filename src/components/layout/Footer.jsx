import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import Logo from './Logo';
import Socials from '../ui/Socials';
import { navItems } from './Navbar';
import { profile } from '../../data/profile';

export default function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      <div className="container-x flex flex-col gap-10 py-14 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-sm text-muted">
            {profile.role} building fast, scalable web apps with React, Next.js and Node.js. {profile.location}.
          </p>
          <Socials className="mt-6" />
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm">
          {[...navItems, { id: 'contact', label: 'Contact' }].map((n) => (
            <Link key={n.id} to={`/#${n.id}`} className="text-muted transition-colors hover:text-fg">
              {n.label}
            </Link>
          ))}
          <Link to="/projects" className="text-muted transition-colors hover:text-fg">
            All projects
          </Link>
        </nav>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col items-center justify-between gap-4 pt-6 pb-24 text-xs text-muted sm:flex-row sm:pb-6 sm:pr-24">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 font-mono transition-colors hover:text-accent"
          >
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
