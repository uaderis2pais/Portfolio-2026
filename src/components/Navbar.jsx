import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profileInfo } from '../data/portfolioData';

const VIEW_LABEL_KEYS = {
  experience: 'nav.experience',
  projects: 'nav.projects',
  skills: 'nav.skills',
  about: 'nav.about',
  credentials: 'nav.certifications',
  contact: 'nav.contact',
};

export const Navbar = ({ activeView = 'menu', onNavigate, soundEnabled = true, onToggleSound }) => {
  const { language, toggleLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-5 md:px-10 pt-5 pointer-events-none">
      <motion.div
        layout
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className={`pointer-events-auto mx-auto max-w-7xl flex items-center justify-between transition-all duration-400 ${
          scrolled
            ? 'rounded-full bg-[#0B0D12]/80 backdrop-blur-xl border border-white/[0.07] px-4 py-2'
            : 'px-0 py-1'
        }`}
      >
        {/* Left: Avatar + Name */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => onNavigate?.('menu')}
            className="flex items-center gap-2.5 group focus:outline-none cursor-pointer shrink-0"
            title={t('nav.backToMenu')}
          >
            <div className="w-8 h-8 rounded-full overflow-hidden border border-white/15 group-hover:border-[#B8FF3C]/70 transition-colors bg-[#0A0B10] shrink-0">
              <img
                src="/fotoPerfil1.jpeg"
                alt="Facundo Bautista Pais"
                className="w-full h-full object-cover object-[50%_38%] scale-[1.15] group-hover:scale-[1.22] transition-transform duration-300"
              />
            </div>
            <span className="font-display font-semibold tracking-tight text-sm md:text-base text-[#F4F4F2]">
              facundo<span className="text-[#B8FF3C]">.</span>pais
            </span>
          </button>

          {activeView !== 'menu' && (
            <span className="hidden sm:inline font-mono text-xs text-[#7D8496] truncate">
              / <span className="text-[#C7CCD8]">{t(VIEW_LABEL_KEYS[activeView])}</span>
            </span>
          )}
        </div>

        {/* Right: Minimal Sound + ES/EN + CV */}
        <div
          data-tour="navbar-controls"
          className="flex items-center gap-4 text-xs font-mono"
        >
          <button
            type="button"
            data-sound="custom"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
            title={
              language === 'es'
                ? soundEnabled
                  ? 'Silenciar sonidos'
                  : 'Activar sonidos'
                : soundEnabled
                  ? 'Mute UI sounds'
                  : 'Enable UI sounds'
            }
            className={`transition-colors cursor-pointer ${
              soundEnabled
                ? 'text-[#B8FF3C] hover:text-[#F4F4F2]'
                : 'text-[#626878] hover:text-[#C7CCD8]'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={toggleLanguage}
            className="text-[#8F95A5] hover:text-[#F4F4F2] transition-colors uppercase cursor-pointer"
            aria-label="Toggle language"
          >
            {language === 'es' ? 'EN' : 'ES'}
          </button>

          <a
            href={profileInfo.cvUrl}
            download="CV_Facundo_Bautista_Pais_2026.pdf"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.1] text-[#F4F4F2] hover:border-[#B8FF3C]/60 hover:text-[#B8FF3C] transition-colors"
          >
            <span>{t('nav.cv')}</span>
            <Download className="w-3.5 h-3.5" />
          </a>
        </div>
      </motion.div>
    </header>
  );
};
