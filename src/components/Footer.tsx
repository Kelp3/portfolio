import { ArrowUp, Github, Linkedin, Mail, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';

export function Footer() {
  const { profile } = usePortfolio();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#06060D] relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 py-16 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-6 space-y-4">
            <Link
              to="/"
              className="inline-block font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
            >
              {profile.fullName}
            </Link>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              {profile.professionalTitle} — crafting interactive digital interfaces, scalable APIs,
              and thoughtful web systems.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-xs text-slate-500">Explore</p>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/" className="hover:text-[#C8FF29] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/#about" className="hover:text-[#C8FF29] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-[#C8FF29] transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/journal" className="hover:text-[#C8FF29] transition-colors">
                  Journal
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#C8FF29] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-xs text-slate-500">Studio &amp; Files</p>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/admin" className="hover:text-[#00E5FF] transition-colors">
                  Blog &amp; Portfolio Studio
                </Link>
              </li>
              {profile.cvDownloadUrl && (
                <li>
                  <a
                    href={profile.cvDownloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#00E5FF] transition-colors"
                  >
                    Download CV
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="text-xs text-slate-400">
              &copy; {currentYear} {profile.fullName}. All rights reserved.
            </p>
            <p className="text-xs text-slate-500">
              Engineered with curiosity, motion, and clean architecture.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {profile.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:text-white hover:border-[#00E5FF]/50 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:text-white hover:border-[#8B5CF6]/50 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            )}
            {profile.contactEmail && (
              <a
                href={`mailto:${profile.contactEmail}`}
                aria-label="Send email"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:text-white hover:border-[#FF5D22]/50 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            )}
            {profile.whatsappUrl && (
              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp contact"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:text-white hover:border-[#C8FF29]/50 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            )}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-2 px-4 h-10 rounded-lg border border-white/15 text-xs font-medium text-slate-200 hover:text-[#06060D] hover:bg-[#C8FF29] hover:border-[#C8FF29] transition-colors whitespace-nowrap"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
