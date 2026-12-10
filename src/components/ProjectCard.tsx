import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ProjectItem } from '../types/portfolio';
import { MediaImage } from './MediaImage';

export function ProjectCard({
  project,
  index = 0,
  editorialSpotlight = false,
}: {
  project: ProjectItem;
  index?: number;
  editorialSpotlight?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const numLabel = String(index + 1).padStart(2, '0');

  if (editorialSpotlight) {
    return (
      <motion.article
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="group rounded-2xl border border-white/15 bg-[#0C0C18] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch hover:border-[#FF5D22]/50 transition-colors duration-300"
      >
        <Link to={`/projects/${project.slug}`} className="lg:col-span-7 block overflow-hidden relative">
          <MediaImage
            src={project.screenshotUrl}
            alt={`${project.title} preview`}
            title={project.title}
            aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#06060D]/70 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-300" />
        </Link>

        <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-7">
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <span className="text-[#FF5D22] font-medium">{project.category}</span>
                {project.isSampleTemplate && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Sample Template</span>
                  </>
                )}
              </div>
              <span className="tabular-nums text-slate-500">{numLabel}</span>
            </div>

            <Link to={`/projects/${project.slug}`} className="block">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white group-hover:text-[#C8FF29] transition-colors leading-tight text-balance">
                {project.title}
              </h3>
            </Link>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {project.summary}
            </p>

            {project.features.length > 0 && (
              <ul className="space-y-1.5 pt-2 text-xs text-slate-400">
                {project.features.slice(0, 3).map((feat, idx) => (
                  <li key={idx} className="leading-relaxed">
                    — {feat}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-4 pt-4 border-t border-white/10">
            <p className="text-xs font-mono text-slate-400 leading-relaxed">
              {project.technologies.join(' · ')}
            </p>

            <div className="flex items-center justify-between gap-4">
              <Link
                to={`/projects/${project.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#06060D] bg-[#C8FF29] hover:bg-[#D9FF66] rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Open Case Study</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <div className="flex items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} GitHub repository`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Code</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} live demonstration`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#00E5FF] hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.24), ease: [0.16, 1, 0.3, 1] }}
      className="group rounded-2xl border border-white/10 bg-[#0C0C18] overflow-hidden flex flex-col hover:border-[#8B5CF6]/60 transition-colors duration-300"
    >
      <Link to={`/projects/${project.slug}`} className="block overflow-hidden relative">
        <MediaImage
          src={project.screenshotUrl}
          alt={`${project.title} preview`}
          title={project.title}
          aspectClass="aspect-[4/3]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06060D]/70 via-transparent to-transparent opacity-50 group-hover:opacity-20 transition-opacity duration-300" />
      </Link>

      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <div className="flex items-center gap-2">
              <span className="text-[#00E5FF] font-medium">{project.category}</span>
              {project.isSampleTemplate && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Sample Template</span>
                </>
              )}
            </div>
            <span className="tabular-nums text-slate-500">{numLabel}</span>
          </div>

          <Link to={`/projects/${project.slug}`} className="block">
            <h3 className="font-display text-xl font-bold text-white group-hover:text-[#C8FF29] transition-colors leading-snug">
              {project.title}
            </h3>
          </Link>

          <p className="text-sm text-slate-400 leading-relaxed line-clamp-3">{project.summary}</p>
        </div>

        <div className="space-y-4 pt-3 border-t border-white/[0.08]">
          <p className="text-xs font-mono text-slate-400 leading-relaxed">
            {project.technologies.join(' · ')}
          </p>

          <div className="flex items-center justify-between gap-3">
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white group-hover:text-[#FF5D22] transition-colors whitespace-nowrap"
            >
              <span>Inspect Project</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <div className="flex items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                  className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Code</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} live demonstration`}
                  className="inline-flex items-center gap-1 text-xs text-[#00E5FF] hover:text-white transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
