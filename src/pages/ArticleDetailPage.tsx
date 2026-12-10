import { ArrowLeft, Check, Link2, Share2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArticleCard } from '../components/ArticleCard';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { MediaImage } from '../components/MediaImage';
import { usePortfolio } from '../context/PortfolioContext';
import { extractTocHeadings } from '../utils/markdown';
import { usePageMeta } from '../utils/seo';

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { articles, profile } = usePortfolio();
  const [copiedLink, setCopiedLink] = useState(false);

  const article = articles.find((a) => a.slug === slug && a.published);

  usePageMeta({
    title: article ? `${article.title} — ${profile.fullName}` : `Article Not Found — ${profile.fullName}`,
    description: article ? article.excerpt : 'The requested technical article could not be found.',
    path: `/journal/${slug || ''}`,
    type: article ? 'article' : 'website',
    jsonLd: article
      ? {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.excerpt,
          datePublished: article.publishedDate,
          author: {
            '@type': 'Person',
            name: article.authorName,
          },
          keywords: article.tags.join(', '),
        }
      : undefined,
  });

  const toc = useMemo(
    () => (article ? extractTocHeadings(article.content) : []),
    [article]
  );

  const relatedArticles = useMemo(() => {
    if (!article) return [];
    return articles
      .filter((a) => a.published && a.id !== article.id)
      .map((a) => {
        const sameCategory = a.category === article.category ? 2 : 0;
        const sharedTags = a.tags.filter((t) => article.tags.includes(t)).length;
        return { article: a, score: sameCategory + sharedTags };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 2)
      .map((entry) => entry.article);
  }, [articles, article]);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  if (!article) {
    return (
      <main className="py-24 bg-[#06060D]">
        <div className="max-w-xl mx-auto px-6 text-center space-y-5">
          <h1 className="font-display text-3xl font-bold text-white">Article not found</h1>
          <p className="text-slate-400">
            This technical story may have been unpublished or moved to another URL.
          </p>
          <Link
            to="/journal"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#06060D] bg-[#C8FF29] rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Journal</span>
          </Link>
        </div>
      </main>
    );
  }

  const shareUrl = encodeURIComponent(window.location.href);
  const shareTitle = encodeURIComponent(article.title);

  return (
    <main className="py-14 sm:py-20 bg-[#06060D]">
      <article className="max-w-[1160px] mx-auto px-6 space-y-10">
        <div className="max-w-3xl space-y-6">
          <Link
            to="/journal"
            className="inline-flex items-center gap-2 text-sm font-mono text-slate-400 hover:text-[#00E5FF] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Journal</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
            <span className="text-[#00E5FF] font-medium">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{article.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{article.readingTimeMinutes} min read</span>
            <span aria-hidden="true">·</span>
            <span>By {article.authorName}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold text-white tracking-tight leading-[1.06] text-balance">
            {article.title}
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">{article.excerpt}</p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-white/10">
            <p className="text-xs font-mono text-slate-400">{article.tags.join(' · ')}</p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white border border-white/10 hover:border-[#C8FF29]/60 rounded-lg transition-colors"
              >
                {copiedLink ? (
                  <Check className="w-3.5 h-3.5 text-[#C8FF29]" />
                ) : (
                  <Link2 className="w-3.5 h-3.5" />
                )}
                <span>{copiedLink ? 'Link Copied' : 'Copy Link'}</span>
              </button>

              <a
                href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white border border-white/10 hover:border-[#00E5FF]/60 rounded-lg transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share on X</span>
              </a>

              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white border border-white/10 hover:border-[#8B5CF6]/60 rounded-lg transition-colors"
              >
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {article.coverImageUrl && (
          <div className="rounded-2xl border border-white/10 overflow-hidden bg-[#0C0C18]">
            <MediaImage
              src={article.coverImageUrl}
              alt={article.title}
              title={article.title}
              aspectClass="aspect-[21/9]"
            />
          </div>
        )}

        {/* Body + Sticky Table of Contents */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className={toc.length >= 2 ? 'lg:col-span-8 min-w-0' : 'lg:col-span-9 min-w-0'}>
            <MarkdownRenderer content={article.content} />
          </div>

          {toc.length >= 2 && (
            <aside className="lg:col-span-4 lg:sticky lg:top-24 p-6 rounded-2xl border border-white/10 bg-[#0C0C18] space-y-4">
              <h2 className="font-display text-sm font-bold text-white">Table of Contents</h2>
              <nav aria-label="Table of Contents" className="space-y-2.5">
                {toc.map((heading) => (
                  <a
                    key={heading.id}
                    href={`#${heading.id}`}
                    className={`block text-sm text-slate-400 hover:text-[#C8FF29] transition-colors leading-snug ${
                      heading.level === 3 ? 'pl-4 text-xs' : ''
                    }`}
                  >
                    {heading.text}
                  </a>
                ))}
              </nav>
            </aside>
          )}
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="pt-12 border-t border-white/10 space-y-6">
            <h2 className="font-display text-2xl font-bold text-white">Related Stories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedArticles.map((rel, idx) => (
                <ArticleCard key={rel.id} article={rel} index={idx} />
              ))}
            </div>
          </section>
        )}
      </article>
    </main>
  );
}
