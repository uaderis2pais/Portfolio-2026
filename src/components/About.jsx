import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, Languages, Sparkles, CheckCircle2, Award, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { softSkillsData } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

function ScrollRevealWord({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
}

export const About = ({ onOpenCredentials }) => {
  const { language, t } = useLanguage();
  const bioRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: bioRef,
    offset: ['start 0.85', 'end 0.45'],
  });

  const bioText = t('about.bio');
  const words = bioText.split(' ');
  const softSkills = softSkillsData[language];

  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-12 md:mb-16"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#B8FF3C] mb-3">
            {t('about.eyebrow')}
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-[-0.03em] text-[#F4F4F2]">
            {t('about.title')}{' '}
            <span className="font-serif italic font-normal text-[#B8FF3C]">
              {t('about.titleItalic')}
            </span>
          </h2>
        </motion.div>

        {/* Scroll-Driven Manifesto Paragraph + Compact Centered Profile Photo */}
        <div
          ref={bioRef}
          className="mb-12 md:mb-16 rounded-3xl bg-[#0D0F15]/80 border border-white/[0.08] p-6 sm:p-9 md:p-12"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center gap-7 md:gap-10">
            {/* Compact Well-Centered Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="shrink-0"
            >
              <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 rounded-3xl p-1 bg-gradient-to-br from-[#B8FF3C]/50 via-white/10 to-[#38BDF8]/30 shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
                <div className="w-full h-full rounded-[20px] overflow-hidden bg-[#0A0B10] relative">
                  <img
                    src="/fotoPerfil1.jpeg"
                    alt="Facundo Bautista Pais"
                    className="w-full h-full object-cover object-[50%_38%] scale-[1.12] hover:scale-[1.18] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07080B]/35 via-transparent to-transparent pointer-events-none" />
                </div>
                <span className="absolute -bottom-2 -right-2 px-2.5 py-1 rounded-full bg-[#0E1016] border border-[#B8FF3C]/40 font-mono text-[10px] font-bold text-[#B8FF3C] shadow-lg">
                  FP
                </span>
              </div>
            </motion.div>

            {/* Bio Manifesto */}
            <div className="flex-1 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B8FF3C]">
                Facundo Bautista Pais · UADER FCyT
              </p>
              <p className="font-display text-xl sm:text-2xl md:text-3xl font-medium leading-[1.35] tracking-[-0.02em] text-[#F4F4F2]">
                {words.map((word, idx) => {
                  const start = idx / words.length;
                  const end = Math.min(1, start + 1 / words.length);
                  return (
                    <ScrollRevealWord
                      key={idx}
                      word={word}
                      progress={scrollYProgress}
                      range={[start, end]}
                    />
                  );
                })}
              </p>
            </div>
          </div>
        </div>

        {/* Bento Grid: Education + Languages + Soft Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Education Card */}
          <SpotlightCard className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B8FF3C]">
                  {t('about.educationTitle')}
                </span>
                <GraduationCap className="w-5 h-5 text-[#B8FF3C]" />
              </div>

              <div className="space-y-6">
                <div className="relative pl-5 border-l border-[#B8FF3C]/40">
                  <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#B8FF3C]" />
                  <p className="font-mono text-[11px] text-[#8F95A5]">
                    {language === 'es' ? '2023 — Actualidad · 5.º Año' : '2023 — Present · 5th Year'}
                  </p>
                  <h3 className="font-display font-bold text-lg text-[#F4F4F2] mt-1">
                    {language === 'es'
                      ? 'Licenciatura en Sistemas de Información'
                      : 'B.S. in Information Systems'}
                  </h3>
                  <p className="text-xs text-[#9CA3B4] mt-1">UADER — Facultad de Ciencia y Tecnología</p>
                </div>

                <div className="relative pl-5 border-l border-white/15">
                  <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#38BDF8]" />
                  <p className="font-mono text-[11px] text-[#38BDF8]">
                    {language === 'es' ? 'Título Intermedio Obtenido' : 'Intermediate Degree Earned'}
                  </p>
                  <h3 className="font-display font-bold text-lg text-[#F4F4F2] mt-1">
                    {language === 'es' ? 'Analista en Sistemas' : 'Systems Analyst'}
                  </h3>
                  <p className="text-xs text-[#9CA3B4] mt-1">UADER — FCyT</p>
                </div>
              </div>
            </div>

            {/* Languages Sub-block */}
            <div className="mt-8 pt-6 border-t border-white/[0.08]">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#8F95A5] mb-4">
                <Languages className="w-4 h-4 text-[#38BDF8]" />
                {t('about.languagesTitle')}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
                  <p className="font-display font-bold text-base text-[#F4F4F2]">
                    {language === 'es' ? 'Español' : 'Spanish'}
                  </p>
                  <p className="font-mono text-[11px] text-[#B8FF3C] mt-0.5">
                    {language === 'es' ? 'Nativo' : 'Native'}
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
                  <p className="font-display font-bold text-base text-[#F4F4F2]">
                    {language === 'es' ? 'Inglés' : 'English'}
                  </p>
                  <p className="font-mono text-[11px] text-[#38BDF8] mt-0.5">
                    {language === 'es' ? 'Nivel B2 · Upper Intermediate' : 'B2 · Upper Intermediate'}
                  </p>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Soft Skills & Engineering Culture Card */}
          <SpotlightCard
            spotlightColor="rgba(56, 189, 248, 0.12)"
            borderColor="rgba(56, 189, 248, 0.4)"
            className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
                  {t('about.softTitle')}
                </span>
                <Sparkles className="w-5 h-5 text-[#38BDF8]" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {softSkills.map((skill, idx) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: idx * 0.03 }}
                    whileHover={{ y: -3, borderColor: 'rgba(184, 255, 60, 0.4)' }}
                    className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.07] flex items-center gap-2.5 transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#B8FF3C] shrink-0" />
                    <span className="text-xs font-medium text-[#E2E6F0] leading-snug">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#8F95A5]">
              <span>
                {language === 'es'
                  ? 'Metodologías: Scrum · Kanban · SRS · Code Reviews'
                  : 'Methodologies: Scrum · Kanban · SRS · Code Reviews'}
              </span>
              <span className="text-[#B8FF3C]">100% Ownership</span>
            </div>
          </SpotlightCard>
        </div>

        {/* Dedicated Credentials Page Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="mt-6"
        >
          <SpotlightCard
            onClick={onOpenCredentials}
            className="p-6 sm:p-8 cursor-pointer group/cred"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#B8FF3C]/12 border border-[#B8FF3C]/35 flex items-center justify-center text-[#B8FF3C] shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#B8FF3C]">
                    /credenciales
                  </p>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#F4F4F2] mt-0.5">
                    {t('certifications.bannerTitle')}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#9CA3B4] mt-1 max-w-2xl">
                    {t('certifications.bannerDesc')}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenCredentials?.();
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#F4F4F2] text-[#07080B] text-xs font-bold group-hover/cred:bg-[#B8FF3C] transition-colors shrink-0 cursor-pointer"
              >
                <span>{t('certifications.bannerCta')}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover/cred:translate-x-0.5 group-hover/cred:-translate-y-0.5" />
              </button>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
};
