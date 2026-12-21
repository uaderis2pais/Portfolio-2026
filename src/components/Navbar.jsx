import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Command, Download, Menu, X, Globe, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profileInfo } from '../data/portfolioData';

const NAV_ITEMS = ['experience', 'projects', 'skills', 'about', 'certifications', 'contact'];

export const Navbar = ({ currentPage = 'home', onNavigate, onOpenCommand }) => {
  const { language, toggleLanguage, t } = useLanguage();
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      if (currentPage === 'credentials') {
        setActiveSection('certifications');
        return;
      }

      const isBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
      if (isBottom) {
        setActiveSection('contact');
        return;
      }

      const sections = ['home', 'experience', 'projects', 'skills', 'about'];
      let current = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentPage]);

  const handleNavClick = (item) => {
    setMobileOpen(false);
    if (item === 'certifications') {
      onNavigate?.('credentials');
      return;
    }
    if (currentPage !== 'home') {
      onNavigate?.('home', item === 'home' ? null : item);
      return;
    }
    if (item === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(item)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#B8FF3C] via-[#38BDF8] to-[#A78BFA] origin-left z-[70] pointer-events-none"
      />

      <header className="fixed top-0 inset-x-0 z-50 px-4 md:px-6 pt-4 pointer-events-none">
        <motion.div
          layout
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-auto mx-auto flex items-center justify-between transition-all duration-500 ${
            scrolled
              ? 'max-w-5xl rounded-full bg-[#0D0F15]/82 backdrop-blur-2xl border border-white/[0.09] px-4 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.55)]'
              : 'max-w-7xl rounded-2xl bg-transparent border border-transparent px-2 py-2'
          }`}
        >
          {/* Brand Monogram */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 group focus:outline-none cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-[#B8FF3C]/12 border border-[#B8FF3C]/35 flex items-center justify-center font-display font-bold text-xs text-[#B8FF3C] group-hover:bg-[#B8FF3C] group-hover:text-[#07080B] transition-colors">
              FP
            </div>
            <span className="font-display font-bold tracking-tight text-sm md:text-base text-[#F4F4F2]">
              facundo<span className="text-[#B8FF3C]">.</span>pais
            </span>
          </button>

          {/* Desktop Floating Nav Pills */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/[0.03] border border-white/[0.06] rounded-full p-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                currentPage === 'credentials'
                  ? item === 'certifications'
                  : activeSection === item;
              return (
                <button
                  type="button"
                  key={item}
                  onClick={() => handleNavClick(item)}
                  className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer inline-flex items-center gap-1 ${
                    isActive ? 'text-[#07080B] font-semibold' : 'text-[#8F95A5] hover:text-[#F4F4F2]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#B8FF3C] -z-10"
                    />
                  )}
                  <span>{t(`nav.${item}`)}</span>
                  {item === 'certifications' && (
                    <ArrowUpRight className="w-3 h-3 opacity-70" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2">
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
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#F4F4F2] text-[#07080B] text-xs font-bold tracking-wide hover:bg-[#B8FF3C] transition-colors"
            >
              <span>CV</span>
              <Download className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 rounded-full bg-white/[0.05] border border-white/[0.1] text-[#F4F4F2] cursor-pointer"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </motion.div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 top-20 z-50 rounded-3xl bg-[#0D0F15]/95 backdrop-blur-2xl border border-white/10 p-5 shadow-2xl lg:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  currentPage === 'credentials'
                    ? item === 'certifications'
                    : activeSection === item;
                return (
                  <button
                    type="button"
                    key={item}
                    onClick={() => handleNavClick(item)}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-medium transition-colors text-left ${
                      isActive
                        ? 'bg-[#B8FF3C] text-[#07080B] font-bold'
                        : 'text-[#F4F4F2] hover:bg-white/[0.05]'
                    }`}
                  >
                    <span>{t(`nav.${item}`)}</span>
                    <span className="font-mono text-[10px] opacity-60">
                      {item === 'certifications' ? '↗' : '↵'}
                    </span>
                  </button>
                );
              })}
              <div className="h-px bg-white/10 my-2" />
              <div className="flex gap-2">
                <a
                  href={profileInfo.cvUrl}
                  download="CV_Facundo_Bautista_Pais_2026.pdf"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#F4F4F2] text-[#07080B] text-xs font-bold uppercase tracking-wider"
                >
                  <Download className="w-4 h-4" />
                  {t('nav.cv')}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCommand();
                  }}
                  className="px-4 py-3 rounded-2xl bg-white/[0.06] border border-white/10 text-xs font-mono text-[#B8FF3C]"
                >
                  ⌘K
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
