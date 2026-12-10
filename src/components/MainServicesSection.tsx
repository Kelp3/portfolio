import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronDown,
  ClipboardCheck,
  Compass,
  FileLock2,
  ShieldAlert,
  Smartphone,
  Users,
} from 'lucide-react';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MAIN_SERVICES_CONTENT, ServiceOffering } from '../data/netiumData';

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'strategy-roadmap': Compass,
  'security-audits': ClipboardCheck,
  'awareness-training': Users,
  mdm: Smartphone,
  'encryption-privacy': FileLock2,
  'cloud-security-resilience': ShieldAlert,
};

function ServiceTiltCard({
  service,
  expanded,
  onToggle,
}: {
  service: ServiceOffering;
  expanded: boolean;
  onToggle: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const Icon = SERVICE_ICONS[service.id] || ShieldAlert;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 5, ry: x * 5 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        prefersReducedMotion
          ? undefined
          : {
              transform: `perspective(900px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
              transition:
                tilt.rx === 0 && tilt.ry === 0
                  ? 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)'
                  : 'transform 80ms linear',
            }
      }
      className={`group rounded-2xl border p-7 flex flex-col justify-between transition-colors duration-300 ${
        expanded
          ? 'border-[#22D3EE]/60 bg-[#0D1831] shadow-[0_0_36px_rgba(34,211,238,0.12)]'
          : 'border-white/10 bg-[#091124] hover:border-cyan-400/45'
      }`}
    >
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/15 border border-cyan-400/30 text-[#22D3EE]">
            <Icon className="w-5 h-5" />
          </div>
          <span className="font-mono text-xs tracking-wider text-cyan-400/80 tabular-nums">
            SERVICE {service.index}
          </span>
        </div>

        <div className="space-y-2.5">
          <h3 className="font-display text-xl font-bold text-white leading-snug group-hover:text-[#22D3EE] transition-colors">
            {service.title}
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">{service.summary}</p>
        </div>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="pt-4 mt-2 border-t border-white/10 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                  Key Focus &amp; Deliverables
                </p>
                <ul className="space-y-2">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-slate-400 pt-1">{service.whoItHelps}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={expanded}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 hover:text-[#22D3EE] transition-colors"
        >
          <span>{expanded ? 'Hide Scope' : 'View Scope'}</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
          />
        </button>

        <Link
          to={`/contact?subject=${encodeURIComponent(`Inquiry: ${service.title}`)}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#22D3EE] hover:text-white transition-colors"
        >
          <span>Consult Now</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}

export function MainServicesSection() {
  const [expandedIds, setExpandedIds] = useState<string[]>([
    MAIN_SERVICES_CONTENT.services[0].id,
  ]);

  const toggleService = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="main-services"
      className="relative py-24 sm:py-32 bg-[#030712] border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute top-12 left-[-8%] w-[460px] h-[460px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.34) 0%, rgba(124,58,237,0.18) 45%, transparent 72%)',
        }}
      />

      <div className="relative max-w-[1280px] mx-auto px-6 space-y-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#22D3EE]">
              {MAIN_SERVICES_CONTENT.sectionLabel}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.06] text-balance">
              {MAIN_SERVICES_CONTENT.heading}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-400 max-w-md leading-relaxed">
            {MAIN_SERVICES_CONTENT.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MAIN_SERVICES_CONTENT.services.map((service) => (
            <ServiceTiltCard
              key={service.id}
              service={service}
              expanded={expandedIds.includes(service.id)}
              onToggle={() => toggleService(service.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
