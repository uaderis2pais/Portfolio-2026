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
      title: '¡Buenas! Soy Facu',
      body: 'Bienvenido a mi portfolio. En 10 segundos te muestro dónde está todo así no te perdés nada.',
    },
    {
      id: 'menu',
      target: '[data-tour="menu"]',
      title: 'El menú principal',
      body: 'Acá entrás directo a mi experiencia, proyectos interactivos, stack, sobre mí, certificados y contacto — sin scrollear infinito.',
    },
    {
      id: 'controls',
      target: '[data-tour="navbar-controls"]',
      title: 'Sonido, idioma y CV',
      body: 'Desde acá arriba silenciás o activás los sonidos, pasás la web a inglés o bajás mi CV en PDF al toque.',
    },
    {
      id: 'chat',
      target: '[data-tour="chat"]',
      title: '¡Me despido y me quedo acá!',
      body: 'Te dejo explorar tranquilo. Yo me quedo acá abajo en el chat por si tenés cualquier duda sobre mi laburo, mis proyectos o algún dato random 👋',
    },
  ],
  en: [
    {
      id: 'welcome',
      target: null,
      title: "Hey! I'm Facu",
      body: 'Welcome to my portfolio. Here is a quick 10-second tour so you know where everything lives.',
    },
    {
      id: 'menu',
      target: '[data-tour="menu"]',
      title: 'Main menu',
      body: 'Jump straight into my experience, interactive projects, tech stack, about, certificates, or contact—no endless scrolling.',
    },
    {
      id: 'controls',
      target: '[data-tour="navbar-controls"]',
      title: 'Sound, language & CV',
      body: 'Up here you can toggle the UI sounds, switch between Spanish and English, or download my CV.',
    },
    {
      id: 'chat',
      target: '[data-tour="chat"]',
      title: "That's it—see you in the chat!",
      body: "I'll say goodbye here and hang out right down in the chat in case you have any questions about my work, projects, or random fun facts 👋",
    },
  ],
};

export const OnboardingTour = ({ open, onFinish }) => {
  const { language } = useLanguage();
  const steps = STEPS[language];
  const [stepIndex, setStepIndex] = useState(0);
  const [spotRect, setSpotRect] = useState(null);

  const currentStep = steps[stepIndex];
  const isLast = stepIndex === steps.length - 1;

  // Reset to step 0 each time tour opens
  useEffect(() => {
    if (open) setStepIndex(0);
  }, [open]);

  // Measure target element for dynamic spotlight cutout
  const measureTarget = useCallback(() => {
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
    const pad = 12;
    setSpotRect({
      top: Math.max(8, r.top - pad),
      left: Math.max(8, r.left - pad),
      width: Math.min(window.innerWidth - 16, r.width + pad * 2),
      height: Math.min(window.innerHeight - 16, r.height + pad * 2),
    });
  }, [open, currentStep]);

  useEffect(() => {
    if (!open) return;
    // Scroll target gently into view on smaller screens if needed
    if (currentStep?.target) {
      const el = document.querySelector(currentStep.target);
      el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    const timer = setTimeout(measureTarget, 120);
    window.addEventListener('resize', measureTarget, { passive: true });
    window.addEventListener('scroll', measureTarget, { passive: true });
    return () => {
      clearTimeout(timer);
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

  // Keyboard navigation while tour is open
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

  // Compute safe, smart dock position for the character + speech bubble
  const getBubblePosition = () => {
    if (typeof window === 'undefined' || !spotRect) {
      return { placement: 'center' };
    }
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (vw < 768) {
      // On mobile: place cleanly at bottom or top away from spotlight
      const spotMidY = spotRect.top + spotRect.height / 2;
      return { placement: spotMidY > vh * 0.5 ? 'mobile-top' : 'mobile-bottom' };
    }

    if (currentStep.id === 'menu') {
      // Menu is on the left -> place guide on the right side
      return { placement: 'right-center' };
    }
    if (currentStep.id === 'controls') {
      // Controls are top-right -> place guide below-right
      return { placement: 'top-right-below' };
    }
    if (currentStep.id === 'chat') {
      // Chat is bottom-right -> place guide on the left-bottom
      return { placement: 'left-bottom' };
    }
    return { placement: 'center' };
  };

  const { placement } = getBubblePosition();

  const positionClass =
    placement === 'center'
      ? 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'
      : placement === 'right-center'
        ? 'top-1/2 right-8 lg:right-14 -translate-y-1/2'
        : placement === 'top-right-below'
          ? 'top-24 right-8 lg:right-14'
          : placement === 'left-bottom'
            ? 'bottom-12 left-8 lg:left-16'
            : placement === 'mobile-top'
              ? 'top-20 left-1/2 -translate-x-1/2'
              : 'bottom-6 left-1/2 -translate-x-1/2';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[110]"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio Tour"
        >
          {/* Dimmed backdrop when no spotlight target */}
          {!spotRect && (
            <div
              onClick={handleSkip}
              className="fixed inset-0 bg-[#040508]/78 backdrop-blur-[3px]"
            />
          )}

          {/* Animated Spotlight Cutout around highlighted UI region */}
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
                  '0 0 0 9999px rgba(4, 5, 8, 0.78), 0 0 36px rgba(184, 255, 60, 0.18)',
              }}
            />
          )}

          {/* Animated 3D Character OUTSIDE the Speech Bubble */}
          <motion.div
            layout
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className={`fixed z-20 w-[calc(100vw-2rem)] max-w-[470px] flex flex-col sm:flex-row items-center sm:items-end gap-3 sm:gap-4 ${positionClass}`}
          >
            {/* Floating 3D Character Avatar / Video (Outside Bubble) */}
            <motion.div
              key={`char-${stepIndex}`}
              initial={{ opacity: 0, scale: 0.85, y: 14, rotate: -4 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, -6, 0],
                rotate:
                  currentStep.id === 'welcome' || currentStep.id === 'chat'
                    ? 0
                    : [0, 2.5, -1.5, 0],
              }}
              transition={{
                opacity: { duration: 0.3 },
                scale: { type: 'spring', stiffness: 340, damping: 20 },
                y: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="relative w-28 h-28 sm:w-36 sm:h-36 shrink-0 select-none pointer-events-none"
            >
              <div className="absolute inset-3 rounded-full bg-[#B8FF3C]/20 blur-2xl" />
              {currentStep.id === 'welcome' || currentStep.id === 'chat' ? (
                <div className="relative z-10 w-full h-full rounded-full overflow-hidden border-2 border-[#B8FF3C]/55 shadow-[0_14px_32px_rgba(0,0,0,0.75)] bg-[#14161E]">
                  <video
                    key={currentStep.id}
                    src={
                      currentStep.id === 'chat'
                        ? '/facu-despidiendose.mp4'
                        : '/facu-saludando.mp4'
                    }
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover object-top scale-[1.16]"
                  />
                </div>
              ) : (
                <img
                  src="/facu-avatar-3d.png"
                  alt="Facu 3D guide"
                  className="relative z-10 w-full h-full object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.75)]"
                />
              )}
            </motion.div>

            {/* Minimalist Speech Bubble */}
            <motion.div
              key={`bubble-${stepIndex}`}
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex-1 w-full rounded-2xl bg-[#0D0F16]/96 border border-white/[0.12] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
            >
              {/* Speech Bubble Tail pointing to the character on desktop */}
              <span
                aria-hidden="true"
                className="hidden sm:block absolute -left-2 bottom-9 w-3.5 h-3.5 rotate-45 bg-[#0D0F16] border-l border-b border-white/[0.12]"
              />

              {/* Top Row: Step Progress + Close */}
              <div className="flex items-center justify-between gap-2 mb-2.5">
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
                  <span className="font-mono text-[10px] text-[#7D8496] ml-1.5">
                    {stepIndex + 1}/{steps.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleSkip}
                  aria-label="Skip tour"
                  className="text-[#7D8496] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h3 className="font-display font-bold text-lg text-[#F4F4F2] tracking-tight">
                {currentStep.title}
              </h3>

              <p className="text-xs sm:text-[13px] text-[#B4BAC8] leading-relaxed mt-1.5">
                {currentStep.body}
              </p>

              {/* Actions */}
              <div className="flex items-center justify-between gap-3 mt-4 pt-3 border-t border-white/[0.07]">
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
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#B8FF3C] text-[#07080B] text-xs font-bold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <span>
                    {isLast
                      ? language === 'es'
                        ? '¡Dale, arranquemos!'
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
