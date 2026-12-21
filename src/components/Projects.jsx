import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { projectsData } from '../data/portfolioData';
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
        className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#0A0B10] border border-white/[0.06] group/img cursor-pointer"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={gallery[idx]}
            src={gallery[idx]}
            alt={`${title} preview ${idx + 1}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full object-cover group-hover/img:scale-[1.02] transition-transform duration-500"
          />
        </AnimatePresence>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setLightbox(true);
          }}
          aria-label="Zoom preview"
          className="absolute top-3 right-3 p-2 rounded-full bg-black/55 backdrop-blur-md text-white opacity-0 group-hover/img:opacity-100 hover:bg-[#B8FF3C] hover:text-[#07080B] transition-all cursor-pointer"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>

        {gallery.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous"
              className="absolute left-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/55 text-white opacity-0 group-hover/img:opacity-100 hover:bg-[#B8FF3C] hover:text-[#07080B] transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/55 text-white opacity-0 group-hover/img:opacity-100 hover:bg-[#B8FF3C] hover:text-[#07080B] transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md">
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
                    i === idx ? 'w-5 bg-[#B8FF3C]' : 'w-1.5 bg-white/30'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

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
              className="relative max-w-5xl w-full rounded-2xl overflow-hidden bg-[#0A0B10]"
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
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 text-white hover:bg-[#B8FF3C] hover:text-[#07080B] cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 text-white hover:bg-[#B8FF3C] hover:text-[#07080B] cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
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
    <section id="projects" className="relative py-6 md:py-10">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        {/* Header + Minimal Underline Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-[-0.03em] text-[#F4F4F2]">
              {t('projects.title')}{' '}
              <span className="font-serif italic font-normal text-[#B8FF3C]">
                {t('projects.titleItalic')}
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#8F95A5] mt-3 max-w-lg">
              {t('projects.subtitle')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {filterKeys.map((key) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`font-mono text-xs pb-1 border-b transition-colors cursor-pointer ${
                    active
                      ? 'text-[#B8FF3C] border-[#B8FF3C]'
                      : 'text-[#7D8496] border-transparent hover:text-[#F4F4F2]'
                  }`}
                >
                  {t(`projects.filters.${key}`)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Editorial List of Projects */}
        <div className="divide-y divide-white/[0.07] border-t border-white/[0.07]">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                {/* Visual Preview (7 cols) */}
                <div className="lg:col-span-7">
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

                {/* Minimal Text Column (5 cols) */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center justify-between gap-2 font-mono text-xs text-[#7D8496]">
                    <span>{project.period}</span>
                    {project.award && (
                      <span className="text-[#FBBF24]">{project.award}</span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F4F4F2] tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#B8FF3C] mt-1">{project.subtitle}</p>
                  </div>

                  <p className="text-sm text-[#9CA3B4] leading-relaxed">
                    {project.desc}
                  </p>

                  {/* Clean inline stack text (no pill clutter) */}
                  <p className="font-mono text-[11px] text-[#7D8496] pt-1">
                    {project.tags.join(' · ')}
                  </p>

                  {/* Clean Text Actions */}
                  <div className="flex flex-wrap items-center gap-5 pt-2">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-semibold text-[#F4F4F2] hover:text-[#B8FF3C] transition-colors"
                      >
                        <span>{t('projects.visitLive')}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-mono text-[#8F95A5] hover:text-[#F4F4F2] underline underline-offset-4 decoration-white/20 hover:decoration-[#B8FF3C] transition-colors cursor-pointer"
                    >
                      {t('projects.inspectCase')}
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Minimal Architecture Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[92] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-3xl bg-[#0D0F14] border border-white/[0.1] p-6 sm:p-8 space-y-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-2xl text-[#F4F4F2]">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs text-[#8F95A5] mt-1">{selectedProject.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-full text-[#8F95A5] hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-5 text-sm text-[#B8C0D0] leading-relaxed">
                <div>
                  <p className="font-mono text-[11px] text-[#B8FF3C] mb-1.5">
                    {t('projects.architecture')}
                  </p>
                  <p>{selectedProject.architecture}</p>
                </div>

                <div>
                  <p className="font-mono text-[11px] text-[#B8FF3C] mb-1.5">
                    {t('projects.challenges')}
                  </p>
                  <p>{selectedProject.challenges}</p>
                </div>

                <div>
                  <p className="font-mono text-[11px] text-[#B8FF3C] mb-2">
                    {t('projects.features')}
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#9CA3B4]">
                    {selectedProject.features.map((f, idx) => (
                      <li key={idx}>— {f}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-center justify-end gap-4 pt-4 border-t border-white/[0.07]">
                {selectedProject.link && (
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B8FF3C]"
                  >
                    {t('projects.visitLive')}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="text-xs font-mono text-[#8F95A5] hover:text-white cursor-pointer"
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
