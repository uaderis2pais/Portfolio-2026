import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ORDER = ['experience', 'projects', 'skills', 'about', 'credentials', 'contact'];

const LABEL_KEYS = {
  experience: 'nav.experience',
  projects: 'nav.projects',
  skills: 'nav.skills',
  about: 'nav.about',
  credentials: 'nav.certifications',
  contact: 'nav.contact',
};

export const SectionFrame = ({ sectionId, onBack, onSelectSection, children }) => {
  const { t } = useLanguage();
  const idx = ORDER.indexOf(sectionId);
  const nextId = ORDER[(idx + 1) % ORDER.length];

  return (
    <motion.div
      key={sectionId}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-screen pt-24 pb-24 xl:pl-44"
    >
      {/* Minimalist Top Bar */}
      <div className="max-w-7xl mx-auto px-5 md:px-8 mb-2 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="group inline-flex items-center gap-2 text-xs font-mono text-[#8F95A5] hover:text-[#B8FF3C] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
          <span>{t('nav.backToMenu')}</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectSection(nextId)}
          className="group inline-flex items-center gap-2 text-xs font-mono text-[#8F95A5] hover:text-[#F4F4F2] transition-colors cursor-pointer"
        >
          <span>
            {t('nav.nextSection')}: <span className="text-[#B8FF3C]">{t(LABEL_KEYS[nextId])}</span>
          </span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 text-[#B8FF3C]" />
        </button>
      </div>

      {children}
    </motion.div>
  );
};
