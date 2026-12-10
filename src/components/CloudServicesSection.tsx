import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Cloud } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CLOUD_SERVICES_CONTENT } from '../data/netiumData';
import { CloudInfraScene3D } from './CloudInfraScene3D';

export function CloudServicesSection({ staticScene = false }: { staticScene?: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [localStaticMode, setLocalStaticMode] = useState(staticScene);
  const activeService = CLOUD_SERVICES_CONTENT.services[selectedIndex];

  return (
    <section
      id="cloud-services"
      className="relative py-24 sm:py-32 bg-[#02040A] border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute bottom-16 right-[-8%] w-[560px] h-[560px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.32) 0%, rgba(124,58,237,0.22) 50%, transparent 72%)',
        }}
      />

      <div className="relative max-w-[1280px] mx-auto px-6 space-y-14">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#22D3EE]">
              {CLOUD_SERVICES_CONTENT.sectionLabel}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.04] text-balance">
              {CLOUD_SERVICES_CONTENT.heading}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-300 max-w-md leading-relaxed">
            {CLOUD_SERVICES_CONTENT.description}
          </p>
        </div>

        {/* Interactive 3D Infrastructure + Synchronized 9-Service Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left/Top: Interactive 3D Cloud Infrastructure Canvas + Active Detail Readout */}
          <div className="lg:col-span-6 space-y-6 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-cyan-500/25 bg-[#050A18] overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.06] bg-[#091124]">
                <span className="font-mono text-[11px] text-cyan-300">
                  Active Zone · {activeService.zoneLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setLocalStaticMode((p) => !p)}
                  className="font-mono text-[11px] text-slate-300 hover:text-[#22D3EE] transition-colors"
                >
                  {localStaticMode ? '3D View' : 'Static View'}
                </button>
              </div>
              <CloudInfraScene3D
                staticMode={staticScene || localStaticMode}
                activeZone={activeService.zone}
              />
            </div>

            {/* Active Cloud Service Description Panel */}
            <AnimatePresence mode="wait">
              <motion.article
                key={activeService.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="rounded-2xl border border-white/15 bg-[#091124] p-7 space-y-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-[#22D3EE] tabular-nums">
                    CLOUD SERVICE {activeService.index} / 09
                  </span>
                  <span className="font-mono text-xs text-slate-400">{activeService.zoneLabel}</span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-bold text-white">
                    {activeService.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {activeService.extendedOverview}
                  </p>
                </div>

                <ul className="space-y-2 pt-3 border-t border-white/[0.08]">
                  {activeService.keyFocus.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to={`/services/${activeService.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white hover:text-[#22D3EE] transition-colors"
                  >
                    <span>Service Detail Page</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to={`/contact?subject=${encodeURIComponent(`Cloud Advisory: ${activeService.title}`)}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#22D3EE] hover:bg-[#38BDF8] text-[#02040A] text-xs font-semibold tracking-wider transition-colors"
                  >
                    <span>REQUEST ADVISORY</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Right/Bottom: Touch & Desktop Friendly 9-Service Interactive List */}
          <div className="lg:col-span-6 space-y-3" role="tablist" aria-label="Cloud advisory services">
            {CLOUD_SERVICES_CONTENT.services.map((srv, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={srv.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedIndex(idx)}
                  className={`w-full text-left rounded-2xl border p-5 sm:p-6 transition-all duration-200 flex items-start justify-between gap-4 ${
                    isSelected
                      ? 'border-[#22D3EE]/70 bg-[#0D1831] shadow-[0_0_28px_rgba(34,211,238,0.12)]'
                      : 'border-white/10 bg-[#091124]/85 hover:border-blue-400/45 hover:bg-[#0B152C]'
                  }`}
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                      <span className={isSelected ? 'text-[#22D3EE]' : 'text-slate-400'}>
                        {srv.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{srv.zoneLabel}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-white leading-snug">
                      {srv.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {srv.summary}
                    </p>
                  </div>

                  <div
                    className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'border-[#22D3EE] bg-cyan-500/15 text-[#22D3EE]'
                        : 'border-white/10 bg-[#050A18] text-slate-400'
                    }`}
                  >
                    <Cloud className="w-4 h-4" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
