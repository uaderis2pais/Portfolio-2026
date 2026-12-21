import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Maximize2,
  Trophy,
  X,
  Zap,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { projectsData } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';
import { ViaLibreSimulator } from './ViaLibreSimulator';
import { PetDavSimulator } from './PetDavSimulator';
import { PerezMueblesPreview } from './PerezMueblesPreview';
import { GordoClubPreview } from './GordoClubPreview';

const ProjectGallery = ({ gallery, title }) => {
  const [idx, setIdx] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const prev = (e) => {
    e.stopPropagation();
    setIdx((i) => (i - 1 + gallery.length) % gallery.length);
  };
  const next = (e) => {
    e.stopPropagation();
    setIdx((i) => (i + 1) % gallery.length);
  };

  return (
    <>
      <div
        onClick={() => setLightbox(true)}
        className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#0A0B10] border border-white/[0.07] group/img cursor-pointer"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={gallery[idx]}
            src={gallery[idx]}
            alt={`${title} preview ${idx + 1}`}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover group-hover/img:scale-[1.03] transition-transform duration-700"
          />
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-t from-[#07080B]/70 via-transparent to-transparent pointer-events-none" />

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setLightbox(true);
          }}
          aria-label="Zoom preview"
          className="absolute top-3 right-3 p-2 rounded-xl bg-black/55 backdrop-blur-md border border-white/15 text-white opacity-0 group-hover/img:opacity-100 hover:bg-[#B8FF3C] hover:text-[#07080B] transition-all cursor-pointer"
        >
          <Maximize2 className="w-4 h-4" />
        </button>

        {gallery.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white opacity-0 group-hover/img:opacity-100 hover:bg-[#B8FF3C] hover:text-[#07080B] transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white opacity-0 group-hover/img:opacity-100 hover:bg-[#B8FF3C] hover:text-[#07080B] transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 px-2.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/10">
              {gallery.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIdx(i);
                  }}
                  aria-label={`Slide ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    i === idx ? 'w-6 bg-[#B8FF3C]' : 'w-1.5 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(false)}
            className="fixed inset-0 z-[95] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
          >
            <button
              type="button"
              onClick={() => setLightbox(false)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:bg-[#B8FF3C] hover:text-[#07080B] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-6xl w-full rounded-3xl overflow-hidden border border-white/10 bg-[#0A0B10]"
            >
              <img
                src={gallery[idx]}
                alt={title}
                className="w-full max-h-[82vh] object-contain"
              />
              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prev}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 border border-white/15 text-white hover:bg-[#B8FF3C] hover:text-[#07080B] cursor-pointer"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 border border-white/15 text-white hover:bg-[#B8FF3C] hover:text-[#07080B] cursor-pointer"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export const Projects = () => {
  const { language, t } = useLanguage();
  const projects = projectsData[language];
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filterKeys = ['all', 'fullstack', 'frontend', 'ai-impact'];
  const filtered = filter === 'all' ? projects : projects.filter((p) => p.filterKey === filter);

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Section Header & Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#B8FF3C] mb-3">
              {t('projects.eyebrow')}
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-[-0.03em] text-[#F4F4F2]">
              {t('projects.title')}{' '}
              <span className="font-serif italic font-normal text-[#B8FF3C]">
                {t('projects.titleItalic')}
              </span>
            </h2>
            <p className="text-sm md:text-base text-[#8F95A5] max-w-xl mt-4 leading-relaxed">
              {t('projects.subtitle')}
            </p>
          </motion.div>

          {/* Animated Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-[#0E1016] border border-white/[0.08] w-fit">
            {filterKeys.map((key) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`relative px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    active ? 'text-[#07080B] font-bold' : 'text-[#8F95A5] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#B8FF3C] -z-10"
                    />
                  )}
                  {t(`projects.filters.${key}`)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => {
              const isFeatured = index === 0 && filter === 'all';
              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className={isFeatured ? 'lg:col-span-12' : 'lg:col-span-6'}
                >
                  <SpotlightCard
                    spotlightColor={
                      project.award
                        ? 'rgba(251, 191, 36, 0.12)'
                        : 'rgba(184, 255, 60, 0.12)'
                    }
                    borderColor={
                      project.award
                        ? 'rgba(251, 191, 36, 0.4)'
                        : 'rgba(184, 255, 60, 0.35)'
                    }
                    className="h-full p-5 sm:p-7 flex flex-col justify-between"
                  >
                    <div
                      className={
                        isFeatured
                          ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-center'
                          : 'flex flex-col gap-6 h-full'
                      }
                    >
                      {/* Visual Stage */}
                      <div className={isFeatured ? 'lg:col-span-7' : 'w-full'}>
                        {project.interactiveVisual === 'vialibre' ? (
                          <ViaLibreSimulator />
                        ) : project.interactiveVisual === 'petdav' ? (
                          <PetDavSimulator />
                        ) : project.interactiveVisual === 'perezmuebles' ? (
                          <PerezMueblesPreview />
                        ) : project.interactiveVisual === 'gordoclub' ? (
                          <GordoClubPreview />
                        ) : (
                          <ProjectGallery gallery={project.gallery} title={project.title} />
                        )}
                      </div>

                      {/* Content Column */}
                      <div
                        className={
                          isFeatured
                            ? 'lg:col-span-5 flex flex-col justify-between h-full space-y-5'
                            : 'flex flex-col flex-1 justify-between space-y-5'
                        }
                      >
                        <div className="space-y-3.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8F95A5]">
                              {project.number} // {project.category}
                            </span>
                            <span className="font-mono text-[11px] text-[#8F95A5]">
                              {project.period}
                            </span>
                          </div>

                          {project.award && (
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FBBF24]/12 border border-[#FBBF24]/35 text-[#FBBF24] text-xs font-semibold">
                              <Trophy className="w-3.5 h-3.5 shrink-0" />
                              <span>{project.award}</span>
                            </div>
                          )}

                          <div>
                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F4F4F2] tracking-tight">
                              {project.title}
                            </h3>
                            <p className="text-xs sm:text-sm font-medium text-[#B8FF3C] mt-0.5">
                              {project.subtitle}
                            </p>
                          </div>

                          <p className="text-sm text-[#9CA3B4] leading-relaxed">
                            {project.desc}
                          </p>

                          {/* Key Highlights */}
                          <ul className="space-y-1.5 pt-1">
                            {project.features.slice(0, isFeatured ? 4 : 3).map((feat, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2 text-xs text-[#C7CCD8]"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#B8FF3C] shrink-0 mt-0.5" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Tags + Actions */}
                        <div className="space-y-4 pt-2 border-t border-white/[0.07]">
                          <div className="flex flex-wrap gap-1.5">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] text-[#B8C0D0]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <div className="flex flex-wrap items-center gap-2.5">
                            {project.link && (
                              <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F4F4F2] text-[#07080B] text-xs font-bold hover:bg-[#B8FF3C] transition-colors"
                              >
                                <span>{t('projects.visitLive')}</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </a>
                            )}

                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/[0.05] border border-white/[0.1] text-xs font-semibold text-[#F4F4F2] hover:border-[#B8FF3C]/50 hover:text-[#B8FF3C] transition-colors cursor-pointer"
                            >
                              <Layers className="w-3.5 h-3.5" />
                              <span>{t('projects.inspectCase')}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Deep-Dive Architecture Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[92] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[86vh] overflow-y-auto rounded-3xl bg-[#0E1016] border border-white/[0.12] p-6 sm:p-8 shadow-2xl space-y-6"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B8FF3C]">
                    {selectedProject.number} // {selectedProject.category}
                  </span>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F4F4F2] mt-1">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs text-[#8F95A5] mt-1">{selectedProject.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-full bg-white/[0.06] text-[#8F95A5] hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-5">
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
                  <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#B8FF3C] mb-2">
                    <Layers className="w-4 h-4" />
                    {t('projects.architecture')}
                  </h4>
                  <p className="text-sm text-[#C7CCD8] leading-relaxed">
                    {selectedProject.architecture}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
                  <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#38BDF8] mb-2">
                    <Zap className="w-4 h-4" />
                    {t('projects.challenges')}
                  </h4>
                  <p className="text-sm text-[#C7CCD8] leading-relaxed">
                    {selectedProject.challenges}
                  </p>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#F4F4F2] mb-3">
                    <Sparkles className="w-4 h-4 text-[#B8FF3C]" />
                    {t('projects.features')}
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedProject.features.map((f, idx) => (
                      <li
                        key={idx}
                        className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs text-[#C7CCD8] flex items-start gap-2"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#B8FF3C] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/[0.08]">
                {selectedProject.link && (
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#B8FF3C] text-[#07080B] text-xs font-bold"
                  >
                    {t('projects.visitLive')}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 rounded-full bg-white/[0.06] text-xs font-semibold text-white hover:bg-white/[0.12] cursor-pointer"
                >
                  {t('projects.close')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
