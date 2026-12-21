import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ITEMS = {
  es: [
    { id: 'experience', label: 'Experiencia' },
    { id: 'projects', label: 'Proyectos' },
    { id: 'skills', label: 'Tecnologías' },
    { id: 'about', label: 'Sobre mí' },
    { id: 'credentials', label: 'Certificados' },
    { id: 'contact', label: 'Contacto' },
  ],
  en: [
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Tech' },
    { id: 'about', label: 'About' },
    { id: 'credentials', label: 'Certificates' },
    { id: 'contact', label: 'Contact' },
  ],
};

export const FloatingMiniMenu = ({ activeSection, onSelectSection, onReturnToMenu }) => {
  const { language, t } = useLanguage();
  const items = ITEMS[language];

  return (
    <>
      {/* Desktop: Bare Minimal Vertical Rail */}
      <motion.aside
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -16 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="hidden xl:flex fixed left-7 top-1/2 -translate-y-1/2 z-40 flex-col gap-1"
      >
        <button
          type="button"
          onClick={onReturnToMenu}
          className="inline-flex items-center gap-1.5 py-1.5 mb-2 text-[11px] font-mono text-[#7D8496] hover:text-[#B8FF3C] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3 h-3" />
          <span>{t('nav.menu')}</span>
        </button>

        {items.map((item) => {
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              className={`relative flex items-center gap-2.5 py-1.5 text-xs text-left transition-colors cursor-pointer ${
                active ? 'text-[#B8FF3C] font-medium' : 'text-[#626878] hover:text-[#F4F4F2]'
              }`}
            >
              <span className="w-1.5 h-1.5 flex items-center justify-center">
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

      {/* Mobile / Tablet: Clean Compact Bottom Pill */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 18 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="xl:hidden fixed bottom-4 inset-x-0 z-40 flex justify-center px-3 pointer-events-none"
      >
        <div className="pointer-events-auto flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#0B0D13]/92 backdrop-blur-2xl border border-white/[0.08] max-w-full overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={onReturnToMenu}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-mono text-[#F4F4F2] hover:text-[#B8FF3C] shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3 h-3" />
            <span>{t('nav.menu')}</span>
          </button>

          <div className="w-px h-3.5 bg-white/10 mx-0.5 shrink-0" />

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
