import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MAIN_SERVICES_CONTENT, NETIUM_BRAND } from '../data/netiumData';
import { NetiumLogo } from './NetiumLogo';

const PRIMARY_LINKS = [
  { label: 'Who We Are', to: '/who-we-are' },
  { label: 'About Us', to: '/about-us' },
  { label: 'Main Services', to: '/main-services', hasDropdown: true },
  { label: 'Cloud Services', to: '/cloud-services' },
  { label: 'Contact Us', to: '/contact' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setServicesDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#02040A]/96 border-b border-cyan-500/20 shadow-[0_12px_36px_rgba(2,4,10,0.75)]'
          : 'bg-transparent border-b border-white/[0.06]'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-6 h-[74px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-3 group whitespace-nowrap shrink-0"
          aria-label={`${NETIUM_BRAND.companyName} Home`}
        >
          <NetiumLogo size={36} className="transition-transform duration-300 group-hover:scale-105" />
          <span className="font-display text-sm sm:text-[15px] font-bold tracking-wide text-white group-hover:text-[#22D3EE] transition-colors whitespace-nowrap shrink-0">
            {NETIUM_BRAND.companyName}
          </span>
        </Link>

        {/* Zone 2: Desktop Single-line Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          {PRIMARY_LINKS.map((item) => {
            const active =
              pathname === item.to ||
              (item.hasDropdown && pathname.startsWith('/services/'));

            if (item.hasDropdown) {
              return (
                <div
                  key={item.to}
                  ref={dropdownRef}
                  className="relative flex items-center"
                  onMouseEnter={() => setServicesDropdownOpen(true)}
                  onMouseLeave={() => setServicesDropdownOpen(false)}
                >
                  <div className="inline-flex items-center gap-1">
                    <Link
                      to={item.to}
                      className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active ? 'text-[#22D3EE]' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {item.label}
                      {active && (
                        <motion.span
                          layoutId="netium-nav-indicator"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#22D3EE] via-[#3B82F6] to-[#7C3AED]"
                        />
                      )}
                    </Link>
                    <button
                      type="button"
                      aria-label="Toggle cybersecurity services menu"
                      aria-expanded={servicesDropdownOpen}
                      onClick={() => setServicesDropdownOpen((p) => !p)}
                      className="p-1 text-slate-400 hover:text-[#22D3EE] transition-colors"
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          servicesDropdownOpen ? 'rotate-180 text-[#22D3EE]' : ''
                        }`}
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {servicesDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.16 }}
                        className="absolute top-full left-0 pt-2 w-80 z-50"
                      >
                        <div className="rounded-xl border border-cyan-500/20 bg-[#070D1D] p-2 shadow-[0_24px_60px_rgba(2,4,10,0.85)] space-y-1">
                          <Link
                            to="/main-services"
                            className="block px-3 py-2 rounded-lg text-xs font-semibold text-[#22D3EE] hover:bg-white/[0.05] transition-colors"
                          >
                            All Cybersecurity Services &rarr;
                          </Link>
                          <div className="h-px bg-white/[0.06] my-1" />
                          {MAIN_SERVICES_CONTENT.services.map((srv) => (
                            <Link
                              key={srv.id}
                              to={`/services/${srv.slug}`}
                              className="block px-3 py-2 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-white/[0.05] transition-colors"
                            >
                              <span className="font-mono text-cyan-400/80 mr-2">{srv.index}</span>
                              <span>{srv.shortTitle}</span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active ? 'text-[#22D3EE]' : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="netium-nav-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#22D3EE] via-[#3B82F6] to-[#7C3AED]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Button */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-wider text-[#02040A] bg-[#22D3EE] hover:bg-[#38BDF8] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <span>LET&apos;S TALK</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2 rounded-lg border border-white/10 text-slate-200 hover:text-white hover:border-cyan-400/40 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden border-t border-cyan-500/20 bg-[#040816]"
          >
            <nav aria-label="Mobile navigation" className="max-w-[1320px] mx-auto px-6 py-5 flex flex-col gap-2">
              {PRIMARY_LINKS.map((item) => {
                const active = pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`py-3 px-3.5 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? 'text-[#22D3EE] bg-cyan-500/10 border border-cyan-500/25'
                        : 'text-slate-200 hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="pt-2 mt-1 border-t border-white/[0.08] space-y-1">
                <p className="px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Core Cybersecurity Services
                </p>
                {MAIN_SERVICES_CONTENT.services.map((srv) => (
                  <Link
                    key={srv.id}
                    to={`/services/${srv.slug}`}
                    className="block py-2 px-3.5 text-xs text-slate-300 hover:text-[#22D3EE] transition-colors"
                  >
                    {srv.index}. {srv.shortTitle}
                  </Link>
                ))}
              </div>

              <Link
                to="/contact"
                className="mt-3 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#02040A] bg-[#22D3EE] hover:bg-[#38BDF8] rounded-lg transition-colors"
              >
                <span>LET&apos;S TALK</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
