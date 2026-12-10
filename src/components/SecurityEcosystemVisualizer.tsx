import { Activity, Cloud, Laptop, Lock, ShieldCheck } from 'lucide-react';
import React, { useState } from 'react';
import { ECOSYSTEM_NODES, EcosystemNode } from '../data/netiumData';

const NODE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  devices: Laptop,
  encryption: Lock,
  cloud: Cloud,
  monitoring: Activity,
  governance: ShieldCheck,
};

const FLOW_CONNECTIONS: [string, string][] = [
  ['devices', 'encryption'],
  ['encryption', 'cloud'],
  ['encryption', 'monitoring'],
  ['cloud', 'monitoring'],
  ['cloud', 'governance'],
  ['monitoring', 'governance'],
];

export function SecurityEcosystemVisualizer() {
  const [activeId, setActiveId] = useState<string>('encryption');
  const activeNode: EcosystemNode =
    ECOSYSTEM_NODES.find((n) => n.id === activeId) || ECOSYSTEM_NODES[0];

  const getNodeById = (id: string) => ECOSYSTEM_NODES.find((n) => n.id === id);

  return (
    <section
      id="security-architecture"
      className="relative py-24 sm:py-32 bg-[#030712] border-t border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-6 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#22D3EE]">
              Conceptual Defense Architecture
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight text-balance">
              HOW DIGITAL PROTECTION LAYERS WORK TOGETHER.
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md leading-relaxed">
            Interactive conceptual blueprint illustrating how Netium Technologies Limited structures
            connected devices, encrypted information flows, cloud workloads, monitoring, and governance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Topology Canvas */}
          <div className="lg:col-span-7 rounded-2xl border border-cyan-500/20 bg-[#050A18] p-5 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/[0.06]">
              <span className="font-mono text-xs text-slate-300">
                Select any protection node to inspect controls
              </span>
              <span className="font-mono text-[11px] text-cyan-400">
                Interactive Blueprint
              </span>
            </div>

            <div className="relative w-full aspect-[16/10] min-h-[280px] my-4">
              {/* SVG Connection Paths representing Digital Information Flows */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                {FLOW_CONNECTIONS.map(([fromId, toId]) => {
                  const a = getNodeById(fromId);
                  const b = getNodeById(toId);
                  if (!a || !b) return null;
                  const highlighted = activeId === fromId || activeId === toId;
                  return (
                    <line
                      key={`${fromId}-${toId}`}
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={highlighted ? '#22D3EE' : '#3B82F6'}
                      strokeOpacity={highlighted ? 0.85 : 0.28}
                      strokeWidth={highlighted ? 0.6 : 0.35}
                      strokeDasharray="1.8 1.5"
                      className={highlighted ? 'animate-data-flow' : undefined}
                    />
                  );
                })}
              </svg>

              {/* Interactive Nodes */}
              {ECOSYSTEM_NODES.map((node) => {
                const Icon = NODE_ICONS[node.id] || ShieldCheck;
                const isSelected = node.id === activeId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveId(node.id)}
                    onMouseEnter={() => setActiveId(node.id)}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    aria-pressed={isSelected}
                    className={`-translate-x-1/2 -translate-y-1/2 absolute flex flex-col items-center gap-2 group focus:outline-none`}
                  >
                    <div
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border flex items-center justify-center transition-all duration-300 ${
                        isSelected
                          ? 'border-[#22D3EE] bg-[#0E1933] text-[#22D3EE] scale-110 shadow-[0_0_26px_rgba(34,211,238,0.35)]'
                          : 'border-white/15 bg-[#091124] text-slate-300 hover:border-cyan-400/60 hover:text-white'
                      }`}
                    >
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] sm:text-xs font-medium text-center max-w-[120px] leading-tight transition-colors ${
                        isSelected
                          ? 'bg-[#0E1933] text-white border border-cyan-400/35'
                          : 'bg-[#030712]/90 text-slate-400 group-hover:text-slate-200'
                      }`}
                    >
                      {node.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
              <span>Digital Information Flows</span>
              <span aria-hidden="true">·</span>
              <span>Encryption &amp; Privacy</span>
              <span aria-hidden="true">·</span>
              <span>Threat Detection &amp; Monitoring</span>
            </div>
          </div>

          {/* Active Node Inspector Panel */}
          <div className="lg:col-span-5 rounded-2xl border border-white/15 bg-[#091124] p-7 sm:p-9 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs tracking-wider uppercase text-[#22D3EE]">
                  {activeNode.category}
                </span>
                <span className="font-mono text-xs text-slate-500">Protection Layer</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                {activeNode.label}
              </h3>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeNode.summary}
              </p>

              <div className="pt-4 border-t border-white/10 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                  Core Safeguards in This Layer
                </p>
                <ul className="space-y-2.5">
                  {activeNode.controls.map((ctrl) => (
                    <li
                      key={ctrl}
                      className="flex items-center gap-3 p-3 rounded-xl border border-white/[0.08] bg-[#050A18] text-sm text-slate-200"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#22D3EE] shrink-0" />
                      <span>{ctrl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {ECOSYSTEM_NODES.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => setActiveId(n.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    n.id === activeId
                      ? 'bg-[#22D3EE] text-[#030712] font-semibold'
                      : 'bg-[#050A18] text-slate-400 border border-white/10 hover:text-white'
                  }`}
                >
                  {n.label.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
