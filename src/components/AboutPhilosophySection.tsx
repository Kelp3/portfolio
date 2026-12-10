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
      className="relative py-24 sm:py-32 bg-[#030712] border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-defense-grid opacity-50 pointer-events-none"
      />

      <div className="relative max-w-[1280px] mx-auto px-6 space-y-16">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#22D3EE]">
            {ABOUT_US_CONTENT.sectionLabel}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.06] text-balance">
            {ABOUT_US_CONTENT.heading}
          </h2>
        </div>

        {/* Mission & Vision Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="group relative rounded-2xl border border-cyan-500/25 bg-[#091124]/90 p-8 space-y-4 overflow-hidden hover:border-cyan-400/60 transition-colors"
          >
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-cyan-500/15 border border-cyan-400/30 text-[#22D3EE]">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="font-display text-2xl font-bold text-white">
              {ABOUT_US_CONTENT.mission.title}
            </h3>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              {ABOUT_US_CONTENT.mission.statement}
            </p>
          </motion.article>

          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="group relative rounded-2xl border border-blue-500/25 bg-[#091124]/90 p-8 space-y-4 overflow-hidden hover:border-purple-400/60 transition-colors"
          >
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-400/30 text-[#60A5FA]">
              <Eye className="w-5 h-5" />
            </div>
            <h3 className="font-display text-2xl font-bold text-white">
              {ABOUT_US_CONTENT.vision.title}
            </h3>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              {ABOUT_US_CONTENT.vision.statement}
            </p>
          </motion.article>
        </div>

        {/* Five Focus Objectives */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Our Strategic Focus
              </h3>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                {ABOUT_US_CONTENT.focusIntro}
              </p>
            </div>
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
                      ? 'border-[#22D3EE]/70 bg-[#0E1933] shadow-[0_0_32px_rgba(34,211,238,0.12)]'
                      : 'border-white/10 bg-[#091124]/85 hover:border-cyan-400/40 hover:bg-[#0D162C]'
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
                    <p className="text-sm text-slate-200 leading-relaxed">
                      {item.statement}
                    </p>
                    <p className="text-xs text-slate-400 leading-relaxed pt-1 border-t border-white/[0.06]">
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
