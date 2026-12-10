import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArticleItem } from '../types/portfolio';
import { MediaImage } from './MediaImage';

export function ArticleCard({
  article,
  featuredLayout = false,
  index = 0,
}: {
  article: ArticleItem;
  featuredLayout?: boolean;
  index?: number;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (featuredLayout) {
    return (
      <motion.article
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="group rounded-2xl border border-white/15 bg-[#0C0C18] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch hover:border-[#00E5FF]/50 transition-colors"
      >
        <Link to={`/journal/${article.slug}`} className="lg:col-span-6 block overflow-hidden">
          <MediaImage
            src={article.coverImageUrl}
            alt={article.title}
            title={article.category}
            aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full"
          />
        </Link>

        <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
              <span className="text-[#C8FF29] font-medium">Featured Story</span>
              <span aria-hidden="true">·</span>
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{article.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{article.readingTimeMinutes} min read</span>
            </div>

            <Link to={`/journal/${article.slug}`} className="block">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white group-hover:text-[#00E5FF] transition-colors leading-tight text-balance">
                {article.title}
              </h3>
            </Link>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{article.excerpt}</p>
          </div>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
            <p className="text-xs font-mono text-slate-400 truncate">
              {article.tags.join(' · ')}
            </p>
            <Link
              to={`/journal/${article.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white group-hover:text-[#C8FF29] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Read Story</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.38, delay: Math.min(index * 0.05, 0.2), ease: [0.16, 1, 0.3, 1] }}
      className="group rounded-2xl border border-white/10 bg-[#0C0C18] p-6 sm:p-7 flex flex-col justify-between gap-5 hover:border-[#8B5CF6]/55 transition-colors"
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
          <span className="text-[#FF5D22] font-medium">{article.category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{article.publishedDate}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{article.readingTimeMinutes} min read</span>
        </div>

        <Link to={`/journal/${article.slug}`} className="block">
          <h3 className="font-display text-xl font-bold text-white group-hover:text-[#C8FF29] transition-colors leading-snug">
            {article.title}
          </h3>
        </Link>

        <p className="text-sm text-slate-400 leading-relaxed line-clamp-3">{article.excerpt}</p>
      </div>

      <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
        <p className="text-xs font-mono text-slate-500 truncate">{article.tags.join(' · ')}</p>
        <Link
          to={`/journal/${article.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-white group-hover:text-[#00E5FF] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Read</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.article>
  );
}
