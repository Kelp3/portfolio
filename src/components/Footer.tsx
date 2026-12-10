import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NETIUM_BRAND } from '../data/netiumData';
import { NetiumLogo } from './NetiumLogo';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#030712] border-t border-white/[0.08] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.08]">
          {/* Column 1: Brand Identity */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <NetiumLogo size={38} className="transition-transform duration-300 group-hover:scale-105" />
              <div className="flex flex-col leading-none">
                <span className="font-display text-base font-bold tracking-wide text-white">
                  {NETIUM_BRAND.companyName}
                </span>
                <span className="font-mono text-[10px] tracking-[0.14em] text-cyan-400/80 mt-1">
                  THE DIGITAL DEFENSE EXPERIENCE
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              {NETIUM_BRAND.footerSummary}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-cyan-400">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/who-we-are" className="text-slate-300 hover:text-[#22D3EE] transition-colors">
                  Who We Are
                </Link>
              </li>
              <li>
                <Link to="/main-services" className="text-slate-300 hover:text-[#22D3EE] transition-colors">
                  Main Services
                </Link>
              </li>
              <li>
                <Link to="/cloud-services" className="text-slate-300 hover:text-[#22D3EE] transition-colors">
                  Cloud Services
                </Link>
              </li>
              <li>
                <Link to="/about-us" className="text-slate-300 hover:text-[#22D3EE] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-300 hover:text-[#22D3EE] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info & Legal */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-cyan-400">
              Contact Details
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#22D3EE] shrink-0" />
                <a
                  href={`mailto:${NETIUM_BRAND.contact.email}`}
                  className="hover:text-[#22D3EE] transition-colors"
                >
                  {NETIUM_BRAND.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#60A5FA] shrink-0" />
                <a
                  href={`tel:${NETIUM_BRAND.contact.phone}`}
                  className="hover:text-[#22D3EE] transition-colors tabular-nums"
                >
                  {NETIUM_BRAND.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#A78BFA] shrink-0" />
                <span>{NETIUM_BRAND.contact.location}</span>
              </li>
            </ul>

            <div className="pt-3 flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <Link to="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <span aria-hidden="true">·</span>
              <Link to="/terms-of-service" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Scroll-to-Top Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} {NETIUM_BRAND.contact.company}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/10 text-slate-300 hover:text-[#22D3EE] hover:border-cyan-400/40 transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
