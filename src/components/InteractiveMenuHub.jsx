import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Globe2,
  Sparkles,
  Grid3X3,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profileInfo } from '../data/portfolioData';
import { GlobeInteractive } from './ui/cobe-globe';
import { SpiralAnimation } from './ui/spiral-animation';
import { Boxes } from './ui/background-boxes';

const MENU_ITEMS = {
  es: [
    { id: 'experience', num: '01', label: 'Experiencia', hint: 'Soo! Human · Producción' },
    { id: 'projects', num: '02', label: 'Proyectos', hint: 'Vía Libre · E-Commerce · IA' },
    { id: 'skills', num: '03', label: 'Tecnologías', hint: 'Esfera 3D · Stack completo' },
    { id: 'about', num: '04', label: 'Perfil', hint: 'Analista en Sistemas · UADER' },
    { id: 'credentials', num: '05', label: 'Credenciales', hint: '6 certificaciones PDF' },
    { id: 'contact', num: '06', label: 'Contacto', hint: 'facubpais@gmail.com' },
  ],
  en: [
    { id: 'experience', num: '01', label: 'Experience', hint: 'Soo! Human · Production' },
    { id: 'projects', num: '02', label: 'Projects', hint: 'Vía Libre · Commerce · AI' },
    { id: 'skills', num: '03', label: 'Technologies', hint: '3D Sphere · Full Stack' },
    { id: 'about', num: '04', label: 'Profile', hint: 'Systems Analyst · UADER' },
    { id: 'credentials', num: '05', label: 'Credentials', hint: '6 verified PDFs' },
    { id: 'contact', num: '06', label: 'Contact', hint: 'facubpais@gmail.com' },
  ],
};

function MinimalGallery({ language }) {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  const tabs = [
    { id: 'globe', label: language === 'es' ? 'Globo' : 'Globe', icon: Globe2 },
    { id: 'spiral', label: language === 'es' ? 'Espiral' : 'Spiral', icon: Sparkles },
    { id: 'boxes', label: language === 'es' ? 'Grilla' : 'Grid', icon: Grid3X3 },
  ];

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setSlide((s) => (s + 1) % 3), 9000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="flex flex-col items-center w-full max-w-[400px] mx-auto"
    >
      {/* Clean Borderless-Feel Stage */}
      <div className="relative w-full aspect-square rounded-[2rem] overflow-hidden bg-[#0A0C12]/70 border border-white/[0.06]">
        <AnimatePresence mode="wait">
          {slide === 0 && (
            <motion.div
              key="globe"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 flex items-center justify-center p-4"
            >
              <GlobeInteractive speed={0.004} />
            </motion.div>
          )}

          {slide === 1 && (
            <motion.div
              key="spiral"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <SpiralAnimation />
            </motion.div>
          )}

          {slide === 2 && (
            <motion.div
              key="boxes"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 flex items-center justify-center overflow-hidden"
            >
              <div className="absolute inset-0 bg-[#0A0C12] z-10 [mask-image:radial-gradient(transparent_22%,white_88%)] pointer-events-none" />
              <Boxes />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Ultra-minimalist Gallery Switcher */}
      <div className="flex items-center gap-5 mt-4">
        {tabs.map((item, idx) => {
          const active = slide === idx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSlide(idx)}
              className={`font-mono text-[11px] tracking-[0.16em] uppercase transition-colors cursor-pointer pb-1 border-b ${
                active
                  ? 'text-[#B8FF3C] border-[#B8FF3C]'
                  : 'text-[#666D7E] border-transparent hover:text-[#C7CCD8]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export const InteractiveMenuHub = ({ ready = true, onSelectSection }) => {
  const { language } = useLanguage();
  const [hoveredId, setHoveredId] = useState(null);
  const items = MENU_ITEMS[language];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.28 } }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-8 px-6 md:px-12 lg:px-16"
    >
      {/* Center Vertical Menu + Minimal Visual */}
      <div className="max-w-7xl w-full mx-auto my-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center py-6">
        {/* Left: Pure Minimalist Vertical Word Menu */}
        <div className="lg:col-span-7">
          <motion.p
            initial={ready ? { opacity: 0, y: 10 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#7D8496] mb-8 flex items-center gap-2.5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#B8FF3C]" />
            Facundo Bautista Pais — Full Stack Developer
          </motion.p>

          <nav
            aria-label="Main Menu"
            onMouseLeave={() => setHoveredId(null)}
            className="flex flex-col"
          >
            {items.map((item, idx) => {
              const isHovered = hoveredId === item.id;
              const isDimmed = hoveredId !== null && !isHovered;

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSection(item.id)}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onFocus={() => setHoveredId(item.id)}
                  initial={ready ? { opacity: 0, y: 20 } : false}
                  animate={{
                    opacity: isDimmed ? 0.26 : 1,
                    y: 0,
                  }}
                  transition={{
                    opacity: { duration: 0.25 },
                    y: { duration: 0.55, delay: 0.05 * idx, ease: [0.22, 1, 0.36, 1] },
                  }}
                  className="group relative flex items-baseline justify-between gap-4 py-3 sm:py-3.5 border-b border-white/[0.06] first:border-t text-left focus:outline-none cursor-pointer"
                >
                  <motion.div
                    animate={{ x: isHovered ? 16 : 0 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="flex items-baseline gap-4 sm:gap-6 min-w-0"
                  >
                    <span
                      className={`font-mono text-xs transition-colors duration-300 ${
                        isHovered ? 'text-[#B8FF3C]' : 'text-[#5A6070]'
                      }`}
                    >
                      {item.num}
                    </span>

                    <span
                      className={`font-display text-3xl sm:text-5xl md:text-[3.4rem] leading-none tracking-[-0.03em] transition-colors duration-300 ${
                        isHovered
                          ? 'text-[#B8FF3C] font-serif italic font-normal tracking-normal'
                          : 'text-[#F4F4F2] font-semibold'
                      }`}
                    >
                      {item.label}
                    </span>
                  </motion.div>

                  <div className="flex items-center gap-3 shrink-0">
                    <motion.span
                      animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 8 }}
                      transition={{ duration: 0.22 }}
                      className="hidden sm:inline font-mono text-[11px] text-[#9CA3B4]"
                    >
                      {item.hint}
                    </motion.span>
                    <motion.span
                      animate={{
                        x: isHovered ? 2 : -4,
                        y: isHovered ? -2 : 0,
                        opacity: isHovered ? 1 : 0.25,
                      }}
                      transition={{ duration: 0.22 }}
                      className={isHovered ? 'text-[#B8FF3C]' : 'text-[#8F95A5]'}
                    >
                      <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6" />
                    </motion.span>
                  </div>
                </motion.button>
              );
            })}
          </nav>
        </div>

        {/* Right: Clean Floating Visual Gallery */}
        <motion.div
          initial={ready ? { opacity: 0, scale: 0.96 } : false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex items-center justify-center"
        >
          <MinimalGallery language={language} />
        </motion.div>
      </div>

      {/* Minimalist Bottom Footnote */}
      <div className="max-w-7xl w-full mx-auto pt-4 flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono text-[#6B7280]">
        <span>Concepción del Uruguay, Entre Ríos · Argentina</span>

        <div className="flex items-center gap-5">
          <a
            href={profileInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F4F4F2] transition-colors"
          >
            GitHub
          </a>
          <a
            href={profileInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F4F4F2] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={profileInfo.cvUrl}
            download="CV_Facundo_Bautista_Pais_2026.pdf"
            className="text-[#B8FF3C] hover:underline underline-offset-4"
          >
            CV ↓
          </a>
        </div>
      </div>
    </motion.section>
  );
};
