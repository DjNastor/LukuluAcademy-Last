import { useState } from 'react';
import { CheckIcon, LoaderCircleIcon } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/academyData';

interface PricingSectionProps {
  onSelectPlanForApplication?: (planName: string) => void;
}

export function PricingSection({ onSelectPlanForApplication }: PricingSectionProps) {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const handlePlanClick = async (planId: string, planName: string) => {
    if (planId === 'free') {
      document.getElementById('sound-demo')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    setLoadingPlan(planId);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemId: planId }),
      });
      if (res.ok) {
        const data = (await res.json()) as { url?: string };
        if (data.url) {
          window.location.assign(data.url);
          return;
        }
      }
    } catch {
      // Fallback smoothly to application form if Stripe env is not active
    } finally {
      setLoadingPlan(null);
    }

    onSelectPlanForApplication?.(`${planName} Membership`);
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="pricing"
      className="lukulu-courses-surface scroll-mt-24 py-20 sm:py-24 lg:py-28 border-b border-ink/10"
    >
      <div className="lukulu-container">
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <div className="lukulu-eyebrow justify-center mb-3.5">
            <span className="lukulu-eyebrow-rule" aria-hidden="true" />
            <span>04 / Pricing &amp; Memberships</span>
            <span className="lukulu-eyebrow-rule" aria-hidden="true" />
          </div>
          <h2 className="font-heading font-bold uppercase text-4xl sm:text-5xl text-ink tracking-tight leading-[1.03]">
            STRAIGHTFORWARD MONTHLY ACCESS.
          </h2>
          <p className="mt-3.5 text-base text-ink-soft max-w-[50ch] mx-auto leading-relaxed">
            Transparent South African Rand (ZAR) pricing. Start with the essentials and upgrade
            as your music grows.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {MEMBERSHIP_PLANS.map((plan) => {
            const isFeatured = 'featured' in plan && Boolean(plan.featured);
            return (
              <article
                key={plan.id}
                className={`rounded-2xl p-6 flex flex-col justify-between border transition ${
                  isFeatured
                    ? 'bg-ink text-ivory border-ink shadow-2xl ring-2 ring-terracotta'
                    : 'bg-white/95 text-ink border-ink/12 shadow-md'
                }`}
              >
                <div>
                  {/* Aligned Header Zone across all 4 cards */}
                  <div
                    className={`pb-5 border-b ${
                      isFeatured ? 'border-white/12' : 'border-ink/10'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 min-h-[1.5rem]">
                      <span
                        className={`text-xs font-bold uppercase tracking-[0.16em] ${
                          isFeatured ? 'text-[#ff8357]' : 'text-terracotta'
                        }`}
                      >
                        {plan.name}
                      </span>
                      {isFeatured && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-terracotta text-ivory whitespace-nowrap">
                          Popular
                        </span>
                      )}
                    </div>

                    <div className="flex items-baseline gap-1.5 mt-3 tabular-nums">
                      <strong className="font-heading font-bold text-4xl leading-none">
                        {plan.price}
                      </strong>
                      <span
                        className={`text-xs font-medium ${
                          isFeatured ? 'text-ivory/70' : 'text-ink-muted'
                        }`}
                      >
                        {plan.period}
                      </span>
                    </div>

                    <p
                      className={`mt-2.5 text-xs leading-relaxed lg:min-h-[2.5rem] ${
                        isFeatured ? 'text-ivory/80' : 'text-ink-soft'
                      }`}
                    >
                      {plan.tagline}
                    </p>
                  </div>

                  {/* Aligned Feature Checklist Zone */}
                  <ul className="mt-5 space-y-2.5 text-xs leading-snug">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckIcon
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isFeatured ? 'text-[#ff8357]' : 'text-terracotta'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  disabled={loadingPlan === plan.id}
                  onClick={() => void handlePlanClick(plan.id, plan.name)}
                  className={`mt-7 w-full h-11 px-4 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap transition ${
                    isFeatured
                      ? 'bg-terracotta text-ivory hover:bg-terracotta-dark shadow-md'
                      : 'lukulu-btn-dark'
                  }`}
                >
                  {loadingPlan === plan.id ? (
                    <>
                      <LoaderCircleIcon className="w-4 h-4 animate-spin" /> Connecting...
                    </>
                  ) : plan.id === 'free' ? (
                    'Try Sound Demo »'
                  ) : (
                    `Apply for ${plan.name} »`
                  )}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
