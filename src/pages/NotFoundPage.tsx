import { ArrowLeft, Cloud, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NETIUM_BRAND } from '../data/netiumData';
import { usePageMeta } from '../utils/seo';

export function NotFoundPage() {
  usePageMeta({
    title: `Page Not Found — ${NETIUM_BRAND.contact.company}`,
    description: 'The requested page could not be found on Netium Technologies Limited.',
  });

  return (
    <main className="py-28 sm:py-36 bg-[#030712]">
      <div className="max-w-xl mx-auto px-6 text-center space-y-6">
        <p className="font-mono text-sm text-[#22D3EE] tabular-nums">404</p>
        <h1 className="font-display text-4xl sm:text-6xl font-bold text-white tracking-tight text-balance">
          Route Not Found
        </h1>
        <p className="text-slate-400 leading-relaxed">
          This resource does not exist or has been relocated. Return to Netium Technologies Limited
          or explore our cybersecurity and cloud advisory services below.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#030712] bg-[#22D3EE] hover:bg-[#38BDF8] rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/main-services"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-200 border border-white/15 hover:border-[#22D3EE] rounded-lg transition-colors"
          >
            <ShieldCheck className="w-4 h-4 text-[#22D3EE]" />
            <span>Main Services</span>
          </Link>
          <Link
            to="/cloud-services"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-200 border border-white/15 hover:border-[#3B82F6] rounded-lg transition-colors"
          >
            <Cloud className="w-4 h-4 text-[#60A5FA]" />
            <span>Cloud Services</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
