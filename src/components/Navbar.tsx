import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NETIUM_BRAND } from '../data/netiumData';
import { NetiumLogo } from './NetiumLogo';

const NAV_ITEMS = [
  { label: 'Who We Are', to: '/who-we-are' },
  { label: 'Main Services', to: '/main-services' },
  { label: 'Cloud Services', to: '/cloud-services' },
  { label: 'About Us', to: '/about-us' },
  { label: 'Contact Us', to: '/contact' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#030712]/95 border-b border-cyan-500/20 shadow-[0_8px_32px_rgba(3,7,18,0.65)]'
          : 'bg-transparent border-b border-white/[0.06]'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 h-[74px] flex items-center justify-between gap-4">
        {/* Zone 1: Brand Identity */}
        <Link
          to="/"
          className="inline-flex items-center gap-3 group whitespace-nowrap shrink-0"
          aria-label={`${NETIUM_BRAND.companyName} Home`}
        >
          <NetiumLogo size={38} className="transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm sm:text-[15px] font-bold tracking-wide text-white group-hover:text-[#22D3EE] transition-colors">
              {NETIUM_BRAND.companyName}
            </span>
            <span className="font-mono text-[10px] tracking-[0.14em] text-cyan-400/80 hidden sm:block mt-1">
              CYBERSECURITY · CLOUD ADVISORY
            </span>
          </div>
        </Link>

        {/* Zone 2: Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.to;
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

        {/* Zone 3: Single Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-wide text-[#030712] bg-[#22D3EE] hover:bg-[#38BDF8] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <span>Talk to Experts</span>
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

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden border-t border-cyan-500/15 bg-[#050A18]"
          >
            <nav aria-label="Mobile navigation" className="max-w-[1280px] mx-auto px-6 py-5 flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const active = pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`py-2.5 px-3 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? 'text-[#22D3EE] bg-cyan-500/10 border border-cyan-500/25'
                        : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                to="/contact"
                className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#030712] bg-[#22D3EE] hover:bg-[#38BDF8] rounded-lg transition-colors"
              >
                <span>Talk to Our Experts</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
