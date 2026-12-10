import { ContactSection } from '../components/ContactSection';
import { WhoWeAreSection } from '../components/WhoWeAreSection';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { WHO_WE_ARE_CONTENT } from '../data/netiumData';
import { usePageMeta } from '../utils/seo';

export function WhoWeArePage() {
  usePageMeta({
    title: 'Who We Are — Netium Technologies Limited',
    description: WHO_WE_ARE_CONTENT.paragraphs[1],
    path: '/who-we-are',
  });

  return (
    <main className="bg-[#030712]">
      <section className="py-16 sm:py-20 bg-[#030712] border-b border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto px-6 space-y-4">
          <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#22D3EE]">
            Netium Technologies Limited
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-white tracking-tight text-balance">
            WHO WE ARE
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Your strategic cybersecurity and cloud advisory partner for confident, continuous, and
            compliant digital operations.
          </p>
        </div>
      </section>

      <WhoWeAreSection />
      <WhyChooseSection />
      <ContactSection compact />
    </main>
  );
}
