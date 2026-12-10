import { ContactSection } from '../components/ContactSection';
import { MainServicesSection } from '../components/MainServicesSection';
import { SecurityEcosystemVisualizer } from '../components/SecurityEcosystemVisualizer';
import { MAIN_SERVICES_CONTENT } from '../data/netiumData';
import { usePageMeta } from '../utils/seo';

export function MainServicesPage() {
  usePageMeta({
    title: 'Main Cybersecurity Services — Netium Technologies Limited',
    description: MAIN_SERVICES_CONTENT.subtitle,
    path: '/main-services',
  });

  return (
    <main className="bg-[#030712]">
      <section className="py-16 sm:py-20 bg-[#030712] border-b border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto px-6 space-y-4">
          <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#22D3EE]">
            Cybersecurity Solutions
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-white tracking-tight text-balance">
            MAIN SERVICES
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {MAIN_SERVICES_CONTENT.subtitle}
          </p>
        </div>
      </section>

      <MainServicesSection />
      <SecurityEcosystemVisualizer />
      <ContactSection compact />
    </main>
  );
}
