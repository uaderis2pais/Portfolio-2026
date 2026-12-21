import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Command, Download, Globe, LayoutGrid } from 'lucide-react';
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

export const Navbar = ({ activeView = 'menu', onNavigate, onOpenCommand }) => {
  const { language, toggleLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 md:px-6 pt-4 pointer-events-none">
      <motion.div
        layout
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`pointer-events-auto mx-auto flex items-center justify-between transition-all duration-500 ${
          scrolled || activeView !== 'menu'
            ? 'max-w-7xl rounded-full bg-[#0D0F15]/84 backdrop-blur-2xl border border-white/[0.09] px-4 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.55)]'
            : 'max-w-7xl rounded-2xl bg-transparent border border-transparent px-2 py-2'
        }`}
      >
        {/* Left: Brand + Active Breadcrumb */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => onNavigate?.('menu')}
            className="flex items-center gap-2.5 group focus:outline-none cursor-pointer shrink-0"
            title={t('nav.backToMenu')}
          >
            <div className="w-8 h-8 md:w-9 md:h-9 rounded-full overflow-hidden border border-[#B8FF3C]/45 group-hover:border-[#B8FF3C] transition-colors bg-[#0A0B10] shrink-0 shadow-[0_0_16px_rgba(184,255,60,0.18)]">
              <img
                src="/fotoPerfil1.jpeg"
                alt="Facundo Bautista Pais"
                className="w-full h-full object-cover object-[50%_38%] scale-[1.15] group-hover:scale-[1.22] transition-transform duration-300"
              />
            </div>
            <span className="font-display font-bold tracking-tight text-sm md:text-base text-[#F4F4F2]">
              facundo<span className="text-[#B8FF3C]">.</span>pais
            </span>
          </button>

          {activeView !== 'menu' && (
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-[#8F95A5] truncate">
              <span className="text-white/20">/</span>
              <span className="text-[#B8FF3C] font-semibold">
                {t(VIEW_LABEL_KEYS[activeView])}
              </span>
            </div>
          )}
        </div>

        {/* Right: Quick Controls */}
        <div className="flex items-center gap-2">
          {activeView !== 'menu' && (
            <button
              type="button"
              onClick={() => onNavigate?.('menu')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.09] text-xs font-mono text-[#F4F4F2] hover:border-[#B8FF3C]/50 hover:text-[#B8FF3C] transition-all cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[#B8FF3C]" />
              <span className="hidden sm:inline">{t('nav.menu')}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenCommand}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-[#8F95A5] hover:text-[#F4F4F2] hover:border-white/20 transition-all cursor-pointer"
            title="Command Palette (Ctrl + K)"
          >
            <Command className="w-3.5 h-3.5 text-[#B8FF3C]" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono uppercase text-[#F4F4F2] hover:border-[#B8FF3C]/50 hover:text-[#B8FF3C] transition-all cursor-pointer"
            aria-label="Toggle language"
          >
            <Globe className="w-3.5 h-3.5" />
            {language === 'es' ? 'EN' : 'ES'}
          </button>

          <a
            href={profileInfo.cvUrl}
            download="CV_Facundo_Bautista_Pais_2026.pdf"
            className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#F4F4F2] text-[#07080B] text-xs font-bold tracking-wide hover:bg-[#B8FF3C] transition-colors"
          >
            <span>CV</span>
            <Download className="w-3.5 h-3.5" />
          </a>
        </div>
      </motion.div>
    </header>
  );
};
