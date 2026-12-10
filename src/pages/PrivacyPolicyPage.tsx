import { Link } from 'react-router-dom';
import { NETIUM_BRAND } from '../data/netiumData';
import { usePageMeta } from '../utils/seo';

export function PrivacyPolicyPage() {
  usePageMeta({
    title: 'Privacy Policy — Netium Technologies Limited',
    description: 'Privacy Policy detailing how Netium Technologies Limited collects, safeguards, and processes inquiry information.',
    path: '/privacy-policy',
  });

  return (
    <main className="py-16 sm:py-24 bg-[#030712]">
      <div className="max-w-3xl mx-auto px-6 space-y-8">
        <div className="space-y-3 pb-6 border-b border-white/10">
          <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#22D3EE]">
            Legal &amp; Governance
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-sm text-slate-400">
            {NETIUM_BRAND.contact.company} · {NETIUM_BRAND.contact.location}
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-white">1. Information We Collect</h2>
            <p>
              When you submit an inquiry through our contact form, {NETIUM_BRAND.contact.company}{' '}
              collects only the details you voluntarily provide: your full name, email address,
              inquiry subject, and message content.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-white">2. How We Use Information</h2>
            <p>
              Submitted contact details are used solely to respond to your cybersecurity or cloud
              advisory request, prepare requested consultation materials, and maintain accurate
              client communication records. We do not sell, rent, or trade personal information to
              third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-white">3. Data Security &amp; Retention</h2>
            <p>
              Inquiry records are stored with strict access controls and encrypted transport so
              only authorised personnel may review and respond to messages. Information is retained
              only as long as required to fulfil your inquiry or meet applicable legal obligations.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-white">4. Your Rights &amp; Contact</h2>
            <p>
              You may request access to, correction of, or deletion of your submitted inquiry data
              at any time by contacting us directly at{' '}
              <a
                href={`mailto:${NETIUM_BRAND.contact.email}`}
                className="text-[#22D3EE] hover:underline"
              >
                {NETIUM_BRAND.contact.email}
              </a>{' '}
              or by calling{' '}
              <a
                href={`tel:${NETIUM_BRAND.contact.phone}`}
                className="text-[#22D3EE] hover:underline"
              >
                {NETIUM_BRAND.contact.phone}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="pt-4 border-t border-white/10">
          <Link to="/contact" className="text-sm font-semibold text-[#22D3EE] hover:text-white transition-colors">
            Questions about privacy? Contact our team &rarr;
          </Link>
        </div>
      </div>
    </main>
  );
}
