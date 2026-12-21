import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { skillsMatrix } from '../data/portfolioData';
import { IconCloud } from './IconCloud';

const TECH_SLUGS = [
  'typescript',
  'javascript',
  'react',
  'expo',
  'html5',
  'css3',
  'tailwindcss',
  'vite',
  'nodedotjs',
  'express',
  'python',
  'postgresql',
  'supabase',
  'mysql',
  'mongodb',
  'redis',
  'docker',
  'vercel',
  'git',
  'github',
  'figma',
];

export const Skills = () => {
  const { language, t } = useLanguage();
  const categories = skillsMatrix[language];

  return (
    <section id="skills" className="relative py-6 md:py-10">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        {/* Clean Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-[-0.03em] text-[#F4F4F2]">
            {t('skills.title')}{' '}
            <span className="font-serif italic font-normal text-[#B8FF3C]">
              {t('skills.titleItalic')}
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#8F95A5] mt-3 max-w-xl">
            {t('skills.subtitle')}
          </p>
        </motion.div>

        {/* Clean 2-Column Layout: Floating 3D Sphere + Typographic Stack List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center border-t border-white/[0.08] pt-10">
          {/* Left: Clean 3D Tech Sphere (no heavy card chrome) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col items-center justify-center relative"
          >
            <div className="pointer-events-none absolute w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(184,255,60,0.09),transparent_70%)] blur-2xl" />
            <div className="relative z-10 w-full max-w-[350px] flex items-center justify-center">
              <IconCloud iconSlugs={TECH_SLUGS} />
            </div>
            <p className="font-mono text-[11px] text-[#666D7E] mt-2">
              {language === 'es' ? 'Mové el cursor para girarla' : 'Move cursor to spin'}
            </p>
          </motion.div>

          {/* Right: Clean Minimalist Domain Groups */}
          <div className="lg:col-span-7 divide-y divide-white/[0.07]">
            {categories.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="py-5 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <h3 className="sm:col-span-4 font-display font-semibold text-base text-[#F4F4F2]">
                  {cat.title}
                </h3>
                <p className="sm:col-span-8 text-sm text-[#9CA3B4] leading-relaxed">
                  {cat.items.map((tech, i) => (
                    <span key={tech}>
                      <span className="hover:text-[#B8FF3C] transition-colors">{tech}</span>
                      {i < cat.items.length - 1 && (
                        <span className="text-white/20 mx-2">·</span>
                      )}
                    </span>
                  ))}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
