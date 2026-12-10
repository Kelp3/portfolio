import { ArrowLeft, ArrowUpRight, CheckCircle2, Shield } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { CloudInfraScene3D } from '../components/CloudInfraScene3D';
import { ContactSection } from '../components/ContactSection';
import { ServiceCustomVisual } from '../components/MainServicesSection';
import { CLOUD_SERVICES_CONTENT, MAIN_SERVICES_CONTENT } from '../data/netiumData';
import { usePageMeta } from '../utils/seo';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  const cyberService = MAIN_SERVICES_CONTENT.services.find((s) => s.slug === slug);
  const cloudService = CLOUD_SERVICES_CONTENT.services.find((s) => s.slug === slug);
  const matched = cyberService || cloudService;

  usePageMeta({
    title: matched
      ? `${matched.title} — Netium Technologies Limited`
      : 'Service Not Found — Netium Technologies Limited',
    description: matched
      ? matched.summary
      : 'Explore cybersecurity and cloud advisory services from Netium Technologies Limited.',
    path: slug ? `/services/${slug}` : '/main-services',
  });

  if (!matched) {
    return <NotFoundPage />;
  }

  const isCyber = Boolean(cyberService);
  const deliverables = cyberService ? cyberService.deliverables : cloudService!.keyFocus;
  const outcomes = matched.outcomes;
  const relatedList = isCyber
    ? MAIN_SERVICES_CONTENT.services.filter((s) => s.slug !== matched.slug)
    : CLOUD_SERVICES_CONTENT.services.filter((s) => s.slug !== matched.slug).slice(0, 4);

  return (
    <main className="bg-[#02040A]">
      <section className="py-16 sm:py-24 bg-[#040816] border-b border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto px-6 space-y-10">
          <Link
            to={isCyber ? '/main-services' : '/cloud-services'}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-[#22D3EE] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to {isCyber ? 'Main Services' : 'Cloud Services'}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#22D3EE]">
                {isCyber ? 'Cybersecurity Advisory' : 'Cloud Advisory'} · Service {matched.index}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.04] text-balance">
                {matched.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                {matched.extendedOverview}
              </p>

              <div className="pt-2">
                <Link
                  to={`/contact?subject=${encodeURIComponent(`Enquiry: ${matched.title}`)}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#22D3EE] hover:bg-[#38BDF8] text-[#02040A] text-xs sm:text-sm font-semibold tracking-wider transition-colors"
                >
                  <span>REQUEST CONSULTATION</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-cyan-500/25 bg-[#02040A] overflow-hidden p-6">
                {cyberService ? (
                  <div className="min-h-[260px] flex items-center justify-center">
                    <ServiceCustomVisual theme={cyberService.visualTheme} />
                  </div>
                ) : (
                  <CloudInfraScene3D activeZone={cloudService!.zone} />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F8FAFC] text-[#040816]">
        <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 space-y-5">
            <div className="flex items-center gap-3 text-[#0284C7]">
              <Shield className="w-5 h-5" />
              <h2 className="font-display text-2xl font-bold text-[#040816]">
                Scope &amp; Key Deliverables
              </h2>
            </div>
            <ul className="space-y-3">
              {deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#040816]">
              Expected Organisational Outcomes
            </h2>
            <ul className="space-y-3">
              {outcomes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                  <span className="w-2 h-2 rounded-full bg-[#7C3AED] shrink-0 mt-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {cyberService && (
              <p className="text-sm text-slate-600 pt-3 border-t border-slate-100">
                {cyberService.whoItHelps}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#02040A] border-t border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto px-6 space-y-6">
          <h2 className="font-display text-2xl font-bold text-white">
            Explore Related {isCyber ? 'Cybersecurity' : 'Cloud'} Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedList.map((rel) => (
              <Link
                key={rel.id}
                to={`/services/${rel.slug}`}
                className="rounded-xl border border-white/10 bg-[#091124] hover:border-[#22D3EE]/50 p-5 space-y-2 transition-colors"
              >
                <span className="font-mono text-xs text-[#22D3EE]">{rel.index}</span>
                <h3 className="font-display text-base font-semibold text-white leading-snug">
                  {rel.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactSection compact initialSubject={`Enquiry: ${matched.title}`} />
    </main>
  );
}
