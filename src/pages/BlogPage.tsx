import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ArticleCard } from '../components/ArticleCard';
import { usePortfolio } from '../context/PortfolioContext';
import { usePageMeta } from '../utils/seo';

export function BlogPage() {
  const { articles, profile } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTag, setSelectedTag] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  usePageMeta({
    title: `Journal — ${profile.fullName}`,
    description:
      'Technical journal, essays, and software engineering notes by Gideon Katwa on JavaScript, React, Python, backend APIs, and creative web engineering.',
    path: '/journal',
  });

  const publishedArticles = useMemo(
    () => articles.filter((a) => a.published),
    [articles]
  );

  const categories = useMemo(() => {
    const set = new Set<string>(['All']);
    publishedArticles.forEach((a) => set.add(a.category));
    return Array.from(set);
  }, [publishedArticles]);

  const tags = useMemo(() => {
    const set = new Set<string>(['All']);
    publishedArticles.forEach((a) => a.tags.forEach((t) => set.add(t)));
    return Array.from(set);
  }, [publishedArticles]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publishedArticles.filter((article) => {
      const matchesCat = selectedCategory === 'All' || article.category === selectedCategory;
      const matchesTag = selectedTag === 'All' || article.tags.includes(selectedTag);
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesTag && matchesQuery;
    });
  }, [publishedArticles, selectedCategory, selectedTag, searchQuery]);

  const showFeaturedSpotlight =
    selectedCategory === 'All' && selectedTag === 'All' && !searchQuery.trim();
  const featuredArticle = showFeaturedSpotlight
    ? filteredArticles.find((a) => a.featured) || filteredArticles[0] || null
    : null;
  const remainingArticles = featuredArticle
    ? filteredArticles.filter((a) => a.id !== featuredArticle.id)
    : filteredArticles;

  return (
    <main className="py-16 sm:py-24 bg-[#06060D] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/3 w-[520px] h-[520px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(0,229,255,0.32) 0%, rgba(139,92,246,0.22) 55%, transparent 75%)',
        }}
      />

      <div className="relative max-w-[1280px] mx-auto px-6 space-y-12">
        <div className="max-w-3xl space-y-4">
          <p className="font-mono text-xs tracking-wider text-[#00E5FF]">Technical Journal</p>
          <h1 className="font-display text-4xl sm:text-6xl font-bold text-white tracking-tight leading-[1.02] text-balance">
            Engineering Notes, Architecture &amp; Craft
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Deep dives into JavaScript, React, Python, backend systems, REST APIs, and lessons from
            building interactive software.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="p-5 rounded-2xl border border-white/10 bg-[#0C0C18] space-y-4">
          <div className="flex flex-col lg:flex-row gap-4 justify-between">
            <div
              role="tablist"
              aria-label="Filter articles by category"
              className="flex flex-wrap items-center gap-1.5"
            >
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#8B5CF6] text-white font-semibold'
                        : 'bg-[#06060D] text-slate-400 hover:text-white border border-white/10'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  aria-label="Search journal articles"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search journal..."
                  className="h-10 pl-10 pr-4 rounded-lg border border-white/10 bg-[#06060D] text-sm text-white placeholder:text-slate-600 focus:border-[#00E5FF] focus:outline-none w-full sm:w-60"
                />
              </div>

              <select
                aria-label="Filter by tag"
                value={selectedTag}
                onChange={(e) => setSelectedTag(e.target.value)}
                className="h-10 px-3.5 rounded-lg border border-white/10 bg-[#06060D] text-sm text-slate-200 focus:border-[#00E5FF] focus:outline-none"
              >
                {tags.map((tag) => (
                  <option key={tag} value={tag}>
                    {tag === 'All' ? 'All Tags' : tag}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {filteredArticles.length === 0 ? (
          <div className="p-12 rounded-2xl border border-white/10 bg-[#0C0C18] text-center space-y-4">
            <h2 className="font-display text-2xl font-bold text-white">No articles found</h2>
            <p className="text-sm text-slate-400">
              No published stories matched your search criteria. Try resetting the filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedTag('All');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 text-sm font-semibold text-[#06060D] bg-[#C8FF29] rounded-lg transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {featuredArticle && <ArticleCard article={featuredArticle} featuredLayout index={0} />}

            {remainingArticles.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {remainingArticles.map((article, idx) => (
                  <ArticleCard key={article.id} article={article} index={idx + 1} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
