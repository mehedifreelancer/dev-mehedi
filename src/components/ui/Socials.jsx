import { SiGithub, SiWhatsapp } from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa6';
import { Mail } from 'lucide-react';
import { profile } from '../../data/profile';

export const socialLinks = [
  { label: 'GitHub', href: profile.socials.github, icon: SiGithub },
  { label: 'LinkedIn', href: profile.socials.linkedin, icon: FaLinkedinIn },
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
  { label: 'WhatsApp', href: profile.whatsapp, icon: SiWhatsapp },
];

export default function Socials({ className = '' }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {socialLinks.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            aria-label={label}
            title={label}
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface/60 text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
          >
            <Icon size={17} />
          </a>
        </li>
      ))}
    </ul>
  );
}
