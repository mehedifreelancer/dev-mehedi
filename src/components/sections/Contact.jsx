import { useState } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle, Loader2, ArrowUpRight } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa6';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import { profile } from '../../data/profile';

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

const channels = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: 'WhatsApp', value: profile.phone, href: profile.whatsapp, icon: SiWhatsapp },
  { label: 'LinkedIn', value: 'Mehedi Hasan', href: profile.socials.linkedin, icon: FaLinkedinIn },
];

const field =
  'w-full rounded-xl border border-line bg-ink/60 px-4 py-3 text-sm text-fg placeholder:text-muted/60 transition-colors focus:border-accent/70 focus:outline-none';

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Please tell me your name.';
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Please enter a valid email.';
  if (v.message.trim().length < 10) e.message = 'A few more words, please (10+ characters).';
  return e;
}

function ContactForm() {
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio message from ${values.name}`,
          from_name: 'Portfolio contact form',
          ...values,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || 'Request failed');
      setStatus('sent');
      setValues({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  }

  if (!ACCESS_KEY) {
    return (
      <div className="flex h-full flex-col justify-center p-4 text-center sm:p-8">
        <Mail className="mx-auto text-accent" size={32} />
        <p className="mt-4 text-lg font-semibold">The fastest way to reach me</p>
        <p className="mt-2 text-sm text-muted">Send an email or message me on WhatsApp — I usually reply within a day.</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href={`mailto:${profile.email}`}>
            <Mail size={16} /> Email me
          </Button>
          <Button href={profile.whatsapp} variant="outline">
            <SiWhatsapp size={16} /> WhatsApp
          </Button>
        </div>
      </div>
    );
  }

  if (status === 'sent') {
    return (
      <div role="status" className="flex h-full flex-col items-center justify-center p-8 text-center">
        <CheckCircle2 size={44} className="text-emerald-400" />
        <p className="mt-4 text-xl font-semibold">Message sent — thank you!</p>
        <p className="mt-2 text-sm text-muted">I’ll get back to you as soon as I can.</p>
        <Button variant="outline" className="mt-6" onClick={() => setStatus('idle')}>
          Send another
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-muted">Name</span>
          <input className={field} value={values.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} placeholder="Your name" />
          {errors.name && <span className="mt-1 block text-xs text-rose-400">{errors.name}</span>}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-muted">Email</span>
          <input type="email" className={field} value={values.email} onChange={set('email')} autoComplete="email" aria-invalid={!!errors.email} placeholder="you@company.com" />
          {errors.email && <span className="mt-1 block text-xs text-rose-400">{errors.email}</span>}
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-xs font-medium text-muted">Message</span>
        <textarea rows={6} className={`${field} resize-none`} value={values.message} onChange={set('message')} aria-invalid={!!errors.message} placeholder="Tell me about your project, timeline and budget…" />
        {errors.message && <span className="mt-1 block text-xs text-rose-400">{errors.message}</span>}
      </label>
      {status === 'error' && (
        <p role="alert" className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
          <AlertCircle size={16} /> Something went wrong. Please email me directly at {profile.email}.
        </p>
      )}
      <Button type="submit" className="w-full sm:w-auto" disabled={status === 'sending'}>
        {status === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </Button>
    </form>
  );
}

export default function Contact() {
  return (
    <Section
      id="contact"
      index="07"
      label="contact"
      title={
        <>
          Let’s build something <span className="grad-text">great</span> together.
        </>
      }
      intro="Have a role to discuss, a product to build, or just want to say hi? My inbox is open."
    >
      <div className="relative grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-accent-2/10 blur-[100px]" />
        <div className="space-y-4">
          {channels.map(({ label, value, href, icon: Icon }, i) => (
            <Reveal key={label} delay={i * 0.08}>
              <a
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-all hover:-translate-y-0.5 hover:border-accent/40"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-ink">
                  <Icon size={20} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-muted">{label}</span>
                  <span className="block truncate font-medium">{value}</span>
                </span>
                <ArrowUpRight size={18} className="text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="glass rounded-3xl p-6 sm:p-8">
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
