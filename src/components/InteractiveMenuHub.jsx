import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profileInfo } from '../data/portfolioData';
import { GlobeInteractive } from './ui/cobe-globe';
import { SpiralAnimation } from './ui/spiral-animation';
import { Boxes } from './ui/background-boxes';
import { MenuChatbot } from './MenuChatbot';
import { soundEngine } from '../lib/soundEngine';

const MENU_ITEMS = {
  es: [
    { id: 'experience', num: '01', label: 'Experiencia' },
    { id: 'projects', num: '02', label: 'Proyectos' },
    { id: 'skills', num: '03', label: 'Tecnologías' },
    { id: 'about', num: '04', label: 'Sobre mí' },
    { id: 'credentials', num: '05', label: 'Certificados' },
    { id: 'contact', num: '06', label: 'Contacto' },
  ],
  en: [
    { id: 'experience', num: '01', label: 'Experience' },
    { id: 'projects', num: '02', label: 'Projects' },
    { id: 'skills', num: '03', label: 'Tech' },
    { id: 'about', num: '04', label: 'About' },
    { id: 'credentials', num: '05', label: 'Certificates' },
    { id: 'contact', num: '06', label: 'Contact' },
  ],
};

function MinimalGallery({ language }) {
  // Order: 0 = Spiral ("Bienvenido"), 1 = 3D Globe (1 full 360° turn), 2 = Isometric Grid
  const [slide, setSlide] = useState(0);
  const [hoveringGrid, setHoveringGrid] = useState(false);

  const tabs = [
    { id: 'spiral', label: language === 'es' ? 'Bienvenido' : 'Welcome' },
    { id: 'globe', label: language === 'es' ? 'Globo' : 'Globe' },
    { id: 'boxes', label: language === 'es' ? 'Grilla' : 'Grid' },
  ];

  useEffect(() => {
    if (slide !== 2 || hoveringGrid) return;
    const id = setTimeout(() => setSlide(0), 7000);
    return () => clearTimeout(id);
  }, [slide, hoveringGrid]);

  return (
    <div className="flex flex-col items-center w-full max-w-[390px] mx-auto">
      <div
        onMouseEnter={() => {
          if (slide === 2) setHoveringGrid(true);
        }}
        onMouseLeave={() => setHoveringGrid(false)}
        className="relative w-full aspect-[4/3.5] max-h-[310px] rounded-[2rem] overflow-hidden bg-[#0A0C12]/60 border border-white/[0.05]"
      >
        <AnimatePresence mode="wait">
          {slide === 0 && (
            <motion.div
              key="spiral"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_50%_50%,rgba(184,255,60,0.06),#0A0C12_72%)]"
            >
              <SpiralAnimation onCycleComplete={() => setSlide(1)} />
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.8 }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 text-center px-6"
              >
                <h3 className="font-display font-semibold text-2xl sm:text-3xl tracking-[0.22em] uppercase text-[#F4F4F2]">
                  {language === 'es' ? 'Bienvenido' : 'Welcome'}
                </h3>
              </motion.div>
            </motion.div>
          )}

          {slide === 1 && (
            <motion.div
              key="globe"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 flex items-center justify-center p-3"
            >
              <div className="w-full max-w-[270px]">
                <GlobeInteractive
                  speed={0.0105}
                  onCycleComplete={() => setSlide(2)}
                />
              </div>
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
              <div className="relative z-20 text-center px-6 pointer-events-none select-none">
                <p className="font-display font-semibold text-xl sm:text-2xl tracking-tight text-[#F4F4F2] drop-shadow-[0_2px_18px_rgba(0,0,0,0.9)]">
                  <span className="md:hidden">
                    {language === 'es' ? 'Tocá los bloques' : 'Tap the blocks'}
                  </span>
                  <span className="hidden md:inline">
                    {language === 'es' ? 'Pasá el cursor' : 'Hover the grid'}
                  </span>
                </p>
                <p className="font-mono text-[11px] text-[#B8FF3C]/85 mt-1.5">
                  <span className="md:hidden">
                    {language === 'es' ? 'Clickeá para iluminar' : 'Tap to light up'}
                  </span>
                  <span className="hidden md:inline">
                    {language === 'es' ? 'Mové o clickeá la grilla' : 'Move or click the grid'}
                  </span>
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Minimal Text Tabs */}
      <div className="flex items-center gap-6 mt-4">
        {tabs.map((item, idx) => {
          const active = slide === idx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSlide(idx)}
              className={`font-mono text-[11px] tracking-[0.14em] uppercase transition-colors cursor-pointer pb-1 border-b ${
                active
                  ? 'text-[#B8FF3C] border-[#B8FF3C]'
                  : 'text-[#5E6576] border-transparent hover:text-[#C7CCD8]'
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

export const InteractiveMenuHub = ({ ready = true, onSelectSection, onReplayTour }) => {
  const { language } = useLanguage();
  const [hoveredId, setHoveredId] = useState(null);
  const items = MENU_ITEMS[language];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-8 px-6 md:px-12 lg:px-16"
    >
      <div className="max-w-7xl w-full mx-auto my-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center py-6">
        {/* Left: Pure Vertical Word Menu */}
        <div className="lg:col-span-7">
          <motion.p
            initial={ready ? { opacity: 0, y: 8 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-sm text-[#8F95A5] mb-7"
          >
            {language === 'es'
              ? 'Hola, soy Facundo — Analista en Sistemas & Full Stack Dev.'
              : "Hi, I'm Facundo — Systems Analyst & Full Stack Dev."}
          </motion.p>

          <nav
            aria-label="Main Menu"
            data-tour="menu"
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
                  data-sound="custom"
                  onClick={() => onSelectSection(item.id)}
                  onMouseEnter={() => {
                    setHoveredId(item.id);
                    soundEngine.playHover(idx * 0.8);
                  }}
                  onFocus={() => setHoveredId(item.id)}
                  initial={ready ? { opacity: 0, y: 18 } : false}
                  animate={{
                    opacity: isDimmed ? 0.24 : 1,
                    y: 0,
                  }}
                  transition={{
                    opacity: { duration: 0.22 },
                    y: { duration: 0.5, delay: 0.045 * idx, ease: [0.22, 1, 0.36, 1] },
                  }}
                  className="group relative flex items-center justify-between gap-4 py-3.5 border-b border-white/[0.06] first:border-t text-left focus:outline-none cursor-pointer"
                >
                  <motion.div
                    animate={{ x: isHovered ? 14 : 0 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="flex items-baseline gap-4 sm:gap-6 min-w-0"
                  >
                    <span
                      className={`font-mono text-xs transition-colors duration-200 ${
                        isHovered ? 'text-[#B8FF3C]' : 'text-[#525866]'
                      }`}
                    >
                      {item.num}
                    </span>

                    <span
                      className={`font-display text-3xl sm:text-5xl md:text-[3.35rem] leading-none tracking-[-0.03em] transition-colors duration-200 ${
                        isHovered
                          ? 'text-[#B8FF3C] font-serif italic font-normal tracking-normal'
                          : 'text-[#F4F4F2] font-semibold'
                      }`}
                    >
                      {item.label}
                    </span>
                  </motion.div>

                  <motion.span
                    animate={{
                      x: isHovered ? 2 : -4,
                      y: isHovered ? -2 : 0,
                      opacity: isHovered ? 1 : 0.2,
                    }}
                    transition={{ duration: 0.2 }}
                    className={isHovered ? 'text-[#B8FF3C]' : 'text-[#8F95A5]'}
                  >
                    <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6" />
                  </motion.span>
                </motion.button>
              );
            })}
          </nav>
        </div>

        {/* Right: Minimal Gallery + Interactive Facundo Chatbot */}
        <motion.div
          initial={ready ? { opacity: 0, scale: 0.96 } : false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex flex-col items-center justify-center"
        >
          <MinimalGallery language={language} />
          <MenuChatbot onSelectSection={onSelectSection} onReplayTour={onReplayTour} />
        </motion.div>
      </div>

      {/* Minimal Bottom Line */}
      <div className="max-w-7xl w-full mx-auto pt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#6B7280]">
        <span>Entre Ríos, Argentina</span>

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
            href={`mailto:${profileInfo.email}`}
            className="hover:text-[#B8FF3C] transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </motion.section>
  );
};
