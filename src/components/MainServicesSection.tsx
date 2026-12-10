import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MAIN_SERVICES_CONTENT, ServiceOffering } from '../data/netiumData';

export function ServiceCustomVisual({ theme }: { theme: ServiceOffering['visualTheme'] }) {
  if (theme === 'roadmap') {
    return (
      <svg viewBox="0 0 360 220" className="w-full max-w-[340px] h-auto" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="srv-road" x1="30" y1="180" x2="330" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="55%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
        <path d="M36 168C96 168 112 114 176 114C240 114 256 54 324 54" stroke="url(#srv-road)" strokeWidth="2.8" strokeDasharray="5 4" className="animate-data-flow" />
        {[
          [36, 168, 'Q1 BASELINE', '#22D3EE'],
          [176, 114, 'Q2 CONTROLS', '#3B82F6'],
          [324, 54, 'Q3 RESILIENCE', '#8B5CF6'],
        ].map(([cx, cy, label, col]) => (
          <g key={String(label)}>
            <circle cx={cx as number} cy={cy as number} r="14" fill="#091124" stroke={col as string} strokeWidth="2" />
            <circle cx={cx as number} cy={cy as number} r="5" fill={col as string} />
            <text x={cx as number} y={(cy as number) + 30} textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="monospace">
              {label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (theme === 'audit') {
    return (
      <svg viewBox="0 0 360 220" className="w-full max-w-[340px] h-auto" fill="none" aria-hidden="true">
        <circle cx="180" cy="110" r="82" stroke="#22D3EE" strokeOpacity="0.25" strokeDasharray="4 5" />
        <circle cx="180" cy="110" r="56" stroke="#3B82F6" strokeOpacity="0.45" />
        <path d="M180 28V192M98 110H262" stroke="#22D3EE" strokeOpacity="0.28" />
        <circle cx="152" cy="84" r="7" fill="#22D3EE" />
        <circle cx="212" cy="134" r="7" fill="#8B5CF6" />
        <circle cx="180" cy="110" r="26" fill="#0E1933" stroke="#22D3EE" strokeWidth="2" />
        <path d="M171 110L177 116L190 103" stroke="#22D3EE" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (theme === 'awareness') {
    return (
      <svg viewBox="0 0 360 220" className="w-full max-w-[340px] h-auto" fill="none" aria-hidden="true">
        {[
          [90, 110, '#22D3EE'],
          [180, 56, '#3B82F6'],
          [270, 110, '#8B5CF6'],
          [180, 164, '#22D3EE'],
        ].map(([cx, cy, col], i) => (
          <g key={i}>
            <circle cx={cx as number} cy={cy as number} r="18" fill="#091124" stroke={col as string} strokeWidth="2" />
            <circle cx={cx as number} cy={(cy as number) - 3} r="5" fill={col as string} />
            <path d={`M${(cx as number) - 8} ${(cy as number) + 10}C${(cx as number) - 4} ${(cy as number) + 4} ${(cx as number) + 4} ${(cy as number) + 4} ${(cx as number) + 8} ${(cy as number) + 10}`} stroke={col as string} strokeWidth="1.8" strokeLinecap="round" />
          </g>
        ))}
        <path d="M108 100L164 66M196 66L252 100M108 120L164 154M196 154L252 120" stroke="#38BDF8" strokeOpacity="0.5" strokeDasharray="4 4" className="animate-data-flow" />
      </svg>
    );
  }

  if (theme === 'mdm') {
    return (
      <svg viewBox="0 0 360 220" className="w-full max-w-[340px] h-auto" fill="none" aria-hidden="true">
        <rect x="148" y="42" width="64" height="136" rx="12" fill="#091124" stroke="#22D3EE" strokeWidth="2.2" />
        <rect x="158" y="58" width="44" height="92" rx="4" fill="#0E1933" stroke="#3B82F6" strokeOpacity="0.5" />
        <path d="M180 86L194 92V104C194 114 188 122 180 126C172 122 166 114 166 104V92L180 86Z" fill="#091124" stroke="#22D3EE" strokeWidth="1.8" />
        <rect x="64" y="76" width="52" height="68" rx="8" fill="#091124" stroke="#3B82F6" strokeWidth="1.6" />
        <rect x="244" y="76" width="52" height="68" rx="8" fill="#091124" stroke="#8B5CF6" strokeWidth="1.6" />
        <line x1="116" y1="110" x2="148" y2="110" stroke="#22D3EE" strokeDasharray="3 3" className="animate-data-flow" />
        <line x1="212" y1="110" x2="244" y2="110" stroke="#8B5CF6" strokeDasharray="3 3" className="animate-data-flow" />
      </svg>
    );
  }

  // encryption
  return (
    <svg viewBox="0 0 360 220" className="w-full max-w-[340px] h-auto" fill="none" aria-hidden="true">
      <rect x="128" y="88" width="104" height="82" rx="14" fill="#091124" stroke="#22D3EE" strokeWidth="2.2" />
      <path d="M150 88V68C150 51.4 163.4 38 180 38C196.6 38 210 51.4 210 68V88" stroke="#8B5CF6" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="180" cy="126" r="10" fill="#22D3EE" />
      <rect x="177" y="132" width="6" height="16" rx="2" fill="#22D3EE" />
      <path d="M44 128H116M244 128H316" stroke="#3B82F6" strokeDasharray="4 4" strokeWidth="1.8" className="animate-data-flow" />
    </svg>
  );
}

export function MainServicesSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = MAIN_SERVICES_CONTENT.services[activeIndex];

  return (
    <section
      id="main-services"
      className="relative py-24 sm:py-32 bg-[#040816] border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute top-20 left-[-10%] w-[520px] h-[520px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(34,211,238,0.28) 0%, rgba(124,58,237,0.18) 50%, transparent 72%)',
        }}
      />

      <div className="relative max-w-[1280px] mx-auto px-6 space-y-14">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#22D3EE]">
              {MAIN_SERVICES_CONTENT.sectionLabel}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.04] text-balance">
              {MAIN_SERVICES_CONTENT.heading}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-300 max-w-md leading-relaxed">
            {MAIN_SERVICES_CONTENT.subtitle}
          </p>
        </div>

        {/* Interactive Split Experience Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Interactive Service Selector Spine */}
          <div className="lg:col-span-5 flex flex-col gap-3" role="tablist" aria-label="Cybersecurity services">
            {MAIN_SERVICES_CONTENT.services.map((srv, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={srv.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`group text-left rounded-2xl border p-5 transition-all duration-200 flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'border-[#22D3EE]/70 bg-[#0D1933] shadow-[0_0_32px_rgba(34,211,238,0.12)]'
                      : 'border-white/10 bg-[#091124]/80 hover:border-cyan-400/40 hover:bg-[#0B152C]'
                  }`}
                >
                  <div className="space-y-1 min-w-0">
                    <span className="font-mono text-[11px] text-[#22D3EE] tabular-nums block">
                      {srv.index} · CYBERSECURITY
                    </span>
                    <h3
                      className={`font-display text-base sm:text-lg font-bold leading-snug transition-colors ${
                        isSelected ? 'text-white' : 'text-slate-200 group-hover:text-white'
                      }`}
                    >
                      {srv.title}
                    </h3>
                  </div>

                  <ChevronRight
                    className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                      isSelected ? 'text-[#22D3EE] translate-x-1' : 'text-slate-500 group-hover:text-slate-300'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Immersive Composition Stage */}
          <div className="lg:col-span-7 flex">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeService.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="w-full rounded-2xl border border-cyan-500/25 bg-[#070E20] p-7 sm:p-10 flex flex-col justify-between space-y-8"
              >
                {/* Top Custom Animated Visual Frame */}
                <div className="rounded-xl border border-white/[0.08] bg-[#030712] py-6 px-4 flex items-center justify-center">
                  <ServiceCustomVisual theme={activeService.visualTheme} />
                </div>

                {/* Narrative & Progressive Scope Details */}
                <div className="space-y-5">
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#22D3EE] uppercase tracking-wider">
                      Service {activeService.index} · {activeService.shortTitle}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight text-balance">
                      {activeService.headline}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      {activeService.extendedOverview}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 space-y-3">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Core Deliverables
                    </p>
                    <ul className="grid grid-cols-1 gap-2.5">
                      {activeService.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-200"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action CTAs: Individual Service Page + Direct Enquiry */}
                <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <Link
                    to={`/services/${activeService.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#22D3EE] transition-colors"
                  >
                    <span>Explore Full Service Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    to={`/contact?subject=${encodeURIComponent(`Enquiry: ${activeService.title}`)}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#22D3EE] hover:bg-[#38BDF8] text-[#02040A] text-xs font-semibold tracking-wider transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>ENQUIRE ABOUT THIS SERVICE</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
