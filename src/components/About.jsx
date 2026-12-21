import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const About = ({ onOpenCredentials }) => {
  const { language, t } = useLanguage();

  return (
    <section id="about" className="relative py-6 md:py-10">
      <div className="max-w-5xl mx-auto px-5 md:px-8">
        {/* Clean Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-[-0.03em] text-[#F4F4F2]">
            {t('about.title')}{' '}
            <span className="font-serif italic font-normal text-[#B8FF3C]">
              {t('about.titleItalic')}
            </span>
          </h2>
        </motion.div>

        {/* Centered Profile Photo + Natural Bio */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06 }}
          className="border-t border-white/[0.08] pt-8 pb-10 flex flex-col md:flex-row items-start md:items-center gap-7 md:gap-10"
        >
          <div className="shrink-0 w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-3xl overflow-hidden border border-white/[0.1] bg-[#0A0B10]">
            <img
              src="/fotoPerfil1.jpeg"
              alt="Facundo Bautista Pais"
              className="w-full h-full object-cover object-[50%_38%] scale-[1.12]"
            />
          </div>

          <p className="font-display text-xl sm:text-2xl font-normal leading-[1.45] text-[#E2E6F0]">
            {t('about.bio')}
          </p>
        </motion.div>

        {/* Minimal Editorial Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/[0.08] pt-8">
          {/* Studies */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs text-[#B8FF3C]">{t('about.educationTitle')}</h3>
            <div className="space-y-4 text-sm">
              <div>
                <p className="font-semibold text-[#F4F4F2]">
                  {language === 'es' ? 'Lic. en Sistemas de Información' : 'B.S. in Information Systems'}
                </p>
                <p className="text-xs text-[#8F95A5] mt-0.5">
                  {language === 'es' ? 'UADER - FCyT · 5.º año en curso' : 'UADER - FCyT · 5th year'}
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#F4F4F2]">
                  {language === 'es' ? 'Analista de Sistemas' : 'Systems Analyst'}
                </p>
                <p className="text-xs text-[#8F95A5] mt-0.5">
                  {language === 'es' ? 'Título obtenido · UADER (2026)' : 'Degree earned · UADER (2026)'}
                </p>
              </div>
            </div>
          </div>

          {/* Languages */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs text-[#B8FF3C]">{t('about.languagesTitle')}</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-baseline justify-between border-b border-white/[0.06] pb-2">
                <span className="text-[#F4F4F2]">{language === 'es' ? 'Español' : 'Spanish'}</span>
                <span className="font-mono text-xs text-[#8F95A5]">
                  {language === 'es' ? 'Nativo' : 'Native'}
                </span>
              </div>
              <div className="flex items-baseline justify-between border-b border-white/[0.06] pb-2">
                <span className="text-[#F4F4F2]">{language === 'es' ? 'Inglés' : 'English'}</span>
                <span className="font-mono text-xs text-[#8F95A5]">B2</span>
              </div>
            </div>
          </div>

          {/* How I Work */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs text-[#B8FF3C]">{t('about.howIWorkTitle')}</h3>
            <p className="text-sm text-[#9CA3B4] leading-relaxed">
              {t('about.howIWorkBody')}
            </p>
            <button
              type="button"
              onClick={onOpenCredentials}
              className="inline-flex items-center gap-1 text-xs font-mono text-[#F4F4F2] hover:text-[#B8FF3C] transition-colors pt-1 cursor-pointer"
            >
              <span>{t('about.seeCredentials')}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
