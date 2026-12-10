import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowRight, Eye, Shield } from 'lucide-react';
import { useState } from 'react';
import { AboutPhilosophySection } from '../components/AboutPhilosophySection';
import { CloudServicesSection } from '../components/CloudServicesSection';
import { ContactSection } from '../components/ContactSection';
import { HeroDefenseScene3D } from '../components/HeroDefenseScene3D';
import { MagneticButton } from '../components/MagneticButton';
import { MainServicesSection } from '../components/MainServicesSection';
import { SecurityEcosystemVisualizer } from '../components/SecurityEcosystemVisualizer';
import { WhoWeAreSection } from '../components/WhoWeAreSection';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { HERO_CONTENT, NETIUM_BRAND } from '../data/netiumData';
import { usePageMeta } from '../utils/seo';

export function HomePage() {
  const prefersReducedMotion = useReducedMotion();
  const [static3D, setStatic3D] = useState(false);

  usePageMeta({
    title: 'Netium Technologies Limited — Cybersecurity & Cloud Advisory',
    description: HERO_CONTENT.description,
    path: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: NETIUM_BRAND.contact.company,
      description: HERO_CONTENT.description,
      email: NETIUM_BRAND.contact.email,
      telephone: NETIUM_BRAND.contact.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: NETIUM_BRAND.contact.location,
      },
    },
  });

  const scrollToServices = () => {
    const target = document.getElementById('main-services');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="bg-[#030712]">
      {/* CINEMATIC DIGITAL DEFENSE HERO */}
      <section className="relative min-h-[calc(100vh-74px)] flex items-center overflow-hidden bg-[#030712] py-14 sm:py-20">
        {/* Atmospheric Deep Navy & Cyan/Purple Background */}
        <div aria-hidden="true" className="absolute inset-0 bg-defense-grid opacity-60 pointer-events-none" />
        <div aria-hidden="true" className="absolute inset-0 defense-noise pointer-events-none" />
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full opacity-25 blur-3xl pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(34,211,238,0.28) 0%, rgba(59,130,246,0.16) 45%, transparent 72%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute bottom-[-12%] right-[-6%] w-[560px] h-[560px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(124,58,237,0.34) 0%, rgba(34,211,238,0.14) 50%, transparent 72%)',
          }}
        />

        <div className="relative max-w-[1280px] mx-auto px-6 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left: Corporate Positioning & CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#22D3EE]">
                {NETIUM_BRAND.positioning}
              </p>

              <h1 className="font-display text-4xl sm:text-6xl xl:text-[4.2rem] font-extrabold text-white tracking-tight leading-[0.98] text-balance">
                {HERO_CONTENT.headingLine1}{' '}
                <span className="bg-gradient-to-r from-[#22D3EE] via-[#60A5FA] to-[#A78BFA] bg-clip-text text-transparent">
                  {HERO_CONTENT.headingLine2}
                </span>
              </h1>

              <p className="font-display text-lg sm:text-xl font-semibold text-slate-100 leading-snug max-w-xl">
                {HERO_CONTENT.supportingHeadline}
              </p>

              <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-xl">
                {HERO_CONTENT.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <MagneticButton
                  onClick={scrollToServices}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-wider text-[#030712] bg-[#22D3EE] hover:bg-[#38BDF8] rounded-lg transition-colors"
                >
                  <span>{HERO_CONTENT.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>

                <MagneticButton
                  to="/contact"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-wider text-white border border-cyan-400/35 bg-[#091124] hover:border-[#22D3EE] hover:bg-[#0D1831] rounded-lg transition-colors"
                >
                  <Shield className="w-4 h-4 text-[#22D3EE]" />
                  <span>{HERO_CONTENT.secondaryCta}</span>
                </MagneticButton>
              </div>
            </motion.div>

            {/* Right: 3D Holographic Shield & Network Topology */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col items-center"
            >
              <div className="w-full rounded-2xl border border-cyan-500/20 bg-[#050A18]/90 overflow-hidden">
                <HeroDefenseScene3D staticMode={static3D} />
              </div>

              <div className="w-full flex items-center justify-between pt-3 px-1 text-xs text-slate-400">
                <span className="font-mono text-[11px] text-slate-400">
                  Move pointer across scene to inspect defense layers
                </span>
                <button
                  type="button"
                  onClick={() => setStatic3D((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#22D3EE] hover:text-white transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{static3D ? '3D View' : 'Static View'}</span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Scroll Cue */}
          <div className="hidden lg:flex justify-center pt-10">
            <a
              href="#who-we-are"
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-slate-400 hover:text-[#22D3EE] transition-colors"
            >
              <span>Scroll to Explore</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      <WhoWeAreSection />
      <AboutPhilosophySection />
      <WhyChooseSection />
      <MainServicesSection />
      <CloudServicesSection staticScene={static3D} />
      <SecurityEcosystemVisualizer />
      <ContactSection compact />
    </main>
  );
}
