import { ArrowLeft, CheckCircle2, ExternalLink, Github } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { MediaImage } from '../components/MediaImage';
import { usePortfolio } from '../context/PortfolioContext';
import { usePageMeta } from '../utils/seo';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { projects, profile } = usePortfolio();

  const project = projects.find((p) => p.slug === slug && p.published);

  usePageMeta({
    title: project ? `${project.title} — ${profile.fullName}` : `Project Not Found — ${profile.fullName}`,
    description: project ? project.summary : 'Requested project case study could not be found.',
    path: `/projects/${slug || ''}`,
  });

  if (!project) {
    return (
      <main className="py-24 bg-[#06060D]">
        <div className="max-w-xl mx-auto px-6 text-center space-y-5">
          <h1 className="font-display text-3xl font-bold text-white">Project not found</h1>
          <p className="text-slate-400">
            This project case study may have been moved or is not currently published.
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#06060D] bg-[#C8FF29] rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="py-14 sm:py-20 bg-[#06060D]">
      <div className="max-w-[1060px] mx-auto px-6 space-y-10">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-mono text-slate-400 hover:text-[#C8FF29] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </Link>

        <header className="space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
            <span className="text-[#FF5D22] font-medium">{project.category}</span>
            {project.isSampleTemplate && (
              <>
                <span aria-hidden="true">·</span>
                <span>Sample Placeholder Template</span>
              </>
            )}
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.04] text-balance">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">{project.summary}</p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0C0C18] border border-white/15 hover:border-[#00E5FF] rounded-lg transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>View Source Code</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#06060D] bg-[#C8FF29] hover:bg-[#D9FF66] rounded-lg transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open Live Demo</span>
              </a>
            )}
            {!project.githubUrl && !project.liveUrl && (
              <p className="text-xs font-mono text-slate-400">
                Repository and live demonstration links will appear here once added in Studio Admin.
              </p>
            )}
          </div>
        </header>

        <div className="rounded-2xl border border-white/15 overflow-hidden bg-[#0C0C18]">
          <MediaImage
            src={project.screenshotUrl}
            alt={project.title}
            title={project.title}
            aspectClass="aspect-[16/9]"
          />
        </div>

        {/* Tech Stack & Key Features */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-5 p-7 rounded-2xl border border-white/10 bg-[#0C0C18] space-y-4">
            <h2 className="font-display text-lg font-bold text-white">Technologies Used</h2>
            <ul className="space-y-2 text-sm font-mono text-slate-300">
              {project.technologies.map((tech) => (
                <li key={tech} className="py-1.5 border-b border-white/[0.06] last:border-b-0">
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-7 p-7 rounded-2xl border border-white/10 bg-[#0C0C18] space-y-4">
            <h2 className="font-display text-lg font-bold text-white">Key Features</h2>
            <ul className="space-y-3">
              {project.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#C8FF29] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Case Study Breakdown */}
        <div className="space-y-6">
          <section className="p-7 sm:p-9 rounded-2xl border border-white/10 bg-[#0C0C18] space-y-3">
            <h2 className="font-display text-xl font-bold text-white">
              <span className="font-mono text-[#FF5D22] mr-2">01.</span>
              The Challenge
            </h2>
            <p className="text-slate-300 leading-relaxed whitespace-pre-line">{project.challenge}</p>
          </section>

          <section className="p-7 sm:p-9 rounded-2xl border border-white/10 bg-[#0C0C18] space-y-3">
            <h2 className="font-display text-xl font-bold text-white">
              <span className="font-mono text-[#8B5CF6] mr-2">02.</span>
              Architecture &amp; Implementation
            </h2>
            <p className="text-slate-300 leading-relaxed whitespace-pre-line">
              {project.implementation}
            </p>
          </section>

          <section className="p-7 sm:p-9 rounded-2xl border border-white/10 bg-[#0C0C18] space-y-3">
            <h2 className="font-display text-xl font-bold text-white">
              <span className="font-mono text-[#00E5FF] mr-2">03.</span>
              Outcome &amp; Takeaways
            </h2>
            <p className="text-slate-300 leading-relaxed whitespace-pre-line">{project.outcome}</p>
          </section>
        </div>
      </div>
    </main>
  );
}
