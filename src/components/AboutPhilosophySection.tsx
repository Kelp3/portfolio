import { motion, useReducedMotion } from 'motion/react';
import { CloudCog, Compass, Eye, GraduationCap, Scale, ShieldAlert, Target } from 'lucide-react';
import { useState } from 'react';
import { ABOUT_US_CONTENT } from '../data/netiumData';

const FOCUS_ICONS = [ShieldAlert, Scale, GraduationCap, Compass, CloudCog];

export function AboutPhilosophySection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeFocusId, setActiveFocusId] = useState(ABOUT_US_CONTENT.focusItems[0].id);

  return (
    <section
      id="about-us"
      className="relative py-24 sm:py-36 bg-[#02040A] border-t border-white/[0.06] overflow-hidden"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-defense-grid opacity-55 pointer-events-none" />
      <div
        aria-hidden="true"
        className="absolute top-12 right-[-8%] w-[560px] h-[560px] rounded-full opacity-20 blur-3xl animate-atmospheric-float pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(124,58,237,0.36) 0%, rgba(34,211,238,0.18) 50%, transparent 72%)',
        }}
      />

      <div className="relative max-w-[1280px] mx-auto px-6 space-y-20">
        {/* Asymmetric Editorial Mission & Vision Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#22D3EE]">
              {ABOUT_US_CONTENT.sectionLabel}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.03] text-balance">
              {ABOUT_US_CONTENT.heading}
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-md">
              Purpose-driven cybersecurity and cloud advisory designed to close the protection gap
              for startups and established organisations alike.
            </p>

            {/* Subtle Geometric Orbital Graphic */}
            <div className="pt-4 hidden lg:block">
              <svg
                viewBox="0 0 280 120"
                className="w-64 h-auto opacity-85"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <ellipse cx="140" cy="60" rx="125" ry="38" stroke="#22D3EE" strokeOpacity="0.28" />
                <ellipse
                  cx="140"
                  cy="60"
                  rx="92"
                  ry="28"
                  transform="rotate(-12 140 60)"
                  stroke="#8B5CF6"
                  strokeOpacity="0.38"
                  strokeDasharray="4 4"
                />
                <circle cx="140" cy="60" r="14" fill="#091124" stroke="#22D3EE" strokeWidth="1.8" />
                <circle cx="140" cy="60" r="4" fill="#22D3EE" />
              </svg>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <motion.article
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-cyan-500/25 bg-[#091124]/90 p-8 sm:p-10 space-y-4"
            >
              <div className="flex items-center gap-3 text-[#22D3EE]">
                <Target className="w-5 h-5" />
                <span className="font-mono text-xs uppercase tracking-[0.16em]">
                  {ABOUT_US_CONTENT.mission.label}
                </span>
              </div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug text-balance">
                &ldquo;{ABOUT_US_CONTENT.mission.statement}&rdquo;
              </p>
            </motion.article>

            <motion.article
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:ml-10 rounded-2xl border border-violet-500/30 bg-[#091124]/90 p-8 sm:p-10 space-y-4"
            >
              <div className="flex items-center gap-3 text-[#A78BFA]">
                <Eye className="w-5 h-5" />
                <span className="font-mono text-xs uppercase tracking-[0.16em]">
                  {ABOUT_US_CONTENT.vision.label}
                </span>
              </div>
              <p className="font-display text-2xl sm:text-4xl font-extrabold text-transparent bg-gradient-to-r from-[#22D3EE] via-[#60A5FA] to-[#A78BFA] bg-clip-text leading-tight text-balance">
                &ldquo;{ABOUT_US_CONTENT.vision.statement}&rdquo;
              </p>
            </motion.article>
          </div>
        </div>

        {/* Five Strategic Focus Objectives */}
        <div className="space-y-8 pt-6 border-t border-white/[0.08]">
          <div className="max-w-2xl space-y-2">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Our Strategic Focus
            </h3>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              {ABOUT_US_CONTENT.focusIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ABOUT_US_CONTENT.focusItems.map((item, idx) => {
              const Icon = FOCUS_ICONS[idx % FOCUS_ICONS.length];
              const isSelected = activeFocusId === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveFocusId(item.id)}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className={`text-left rounded-2xl border p-6 space-y-4 transition-all duration-300 ${
                    isSelected
                      ? 'border-[#22D3EE]/70 bg-[#0E1933]'
                      : 'border-white/10 bg-[#091124]/85 hover:border-cyan-400/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-[#22D3EE]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-cyan-400/80 tabular-nums">
                      {item.index}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-display text-lg font-semibold text-white leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-200 leading-relaxed">{item.statement}</p>
                    <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-white/[0.06]">
                      {item.detail}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
