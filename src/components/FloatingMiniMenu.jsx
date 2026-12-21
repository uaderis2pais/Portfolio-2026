import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ITEMS = {
  es: [
    { id: 'experience', label: 'Experiencia' },
    { id: 'projects', label: 'Proyectos' },
    { id: 'skills', label: 'Tecnologías' },
    { id: 'about', label: 'Perfil' },
    { id: 'credentials', label: 'Credenciales' },
    { id: 'contact', label: 'Contacto' },
  ],
  en: [
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Tech' },
    { id: 'about', label: 'Profile' },
    { id: 'credentials', label: 'Credentials' },
    { id: 'contact', label: 'Contact' },
  ],
};

export const FloatingMiniMenu = ({ activeSection, onSelectSection, onReturnToMenu }) => {
  const { language, t } = useLanguage();
  const items = ITEMS[language];

  return (
    <>
      {/* Desktop: Minimalist Vertical Shrunk Menu on the Left Edge */}
      <motion.aside
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="hidden xl:flex fixed left-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-1 py-3 px-3 rounded-2xl bg-[#0B0D13]/80 backdrop-blur-xl border border-white/[0.07]"
      >
        <button
          type="button"
          onClick={onReturnToMenu}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 mb-2 rounded-lg text-[10px] font-mono uppercase tracking-[0.18em] text-[#8F95A5] hover:text-[#B8FF3C] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3 h-3" />
          <span>{t('nav.menu')}</span>
        </button>

        <div className="h-px bg-white/[0.06] mb-1.5" />

        {items.map((item) => {
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              className={`relative flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs text-left transition-colors cursor-pointer ${
                active ? 'text-[#B8FF3C] font-semibold' : 'text-[#6D7485] hover:text-[#F4F4F2]'
              }`}
            >
              <span className="relative w-1.5 h-1.5 flex items-center justify-center">
                {active ? (
                  <motion.span
                    layoutId="miniVerticalDot"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="w-1.5 h-1.5 rounded-full bg-[#B8FF3C]"
                  />
                ) : (
                  <span className="w-1 h-1 rounded-full bg-white/15" />
                )}
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </motion.aside>

      {/* Tablet / Mobile: Ultra-minimal Bottom Horizontal Word Pill */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="xl:hidden fixed bottom-4 inset-x-0 z-40 flex justify-center px-3 pointer-events-none"
      >
        <div className="pointer-events-auto flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#0B0D13]/92 backdrop-blur-2xl border border-white/[0.1] shadow-[0_12px_40px_rgba(0,0,0,0.75)] max-w-full overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={onReturnToMenu}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-mono text-[#F4F4F2] bg-white/[0.06] hover:text-[#B8FF3C] shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3 h-3" />
            <span>{t('nav.menu')}</span>
          </button>

          <div className="w-px h-4 bg-white/10 mx-1 shrink-0" />

          {items.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`px-3 py-1.5 rounded-full text-[11px] transition-colors shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#B8FF3C] text-[#07080B] font-bold'
                    : 'text-[#8F95A5] hover:text-[#F4F4F2]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </motion.div>
    </>
  );
};
