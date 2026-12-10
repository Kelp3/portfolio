import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { usePortfolio } from '../context/PortfolioContext';
import { usePageMeta } from '../utils/seo';

export function ProjectsPage() {
  const { projects, profile } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTech, setSelectedTech] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  usePageMeta({
    title: `Projects — ${profile.fullName}`,
    description:
      'Explore software engineering builds, architectural breakdowns, and full-stack projects by Gideon Katwa.',
    path: '/projects',
  });

  const publishedProjects = useMemo(
    () => projects.filter((p) => p.published),
    [projects]
  );

  const categories = useMemo(() => {
    const set = new Set<string>(['All']);
    publishedProjects.forEach((p) => set.add(p.category));
    return Array.from(set);
  }, [publishedProjects]);

  const technologies = useMemo(() => {
    const set = new Set<string>(['All']);
    publishedProjects.forEach((p) => p.technologies.forEach((t) => set.add(t)));
    return Array.from(set);
  }, [publishedProjects]);

  const filteredProjects = useMemo(() => {
    return publishedProjects.filter((p) => {
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesTech = selectedTech === 'All' || p.technologies.includes(selectedTech);
      const q = searchTerm.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesTech && matchesQuery;
    });
  }, [publishedProjects, selectedCategory, selectedTech, searchTerm]);

  return (
    <main className="py-16 sm:py-24 bg-[#06060D] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 w-[480px] h-[480px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(255,93,34,0.35) 0%, rgba(139,92,246,0.2) 55%, transparent 75%)',
        }}
      />

      <div className="relative max-w-[1280px] mx-auto px-6 space-y-12">
        <div className="max-w-3xl space-y-4">
          <p className="font-mono text-xs tracking-wider text-[#FF5D22]">Portfolio Archive</p>
          <h1 className="font-display text-4xl sm:text-6xl font-bold text-white tracking-tight leading-[1.02] text-balance">
            Interactive Builds &amp; Case Studies
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Filter by engineering domain or technology stack, and open any project to inspect its
            technical challenges, architecture, and outcomes.
          </p>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="p-5 rounded-2xl border border-white/10 bg-[#0C0C18] space-y-4">
          <div className="flex flex-col md:flex-row gap-4 justify-between">
            <div
              role="tablist"
              aria-label="Filter by category"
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
                        ? 'bg-[#FF5D22] text-white font-semibold'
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
                  aria-label="Search projects"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search projects..."
                  className="h-10 pl-10 pr-4 rounded-lg border border-white/10 bg-[#06060D] text-sm text-white placeholder:text-slate-600 focus:border-[#C8FF29] focus:outline-none w-full sm:w-56"
                />
              </div>

              <select
                aria-label="Filter by technology"
                value={selectedTech}
                onChange={(e) => setSelectedTech(e.target.value)}
                className="h-10 px-3.5 rounded-lg border border-white/10 bg-[#06060D] text-sm text-slate-200 focus:border-[#C8FF29] focus:outline-none"
              >
                {technologies.map((tech) => (
                  <option key={tech} value={tech}>
                    {tech === 'All' ? 'All Technologies' : tech}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="p-12 rounded-2xl border border-white/10 bg-[#0C0C18] text-center space-y-4">
            <h2 className="font-display text-2xl font-bold text-white">
              No matching projects found
            </h2>
            <p className="text-sm text-slate-400">
              Try clearing your technology filter or search query to view all projects.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedTech('All');
                setSearchTerm('');
              }}
              className="px-5 py-2.5 text-sm font-semibold text-[#06060D] bg-[#C8FF29] hover:bg-[#D9FF66] rounded-lg transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            <ProjectCard project={filteredProjects[0]} index={0} editorialSpotlight />
            {filteredProjects.length > 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.slice(1).map((project, idx) => (
                  <ProjectCard key={project.id} project={project} index={idx + 1} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
