import { motion, useReducedMotion } from 'motion/react';
import { Award, Coins, Radar, ShieldCheck } from 'lucide-react';
import { WHY_CHOOSE_ITEMS, WhyChooseItem } from '../data/netiumData';

const ACCENT_MAP: Record<
  WhyChooseItem['accent'],
  { borderHover: string; iconBg: string; iconColor: string; glow: string }
> = {
  cyan: {
    borderHover: 'hover:border-[#22D3EE]/70',
    iconBg: 'bg-cyan-500/15 border-cyan-400/30',
    iconColor: 'text-[#22D3EE]',
    glow: 'group-hover:shadow-[0_0_32px_rgba(34,211,238,0.16)]',
  },
  blue: {
    borderHover: 'hover:border-[#3B82F6]/70',
    iconBg: 'bg-blue-500/15 border-blue-400/30',
    iconColor: 'text-[#60A5FA]',
    glow: 'group-hover:shadow-[0_0_32px_rgba(59,130,246,0.18)]',
  },
  purple: {
    borderHover: 'hover:border-[#7C3AED]/70',
    iconBg: 'bg-violet-500/15 border-violet-400/30',
    iconColor: 'text-[#A78BFA]',
    glow: 'group-hover:shadow-[0_0_32px_rgba(124,58,237,0.18)]',
  },
  teal: {
    borderHover: 'hover:border-[#06B6D4]/70',
    iconBg: 'bg-teal-500/15 border-teal-400/30',
    iconColor: 'text-[#2DD4BF]',
    glow: 'group-hover:shadow-[0_0_32px_rgba(20,184,166,0.16)]',
  },
};

const ITEM_ICONS = {
  expertise: Award,
  'cost-effective': Coins,
  'compliance-focus': ShieldCheck,
  'proactive-security': Radar,
} as const;

export function WhyChooseSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative py-20 sm:py-28 bg-[#050A18] border-t border-white/[0.06] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 space-y-12">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#22D3EE]">
            Enterprise Advantage
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight text-balance">
            WHY CHOOSE NETIUM TECHNOLOGIES?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ITEM_ICONS[item.id as keyof typeof ITEM_ICONS] || ShieldCheck;
            const style = ACCENT_MAP[item.accent];
            return (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`group rounded-2xl border border-white/10 bg-[#091124] p-7 space-y-5 transition-all duration-300 ${style.borderHover} ${style.glow}`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl border ${style.iconBg} ${style.iconColor}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-lg font-bold tracking-wide text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
