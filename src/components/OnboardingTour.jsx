import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { soundEngine } from '../lib/soundEngine';

const STEPS = {
  es: [
    {
      id: 'welcome',
      target: null,
      pose: '/facu-avatar-3d.png',
      title: '¡Buenas! Soy Facu',
      body: 'Bienvenido a mi portfolio. En 10 segundos te muestro dónde está todo así no te perdés nada.',
    },
    {
      id: 'menu',
      target: '[data-tour="menu"]',
      pose: '/facu-pensando.png',
      title: 'El menú principal',
      body: 'Entrás directo a mi experiencia, proyectos interactivos, stack, sobre mí, certificados y contacto — sin scrollear infinito.',
    },
    {
      id: 'controls',
      target: '[data-tour="navbar-controls"]',
      pose: '/facu-dudando.png',
      title: 'Sonido, idioma y CV',
      body: 'Desde acá arriba silenciás o activás los sonidos, pasás la web a inglés o bajás mi CV en PDF al toque.',
    },
    {
      id: 'chat',
      target: '[data-tour="chat"]',
      pose: '/facu-avatar-3d.png',
      title: '¡Me despido y me quedo acá!',
      body: 'Te dejo explorar tranquilo. Yo me quedo acá abajo en el chat por si tenés cualquier duda sobre mi laburo, proyectos o algún dato random 👋',
    },
  ],
  en: [
    {
      id: 'welcome',
      target: null,
      pose: '/facu-avatar-3d.png',
      title: "Hey! I'm Facu",
      body: 'Welcome to my portfolio. Here is a quick 10-second tour so you know where everything lives.',
    },
    {
      id: 'menu',
      target: '[data-tour="menu"]',
      pose: '/facu-pensando.png',
      title: 'Main menu',
      body: 'Jump straight into my experience, interactive projects, tech stack, about, certificates, or contact—no endless scrolling.',
    },
    {
      id: 'controls',
      target: '[data-tour="navbar-controls"]',
      pose: '/facu-dudando.png',
      title: 'Sound, language & CV',
      body: 'Up here you can toggle the UI sounds, switch between Spanish and English, or download my CV.',
    },
    {
      id: 'chat',
      target: '[data-tour="chat"]',
      pose: '/facu-avatar-3d.png',
      title: "See you down in the chat!",
      body: "I'll say goodbye here and hang out right down in the chat in case you have any questions about my work, projects, or random fun facts 👋",
    },
  ],
};

export const OnboardingTour = ({ open, onFinish }) => {
  const { language } = useLanguage();
  const steps = STEPS[language];
  const [stepIndex, setStepIndex] = useState(0);
  const [spotRect, setSpotRect] = useState(null);
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1200,
    h: typeof window !== 'undefined' ? window.innerHeight : 800,
  }));

  const currentStep = steps[stepIndex];
  const isLast = stepIndex === steps.length - 1;
  const isMobile = viewport.w < 768;

  useEffect(() => {
    if (open) setStepIndex(0);
  }, [open]);

  const measureTarget = useCallback(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    setViewport({ w, h });

    if (!open || !currentStep?.target) {
      setSpotRect(null);
      return;
    }
    const el = document.querySelector(currentStep.target);
    if (!el) {
      setSpotRect(null);
      return;
    }
    const r = el.getBoundingClientRect();
    const pad = w < 768 ? 8 : 12;
    setSpotRect({
      top: Math.max(8, r.top - pad),
      left: Math.max(8, r.left - pad),
      width: Math.min(w - 16, r.width + pad * 2),
      height: Math.min(h - 16, r.height + pad * 2),
    });
  }, [open, currentStep]);

  // Smart scroll positioning before measuring so mobile cards NEVER cover the highlighted element
  useEffect(() => {
    if (!open) return;

    if (currentStep?.id === 'welcome' || currentStep?.id === 'controls') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (currentStep?.id === 'menu') {
      if (window.innerWidth < 768) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (currentStep?.id === 'chat') {
      const el = document.querySelector(currentStep.target);
      if (el) {
        if (window.innerWidth < 768) {
          // Push chat toward the bottom half so the top mobile card has plenty of clear space above it
          const rect = el.getBoundingClientRect();
          const targetScroll = Math.max(0, window.scrollY + rect.bottom - window.innerHeight + 24);
          window.scrollTo({ top: targetScroll, behavior: 'smooth' });
        } else {
          el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }
    }

    const t1 = setTimeout(measureTarget, 100);
    const t2 = setTimeout(measureTarget, 360);
    window.addEventListener('resize', measureTarget, { passive: true });
    window.addEventListener('scroll', measureTarget, { passive: true });
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('resize', measureTarget);
      window.removeEventListener('scroll', measureTarget);
    };
  }, [open, currentStep, measureTarget]);

  const handleNext = useCallback(() => {
    if (isLast) {
      soundEngine.playSuccess();
      onFinish?.();
    } else {
      soundEngine.playToggle(true);
      setStepIndex((i) => i + 1);
    }
  }, [isLast, onFinish]);

  const handleSkip = useCallback(() => {
    soundEngine.playClick();
    onFinish?.();
  }, [onFinish]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleSkip();
      } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, handleNext, handleSkip]);

  // Compute collision-free placement for both mobile and desktop
  const getPlacementClass = () => {
    if (!spotRect) {
      return 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2';
    }

    if (isMobile) {
      const spaceAbove = spotRect.top;
      const spaceBelow = viewport.h - (spotRect.top + spotRect.height);

      // Controls are at top -> anchor compact card at the bottom
      if (currentStep.id === 'controls') {
        return 'bottom-4 left-1/2 -translate-x-1/2';
      }
      // Chat is scrolled toward the bottom -> anchor compact card near the top
      if (currentStep.id === 'chat') {
        return 'top-16 left-1/2 -translate-x-1/2';
      }
      // For menu or any other target: pick whichever side (top/bottom) has more free room
      return spaceBelow >= spaceAbove
        ? 'bottom-3 left-1/2 -translate-x-1/2'
        : 'top-14 left-1/2 -translate-x-1/2';
    }

    if (currentStep.id === 'menu') {
      return 'top-1/2 right-8 lg:right-14 -translate-y-1/2';
    }
    if (currentStep.id === 'controls') {
      return 'top-24 right-8 lg:right-14';
    }
    if (currentStep.id === 'chat') {
      return 'bottom-12 left-8 lg:left-16';
    }
    return 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2';
  };

  const positionClass = getPlacementClass();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[110]"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio Tour"
        >
          {/* Dimmed backdrop on welcome step */}
          {!spotRect && (
            <div
              onClick={handleSkip}
              className="fixed inset-0 bg-[#040508]/78 backdrop-blur-[3px]"
            />
          )}

          {/* Dynamic Spotlight Cutout */}
          {spotRect && (
            <motion.div
              initial={false}
              animate={{
                top: spotRect.top,
                left: spotRect.left,
                width: spotRect.width,
                height: spotRect.height,
              }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed rounded-2xl border border-[#B8FF3C]/70 pointer-events-none"
              style={{
                boxShadow:
                  '0 0 0 9999px rgba(4, 5, 8, 0.78), 0 0 36px rgba(184, 255, 60, 0.16)',
              }}
            />
          )}

          {/* Animated 3D Mascot OUTSIDE Speech Bubble (compact horizontal row on mobile so it never covers content) */}
          <motion.div
            layout
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className={`fixed z-20 w-[calc(100vw-1.5rem)] max-w-[465px] flex flex-row items-end gap-2.5 sm:gap-4 ${positionClass}`}
          >
            {/* Floating Transparent 3D Mascot (interleaved poses per step) */}
            <motion.div
              key={`char-${stepIndex}`}
              initial={{ opacity: 0, scale: 0.84, y: 12, rotate: -5 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, -6, 0],
                rotate:
                  currentStep.id === 'menu'
                    ? [-2, 2.5, -2]
                    : currentStep.id === 'controls'
                      ? [0, -4, 3, 0]
                      : [0, 3, -2, 0],
              }}
              transition={{
                opacity: { duration: 0.25 },
                scale: { type: 'spring', stiffness: 340, damping: 20 },
                y: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: 3.1, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="relative w-20 h-20 sm:w-32 sm:h-32 shrink-0 select-none pointer-events-none"
            >
              <div className="absolute inset-2 sm:inset-3 rounded-full bg-[#B8FF3C]/16 blur-xl" />
              <img
                src={currentStep.pose}
                alt="Facu 3D guide"
                className="relative z-10 w-full h-full object-contain drop-shadow-[0_12px_22px_rgba(0,0,0,0.75)]"
              />
            </motion.div>

            {/* Compact Minimalist Speech Bubble */}
            <motion.div
              key={`bubble-${stepIndex}`}
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex-1 min-w-0 rounded-2xl bg-[#0D0F16]/96 border border-white/[0.12] p-3.5 sm:p-5 shadow-[0_20px_60px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
            >
              {/* Speech Bubble Tail pointing to the character */}
              <span
                aria-hidden="true"
                className="block absolute -left-1.5 bottom-6 sm:bottom-9 w-3 h-3 rotate-45 bg-[#0D0F16] border-l border-b border-white/[0.12]"
              />

              {/* Top Progress + Close */}
              <div className="flex items-center justify-between gap-2 mb-1.5 sm:mb-2.5">
                <div className="flex items-center gap-1.5">
                  {steps.map((s, idx) => (
                    <span
                      key={s.id}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        idx === stepIndex
                          ? 'w-5 bg-[#B8FF3C]'
                          : idx < stepIndex
                            ? 'w-2 bg-[#B8FF3C]/45'
                            : 'w-2 bg-white/15'
                      }`}
                    />
                  ))}
                  <span className="font-mono text-[10px] text-[#7D8496] ml-1">
                    {stepIndex + 1}/{steps.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleSkip}
                  aria-label="Skip tour"
                  className="text-[#7D8496] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
              </div>

              <h3 className="font-display font-bold text-sm sm:text-lg text-[#F4F4F2] tracking-tight leading-snug">
                {currentStep.title}
              </h3>

              <p className="text-[11px] sm:text-[13px] text-[#B4BAC8] leading-relaxed mt-1 sm:mt-1.5">
                {currentStep.body}
              </p>

              {/* Actions */}
              <div className="flex items-center justify-between gap-2 mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-white/[0.07]">
                <button
                  type="button"
                  onClick={handleSkip}
                  className="font-mono text-[11px] text-[#7D8496] hover:text-[#F4F4F2] transition-colors cursor-pointer"
                >
                  {language === 'es' ? 'Saltar' : 'Skip'}
                </button>

                <button
                  type="button"
                  data-sound="custom"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#B8FF3C] text-[#07080B] text-[11px] sm:text-xs font-bold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <span>
                    {isLast
                      ? language === 'es'
                        ? '¡Dale!'
                        : "Let's go!"
                      : language === 'es'
                        ? 'Siguiente'
                        : 'Next'}
                  </span>
                  {!isLast && <ArrowRight className="w-3.5 h-3.5" />}
                </button>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
