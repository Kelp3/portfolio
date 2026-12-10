import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';

export function Navbar() {
  const { profile } = usePortfolio();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleAboutClick = () => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#about');
    }
  };

  const isHomeActive = location.pathname === '/' && location.hash !== '#about';
  const isAboutActive = location.pathname === '/' && location.hash === '#about';
  const isProjectsActive = location.pathname.startsWith('/projects');
  const isJournalActive =
    location.pathname.startsWith('/blog') || location.pathname.startsWith('/journal');
  const isContactActive = location.pathname === '/contact';

  const navItems = [
    { label: 'Home', to: '/', active: isHomeActive, onClick: () => setMobileOpen(false) },
    { label: 'About', to: '/#about', active: isAboutActive, onClick: handleAboutClick, isButton: true },
    { label: 'Projects', to: '/projects', active: isProjectsActive, onClick: () => setMobileOpen(false) },
    { label: 'Journal', to: '/journal', active: isJournalActive, onClick: () => setMobileOpen(false) },
    { label: 'Contact', to: '/contact', active: isContactActive, onClick: () => setMobileOpen(false) },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-[#06060D]/90">
        <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            {profile.fullName}
          </Link>

          {/* Zone 2: Animated Nav Links (Home, About, Projects, Journal, Contact) */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
            {navItems.map((item) =>
              item.isButton ? (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.onClick}
                  className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    item.active ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {item.label}
                  {item.active && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#C8FF29]"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                </button>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={item.onClick}
                  className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    item.active ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {item.label}
                  {item.active && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#C8FF29]"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                </Link>
              )
            )}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#06060D] bg-[#C8FF29] hover:bg-[#D9FF66] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 text-white hover:border-[#C8FF29]/60 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Animated Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 top-16 z-30 md:hidden bg-[#06060D] border-t border-white/10 px-6 py-10 flex flex-col justify-between overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="space-y-4">
              {navItems.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.3 }}
                >
                  {item.isButton ? (
                    <button
                      type="button"
                      onClick={item.onClick}
                      className="w-full text-left font-display text-4xl font-bold text-white hover:text-[#C8FF29] transition-colors py-2 flex items-baseline justify-between"
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-slate-500">0{idx + 1}</span>
                    </button>
                  ) : (
                    <Link
                      to={item.to}
                      onClick={item.onClick}
                      className="w-full font-display text-4xl font-bold text-white hover:text-[#C8FF29] transition-colors py-2 flex items-baseline justify-between"
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-slate-500">0{idx + 1}</span>
                    </Link>
                  )}
                </motion.div>
              ))}
            </nav>

            <div className="pt-8 border-t border-white/10 space-y-4">
              <p className="text-sm text-slate-400">{profile.professionalTitle}</p>
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#06060D] bg-[#C8FF29] rounded-lg"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
