import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY, pickText } from '../data/bilingual';
import { FadeIn } from './FadeIn';
import { LiveProjectButton } from './Buttons';
import { SmartMedia } from './SmartMedia';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

interface StackingCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  onSelectProject: (project: ProjectItem) => void;
}

function StackingCard({ project, index, totalCards, onSelectProject }: StackingCardProps) {
  const { lang, isAmharic } = useLanguage();
  const copy = UI_COPY[lang];
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div ref={containerRef} className="relative h-[74vh] min-h-[460px] w-full">
      <div
        className="sticky top-24 md:top-32 mx-auto w-full max-w-[1380px]"
        style={{
          paddingTop: `${index * 28}px`,
        }}
      >
        <motion.article
          style={{ scale, transformOrigin: 'top center', willChange: 'transform' }}
          className="flex w-full flex-col gap-5 sm:gap-7 md:gap-8 rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 shadow-[0_30px_80px_rgba(0,0,0,0.85)]"
        >
          {/* Card Header */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between px-2 sm:px-3">
            <div className="flex items-center gap-4 sm:gap-6 md:gap-8 min-w-0">
              <span
                className="shrink-0 font-black leading-none text-[#D7E2EA] tabular-nums"
                style={{ fontSize: 'clamp(2.5rem, 8vw, 110px)' }}
              >
                {project.number}
              </span>
              <div className={`flex flex-col gap-1 min-w-0 ${isAmharic ? 'font-ethiopic' : ''}`}>
                <span className={`text-xs sm:text-sm font-normal text-[#BBCCD7]/70 ${isAmharic ? '' : 'uppercase tracking-widest'}`}>
                  {pickText(lang, project.category, project.categoryAm)} &middot; {project.year}
                </span>
                <h3
                  className={`font-semibold leading-tight text-[#D7E2EA] truncate ${
                    isAmharic ? '' : 'uppercase tracking-wide'
                  }`}
                  style={{ fontSize: 'clamp(1.1rem, 2.5vw, 2.3rem)' }}
                  title={pickText(lang, project.title, project.titleAm)}
                >
                  {pickText(lang, project.title, project.titleAm)}
                </h3>
                <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/65 line-clamp-1">
                  {pickText(lang, project.subtitle, project.subtitleAm)}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start lg:self-center">
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/35 px-5 py-3 text-xs font-medium text-[#BBCCD7] whitespace-nowrap transition-colors duration-200 hover:border-white hover:text-white ${
                  isAmharic ? 'font-ethiopic' : 'uppercase tracking-widest'
                }`}
              >
                <span>{project.externalLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <LiveProjectButton onClick={() => onSelectProject(project)} label={copy.liveProject} />
            </div>
          </div>

          {/* Two-column Media Grid (wide live video on right + 2 crisp real app stills on left) */}
          <div className="grid w-full grid-cols-1 gap-3 sm:gap-4 md:grid-cols-12 items-stretch">
            {/* Left column: 2 crisp real app stills */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:col-span-4 md:grid-cols-1">
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="group relative aspect-[2.2/1] w-full overflow-hidden rounded-[22px] sm:rounded-[28px] md:rounded-[34px] bg-[#15171b] text-left cursor-pointer border border-[#D7E2EA]/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA]"
                aria-label={`Inspect ${project.title} preview 1`}
              >
                <SmartMedia
                  src={project.col1Video1 || project.col1Image1}
                  poster={project.col1Image1}
                  alt={`${project.title} real app view 1`}
                  loading="lazy"
                  fallbackTitle={project.title}
                  showVideoBadge={Boolean(project.col1Video1)}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>

              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="group relative aspect-[2.2/1] w-full overflow-hidden rounded-[22px] sm:rounded-[28px] md:rounded-[34px] bg-[#15171b] text-left cursor-pointer border border-[#D7E2EA]/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA]"
                aria-label={`Inspect ${project.title} preview 2`}
              >
                <SmartMedia
                  src={project.col1Video2 || project.col1Image2}
                  poster={project.col1Image2}
                  alt={`${project.title} real app view 2`}
                  loading="lazy"
                  fallbackTitle={project.subtitle}
                  showVideoBadge={Boolean(project.col1Video2)}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>
            </div>

            {/* Right column: Full-width cropped live recording video */}
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="group relative aspect-[2.3/1] md:aspect-auto w-full overflow-hidden rounded-[26px] sm:rounded-[34px] md:rounded-[40px] bg-[#08090b] md:col-span-8 text-left cursor-pointer border border-[#D7E2EA]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA]"
              aria-label={`Play full demo of ${project.title}`}
            >
              <SmartMedia
                src={project.col2Video || project.col2Image}
                poster={project.col2Image}
                preload="auto"
                alt={`${project.title} live screen recording`}
                loading="lazy"
                fallbackTitle={project.title}
                showVideoBadge={Boolean(project.col2Video)}
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </button>
          </div>
        </motion.article>
      </div>
    </div>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const { lang, isAmharic } = useLanguage();
  const copy = UI_COPY[lang];

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 w-full rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] bg-[#0C0C0C] px-4 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-20 sm:pb-28"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <FadeIn delay={0} y={40}>
          <h2
            className={`hero-heading mb-12 sm:mb-16 md:mb-20 text-center font-black leading-none tracking-tight ${
              isAmharic ? 'font-ethiopic' : 'uppercase'
            }`}
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            {copy.projectsHeading}
          </h2>
        </FadeIn>

        <div className="flex flex-col gap-10 sm:gap-14 md:gap-16 pb-16">
          {PROJECTS.map((project, index) => (
            <StackingCard
              key={project.id}
              project={project}
              index={index}
              totalCards={PROJECTS.length}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
