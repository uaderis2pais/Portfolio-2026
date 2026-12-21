import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  LayoutGrid,
  Briefcase,
  FolderGit2,
  Cpu,
  User,
  Award,
  Mail,
  Copy,
  Check,
  Globe,
  Download,
  Github,
  Linkedin,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profileInfo } from '../data/portfolioData';

export const CommandPalette = ({ open, onClose, onNavigate }) => {
  const { language, toggleLanguage, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
        else onClose('toggle');
      }
      if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const jumpTo = (id) => {
    onClose();
    onNavigate?.(id);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileInfo.email);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        onClose();
      }, 900);
    } catch {
      window.open(`mailto:${profileInfo.email}`, '_self');
    }
  };

  const navActions = [
    { id: 'menu', label: t('nav.menu'), icon: LayoutGrid, action: () => jumpTo('menu') },
    { id: 'experience', label: t('nav.experience'), icon: Briefcase, action: () => jumpTo('experience') },
    { id: 'projects', label: t('nav.projects'), icon: FolderGit2, action: () => jumpTo('projects') },
    { id: 'skills', label: t('nav.skills'), icon: Cpu, action: () => jumpTo('skills') },
    { id: 'about', label: t('nav.about'), icon: User, action: () => jumpTo('about') },
    { id: 'credentials', label: t('nav.certifications'), icon: Award, action: () => jumpTo('credentials') },
    { id: 'contact', label: t('nav.contact'), icon: Mail, action: () => jumpTo('contact') },
  ];

  const quickActions = [
    {
      id: 'copy',
      label: copied ? t('contact.copied') : t('command.copyEmail'),
      icon: copied ? Check : Copy,
      action: handleCopyEmail,
    },
    {
      id: 'lang',
      label: t('command.toggleLang'),
      icon: Globe,
      action: () => {
        toggleLanguage();
        onClose();
      },
    },
    {
      id: 'cv',
      label: t('command.downloadCv'),
      icon: Download,
      action: () => {
        const a = document.createElement('a');
        a.href = profileInfo.cvUrl;
        a.download = 'CV_Facundo_Bautista_Pais_2026.pdf';
        a.click();
        onClose();
      },
    },
    {
      id: 'github',
      label: 'GitHub — uaderis2pais',
      icon: Github,
      action: () => {
        window.open(profileInfo.github, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'linkedin',
      label: 'LinkedIn — Facundo Bautista Pais',
      icon: Linkedin,
      action: () => {
        window.open(profileInfo.linkedin, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
  ];

  const q = query.trim().toLowerCase();
  const filteredNav = navActions.filter((item) => item.label.toLowerCase().includes(q));
  const filteredQuick = quickActions.filter((item) => item.label.toLowerCase().includes(q));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onClose()}
          className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-md flex items-start justify-center pt-[14vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-3xl bg-[#0E1016] border border-white/[0.12] shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/[0.08]">
              <Search className="w-4 h-4 text-[#B8FF3C] shrink-0" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('command.placeholder')}
                className="w-full bg-transparent text-sm text-[#F4F4F2] placeholder:text-[#8F95A5] focus:outline-none"
              />
              <button
                onClick={() => onClose()}
                className="p-1.5 rounded-lg text-[#8F95A5] hover:text-white hover:bg-white/[0.06] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[58vh] overflow-y-auto p-3 space-y-4">
              {filteredNav.length > 0 && (
                <div>
                  <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-[#8F95A5]">
                    {t('command.navigation')}
                  </div>
                  <div className="space-y-0.5">
                    {filteredNav.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          onClick={item.action}
                          className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-[#F4F4F2] hover:bg-[#B8FF3C]/12 hover:text-[#B8FF3C] transition-colors cursor-pointer"
                        >
                          <span className="flex items-center gap-3">
                            <Icon className="w-4 h-4 opacity-75" />
                            {item.label}
                          </span>
                          <span className="font-mono text-[10px] opacity-40">#{item.id}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {filteredQuick.length > 0 && (
                <div>
                  <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-[#8F95A5]">
                    {t('command.actions')}
                  </div>
                  <div className="space-y-0.5">
                    {filteredQuick.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          onClick={item.action}
                          className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-[#F4F4F2] hover:bg-white/[0.06] hover:text-[#B8FF3C] transition-colors cursor-pointer"
                        >
                          <span className="flex items-center gap-3">
                            <Icon className="w-4 h-4 opacity-75" />
                            {item.label}
                          </span>
                          <span className="font-mono text-[10px] opacity-40">↵</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {filteredNav.length === 0 && filteredQuick.length === 0 && (
                <div className="py-10 text-center text-xs font-mono text-[#8F95A5]">
                  {t('command.empty')}
                </div>
              )}
            </div>

            <div className="px-5 py-3 border-t border-white/[0.07] bg-white/[0.02] flex items-center justify-between text-[10px] font-mono text-[#8F95A5]">
              <span>ESC {language === 'es' ? 'para cerrar' : 'to close'}</span>
              <span>FACUNDO PAIS // 2026</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
