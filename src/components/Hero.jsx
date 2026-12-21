import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useSpring, useMotionValue } from 'framer-motion';
import {
  ArrowUpRight,
  Github,
  Linkedin,
  MapPin,
  Trophy,
  GraduationCap,
  Briefcase,
  Globe2,
  Sparkles,
  Grid3X3,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profileInfo } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';
import { GlobeInteractive } from './ui/cobe-globe';
import { SpiralAnimation } from './ui/spiral-animation';
import { Boxes } from './ui/background-boxes';

const MagneticAction = ({ children, className = '', onClick, href, ...props }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 320, damping: 20 });
  const sy = useSpring(y, { stiffness: 320, damping: 20 });

  const onMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.25);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.25);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.96 }}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
};

function HeroAnimationGallery({ language }) {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  const slides = [
    {
      id: 'globe',
      labelEs: 'Globo 3D',
      labelEn: '3D Globe',
      hintEs: 'Arrastrá para rotar el globo',
      hintEn: 'Drag to rotate the globe',
      icon: Globe2,
    },
    {
      id: 'spiral',
      labelEs: 'Espiral',
      labelEn: 'Spiral',
      hintEs: 'Partículas cinéticas · GSAP',
      hintEn: 'Kinetic particles · GSAP',
      icon: Sparkles,
    },
    {
      id: 'boxes',
      labelEs: 'Grilla',
      labelEn: 'Grid',
      hintEs: 'Pasá el mouse por la grilla isométrica',
      hintEn: 'Hover the isometric grid',
      icon: Grid3X3,
    },
  ];

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setSlide((prev) => (prev + 1) % 3);
    }, 8500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = slides[slide];

  return (
    <SpotlightCard
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="p-4 sm:p-5 shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
    >
      {/* Top Gallery Header + Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.07]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#B8FF3C] animate-pulse" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F4F4F2]">
            {language === 'es' ? 'Galería Interactiva' : 'Interactive Gallery'}
          </span>
        </div>

        <div className="flex items-center gap-1 p-0.5 rounded-full bg-white/[0.04] border border-white/[0.08]">
          {slides.map((item, idx) => {
            const Icon = item.icon;
            const active = slide === idx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSlide(idx)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-[10px] transition-all cursor-pointer ${
                  active
                    ? 'bg-[#B8FF3C] text-[#07080B] font-bold'
                    : 'text-[#8F95A5] hover:text-white'
                }`}
              >
                <Icon className="w-3 h-3" />
                <span className="hidden sm:inline">
                  {language === 'es' ? item.labelEs : item.labelEn}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Animation Viewport */}
      <div className="relative my-3 aspect-square w-full rounded-2xl overflow-hidden bg-[#090B10] border border-white/[0.07]">
        <AnimatePresence mode="wait">
          {slide === 0 && (
            <motion.div
              key="globe"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex items-center justify-center p-3 bg-[radial-gradient(circle_at_50%_50%,rgba(184,255,60,0.08),transparent_70%)]"
            >
              <div className="w-full max-w-[380px]">
                <GlobeInteractive speed={0.0042} />
              </div>
            </motion.div>
          )}

          {slide === 1 && (
            <motion.div
              key="spiral"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.08 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_50%_50%,rgba(184,255,60,0.07),#090B10_72%)]"
            >
              <SpiralAnimation />
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.8 }}
                className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10 text-center px-6"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#B8FF3C] mb-2">
                  FACUNDO PAIS
                </span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-[0.22em] uppercase text-[#F4F4F2] drop-shadow-[0_0_24px_rgba(184,255,60,0.35)]">
                  {language === 'es' ? 'Bienvenido' : 'Welcome'}
                </h3>
              </motion.div>
            </motion.div>
          )}

          {slide === 2 && (
            <motion.div
              key="boxes"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-[#090B10] overflow-hidden"
            >
              <div className="absolute inset-0 w-full h-full bg-[#090B10] z-10 [mask-image:radial-gradient(transparent_20%,white_85%)] pointer-events-none" />
              <Boxes />
              <div className="relative z-20 text-center px-6 pointer-events-none select-none">
                <span className="inline-block px-3 py-1 rounded-full bg-[#090B10]/80 border border-[#B8FF3C]/35 font-mono text-[10px] uppercase tracking-[0.22em] text-[#B8FF3C] mb-3 backdrop-blur-md">
                  Tailwind + Motion
                </span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F4F4F2] tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
                  {language === 'es' ? 'Interfaces Interactivas' : 'Interactive Interfaces'}
                </h3>
                <p className="font-mono text-xs text-[#9CA3B4] mt-2">
                  {language === 'es' ? '↑ pasá el cursor por los bloques' : '↑ hover across the grid'}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Controls & Hint */}
      <div className="flex items-center justify-between pt-2 border-t border-white/[0.07]">
        <span className="font-mono text-[10px] text-[#8F95A5] truncate pr-2">
          {language === 'es' ? current.hintEs : current.hintEn}
        </span>

        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1.5 mr-1">
            {slides.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSlide(idx)}
                aria-label={item.labelEn}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  slide === idx ? 'w-6 bg-[#B8FF3C]' : 'w-1.5 bg-white/20 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setSlide((prev) => (prev - 1 + 3) % 3)}
            aria-label="Previous animation"
            className="p-1.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-[#9CA3B4] hover:text-[#B8FF3C] hover:border-[#B8FF3C]/40 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setSlide((prev) => (prev + 1) % 3)}
            aria-label="Next animation"
            className="p-1.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-[#9CA3B4] hover:text-[#B8FF3C] hover:border-[#B8FF3C]/40 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </SpotlightCard>
  );
}

export const Hero = ({ ready = true }) => {
  const { language, t } = useLanguage();
  const [argTime, setArgTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Intl.DateTimeFormat('es-AR', {
          timeZone: 'America/Argentina/Buenos_Aires',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setArgTime(`${now} ART`);
      } catch {
        setArgTime('UTC-3');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  const lineReveal = {
    hidden: { y: '115%', opacity: 0 },
    visible: (delay = 0) => ({
      y: '0%',
      opacity: 1,
      transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Top Meta Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="flex flex-wrap items-center justify-between gap-4 mb-10 md:mb-14"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#B8FF3C]/10 border border-[#B8FF3C]/25 text-xs font-medium text-[#B8FF3C]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B8FF3C] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B8FF3C]" />
            </span>
            <span>{t('hero.status')}</span>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-[#8F95A5]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#B8FF3C]" />
              {t('hero.localTime')}
            </span>
            <span className="text-white/20">·</span>
            <span className="tabular-nums text-[#F4F4F2]">{argTime}</span>
          </div>
        </motion.div>

        {/* Main Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Typography & CTA */}
          <div className="lg:col-span-7 space-y-8">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-mono text-xs md:text-sm uppercase tracking-[0.26em] text-[#8F95A5]"
            >
              {t('hero.eyebrow')}
            </motion.p>

            <h1 className="font-display font-bold text-[2.85rem] sm:text-6xl md:text-7xl xl:text-[5.25rem] leading-[0.98] tracking-[-0.035em] text-[#F4F4F2]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  variants={lineReveal}
                  initial="hidden"
                  animate={ready ? 'visible' : 'hidden'}
                  custom={0.14}
                >
                  {t('hero.headlineTop')}{' '}
                  <span className="font-serif italic font-normal text-[#B8FF3C] tracking-normal">
                    {t('hero.headlineItalic')}
                  </span>
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  className="block text-[#F4F4F2]"
                  variants={lineReveal}
                  initial="hidden"
                  animate={ready ? 'visible' : 'hidden'}
                  custom={0.26}
                >
                  {t('hero.headlineBottom')}
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="text-base md:text-lg text-[#9CA3B4] max-w-2xl leading-relaxed"
            >
              {t('hero.description')}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <MagneticAction
                onClick={() => scrollTo('projects')}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#B8FF3C] text-[#07080B] font-bold text-sm tracking-tight shadow-[0_0_40px_rgba(184,255,60,0.22)] hover:shadow-[0_0_55px_rgba(184,255,60,0.42)] transition-shadow cursor-pointer"
              >
                <span>{t('hero.ctaPrimary')}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticAction>

              <MagneticAction
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.04] border border-white/[0.12] text-[#F4F4F2] font-semibold text-sm hover:border-[#B8FF3C]/50 hover:bg-white/[0.08] transition-all cursor-pointer"
              >
                <span>{t('hero.ctaSecondary')}</span>
              </MagneticAction>

              <div className="flex items-center gap-2 ml-1">
                <MagneticAction
                  href={profileInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-3.5 rounded-full bg-white/[0.04] border border-white/[0.1] text-[#9CA3B4] hover:text-[#F4F4F2] hover:border-white/25 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </MagneticAction>
                <MagneticAction
                  href={profileInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-3.5 rounded-full bg-white/[0.04] border border-white/[0.1] text-[#9CA3B4] hover:text-[#38BDF8] hover:border-[#38BDF8]/40 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </MagneticAction>
              </div>
            </motion.div>

            {/* Quick Credential Strip */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4"
            >
              <div className="rounded-2xl bg-[#0E1016]/80 border border-white/[0.07] p-4">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#8F95A5] mb-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-[#B8FF3C]" />
                  {t('hero.currentRoleLabel')}
                </div>
                <p className="text-sm font-semibold text-[#F4F4F2]">{t('hero.currentRoleValue')}</p>
              </div>

              <div className="rounded-2xl bg-[#0E1016]/80 border border-[#FBBF24]/20 p-4">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#FBBF24] mb-1.5">
                  <Trophy className="w-3.5 h-3.5" />
                  {t('hero.awardLabel')}
                </div>
                <p className="text-sm font-semibold text-[#F4F4F2]">{t('hero.awardValue')}</p>
              </div>

              <div className="rounded-2xl bg-[#0E1016]/80 border border-white/[0.07] p-4">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#8F95A5] mb-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-[#38BDF8]" />
                  {t('hero.degreeLabel')}
                </div>
                <p className="text-sm font-semibold text-[#F4F4F2]">{t('hero.degreeValue')}</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive 3-Slide Animation Gallery */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={ready ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <HeroAnimationGallery language={language} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
