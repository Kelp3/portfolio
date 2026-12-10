import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, Cloud, Cpu, Database, DollarSign, Layers, LifeBuoy, LockKeyhole, Route, Users } from 'lucide-react';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CLOUD_SERVICES_CONTENT } from '../data/netiumData';
import { CloudInfraScene3D } from './CloudInfraScene3D';

const CLOUD_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'cloud-readiness': Cloud,
  'cloud-strategy': Route,
  'cloud-migration': Database,
  'cloud-security-compliance': LockKeyhole,
  'cost-optimization': DollarSign,
  'cloud-architecture': Layers,
  'training-knowledge': Users,
  'vendor-selection': Cpu,
  'disaster-recovery': LifeBuoy,
};

export function CloudServicesSection({ staticScene = false }: { staticScene?: boolean }) {
  const [selectedId, setSelectedId] = useState<string>(CLOUD_SERVICES_CONTENT.services[0].id);
  const [localStaticMode, setLocalStaticMode] = useState(staticScene);

  return (
    <section
      id="cloud-services"
      className="relative py-24 sm:py-32 bg-[#050A18] border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute bottom-12 right-[-6%] w-[540px] h-[540px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(34,211,238,0.28) 0%, rgba(124,58,237,0.2) 50%, transparent 72%)',
        }}
      />

      <div className="relative max-w-[1280px] mx-auto px-6 space-y-16">
        {/* Top Row: Narrative + 3D Cloud Infrastructure Visualization */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#22D3EE]">
              {CLOUD_SERVICES_CONTENT.sectionLabel}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.06] text-balance">
              {CLOUD_SERVICES_CONTENT.heading}
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {CLOUD_SERVICES_CONTENT.description}
            </p>

            <div className="grid grid-cols-3 gap-4 pt-2 border-t border-white/[0.08]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
                  Layer 01
                </p>
                <p className="text-sm font-semibold text-white mt-1">Governance &amp; IAM</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#60A5FA]">
                  Layer 02
                </p>
                <p className="text-sm font-semibold text-white mt-1">Resilient Workloads</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#A78BFA]">
                  Layer 03
                </p>
                <p className="text-sm font-semibold text-white mt-1">Disaster Recovery</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-cyan-500/20 bg-[#030712] overflow-hidden relative">
              <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.06] bg-[#091124]">
                <span className="font-mono text-[11px] text-slate-300">
                  Interactive Cloud Infrastructure Topology
                </span>
                <button
                  type="button"
                  onClick={() => setLocalStaticMode((prev) => !prev)}
                  className="font-mono text-[11px] text-[#22D3EE] hover:text-white transition-colors"
                >
                  {localStaticMode ? 'Enable 3D View' : 'Static Diagram View'}
                </button>
              </div>
              <CloudInfraScene3D staticMode={staticScene || localStaticMode} />
            </div>
          </div>
        </div>

        {/* All 9 Cloud Advisory Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CLOUD_SERVICES_CONTENT.services.map((service) => {
            const Icon = CLOUD_ICONS[service.id] || Cloud;
            const isExpanded = selectedId === service.id;

            return (
              <article
                key={service.id}
                className={`rounded-2xl border p-6 flex flex-col justify-between transition-all duration-300 ${
                  isExpanded
                    ? 'border-[#22D3EE]/60 bg-[#0D1831] shadow-[0_0_28px_rgba(34,211,238,0.12)]'
                    : 'border-white/10 bg-[#091124] hover:border-blue-400/45'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-400/30 text-[#60A5FA]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      {service.index} / 09
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-bold text-white leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <ul className="pt-3 mt-2 border-t border-white/10 space-y-2">
                          {service.keyFocus.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] mt-1.5 shrink-0" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="pt-5 mt-5 border-t border-white/[0.06] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedId(isExpanded ? '' : service.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 hover:text-[#22D3EE] transition-colors"
                  >
                    <span>{isExpanded ? 'Hide Details' : 'Inspect Scope'}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <Link
                    to={`/contact?subject=${encodeURIComponent(`Cloud Advisory: ${service.title}`)}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#22D3EE] hover:text-white transition-colors"
                  >
                    <span>Get Advisory</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
