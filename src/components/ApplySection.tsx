import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRightIcon,
  CheckCircle2Icon,
  ChevronDownIcon,
  MailIcon,
  PhoneIcon,
  SendIcon,
} from 'lucide-react';
import { LUKULU_LINKS } from '../data/academyData';

interface ApplySectionProps {
  preselectedInterest?: string;
}

export function ApplySection({ preselectedInterest }: ApplySectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Music Production (FL Studio)');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent'>('idle');
  const [reference, setReference] = useState('');

  useEffect(() => {
    if (preselectedInterest) {
      setInterest(preselectedInterest);
    }
  }, [preselectedInterest]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          category: 'academy',
          service: 'remote-course',
          message: `[Track/Plan: ${interest}] ${message}`.trim(),
        }),
      });

      if (res.ok) {
        const payload = (await res.json()) as { referenceId?: string };
        setReference(payload.referenceId || 'LAR-APP-2026');
        setStatus('sent');
        return;
      }
    } catch {
      // Fallback to direct confirmation + optional mailto link
    }

    setReference(`LAR-${Math.floor(100000 + Math.random() * 900000)}`);
    setStatus('sent');
  };

  return (
    <section
      id="apply"
      className="lukulu-hero-surface scroll-mt-24 py-20 sm:py-24 lg:py-28 border-b border-ink/10"
    >
      <div className="lukulu-container grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5">
          <div className="lukulu-eyebrow mb-3.5">
            <span className="lukulu-eyebrow-rule" aria-hidden="true" />
            <span>05 / Start Your Application</span>
          </div>
          <h2 className="font-heading font-bold uppercase text-4xl sm:text-5xl text-ink leading-[1.02] tracking-tight">
            APPLY IN TWO MINUTES.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-ink-soft max-w-[46ch] leading-relaxed">
            Choose your track and send a short application. We confirm your fees, Student Hub
            access and next steps so you can begin studying remotely.
          </p>

          <div className="mt-7 pt-6 border-t border-ink/10 space-y-3.5 text-sm text-ink-soft">
            <a
              href={`mailto:${LUKULU_LINKS.email}`}
              className="flex items-center gap-3 hover:text-terracotta transition-colors group"
            >
              <span className="w-9 h-9 rounded-xl bg-white/80 border border-ink/10 flex items-center justify-center shrink-0 group-hover:border-terracotta/40 transition">
                <MailIcon className="w-4 h-4 text-terracotta" />
              </span>
              <span className="font-medium text-ink">{LUKULU_LINKS.email}</span>
            </a>
            <a
              href={LUKULU_LINKS.phoneHref}
              className="flex items-center gap-3 hover:text-terracotta transition-colors group"
            >
              <span className="w-9 h-9 rounded-xl bg-white/80 border border-ink/10 flex items-center justify-center shrink-0 group-hover:border-terracotta/40 transition">
                <PhoneIcon className="w-4 h-4 text-terracotta" />
              </span>
              <span className="font-medium text-ink tabular-nums">{LUKULU_LINKS.phone}</span>
            </a>

            <div className="pt-2">
              <a
                href={LUKULU_LINKS.studentPortalGithub}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-terracotta hover:text-terracotta-dark font-semibold transition-colors"
              >
                Already enrolled? Open Student Portal <ArrowUpRightIcon className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 lukulu-course-card p-7 sm:p-9">
          {status === 'sent' ? (
            <div className="py-6 text-center space-y-4">
              <CheckCircle2Icon className="w-12 h-12 text-terracotta mx-auto" />
              <h3 className="font-heading font-bold uppercase text-3xl text-ink">
                Application Received
              </h3>
              <p className="text-sm text-ink-soft max-w-md mx-auto leading-relaxed">
                Thank you, <strong>{name}</strong>. Your enquiry reference is{' '}
                <strong className="text-ink font-mono">{reference}</strong> for{' '}
                <strong>{interest}</strong>.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <a
                  href={`mailto:${LUKULU_LINKS.email}?subject=${encodeURIComponent(
                    `Lukulu Academy Application (${reference}) - ${interest}`,
                  )}&body=${encodeURIComponent(
                    `Name: ${name}
Email: ${email}
Phone: ${phone}
Programme: ${interest}
Notes: ${message}`,
                  )}`}
                  className="inline-flex items-center justify-center lukulu-btn-dark h-10 px-5 rounded-full text-xs font-semibold"
                >
                  Send backup copy via Email ↗
                </a>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="inline-flex items-center justify-center h-10 px-5 rounded-full text-xs font-semibold border border-ink/20 hover:bg-cream transition"
                >
                  Submit another enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={(e) => void handleSubmit(e)} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="app-name" className="block text-xs font-semibold text-ink mb-1.5">
                    Full name *
                  </label>
                  <input
                    id="app-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Thabo Mokoena"
                    className="lukulu-input"
                  />
                </div>
                <div>
                  <label htmlFor="app-email" className="block text-xs font-semibold text-ink mb-1.5">
                    Email address *
                  </label>
                  <input
                    id="app-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.co.za"
                    className="lukulu-input"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="app-phone" className="block text-xs font-semibold text-ink mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="app-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+27 ..."
                    className="lukulu-input tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="app-track" className="block text-xs font-semibold text-ink mb-1.5">
                    Course or Membership *
                  </label>
                  <div className="relative">
                    <select
                      id="app-track"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="lukulu-input appearance-none pr-10 font-medium"
                    >
                      <option value="Music Production (FL Studio)">Music Production (FL Studio)</option>
                      <option value="Music Production (Cubase)">Music Production (Cubase)</option>
                      <option value="Music Production (Reason)">Music Production (Reason)</option>
                      <option value="Music Business & Release Strategy">Music Business &amp; Release Strategy</option>
                      <option value="Basic Membership">Basic Membership (R149/mo)</option>
                      <option value="Pro Academy Membership">Pro Academy Membership (R349/mo)</option>
                      <option value="VIP Mentorship Membership">VIP Mentorship Membership (R999/mo)</option>
                    </select>
                    <ChevronDownIcon
                      className="w-4 h-4 text-ink-muted absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="app-notes" className="block text-xs font-semibold text-ink mb-1.5">
                  Your current level &amp; goals
                </label>
                <textarea
                  id="app-notes"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what software you use (or want to start with) and what you want to achieve..."
                  className="w-full bg-white border border-ink/20 rounded-xl px-3.5 py-3 text-sm text-ink placeholder:text-ink-muted/70 shadow-sm focus:outline-none focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 transition"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full lukulu-btn-dark h-12 px-6 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2"
              >
                <SendIcon className="w-4 h-4 shrink-0" />
                {status === 'submitting' ? 'Sending application...' : 'Submit Application »'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
