import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Download } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { MediaImage } from './MediaImage';

gsap.registerPlugin(ScrollTrigger);

export function AboutIdentitySection() {
  const { profile } = usePortfolio();
  const sectionRef = useRef<HTMLElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const chapters = [
    { key: 'personalIntro', num: '01', title: 'Introduction', body: profile.aboutSections.personalIntro },
    { key: 'philosophy', num: '02', title: 'Philosophy', body: profile.aboutSections.philosophy },
    { key: 'careerGoals', num: '03', title: 'Direction', body: profile.aboutSections.careerGoals },
    { key: 'education', num: '04', title: 'Education', body: profile.aboutSections.education },
    { key: 'experience', num: '05', title: 'Experience', body: profile.aboutSections.experience },
    { key: 'personalInterests', num: '06', title: 'Beyond Code', body: profile.aboutSections.personalInterests },
  ];

  const [activeKey, setActiveKey] = useState(chapters[0].key);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 35 });
  const currentChapter = chapters.find((c) => c.key === activeKey) || chapters[0];

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - ny) * 7,
      rotateY: (nx - 0.5) * 7,
      glowX: Math.round(nx * 100),
      glowY: Math.round(ny * 100),
    });
  };

  const handlePortraitLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 35 });
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      if (portraitRef.current) {
        gsap.fromTo(
          portraitRef.current,
          { clipPath: 'inset(12% 0% 12% 0%)', scale: 1.04 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: portraitRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      gsap.from('.about-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-24 sm:py-32 border-b border-white/[0.08] bg-[#06060D] relative overflow-hidden scroll-mt-16"
    >
      <div className="max-w-[1280px] mx-auto px-6 space-y-16">
        {/* Oversized Editorial Headline */}
        <div className="about-reveal max-w-4xl space-y-5">
          <p className="font-mono text-xs tracking-wider text-[#FF5D22]">
            01. Digital Identity
          </p>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-bold text-white tracking-tight leading-[1.02] text-balance">
            Engineering software with human intuition and architectural rigor.
          </h2>
        </div>

        {/* Asymmetric Layered Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Layered Interactive Portrait Presentation */}
          <div
            className="lg:col-span-5 relative group"
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
          >
            {/* Ambient color aura behind portrait frame */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-3xl opacity-35 blur-2xl pointer-events-none transition-opacity duration-300 group-hover:opacity-55"
              style={{
                background:
                  'radial-gradient(circle at 30% 25%, rgba(139,92,246,0.45), rgba(255,93,34,0.28) 55%, transparent 80%)',
              }}
            />

            {/* Offset editorial border layer */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -inset-2.5 translate-x-3 translate-y-3 rounded-2xl border border-[#8B5CF6]/45 bg-gradient-to-br from-[#8B5CF6]/15 via-transparent to-[#FF5D22]/15 pointer-events-none"
            />

            <div
              ref={portraitRef}
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      transform: `perspective(1000px) rotateX(${tilt.rotateX.toFixed(
                        2
                      )}deg) rotateY(${tilt.rotateY.toFixed(2)}deg)`,
                      transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }
              }
              className="relative rounded-2xl border border-white/20 bg-[#0C0C18] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
            >
              <MediaImage
                src={profile.profileImageUrl}
                alt={`${profile.fullName} — Creative Software Developer`}
                title={profile.fullName}
                aspectClass="aspect-[4/5] sm:aspect-[3/4]"
                imgClassName="object-top brightness-[0.95] contrast-[1.04] transition-transform duration-700 group-hover:scale-[1.025]"
                loading="eager"
              />

              {/* Subtle studio rim-light & edge vignette blending studio backdrop into midnight theme */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse at ${tilt.glowX}% ${tilt.glowY}%, rgba(0,229,255,0.08) 0%, rgba(12,12,24,0.12) 56%, rgba(6,6,13,0.58) 100%)`,
                }}
              />

              {/* Editorial bottom caption scrim */}
              <div className="absolute inset-x-0 bottom-0 p-6 pt-16 bg-gradient-to-t from-[#06060D] via-[#06060D]/85 to-transparent space-y-1">
                <p className="font-display text-xl font-bold text-white">{profile.fullName}</p>
                <p className="text-xs text-[#C8FF29] font-mono">
                  {profile.locationLabel || profile.professionalTitle}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Narrative & Chapters */}
          <div className="lg:col-span-7 space-y-8 about-reveal">
            <p className="text-lg sm:text-xl text-slate-200 leading-relaxed">
              {profile.introBio}
            </p>

            {/* Chapter Switcher */}
            <div className="space-y-6 pt-4 border-t border-white/10">
              <div
                role="tablist"
                aria-label="Biography sections"
                className="flex flex-wrap gap-2"
              >
                {chapters.map((chapter) => {
                  const active = chapter.key === activeKey;
                  return (
                    <button
                      key={chapter.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveKey(chapter.key)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#FF5D22] text-white font-semibold'
                          : 'bg-[#0C0C18] text-slate-400 border border-white/10 hover:text-white hover:border-white/25'
                      }`}
                    >
                      <span className="font-mono mr-1.5 opacity-75">{chapter.num}.</span>
                      <span>{chapter.title}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentChapter.key}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="p-7 rounded-2xl border border-white/10 bg-[#0C0C18] space-y-3 min-h-[170px]"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                    <span>Chapter {currentChapter.num}</span>
                    <span className="text-[#00E5FF]">{currentChapter.title}</span>
                  </div>
                  <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                    {currentChapter.body}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Editable Facts & CV Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              {profile.availabilityEnabled && profile.availabilityLabel && (
                <p className="text-sm text-slate-300">
                  <span className="text-[#C8FF29] font-mono mr-2">Status:</span>
                  {profile.availabilityLabel}
                </p>
              )}

              {profile.cvDownloadUrl && (
                <a
                  href={profile.cvDownloadUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#06060D] bg-[#C8FF29] hover:bg-[#D9FF66] rounded-lg transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  <span>Download CV</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
