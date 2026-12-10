import { Link } from 'react-router-dom';
import { NETIUM_BRAND } from '../data/netiumData';
import { usePageMeta } from '../utils/seo';

export function TermsOfServicePage() {
  usePageMeta({
    title: 'Terms of Service — Netium Technologies Limited',
    description: 'Terms governing use of the Netium Technologies Limited website and advisory inquiry services.',
    path: '/terms-of-service',
  });

  return (
    <main className="py-16 sm:py-24 bg-[#030712]">
      <div className="max-w-3xl mx-auto px-6 space-y-8">
        <div className="space-y-3 pb-6 border-b border-white/10">
          <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#22D3EE]">
            Legal &amp; Governance
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Terms of Service
          </h1>
          <p className="text-sm text-slate-400">
            {NETIUM_BRAND.contact.company} · {NETIUM_BRAND.contact.location}
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-white">1. Acceptance of Terms</h2>
            <p>
              By accessing or using this website operated by {NETIUM_BRAND.contact.company}, you
              agree to comply with these Terms of Service and all applicable laws and regulations.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-white">2. Informational &amp; Advisory Scope</h2>
            <p>
              Content presented on this website describes our cybersecurity and cloud advisory
              capabilities and conceptual security architectures for informational purposes. Formal
              technical engagements, security audits, or cloud implementations are governed by
              written service agreements executed between your organisation and{' '}
              {NETIUM_BRAND.contact.company}.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-white">3. Acceptable Website Use</h2>
            <p>
              Visitors must not attempt automated scraping, unauthorized access, denial-of-service
              activity, or submission of deceptive or harmful content through our communication
              forms.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-white">4. Intellectual Property &amp; Contact</h2>
            <p>
              All trademarks, branding elements, visual designs, and service descriptions on this
              website belong to {NETIUM_BRAND.contact.company}. For legal or advisory inquiries,
              contact{' '}
              <a
                href={`mailto:${NETIUM_BRAND.contact.email}`}
                className="text-[#22D3EE] hover:underline"
              >
                {NETIUM_BRAND.contact.email}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="pt-4 border-t border-white/10">
          <Link to="/privacy-policy" className="text-sm font-semibold text-[#22D3EE] hover:text-white transition-colors">
            Review our Privacy Policy &rarr;
          </Link>
        </div>
      </div>
    </main>
  );
}
