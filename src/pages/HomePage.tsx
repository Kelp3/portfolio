import {
  ArrowDown,
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
  SlidersHorizontal,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AboutIdentitySection } from '../components/AboutIdentitySection';
import { ArticleCard } from '../components/ArticleCard';
import { ContactSection } from '../components/ContactSection';
import { HeroScene3D } from '../components/HeroScene3D';
import { MagneticButton } from '../components/MagneticButton';
import { ProjectCard } from '../components/ProjectCard';
import { TechUniverse } from '../components/TechUniverse';
import { usePortfolio } from '../context/PortfolioContext';
import { usePageMeta } from '../utils/seo';

export function HomePage() {
  const { profile, projects, articles } = usePortfolio();
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [enable3D, setEnable3D] = useState<boolean>(true);

  usePageMeta({
    title: `${profile.fullName} — ${profile.professionalTitle}`,
    description:
      'Immersive portfolio and technical journal of Gideon Katwa — turning ideas into interactive digital experiences.',
    path: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.fullName,
      jobTitle: profile.professionalTitle,
      description: profile.introBio,
    },
  });

  const publishedProjects = useMemo(
    () => projects.filter((p) => p.published),
    [projects]
  );

  const projectCategories = useMemo(() => {
    const cats = new Set<string>(['All']);
    publishedProjects.forEach((p) => cats.add(p.category));
    return Array.from(cats);
  }, [publishedProjects]);

  const visibleProjects = useMemo(() => {
    if (selectedCategory === 'All') return publishedProjects.slice(0, 4);
    return publishedProjects.filter((p) => p.category === selectedCategory).slice(0, 4);
  }, [publishedProjects, selectedCategory]);

  const spotlightProject = visibleProjects[0] || null;
  const gridProjects = visibleProjects.slice(1);

  const publishedArticles = useMemo(
    () => articles.filter((a) => a.published),
    [articles]
  );

  const featuredArticle =
    publishedArticles.find((a) => a.featured) || publishedArticles[0] || null;
  const secondaryArticles = publishedArticles
    .filter((a) => a.id !== featuredArticle?.id)
    .slice(0, 2);

  const heroEase = [0.16, 1, 0.3, 1] as const;

  return (
    <main className="relative">
      {/* IMMERSIVE 3D HERO */}
      <section className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-between overflow-hidden border-b border-white/[0.08] bg-[#06060D]">
        {/* Interactive Three.js WebGL Sculpture */}
        <HeroScene3D interactive={enable3D} />

        {/* Subtle Cosmic Grid & Grain */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cosmic-grid opacity-50 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 grain-overlay pointer-events-none"
        />

        {/* Semantic DOM Hero Layer (No backdrop-filter over WebGL) */}
        <div className="relative z-10 max-w-[1280px] w-full mx-auto px-6 pt-16 sm:pt-24 pb-10 flex-1 flex flex-col justify-center">
          <div className="max-w-3xl space-y-8">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: heroEase }}
              className="space-y-3"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-mono text-slate-300">
                <span className="text-[#00E5FF] font-medium">{profile.professionalTitle}</span>
                {profile.availabilityEnabled && profile.availabilityLabel && (
                  <>
                    <span aria-hidden="true" className="text-slate-600">
                      /
                    </span>
                    <span className="text-[#C8FF29]">{profile.availabilityLabel}</span>
                  </>
                )}
              </div>

              <h1 className="font-display font-extrabold tracking-tight text-white leading-[0.94] text-[clamp(3rem,8vw,6.25rem)]">
                <span className="block">{profile.fullName.toUpperCase()}</span>
              </h1>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: heroEase }}
              className="font-display text-2xl sm:text-4xl font-semibold text-slate-100 leading-[1.15] max-w-2xl text-balance"
            >
              &ldquo;{profile.headline}&rdquo;
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: heroEase }}
              className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl"
            >
              {profile.interestsSummary}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: heroEase }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <MagneticButton
                to="/projects"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#06060D] bg-[#C8FF29] hover:bg-[#D9FF66] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                to="/journal"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#121224] border border-white/15 hover:border-[#8B5CF6] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Read Journal</span>
              </MagneticButton>

              {profile.cvDownloadUrl && (
                <MagneticButton
                  href={profile.cvDownloadUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-slate-200 bg-[#0C0C18] border border-white/15 hover:border-[#00E5FF] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4 text-[#00E5FF]" />
                  <span>Download CV</span>
                </MagneticButton>
              )}
            </motion.div>

            {(profile.githubUrl ||
              profile.linkedinUrl ||
              profile.contactEmail ||
              profile.whatsappUrl) && (
              <div className="flex items-center gap-3 pt-1">
                {profile.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/15 bg-[#0C0C18] text-slate-300 hover:text-white hover:border-[#00E5FF] transition-colors"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
                {profile.linkedinUrl && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/15 bg-[#0C0C18] text-slate-300 hover:text-white hover:border-[#8B5CF6] transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
                {profile.contactEmail && (
                  <a
                    href={`mailto:${profile.contactEmail}`}
                    aria-label="Email Gideon Katwa"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/15 bg-[#0C0C18] text-slate-300 hover:text-white hover:border-[#FF5D22] transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                )}
                {profile.whatsappUrl && (
                  <a
                    href={profile.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/15 bg-[#0C0C18] text-slate-300 hover:text-white hover:border-[#C8FF29] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Hero Controls: Creative Scroll Indicator & Low-Power Graphics Toggle */}
        <div className="relative z-10 max-w-[1280px] w-full mx-auto px-6 pb-7 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() =>
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="inline-flex items-center gap-2.5 text-xs font-mono text-slate-400 hover:text-[#C8FF29] transition-colors"
          >
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/15 bg-[#0C0C18]"
            >
              <ArrowDown className="w-3.5 h-3.5 text-[#C8FF29]" />
            </motion.span>
            <span>Scroll to explore</span>
          </button>

          <button
            type="button"
            onClick={() => setEnable3D((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 bg-[#0C0C18] text-xs font-mono text-slate-400 hover:text-white hover:border-white/25 transition-colors"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#8B5CF6]" />
            <span>{enable3D ? '3D Canvas: Interactive' : '3D Canvas: Static'}</span>
          </button>
        </div>
      </section>

      {/* 01. ABOUT SECTION — DIGITAL IDENTITY */}
      <AboutIdentitySection />

      {/* 02. SKILLS — INTERACTIVE TECHNOLOGY UNIVERSE */}
      <TechUniverse />

      {/* 03. PROJECTS — INTERACTIVE EDITORIAL SHOWCASE */}
      <section className="py-24 sm:py-32 border-b border-white/[0.08] bg-[#06060D] relative overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-6 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <p className="font-mono text-xs tracking-wider text-[#FF5D22]">
                03. Selected Works
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.04] text-balance">
                Interactive builds &amp; architectural templates
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#0C0C18] border border-white/10"
              >
                {projectCategories.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#FF5D22] text-white font-semibold'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C8FF29] hover:text-white transition-colors whitespace-nowrap"
              >
                <span>All Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="space-y-8">
            {spotlightProject && (
              <ProjectCard project={spotlightProject} index={0} editorialSpotlight />
            )}

            {gridProjects.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {gridProjects.map((project, idx) => (
                  <ProjectCard key={project.id} project={project} index={idx + 1} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 04. JOURNAL — CREATIVE TECHNICAL BLOG */}
      <section className="py-24 sm:py-32 bg-[#070710] relative overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-6 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4 max-w-2xl">
              <p className="font-mono text-xs tracking-wider text-[#8B5CF6]">
                04. Technical Journal
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.04] text-balance">
                Essays on systems, interfaces &amp; craft
              </h2>
            </div>

            <Link
              to="/journal"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#00E5FF] hover:text-[#C8FF29] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open Full Journal</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-6">
            {featuredArticle && <ArticleCard article={featuredArticle} featuredLayout index={0} />}

            {secondaryArticles.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {secondaryArticles.map((article, idx) => (
                  <ArticleCard key={article.id} article={article} index={idx + 1} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 05. CONTACT OUTRO */}
      <ContactSection compact />
    </main>
  );
}
