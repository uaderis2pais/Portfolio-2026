import { motion } from 'framer-motion';
import { Code2, Server, Database, CloudCog, Orbit } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { skillsMatrix } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';
import { IconCloud } from './IconCloud';

const CATEGORY_ICONS = {
  frontend: Code2,
  backend: Server,
  data: Database,
  devops: CloudCog,
};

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

const MARQUEE_ROW_1 = [
  'React',
  'TypeScript',
  'React Native (Expo)',
  'Node.js',
  'Express',
  'Python',
  'Tailwind CSS',
  'Vite',
  'PWA / Web Push',
];

const MARQUEE_ROW_2 = [
  'PostgreSQL',
  'PostGIS',
  'pgRouting',
  'Supabase RLS',
  'Docker',
  'Vercel Serverless',
  'Mercado Pago',
  'Resend',
  'Redis',
  'MongoDB',
];

export const Skills = () => {
  const { language, t } = useLanguage();
  const categories = skillsMatrix[language];

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#B8FF3C] mb-3">
              {t('skills.eyebrow')}
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-[-0.03em] text-[#F4F4F2]">
              {t('skills.title')}{' '}
              <span className="font-serif italic font-normal text-[#B8FF3C]">
                {t('skills.titleItalic')}
              </span>
            </h2>
          </div>
          <p className="text-sm md:text-base text-[#8F95A5] max-w-md leading-relaxed">
            {t('skills.subtitle')}
          </p>
        </motion.div>

        {/* Main 12-Col Layout: 3D Tech Sphere + 2x2 Bento Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 items-stretch">
          {/* Left 5 Cols: Restyled 3D Rotating Tech Sphere */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <SpotlightCard
              spotlightColor="rgba(184, 255, 60, 0.12)"
              borderColor="rgba(184, 255, 60, 0.4)"
              className="h-full p-6 flex flex-col justify-between min-h-[440px]"
            >
              {/* Top Telemetry Bar */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Orbit className="w-4 h-4 text-[#B8FF3C]" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#B8FF3C]">
                    STACK SPHERE // 3D
                  </span>
                </div>
                <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[#8F95A5]">
                  {TECH_SLUGS.length} {language === 'es' ? 'tecnologías' : 'tools'}
                </span>
              </div>

              {/* 3D Interactive Sphere with Subtle Obsidian Orbital Rings */}
              <div className="relative flex-1 flex items-center justify-center my-2">
                {/* Ambient dual-tone core glow */}
                <div className="pointer-events-none absolute w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(184,255,60,0.12)_0%,rgba(56,189,248,0.06)_48%,transparent_72%)] blur-xl" />

                {/* Fine architectural orbital rings */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                  className="pointer-events-none absolute w-[285px] h-[285px] sm:w-[325px] sm:h-[325px] rounded-full border border-dashed border-white/[0.08]"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
                  className="pointer-events-none absolute w-[225px] h-[225px] sm:w-[255px] sm:h-[255px] rounded-full border border-[#B8FF3C]/[0.12]"
                />

                <div className="relative z-10 w-full max-w-[340px] flex items-center justify-center">
                  <IconCloud iconSlugs={TECH_SLUGS} />
                </div>
              </div>

              {/* Footer Hint */}
              <div className="flex items-center justify-between pt-3 border-t border-white/[0.07] font-mono text-[10px] text-[#8F95A5]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B8FF3C] animate-pulse" />
                  {language === 'es' ? 'Mové el cursor para girar la esfera' : 'Move cursor to spin the sphere'}
                </span>
                <span className="text-[#F4F4F2]/60">INTERACTIVE</span>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right 7 Cols: 2x2 Categorized Bento Domains */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {categories.map((cat, idx) => {
              const Icon = CATEGORY_ICONS[cat.id] || Code2;
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.55, delay: idx * 0.07 }}
                >
                  <SpotlightCard
                    spotlightColor={`${cat.accent}1C`}
                    borderColor={`${cat.accent}66`}
                    className="p-5 sm:p-6 h-full flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-5">
                        <div>
                          <span
                            className="font-mono text-[10px] uppercase tracking-[0.22em]"
                            style={{ color: cat.accent }}
                          >
                            0{idx + 1} // DOMAIN
                          </span>
                          <h3 className="font-display font-bold text-xl text-[#F4F4F2] mt-1">
                            {cat.title}
                          </h3>
                          <p className="text-xs text-[#8F95A5] mt-1">{cat.subtitle}</p>
                        </div>
                        <div
                          className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border"
                          style={{
                            backgroundColor: `${cat.accent}14`,
                            borderColor: `${cat.accent}35`,
                            color: cat.accent,
                          }}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {cat.items.map((tech, i) => (
                          <motion.span
                            key={tech}
                            initial={{ opacity: 0, scale: 0.92 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.25, delay: idx * 0.04 + i * 0.02 }}
                            whileHover={{ y: -2 }}
                            className="px-2.5 py-1.5 rounded-xl bg-white/[0.035] border border-white/[0.08] font-mono text-[11px] text-[#E2E6F0] hover:border-white/25 hover:bg-white/[0.07] transition-all cursor-default"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Dual-Track Kinetic Stack Marquee */}
        <div className="rounded-3xl bg-[#0B0D13]/90 border border-white/[0.07] py-5 overflow-hidden space-y-2.5 marquee-paused [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="animate-marquee-left gap-3">
            {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, i) => (
              <span
                key={`r1-${i}`}
                className="mx-1.5 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.07] font-mono text-xs text-[#9CA3B4] hover:text-[#B8FF3C] hover:border-[#B8FF3C]/40 transition-colors whitespace-nowrap"
              >
                {item}
              </span>
            ))}
          </div>
          <div className="animate-marquee-right gap-3">
            {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, i) => (
              <span
                key={`r2-${i}`}
                className="mx-1.5 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.07] font-mono text-xs text-[#9CA3B4] hover:text-[#38BDF8] hover:border-[#38BDF8]/40 transition-colors whitespace-nowrap"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
