import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { experienceData } from '../data/portfolioData';

export const Experience = () => {
  const { language, t } = useLanguage();
  const exp = experienceData[language][0];

  return (
    <section id="experience" className="relative py-6 md:py-10">
      <div className="max-w-5xl mx-auto px-5 md:px-8">
        {/* Clean Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-[-0.03em] text-[#F4F4F2]">
            {t('experience.title')}{' '}
            <span className="font-serif italic font-normal text-[#B8FF3C]">
              {t('experience.titleItalic')}
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#8F95A5] mt-3 max-w-xl">
            {t('experience.subtitle')}
          </p>
        </motion.div>

        {/* Minimal Editorial Experience Entry */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="border-t border-white/[0.08] pt-8 md:pt-10 space-y-10"
        >
          {/* Role + Company + Link */}
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4">
            <div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F4F4F2] tracking-tight">
                {exp.role}{' '}
                <span className="text-[#6E7587] font-normal">en</span>{' '}
                <a
                  href={exp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#B8FF3C] hover:underline underline-offset-4 inline-flex items-center gap-1"
                >
                  {exp.company}
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </h3>
              <p className="text-xs font-mono text-[#7D8496] mt-2">
                {exp.period} · {exp.location}
              </p>
            </div>

            <a
              href={exp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#C7CCD8] hover:text-[#B8FF3C] transition-colors w-fit"
            >
              <span>soo-human.com.ar</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <p className="text-base sm:text-lg text-[#C7CCD8] leading-relaxed max-w-3xl">
            {exp.summary}
          </p>

          {/* Clean 3-Point Breakdown */}
          <div className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
            {exp.highlights.map((item, idx) => (
              <div
                key={item.id}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8"
              >
                <div className="md:col-span-4 flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#B8FF3C]">0{idx + 1}</span>
                  <h4 className="font-display font-semibold text-base text-[#F4F4F2]">
                    {item.title}
                  </h4>
                </div>
                <p className="md:col-span-8 text-sm text-[#9CA3B4] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Subtle Inline Stack Line */}
          <p className="font-mono text-xs text-[#7D8496] leading-relaxed">
            {exp.stack.join(' · ')}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
