import { ArrowUpRightIcon } from 'lucide-react';
import { LUKULU_LINKS } from '../data/academyData';

export function Footer() {
  return (
    <footer className="bg-obsidian text-[#d9d0c1] border-t border-white/10">
      <div className="lukulu-container py-14 sm:py-16">
        <div className="grid md:grid-cols-12 gap-10 pb-10 border-b border-white/10 items-start">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <img
                src={`${import.meta.env.BASE_URL}lukulu-logo-light.png`}
                alt="Lukulu Academy & Recordings"
                className="h-12 w-auto object-contain shrink-0"
              />
              <div className="leading-none">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-heading font-bold text-xl tracking-tight text-white">
                    LUKULU
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
                    ACADEMY
                  </span>
                </div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-[#a39a8c] mt-1.5">
                  Rooted in Rhythm · Ladysmith, South Africa · Est. 2012
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm text-[#a89f91] max-w-[40ch] leading-relaxed">
              Remote Music Production and Music Business education connected directly to the
              Lukulu Recordings electronic &amp; Afro House ecosystem.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-3.5">
              Academy
            </h2>
            <a href="#courses" className="block text-[#bfb6a8] hover:text-white transition-colors">
              Our Courses (14 Modules)
            </a>
            <a href="#how-it-works" className="block text-[#bfb6a8] hover:text-white transition-colors">
              How Remote Study Works
            </a>
            <a href="#sound-demo" className="block text-[#bfb6a8] hover:text-white transition-colors">
              Browser Sound Demo
            </a>
            <a href="#pricing" className="block text-[#bfb6a8] hover:text-white transition-colors">
              Monthly Pricing
            </a>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-3.5">
              Connected Platforms
            </h2>
            <a
              href={LUKULU_LINKS.studentPortalGithub}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#ff8357] hover:underline font-semibold"
            >
              Student Portal &amp; Learning Hub <ArrowUpRightIcon className="w-3.5 h-3.5 shrink-0" />
            </a>
            <div>
              <a
                href={LUKULU_LINKS.dawSimulator}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#bfb6a8] hover:text-white transition-colors"
              >
                Lukulu DAW Simulator <ArrowUpRightIcon className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
            <div>
              <a
                href={LUKULU_LINKS.recordingsLabel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#bfb6a8] hover:text-white transition-colors"
              >
                Lukulu Recordings Label <ArrowUpRightIcon className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
            <div className="pt-2 flex items-center gap-5 text-xs text-[#9c9386]">
              <a
                href={LUKULU_LINKS.beatport}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Beatport ↗
              </a>
              <a
                href={LUKULU_LINKS.traxsource}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Traxsource ↗
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#8f877b]">
          <p>© {new Date().getFullYear()} Lukulu Academy &amp; Recordings. All rights reserved.</p>
          <p>Ladysmith · KwaZulu-Natal · South Africa</p>
        </div>
      </div>
    </footer>
  );
}
