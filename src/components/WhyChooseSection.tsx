import { motion, useReducedMotion } from 'motion/react';
import { Award, Coins, Radar, ShieldCheck } from 'lucide-react';
import { WHY_CHOOSE_ITEMS, WhyChooseItem } from '../data/netiumData';

const ACCENT_MAP: Record<
  WhyChooseItem['accent'],
  { iconBg: string; iconColor: string; ringHover: string }
> = {
  cyan: {
    iconBg: 'bg-[#040816] text-[#22D3EE]',
    iconColor: 'text-[#0284C7]',
    ringHover: 'hover:border-[#0284C7]',
  },
  blue: {
    iconBg: 'bg-[#040816] text-[#60A5FA]',
    iconColor: 'text-[#2563EB]',
    ringHover: 'hover:border-[#2563EB]',
  },
  violet: {
    iconBg: 'bg-[#040816] text-[#A78BFA]',
    iconColor: 'text-[#7C3AED]',
    ringHover: 'hover:border-[#7C3AED]',
  },
  slate: {
    iconBg: 'bg-[#040816] text-[#22D3EE]',
    iconColor: 'text-[#0F172A]',
    ringHover: 'hover:border-[#040816]',
  },
};

const ITEM_ICONS = {
  expertise: Award,
  'cost-effectiveness': Coins,
  'compliance-focus': ShieldCheck,
  'proactive-security': Radar,
} as const;

export function WhyChooseSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative py-24 sm:py-32 bg-[#F8FAFC] text-[#040816] border-t border-slate-200 overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 bg-light-grid pointer-events-none" />

      <div className="relative max-w-[1280px] mx-auto px-6 space-y-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#0284C7]">
              04 · Why Netium Technologies
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#040816] tracking-tight leading-[1.05] text-balance">
              CLARITY, DISCIPLINE, AND PROACTIVE DEFENSE.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Built to deliver practical security and cloud excellence without enterprise bloat or
            unnecessary complexity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ITEM_ICONS[item.id as keyof typeof ITEM_ICONS] || ShieldCheck;
            const style = ACCENT_MAP[item.accent];
            return (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.06 }}
                className={`group rounded-2xl border border-slate-200 bg-white p-8 sm:p-9 space-y-5 transition-all duration-300 shadow-[0_10px_32px_rgba(4,8,22,0.04)] ${style.ringHover}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${style.iconBg}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    {item.index}
                  </span>
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#040816]">
                    {item.title}
                  </h3>
                  <p className="text-base font-medium text-slate-800 leading-relaxed">
                    {item.description}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
                    {item.supportingDetail}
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
