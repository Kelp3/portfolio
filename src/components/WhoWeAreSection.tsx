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
    summary: 'Operate without blind spots through practical security reviews, clear governance, and trusted protection controls.',
  },
  {
    id: 'continuity',
    label: 'Continuity',
    icon: SlidersHorizontal,
    summary: 'Safeguard critical business operations with resilient cloud architecture, backups, and proactive threat prevention.',
  },
  {
    id: 'control',
    label: 'Control',
    icon: Lock,
    summary: 'Maintain clear oversight across endpoints, identities, encryption standards, and evolving regulatory compliance.',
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
      gsap.from('.who-reveal', {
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
      className="relative py-24 sm:py-32 bg-[#050A18] border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(34,211,238,0.32) 0%, rgba(59,130,246,0.18) 45%, transparent 72%)',
        }}
      />

      <div className="relative max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Corporate Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <p className="who-reveal font-mono text-xs tracking-[0.16em] uppercase text-[#22D3EE]">
              {WHO_WE_ARE_CONTENT.sectionLabel}
            </p>
            <h2 className="who-reveal font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.05] text-balance">
              {WHO_WE_ARE_CONTENT.heading}
            </h2>

            <div className="space-y-4 pt-2">
              {WHO_WE_ARE_CONTENT.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={`who-reveal text-base leading-relaxed ${
                    idx === WHO_WE_ARE_CONTENT.paragraphs.length - 1
                      ? 'text-slate-200 font-medium'
                      : 'text-slate-300/90'
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="who-reveal pt-3 flex flex-wrap items-center gap-4">
              <Link
                to="/about-us"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#22D3EE] hover:text-white transition-colors"
              >
                <span>Explore Mission, Vision &amp; Focus</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Animated Digital Security Vector & Interactive Pillars */}
          <div className="lg:col-span-5 who-reveal">
            <div className="rounded-2xl border border-cyan-500/20 bg-[#091124]/90 p-6 sm:p-8 space-y-6 shadow-[0_24px_60px_rgba(3,7,18,0.65)]">
              {/* Animated Digital Security Vector Graphic */}
              <div className="relative flex items-center justify-center py-2">
                <svg
                  viewBox="0 0 360 220"
                  className="w-full max-w-[340px] h-auto"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="Strategic Digital Protection Diagram"
                >
                  <defs>
                    <linearGradient id="who-arc" x1="40" y1="30" x2="320" y2="190" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#22D3EE" />
                      <stop offset="55%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#7C3AED" />
                    </linearGradient>
                  </defs>
                  {/* Concentric Security Rings */}
                  <circle cx="180" cy="110" r="88" stroke="#22D3EE" strokeOpacity="0.18" strokeDasharray="4 6" />
                  <circle cx="180" cy="110" r="62" stroke="#3B82F6" strokeOpacity="0.3" />
                  {/* Encrypted Flow Vectors */}
                  <path
                    d="M36 110H126M234 110H324"
                    stroke="url(#who-arc)"
                    strokeWidth="1.6"
                    strokeDasharray="4 4"
                    className="animate-data-flow"
                  />
                  <path
                    d="M72 52L134 86M288 52L226 86M72 168L134 134M288 168L226 134"
                    stroke="#3B82F6"
                    strokeOpacity="0.45"
                    strokeWidth="1.3"
                  />
                  {/* Outer Nodes */}
                  {[
                    [36, 110, '#22D3EE'],
                    [324, 110, '#7C3AED'],
                    [72, 52, '#3B82F6'],
                    [288, 52, '#22D3EE'],
                    [72, 168, '#7C3AED'],
                    [288, 168, '#3B82F6'],
                  ].map(([cx, cy, fill], i) => (
                    <circle key={i} cx={cx as number} cy={cy as number} r="5" fill={fill as string} />
                  ))}
                  {/* Central Shield Crest */}
                  <path
                    d="M180 62L222 79V114C222 141 204 163 180 174C156 163 138 141 138 114V79L180 62Z"
                    fill="#0E1933"
                    stroke="url(#who-arc)"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M167 112L176 121L195 101"
                    stroke="#22D3EE"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Interactive Pillars Tabs */}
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
                            ? 'border-[#22D3EE]/60 bg-[#22D3EE]/12 text-white'
                            : 'border-white/10 bg-[#050A18]/70 text-slate-400 hover:text-white hover:border-white/20'
                        }`}
                      >
                        <Icon className={`w-4 h-4 ${isSelected ? 'text-[#22D3EE]' : 'text-slate-400'}`} />
                        <span>{pillar.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="p-4 rounded-xl border border-white/10 bg-[#050A18]/85 text-sm text-slate-300 leading-relaxed min-h-[84px]">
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
