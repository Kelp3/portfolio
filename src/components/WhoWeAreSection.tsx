import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Lock, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { WHO_WE_ARE_CONTENT } from '../data/netiumData';

gsap.registerPlugin(ScrollTrigger);

const CORE_PILLARS = [
  {
    id: 'confidence',
    label: 'Confidence',
    icon: ShieldCheck,
    summary:
      'Operate without blind spots through practical security reviews, clear governance, and reliable protection controls.',
  },
  {
    id: 'continuity',
    label: 'Continuity',
    icon: SlidersHorizontal,
    summary:
      'Safeguard business operations with resilient cloud architecture, isolated backups, and proactive risk prevention.',
  },
  {
    id: 'control',
    label: 'Control',
    icon: Lock,
    summary:
      'Maintain clear oversight across endpoints, identities, encryption standards, and evolving compliance obligations.',
  },
];

export function WhoWeAreSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activePillar, setActivePillar] = useState(CORE_PILLARS[0].id);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.intro-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 78%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const selected = CORE_PILLARS.find((p) => p.id === activePillar) || CORE_PILLARS[0];

  return (
    <section
      id="who-we-are"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#F8FAFC] text-[#040816] border-t border-slate-200 overflow-hidden"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-light-grid pointer-events-none" />

      <div className="relative max-w-[1280px] mx-auto px-6 space-y-14">
        {/* Oversized Editorial Headline */}
        <div className="max-w-5xl space-y-5">
          <p className="intro-reveal font-mono text-xs tracking-[0.16em] uppercase text-[#0284C7]">
            {WHO_WE_ARE_CONTENT.sectionLabel}
          </p>
          <h2 className="intro-reveal font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold text-[#040816] tracking-tight leading-[0.98] text-balance">
            THE FUTURE IS DIGITAL.{' '}
            <span className="text-[#0284C7]">SECURITY IS ESSENTIAL.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Editorial Prose Column */}
          <div className="lg:col-span-6 space-y-5">
            <p className="intro-reveal text-lg sm:text-xl font-medium text-slate-900 leading-relaxed">
              {WHO_WE_ARE_CONTENT.leadParagraph}
            </p>

            {WHO_WE_ARE_CONTENT.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="intro-reveal text-base text-slate-600 leading-relaxed">
                {paragraph}
              </p>
            ))}

            <div className="intro-reveal pt-3 flex flex-wrap items-center gap-6">
              <Link
                to="/main-services"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#040816] text-white text-sm font-semibold hover:bg-[#0E1933] transition-colors"
              >
                <span>Explore Cybersecurity Solutions</span>
                <ArrowRight className="w-4 h-4 text-[#22D3EE]" />
              </Link>
              <Link
                to="/about-us"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0284C7] hover:text-[#040816] transition-colors"
              >
                <span>Mission &amp; Vision</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Interactive Dark Security Contrast Panel */}
          <div className="lg:col-span-6 intro-reveal">
            <div className="rounded-2xl bg-[#040816] text-white p-6 sm:p-8 space-y-6 border border-slate-800 shadow-[0_24px_64px_rgba(4,8,22,0.18)]">
              <div className="flex items-center justify-center py-2">
                <svg
                  viewBox="0 0 380 220"
                  className="w-full max-w-[360px] h-auto"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="Strategic Digital Protection Diagram"
                >
                  <defs>
                    <linearGradient id="who-bright-arc" x1="40" y1="30" x2="340" y2="190" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#22D3EE" />
                      <stop offset="55%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#8B5CF6" />
                    </linearGradient>
                  </defs>
                  <circle cx="190" cy="110" r="88" stroke="#22D3EE" strokeOpacity="0.22" strokeDasharray="4 6" />
                  <circle cx="190" cy="110" r="62" stroke="#8B5CF6" strokeOpacity="0.35" />
                  <path
                    d="M36 110H136M244 110H344"
                    stroke="url(#who-bright-arc)"
                    strokeWidth="1.8"
                    strokeDasharray="4 4"
                    className="animate-data-flow"
                  />
                  <path
                    d="M78 50L142 84M302 50L238 84M78 170L142 136M302 170L238 136"
                    stroke="#3B82F6"
                    strokeOpacity="0.45"
                    strokeWidth="1.4"
                  />
                  {[
                    [36, 110, '#22D3EE'],
                    [344, 110, '#8B5CF6'],
                    [78, 50, '#3B82F6'],
                    [302, 50, '#22D3EE'],
                    [78, 170, '#8B5CF6'],
                    [302, 170, '#3B82F6'],
                  ].map(([cx, cy, fill], i) => (
                    <circle key={i} cx={cx as number} cy={cy as number} r="5" fill={fill as string} />
                  ))}
                  <path
                    d="M190 60L234 78V115C234 143 215 166 190 177C165 166 146 143 146 115V78L190 60Z"
                    fill="#091124"
                    stroke="url(#who-bright-arc)"
                    strokeWidth="2.4"
                  />
                  <path
                    d="M177 113L186 122L206 101"
                    stroke="#22D3EE"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="Core cybersecurity outcomes">
                  {CORE_PILLARS.map((pillar) => {
                    const Icon = pillar.icon;
                    const isSelected = pillar.id === activePillar;
                    return (
                      <button
                        key={pillar.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActivePillar(pillar.id)}
                        className={`flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl border text-xs font-semibold transition-all ${
                          isSelected
                            ? 'border-[#22D3EE]/70 bg-[#0E1933] text-white'
                            : 'border-white/10 bg-[#091124] text-slate-400 hover:text-white'
                        }`}
                      >
                        <Icon className={`w-4 h-4 ${isSelected ? 'text-[#22D3EE]' : 'text-slate-400'}`} />
                        <span>{pillar.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="p-4 rounded-xl border border-white/10 bg-[#091124] text-sm text-slate-300 leading-relaxed min-h-[78px]">
                  {selected.summary}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
