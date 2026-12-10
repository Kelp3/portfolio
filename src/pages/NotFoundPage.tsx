import { ArrowLeft, BookOpen, FolderKanban } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';
import { usePageMeta } from '../utils/seo';

export function NotFoundPage() {
  const { profile } = usePortfolio();

  usePageMeta({
    title: `Page Not Found — ${profile.fullName}`,
    description: 'The requested page could not be found on Gideon Katwa portfolio.',
  });

  return (
    <main className="py-28 sm:py-36 bg-[#06060D]">
      <div className="max-w-xl mx-auto px-6 text-center space-y-6">
        <p className="font-mono text-sm text-[#FF5D22] tabular-nums">404</p>
        <h1 className="font-display text-4xl sm:text-6xl font-bold text-white tracking-tight text-balance">
          Lost in the matrix
        </h1>
        <p className="text-slate-400 leading-relaxed">
          This route does not exist or has been relocated. Jump back into the portfolio below.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#06060D] bg-[#C8FF29] hover:bg-[#D9FF66] rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-200 border border-white/15 hover:border-[#FF5D22] rounded-lg transition-colors"
          >
            <FolderKanban className="w-4 h-4" />
            <span>Projects</span>
          </Link>
          <Link
            to="/journal"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-200 border border-white/15 hover:border-[#00E5FF] rounded-lg transition-colors"
          >
            <BookOpen className="w-4 h-4" />
            <span>Journal</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
