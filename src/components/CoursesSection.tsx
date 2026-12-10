import { useMemo, useState } from 'react';
import { ArrowUpRightIcon, ChevronDownIcon, Music2Icon } from 'lucide-react';
import { ALL_COURSES, type DawKey } from '../data/academyData';

interface CoursesSectionProps {
  onSelectTrackForApplication?: (track: string) => void;
}

export function CoursesSection({ onSelectTrackForApplication }: CoursesSectionProps) {
  const [selectedDaw, setSelectedDaw] = useState<DawKey>('FL Studio');
  const [showFullCatalog, setShowFullCatalog] = useState(false);

  const activeDawCourses = useMemo(
    () => ALL_COURSES.filter((c) => c.track === selectedDaw),
    [selectedDaw],
  );

  const businessCourses = useMemo(
    () => ALL_COURSES.filter((c) => c.track === 'Music Business'),
    [],
  );

  return (
    <section
      id="courses"
      className="lukulu-courses-surface scroll-mt-24 py-20 sm:py-24 lg:py-28 border-b border-ink/10"
    >
      {/* Subtle Geometric Brand Watermarks in Top-Left & Bottom-Right */}
      <div className="lukulu-pattern-corner-tl" aria-hidden="true" />
      <div className="lukulu-pattern-corner-br" aria-hidden="true" />

      <div className="relative z-10 lukulu-container">
        {/* Centered Editorial Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <div className="lukulu-eyebrow justify-center mb-3.5">
            <span className="lukulu-eyebrow-rule" aria-hidden="true" />
            <span>01 / Our Courses</span>
            <span className="lukulu-eyebrow-rule" aria-hidden="true" />
          </div>
          <h2 className="font-heading font-bold uppercase text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-tight text-ink">
            <span className="block">ONE ACADEMY.</span>
            <span className="block">TWO WAYS TO GROW.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-ink-soft max-w-[46ch] mx-auto leading-relaxed">
            Learn to create your sound. Understand the business behind it.
          </p>
        </div>

        {/* Two Main Track Cards — Horizontally aligned internal zones */}
        <div className="grid lg:grid-cols-2 gap-7 items-stretch">
          {/* CARD 01: MUSIC PRODUCTION */}
          <article className="lukulu-course-card p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-full bg-terracotta text-ivory flex items-center justify-center shadow-md shrink-0">
                    <Music2Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-bronze">
                    Create Your Sound
                  </span>
                </div>
                <span className="text-xs font-bold text-ink-muted tracking-widest tabular-nums">
                  01
                </span>
              </div>

              <h3 className="font-heading font-bold uppercase text-3xl sm:text-4xl text-ink tracking-tight leading-none">
                MUSIC PRODUCTION
              </h3>

              <p className="mt-3.5 text-sm sm:text-base text-ink-soft leading-relaxed lg:min-h-[3.25rem]">
                From a first beat to a finished track. Learn core production skills through your
                preferred software, rooted in Afro House culture.
              </p>

              {/* Mid-Card Control Box — Matched height with Business Callout */}
              <div className="mt-6 bg-cream/65 border border-ink/10 rounded-xl p-4 sm:p-5 lg:min-h-[7.25rem] flex flex-col justify-center">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <label
                    htmlFor="daw-software-select"
                    className="block text-xs font-bold uppercase tracking-[0.14em] text-ink"
                  >
                    Choose Your Software
                  </label>
                  <span className="text-[11px] font-medium text-ink-muted">
                    Same foundations · 3 DAWs
                  </span>
                </div>
                <div className="relative">
                  <select
                    id="daw-software-select"
                    value={selectedDaw}
                    onChange={(e) => setSelectedDaw(e.target.value as DawKey)}
                    className="w-full h-11 appearance-none bg-white border border-ink/20 rounded-xl px-4 pr-10 text-sm font-semibold text-ink shadow-sm focus:outline-none focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 transition"
                  >
                    <option value="FL Studio">FL Studio</option>
                    <option value="Cubase">Cubase</option>
                    <option value="Reason">Reason</option>
                  </select>
                  <ChevronDownIcon
                    className="w-4 h-4 text-ink-muted absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Dynamic Syllabus Preview — Tabular aligned rows */}
              <div className="mt-6 pt-5 border-t border-ink/10">
                <div className="flex items-center justify-between text-xs font-semibold text-ink mb-3">
                  <span className="uppercase tracking-[0.12em] text-ink-soft">
                    {selectedDaw} Pathway Modules
                  </span>
                  <span className="text-terracotta tabular-nums">
                    {activeDawCourses.length} modules
                  </span>
                </div>
                <ul className="space-y-2">
                  {activeDawCourses.map((mod) => (
                    <li
                      key={mod.code}
                      className="flex items-center justify-between gap-3 text-xs sm:text-sm bg-cream/75 px-3.5 py-2.5 rounded-xl border border-ink/8"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="inline-flex items-center justify-center min-w-[4.6rem] px-2 py-0.5 rounded-md bg-terracotta/10 text-terracotta font-mono text-[11px] font-bold tracking-tight tabular-nums shrink-0">
                          {mod.code}
                        </span>
                        <span className="font-medium text-ink truncate">{mod.title}</span>
                      </div>
                      <span className="text-xs text-ink-muted whitespace-nowrap tabular-nums shrink-0">
                        {mod.level} · {mod.duration}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-ink/10 flex flex-wrap items-center justify-between gap-3">
              <a
                href="#apply"
                onClick={() => onSelectTrackForApplication?.(`Music Production (${selectedDaw})`)}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-terracotta hover:text-terracotta-dark transition-colors"
              >
                Apply for {selectedDaw} track <ArrowUpRightIcon className="w-4 h-4 shrink-0" />
              </a>
              <button
                type="button"
                onClick={() => setShowFullCatalog((v) => !v)}
                className="text-xs font-semibold text-ink-muted underline underline-offset-4 hover:text-ink transition-colors"
              >
                {showFullCatalog ? 'Hide full syllabus' : 'View all 14 modules'}
              </button>
            </div>
          </article>

          {/* CARD 02: MUSIC BUSINESS */}
          <article className="lukulu-course-card p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-full bg-[#d48b3b] text-ink flex items-center justify-center shadow-md shrink-0">
                    <ArrowUpRightIcon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-bronze">
                    Know Your Business
                  </span>
                </div>
                <span className="text-xs font-bold text-ink-muted tracking-widest tabular-nums">
                  02
                </span>
              </div>

              <h3 className="font-heading font-bold uppercase text-3xl sm:text-4xl text-ink tracking-tight leading-none">
                MUSIC BUSINESS
              </h3>

              <p className="mt-3.5 text-sm sm:text-base text-ink-soft leading-relaxed lg:min-h-[3.25rem]">
                Understand your rights, organise your catalogue and plan your releases. Build
                practical knowledge for an independent music career.
              </p>

              {/* Mid-Card Callout Box — Matched height with DAW Selector */}
              <div className="mt-6 bg-[#efe8dc] border-l-4 border-terracotta rounded-xl p-4 sm:p-5 lg:min-h-[7.25rem] flex flex-col justify-center">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink">
                  For Artists, Producers &amp; DJs
                </p>
                <p className="mt-1.5 text-sm text-ink-soft leading-relaxed">
                  Start with South African copyright and release essentials, then apply every
                  checklist directly to your own catalogue.
                </p>
              </div>

              {/* Business Modules Breakdown — Tabular aligned rows */}
              <div className="mt-6 pt-5 border-t border-ink/10">
                <div className="flex items-center justify-between text-xs font-semibold text-ink mb-3">
                  <span className="uppercase tracking-[0.12em] text-ink-soft">
                    Core Business &amp; Release Modules
                  </span>
                  <span className="text-terracotta tabular-nums">
                    {businessCourses.length} modules
                  </span>
                </div>
                <ul className="space-y-2">
                  {businessCourses.map((mod) => (
                    <li
                      key={mod.code}
                      className="flex items-center justify-between gap-3 text-xs sm:text-sm bg-cream/75 px-3.5 py-2.5 rounded-xl border border-ink/8"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="inline-flex items-center justify-center min-w-[4.6rem] px-2 py-0.5 rounded-md bg-terracotta/10 text-terracotta font-mono text-[11px] font-bold tracking-tight tabular-nums shrink-0">
                          {mod.code}
                        </span>
                        <span className="font-medium text-ink truncate">{mod.title}</span>
                      </div>
                      <span className="text-xs text-ink-muted whitespace-nowrap tabular-nums shrink-0">
                        {mod.level} · {mod.duration}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-ink/10 flex flex-wrap items-center justify-between gap-3">
              <a
                href="#apply"
                onClick={() => onSelectTrackForApplication?.('Music Business & Release Strategy')}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-terracotta hover:text-terracotta-dark transition-colors"
              >
                Apply for Music Business track <ArrowUpRightIcon className="w-4 h-4 shrink-0" />
              </a>
              <span className="text-xs font-medium text-ink-muted">
                SAMRO · CAPASSO · Label-ready
              </span>
            </div>
          </article>
        </div>

        {/* Expandable 14-Module Detailed Syllabus Drawer */}
        {showFullCatalog && (
          <div className="mt-10 bg-white/95 border border-ink/12 rounded-2xl p-6 sm:p-8 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-ink/10">
              <div>
                <h3 className="font-heading font-bold uppercase text-2xl text-ink">
                  Complete 14-Module Academy Curriculum
                </h3>
                <p className="text-sm text-ink-soft mt-1">
                  Structured PDF booklets, interactive HTML lessons, module quizzes and practical production tasks.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowFullCatalog(false)}
                className="h-9 px-4 rounded-full text-xs font-semibold border border-ink/15 hover:bg-cream transition"
              >
                Close catalogue
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
              {ALL_COURSES.map((course) => (
                <div
                  key={course.code}
                  className="p-4 sm:p-5 rounded-xl bg-ivory border border-ink/10 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold mb-2.5">
                      <span className="inline-flex items-center gap-1.5 text-terracotta">
                        <span className="font-mono font-bold bg-terracotta/10 px-2 py-0.5 rounded tabular-nums">
                          {course.code}
                        </span>
                        <span>{course.track}</span>
                      </span>
                      <span className="text-ink-muted tabular-nums whitespace-nowrap">
                        {course.level} · {course.duration}
                      </span>
                    </div>
                    <h4 className="font-bold text-base text-ink leading-snug">{course.title}</h4>
                    <p className="text-xs text-ink-soft mt-1.5 leading-relaxed">
                      {course.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-ink/10 text-xs text-ink-muted leading-snug">
                    <strong className="text-ink font-semibold">Outcome:</strong> {course.outcome}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
