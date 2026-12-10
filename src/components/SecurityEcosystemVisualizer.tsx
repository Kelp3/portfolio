import { CheckCircle2, Eye } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CYBER_WORLD_STAGES } from '../data/netiumData';
import { CybersecurityWorld3D } from './CybersecurityWorld3D';

export function SecurityEcosystemVisualizer({ staticScene = false }: { staticScene?: boolean }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [localStatic, setLocalStatic] = useState(staticScene);
  const stageRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeStage = CYBER_WORLD_STAGES[activeIndex] || CYBER_WORLD_STAGES[0];

  // Scroll-driven activation as visitors scroll through the narrative stages
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-stage-index'));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: 0.25,
      }
    );

    stageRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="cybersecurity-world"
      className="relative py-24 sm:py-32 bg-[#050A18] border-t border-white/[0.06]"
    >
      <div className="max-w-[1280px] mx-auto px-6 space-y-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#22D3EE]">
              Interactive Cybersecurity World
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.04] text-balance">
              HOW CONNECTED DEFENSE LAYERS PROTECT YOUR ORGANISATION.
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md leading-relaxed">
            Scroll through each layer or tap a stage below to inspect how Netium Technologies Limited
            structures endpoints, encrypted transport, cloud workloads, and proactive protection.
          </p>
        </div>

        {/* Sticky 3D World + Scroll-Reactive Stage Chapters */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Sticky 3D Cybersecurity World Viewport */}
          <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-3">
            <div className="rounded-2xl border border-cyan-500/25 bg-[#02040A] overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.06] bg-[#091124]">
                <span className="font-mono text-[11px] text-cyan-300">
                  Layer {activeStage.index} · {activeStage.title}
                </span>
                <button
                  type="button"
                  onClick={() => setLocalStatic((p) => !p)}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-300 hover:text-[#22D3EE] transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{localStatic ? '3D View' : 'Static View'}</span>
                </button>
              </div>
              <CybersecurityWorld3D
                activePart={activeStage.focusPart}
                staticMode={staticScene || localStatic}
              />
            </div>
            <p className="text-xs text-slate-400 px-1">
              Educational conceptual visualization illustrating layered cybersecurity architecture
              (not a live monitoring feed).
            </p>
          </div>

          {/* Scrollable & Tappable Narrative Stage Stack */}
          <div className="lg:col-span-5 space-y-5">
            {CYBER_WORLD_STAGES.map((stage, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={stage.id}
                  ref={(el) => {
                    stageRefs.current[idx] = el;
                  }}
                  data-stage-index={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left rounded-2xl border p-6 sm:p-7 space-y-4 transition-all duration-300 ${
                    isSelected
                      ? 'border-[#22D3EE]/70 bg-[#0D1831] shadow-[0_0_32px_rgba(34,211,238,0.12)]'
                      : 'border-white/10 bg-[#091124]/80 hover:border-cyan-400/40 opacity-85 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className={isSelected ? 'text-[#22D3EE]' : 'text-slate-400'}>
                      STAGE {stage.index}
                    </span>
                    <span className="text-slate-400">{stage.subtitle}</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {stage.title}
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed">{stage.description}</p>

                  <ul className="space-y-2 pt-3 border-t border-white/[0.08]">
                    {stage.safeguards.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
