import { AboutPhilosophySection } from '../components/AboutPhilosophySection';
import { ContactSection } from '../components/ContactSection';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { ABOUT_US_CONTENT } from '../data/netiumData';
import { usePageMeta } from '../utils/seo';

export function AboutUsPage() {
  usePageMeta({
    title: 'About Us — Netium Technologies Limited',
    description: `${ABOUT_US_CONTENT.mission.statement} ${ABOUT_US_CONTENT.vision.statement}`,
    path: '/about-us',
  });

  return (
    <main className="bg-[#030712]">
      <section className="py-16 sm:py-20 bg-[#030712] border-b border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto px-6 space-y-4">
          <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#22D3EE]">
            Mission · Vision · Strategic Focus
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-white tracking-tight text-balance">
            ABOUT NETIUM TECHNOLOGIES
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Dedicated to building and promoting effective, accessible cybersecurity and cloud
            advisory capabilities for startups and established organisations.
          </p>
        </div>
      </section>

      <AboutPhilosophySection />
      <WhyChooseSection />
      <ContactSection compact />
    </main>
  );
}
