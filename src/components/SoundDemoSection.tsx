import { useEffect, useRef, useState } from 'react';
import { ArrowUpRightIcon, PlayIcon, SquareIcon, SunIcon } from 'lucide-react';
import { LUKULU_LINKS } from '../data/academyData';
import { playSynthesisedPad, type PadId } from '../utils/synthEngine';

const PADS: Array<{ id: PadId; label: string; keyHint: string; variantClass: string }> = [
  { id: 'kick', label: 'Kick', keyHint: '01', variantClass: 'lukulu-pad--kick' },
  { id: 'bass', label: 'Bass', keyHint: '02', variantClass: 'lukulu-pad--bass' },
  { id: 'chord', label: 'Chord', keyHint: '03', variantClass: 'lukulu-pad--chord' },
  { id: 'pluck', label: 'Pluck', keyHint: '04', variantClass: 'lukulu-pad--pluck' },
];

export function SoundDemoSection() {
  const [activePad, setActivePad] = useState<PadId | null>(null);
  const [loopPlaying, setLoopPlaying] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  const triggerPad = (id: PadId) => {
    playSynthesisedPad(id);
    setActivePad(id);
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => {
      setActivePad((curr) => (curr === id ? null : curr));
    }, 190);
  };

  useEffect(() => {
    if (!loopPlaying) return;
    let step = 0;
    const stepMs = (60 / 118 / 2) * 1000;
    const pattern: Array<PadId[]> = [
      ['kick', 'chord'],
      ['pluck'],
      ['kick', 'bass'],
      ['pluck'],
      ['kick'],
      ['bass', 'pluck'],
      ['kick', 'chord'],
      ['bass'],
    ];

    const runStep = () => {
      const hits = pattern[step % pattern.length];
      hits.forEach((pad) => playSynthesisedPad(pad));
      setActivePad(hits[hits.length - 1] ?? null);
      step += 1;
    };

    runStep();
    const timer = window.setInterval(runStep, stepMs);
    return () => window.clearInterval(timer);
  }, [loopPlaying]);

  return (
    <section id="sound-demo" className="lukulu-studio-dark scroll-mt-24">
      {/* Top Bronze Geometric Trim */}
      <div className="lukulu-studio-trim-bar border-b border-white/10" aria-hidden="true" />

      <div className="lukulu-container py-20 sm:py-24 lg:py-28">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: High-Contrast Display Copy */}
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#ff8357]">
                03 / Sound Demo
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/15 bg-white/[0.05] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d8cfc0]">
                <SunIcon className="w-3.5 h-3.5 text-[#ff7847]" aria-hidden="true" />
                Hands-On Practice
              </span>
            </div>

            <h2 className="lukulu-display-cream font-heading font-bold uppercase text-4xl sm:text-5xl lg:text-6xl leading-[0.98] tracking-tight">
              <span className="block">HEAR AN IDEA.</span>
              <span className="block mt-1">TRY IT YOURSELF.</span>
            </h2>

            <p className="mt-5 text-sm sm:text-base text-[#bfb6a8] max-w-[46ch] leading-relaxed">
              Explore this browser sound console right now. Our full DAW simulator works
              alongside your notes, module quizzes and production exercises.
            </p>

            <div className="mt-7 pt-5 border-t border-white/10">
              <a
                href={LUKULU_LINKS.dawSimulator}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#f3ede2] hover:text-[#ff7847] transition-colors"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5e3a] shadow-[0_0_10px_#ff5e3a] shrink-0" />
                <span>Launch Lukulu DAW Simulator</span>
                <ArrowUpRightIcon className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* Right Column: Brushed-Metal Hardware Pad Chassis */}
          <div className="lg:col-span-7">
            <div className="lukulu-hardware-chassis p-6 sm:p-8">
              {/* Top Chassis Mounting Bolts & Console Label */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3">
                  <span className="lukulu-chassis-bolt" aria-hidden="true" />
                  <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#d6cec0]">
                    118 BPM Studio Console · Tap Pads
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setLoopPlaying((v) => !v)}
                    className="inline-flex items-center justify-center gap-1.5 h-8 px-3.5 rounded-full text-[11px] font-semibold border border-white/15 bg-white/[0.06] text-[#f3ede2] hover:bg-white/[0.12] transition"
                  >
                    {loopPlaying ? (
                      <>
                        <SquareIcon className="w-3 h-3 text-[#ff5e3a]" /> Stop groove
                      </>
                    ) : (
                      <>
                        <PlayIcon className="w-3 h-3 text-[#10b981]" /> Demo groove
                      </>
                    )}
                  </button>
                  <span className="lukulu-chassis-bolt" aria-hidden="true" />
                </div>
              </div>

              {/* 2x2 Brushed Aluminum Pads Grid */}
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                {PADS.map((pad) => {
                  const isActive = activePad === pad.id;
                  return (
                    <button
                      key={pad.id}
                      type="button"
                      onClick={() => triggerPad(pad.id)}
                      className={`lukulu-metal-pad ${pad.variantClass} ${isActive ? 'is-playing' : ''}`}
                      aria-label={`Play ${pad.label} synthesised tone`}
                    >
                      {/* 4 Corner Hex Screws */}
                      <span className="lukulu-pad-screw top-2.5 left-2.5" aria-hidden="true" />
                      <span className="lukulu-pad-screw top-2.5 right-2.5" aria-hidden="true" />
                      <span className="lukulu-pad-screw bottom-2.5 left-2.5" aria-hidden="true" />
                      <span className="lukulu-pad-screw bottom-2.5 right-2.5" aria-hidden="true" />

                      <div className="flex items-center justify-between w-full">
                        <span className="lukulu-led-pill" aria-hidden="true" />
                        <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-black/65 bg-white/30 px-2 py-0.5 rounded tabular-nums">
                          PAD {pad.keyHint}
                        </span>
                      </div>

                      <div className="mt-6">
                        <div className="text-xl sm:text-2xl font-bold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)] leading-tight">
                          {pad.label}
                        </div>
                        <div className="text-xs font-medium text-white/85 drop-shadow-[0_1px_1px_rgba(0,0,0,0.6)] mt-1">
                          Synthesised tone ↗
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Bottom Chassis Footer & Mounting Bolts */}
              <div className="mt-6 flex items-center justify-between gap-3">
                <span className="lukulu-chassis-bolt" aria-hidden="true" />
                <p className="text-xs text-[#9c9488] text-center">
                  Web Audio synthesis preview · Works on mobile &amp; desktop browsers.
                </p>
                <span className="lukulu-chassis-bolt" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bronze Geometric Trim */}
      <div className="lukulu-studio-trim-bar border-t border-white/10" aria-hidden="true" />
    </section>
  );
}
