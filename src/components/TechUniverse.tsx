import { Compass, Pause, Play, Sparkles } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useMemo, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { resolveTechDetail, TechNodeInfo } from '../data/techUniverseData';

interface PositionedNode {
  skill: string;
  categoryTitle: string;
  detail: TechNodeInfo;
  ringIndex: 0 | 1 | 2;
  angleDeg: number;
}

export function TechUniverse() {
  const { profile } = usePortfolio();
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [orbitPaused, setOrbitPaused] = useState<boolean>(false);

  const nodes = useMemo<PositionedNode[]>(() => {
    const seen = new Set<string>();
    const list: Array<{ skill: string; categoryTitle: string; detail: TechNodeInfo }> = [];

    for (const cat of profile.skillCategories) {
      for (const skill of cat.skills) {
        const clean = skill.trim();
        if (!clean || seen.has(clean.toLowerCase())) continue;
        seen.add(clean.toLowerCase());
        list.push({
          skill: clean,
          categoryTitle: cat.title,
          detail: resolveTechDetail(clean),
        });
      }
    }

    const inner = list.filter((n) => n.detail.orbit === 'Inner Core');
    const mid = list.filter((n) => n.detail.orbit === 'Mid Orbit');
    const outer = list.filter((n) => n.detail.orbit === 'Outer Ecosystem');

    const positioned: PositionedNode[] = [];
    const assignRing = (
      arr: typeof list,
      ringIndex: 0 | 1 | 2,
      offsetDeg: number
    ) => {
      arr.forEach((item, idx) => {
        const step = 360 / Math.max(arr.length, 1);
        positioned.push({
          ...item,
          ringIndex,
          angleDeg: offsetDeg + idx * step,
        });
      });
    };

    assignRing(inner, 0, 18);
    assignRing(mid, 1, 45);
    assignRing(outer, 2, 10);

    return positioned;
  }, [profile.skillCategories]);

  const [selectedSkill, setSelectedSkill] = useState<string>(
    () => nodes[0]?.skill || 'JavaScript'
  );

  const activeNode =
    nodes.find((n) => n.skill === selectedSkill) || nodes[0] || null;

  const categoryTitles = useMemo(
    () => ['All', ...profile.skillCategories.map((c) => c.title)],
    [profile.skillCategories]
  );

  const ringRadii = [110, 178, 246];

  return (
    <section
      id="skills"
      className="py-24 sm:py-32 border-b border-white/[0.08] bg-[#070710] relative overflow-hidden scroll-mt-16"
    >
      <div
        aria-hidden="true"
        className="absolute -left-40 top-1/4 w-[520px] h-[520px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.45) 0%, rgba(0,229,255,0.18) 55%, transparent 75%)',
        }}
      />

      <div className="relative max-w-[1280px] mx-auto px-6 space-y-14">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <p className="font-mono text-xs tracking-wider text-[#00E5FF]">
              02. Interactive Technology Universe
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.04] text-balance">
              Systems, languages &amp; creative tooling
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Filter technology universe"
              className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#0C0C18] border border-white/[0.08]"
            >
              {categoryTitles.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#C8FF29] text-[#06060D] font-semibold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setOrbitPaused((p) => !p)}
              aria-label={orbitPaused ? 'Resume orbital motion' : 'Pause orbital motion'}
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-300 border border-white/10 hover:border-white/25 rounded-lg bg-[#0C0C18] transition-colors whitespace-nowrap"
            >
              {orbitPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span>{orbitPaused ? 'Resume Orbit' : 'Pause Orbit'}</span>
            </button>
          </div>
        </div>

        {/* Main Split: Orbital Constellation (Left) + Animated Inspector Panel (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Desktop Interactive Orbital Constellation */}
          <div className="hidden md:flex lg:col-span-7 items-center justify-center relative min-h-[540px]">
            {/* Orbital Rings */}
            {ringRadii.map((r, ringIdx) => (
              <div
                key={r}
                aria-hidden="true"
                className="absolute rounded-full border border-dashed pointer-events-none"
                style={{
                  width: r * 2,
                  height: r * 2,
                  borderColor:
                    ringIdx === 0
                      ? 'rgba(200, 255, 41, 0.22)'
                      : ringIdx === 1
                        ? 'rgba(139, 92, 246, 0.22)'
                        : 'rgba(0, 229, 255, 0.18)',
                }}
              />
            ))}

            {/* Central Nucleus */}
            <div className="relative z-10 w-28 h-28 rounded-full border border-white/15 bg-[#0C0C18] flex flex-col items-center justify-center text-center p-3 shadow-[0_0_50px_rgba(139,92,246,0.22)]">
              <Compass className="w-5 h-5 text-[#FF5D22] mb-1" />
              <span className="font-display text-xs font-bold text-white leading-tight">
                Full-Stack Core
              </span>
            </div>

            {/* Orbiting Nodes */}
            {[0, 1, 2].map((ringIdx) => {
              const radius = ringRadii[ringIdx];
              const ringNodes = nodes.filter((n) => n.ringIndex === ringIdx);
              const spinClass =
                prefersReducedMotion || orbitPaused
                  ? ''
                  : ringIdx % 2 === 0
                    ? 'animate-orbit-slow'
                    : 'animate-orbit-reverse';

              return (
                <div
                  key={ringIdx}
                  className={`absolute inset-0 flex items-center justify-center pointer-events-none ${spinClass}`}
                >
                  {ringNodes.map((node) => {
                    const rad = (node.angleDeg * Math.PI) / 180;
                    const x = Math.cos(rad) * radius;
                    const y = Math.sin(rad) * radius;
                    const isSelected = activeNode?.skill === node.skill;
                    const dimmed =
                      activeCategory !== 'All' && node.categoryTitle !== activeCategory;

                    return (
                      <div
                        key={node.skill}
                        style={{
                          transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`,
                        }}
                        className="absolute pointer-events-auto"
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedSkill(node.skill)}
                          onMouseEnter={() => setSelectedSkill(node.skill)}
                          aria-pressed={isSelected}
                          className={`group px-3.5 py-2 rounded-xl border text-xs font-medium transition-all duration-200 whitespace-nowrap ${
                            prefersReducedMotion || orbitPaused
                              ? ''
                              : ringIdx % 2 === 0
                                ? 'animate-orbit-reverse'
                                : 'animate-orbit-slow'
                          } ${
                            isSelected
                              ? 'bg-white text-[#06060D] border-white font-semibold scale-110 shadow-[0_0_24px_rgba(255,255,255,0.25)]'
                              : dimmed
                                ? 'bg-[#0C0C18]/60 text-slate-600 border-white/[0.05] opacity-40'
                                : 'bg-[#0C0C18] text-slate-200 border-white/15 hover:border-white/40 hover:text-white'
                          }`}
                          style={
                            !isSelected && !dimmed
                              ? { boxShadow: `0 0 18px ${node.detail.accent}18` }
                              : undefined
                          }
                        >
                          {node.skill}
                        </button>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>

          {/* Mobile Interactive Node Selector */}
          <div className="md:hidden grid grid-cols-2 gap-2.5">
            {nodes
              .filter(
                (n) => activeCategory === 'All' || n.categoryTitle === activeCategory
              )
              .map((node) => {
                const isSelected = activeNode?.skill === node.skill;
                return (
                  <button
                    key={node.skill}
                    type="button"
                    onClick={() => setSelectedSkill(node.skill)}
                    aria-pressed={isSelected}
                    className={`min-h-[44px] px-4 py-2.5 rounded-xl border text-left text-sm font-medium transition-colors ${
                      isSelected
                        ? 'bg-[#C8FF29] text-[#06060D] border-[#C8FF29] font-semibold'
                        : 'bg-[#0C0C18] text-slate-200 border-white/10 hover:border-white/25'
                    }`}
                  >
                    {node.skill}
                  </button>
                );
              })}
          </div>

          {/* Animated Technology Detail Inspector Panel */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              {activeNode && (
                <motion.div
                  key={activeNode.skill}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="p-7 sm:p-9 rounded-2xl border border-white/15 bg-[#0C0C18] space-y-6"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 font-mono">
                      <span style={{ color: activeNode.detail.accent }}>
                        {activeNode.detail.orbit}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{activeNode.detail.category}</span>
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                      {activeNode.skill}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <p className="font-mono text-xs text-slate-500">Overview</p>
                      <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                        {activeNode.detail.description}
                      </p>
                    </div>

                    <div className="space-y-1.5 pt-3 border-t border-white/[0.08]">
                      <p className="font-mono text-xs text-slate-500">Applied Experience</p>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {activeNode.detail.experience}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs font-mono text-slate-400">
                      {activeNode.detail.focusAreas.join(' · ')}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                      <Sparkles className="w-3.5 h-3.5" style={{ color: activeNode.detail.accent }} />
                      <span>Click nodes to inspect</span>
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
