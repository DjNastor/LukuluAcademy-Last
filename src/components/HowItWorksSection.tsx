import { ArrowUpRightIcon } from 'lucide-react';
import { HOW_IT_WORKS_CARDS, LUKULU_LINKS } from '../data/academyData';

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="lukulu-hero-surface scroll-mt-24 py-20 sm:py-24 border-b border-ink/10"
    >
      <div className="lukulu-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="lukulu-eyebrow mb-3">
              <span className="lukulu-eyebrow-rule" aria-hidden="true" />
              <span>02 / How Remote Learning Works</span>
            </div>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-ink tracking-tight leading-[1.03]">
              BUILT AROUND REAL LIFE IN SOUTH AFRICA.
            </h2>
          </div>
          <a
            href={LUKULU_LINKS.studentPortalGithub}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta hover:text-terracotta-dark whitespace-nowrap shrink-0 transition-colors"
          >
            Open Student Learning Hub <ArrowUpRightIcon className="w-4 h-4 shrink-0" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {HOW_IT_WORKS_CARDS.map((card) => (
            <article key={card.step} className="lukulu-step-card">
              <div className="flex-1 flex flex-col px-6 py-6 sm:px-7">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta pb-3 mb-3.5 border-b border-ink/10 tabular-nums">
                  {card.step}
                </p>
                <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
                  {card.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
