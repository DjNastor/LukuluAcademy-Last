import { ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react';
import { HERO_STEPS, LUKULU_LINKS } from '../data/academyData';

export function HeroSection() {
  return (
    <section
      id="top"
      className="lukulu-hero-surface scroll-mt-24 pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28 border-b border-ink/10"
    >
      <div className="lukulu-container">
        <div className="max-w-3xl">
          <div className="lukulu-eyebrow text-ink-soft mb-5">
            <span className="lukulu-eyebrow-rule" aria-hidden="true" />
            <span>Rooted in Rhythm · Built for the World</span>
          </div>

          <h1 className="font-heading font-bold uppercase text-5xl sm:text-6xl lg:text-[5rem] leading-[0.98] tracking-tight text-ink">
            <span className="block">MAKE MUSIC.</span>
            <span className="block text-terracotta mt-1">BUILD YOUR FUTURE.</span>
          </h1>

          <p className="mt-6 text-base sm:text-xl text-ink-soft max-w-[54ch] leading-relaxed">
            Music Production and Music Business, made approachable. Learn remotely, at your
            own pace, wherever life takes you.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <a
              href="#courses"
              className="inline-flex items-center justify-center gap-2 lukulu-btn-dark h-12 px-7 rounded-full text-sm font-semibold"
            >
              Explore Courses
              <ArrowRightIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={LUKULU_LINKS.studentPortalGithub}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 lukulu-btn-outline-terracotta h-12 px-7 rounded-full text-sm font-semibold"
            >
              Open Student Hub
              <ArrowUpRightIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 3 Geometric-Trimmed Pillar Cards — Top-baseline aligned */}
        <div className="mt-14 sm:mt-16 grid md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {HERO_STEPS.map((item) => (
            <article key={item.num} className="lukulu-step-card">
              <div className="flex-1 flex flex-col px-6 py-6 sm:px-7">
                <div className="flex items-center gap-2.5 pb-3 mb-3 border-b border-ink/10">
                  <span className="inline-flex items-center justify-center px-2 py-0.5 rounded bg-terracotta/12 text-terracotta font-heading font-bold text-xs tracking-widest tabular-nums">
                    {item.num}
                  </span>
                  <h2 className="font-heading font-bold text-base sm:text-lg tracking-wide uppercase text-ink leading-snug">
                    {item.title}
                  </h2>
                </div>
                <p className="text-sm text-ink-soft leading-relaxed">
                  {item.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
