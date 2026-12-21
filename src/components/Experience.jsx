import { useState, useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  Database,
  Server,
  CreditCard,
  QrCode,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  GitBranch,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { experienceData } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

const ARCH_NODES = {
  es: [
    {
      id: 'migration',
      title: 'Supabase + PostgreSQL',
      subtitle: 'RLS · Auth · Storage · DNS',
      icon: Database,
      color: '#B8FF3C',
      badge: 'Migrado desde Base44',
    },
    {
      id: 'engineering',
      title: 'Panel Admin & QR',
      subtitle: 'SRS v1.0.0 · Roles · Staging',
      icon: QrCode,
      color: '#38BDF8',
      badge: 'GitHub Kanban + PRs',
    },
    {
      id: 'integrations',
      title: 'Mercado Pago + Push',
      subtitle: 'Webhooks · VAPID · Resend',
      icon: CreditCard,
      color: '#A78BFA',
      badge: 'Suscripciones & Cron',
    },
  ],
  en: [
    {
      id: 'migration',
      title: 'Supabase + PostgreSQL',
      subtitle: 'RLS · Auth · Storage · DNS',
      icon: Database,
      color: '#B8FF3C',
      badge: 'Migrated from Base44',
    },
    {
      id: 'engineering',
      title: 'Admin Suite & QR',
      subtitle: 'SRS v1.0.0 · Roles · Staging',
      icon: QrCode,
      color: '#38BDF8',
      badge: 'GitHub Kanban + PRs',
    },
    {
      id: 'integrations',
      title: 'Mercado Pago + Push',
      subtitle: 'Webhooks · VAPID · Resend',
      icon: CreditCard,
      color: '#A78BFA',
      badge: 'Subscriptions & Cron',
    },
  ],
};

export const Experience = () => {
  const { language, t } = useLanguage();
  const exp = experienceData[language][0];
  const nodes = ARCH_NODES[language];
  const [activeLayer, setActiveLayer] = useState('migration');

  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'end 0.5'],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="experience" ref={sectionRef} className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#B8FF3C] mb-3">
              {t('experience.eyebrow')}
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-[-0.03em] text-[#F4F4F2]">
              {t('experience.title')}{' '}
              <span className="font-serif italic font-normal text-[#B8FF3C]">
                {t('experience.titleItalic')}
              </span>
            </h2>
          </div>
          <p className="text-sm md:text-base text-[#8F95A5] max-w-md leading-relaxed">
            {t('experience.subtitle')}
          </p>
        </motion.div>

        {/* Main Experience Card with Scroll Timeline Accent */}
        <div className="relative pl-0 md:pl-8">
          {/* Scroll-driven vertical laser rail (desktop) */}
          <div className="hidden md:block absolute left-0 top-2 bottom-2 w-[2px] bg-white/[0.07] rounded-full overflow-hidden">
            <motion.div
              style={{ scaleY: lineScale }}
              className="w-full h-full origin-top bg-gradient-to-b from-[#B8FF3C] via-[#38BDF8] to-[#A78BFA]"
            />
          </div>

          <SpotlightCard className="p-6 sm:p-8 md:p-10">
            {/* Role Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/[0.08]">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#B8FF3C]/12 border border-[#B8FF3C]/30 text-[11px] font-mono font-semibold text-[#B8FF3C] uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B8FF3C] animate-pulse" />
                    {exp.status}
                  </span>
                  <span className="font-mono text-xs text-[#8F95A5]">{exp.period}</span>
                  <span className="text-white/20">·</span>
                  <span className="font-mono text-xs text-[#8F95A5]">{exp.location}</span>
                </div>

                <h3 className="font-display font-bold text-3xl md:text-4xl text-[#F4F4F2] tracking-tight">
                  {exp.role}{' '}
                  <span className="text-[#8F95A5] font-normal">@</span>{' '}
                  {exp.url ? (
                    <a
                      href={exp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#B8FF3C] hover:underline decoration-[#B8FF3C]/60 underline-offset-4 inline-flex items-center gap-1.5"
                    >
                      {exp.company}
                      <ArrowUpRight className="w-6 h-6" />
                    </a>
                  ) : (
                    <span className="text-[#B8FF3C]">{exp.company}</span>
                  )}
                </h3>
                <p className="text-sm md:text-base text-[#9CA3B4] max-w-3xl leading-relaxed pt-1">
                  {exp.summary}
                </p>
              </div>

              {exp.url && (
                <a
                  href={exp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F4F4F2] text-[#07080B] text-xs font-bold hover:bg-[#B8FF3C] transition-colors shrink-0 self-start lg:self-center"
                >
                  <span>{language === 'es' ? 'Visitar soo-human.com.ar' : 'Visit soo-human.com.ar'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>

            {/* Interactive System Migration Topology + Detailed Pillar Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-start">
              {/* Left 5 cols: Live Interactive Architecture Pipeline */}
              <div className="lg:col-span-5 rounded-2xl bg-[#090A0F] border border-white/[0.07] p-5 space-y-5 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#B8FF3C]">
                      {t('experience.diagramTitle')}
                    </p>
                    <p className="text-xs text-[#8F95A5] mt-0.5">{t('experience.diagramHint')}</p>
                  </div>
                  <Server className="w-4 h-4 text-[#8F95A5]" />
                </div>

                {/* Legacy Origin Pill */}
                <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/[0.03] border border-dashed border-white/15">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-rose-400/80" />
                    <span className="font-mono text-xs text-[#8F95A5] line-through decoration-rose-400/60">
                      Base44 (Legacy SaaS)
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#B8FF3C]">
                    MIGRATED <ArrowRight className="w-3 h-3" />
                  </span>
                </div>

                {/* Animated Data Flow Connector */}
                <div className="flex justify-center -my-2">
                  <div className="relative h-8 w-[2px] bg-white/10 overflow-hidden">
                    <motion.div
                      animate={{ y: ['-100%', '200%'] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
                      className="w-full h-4 bg-gradient-to-b from-transparent via-[#B8FF3C] to-transparent"
                    />
                  </div>
                </div>

                {/* Core Hub: Vercel Serverless + React TS */}
                <div className="px-4 py-3 rounded-xl bg-gradient-to-r from-[#B8FF3C]/10 via-[#38BDF8]/8 to-transparent border border-[#B8FF3C]/30 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#B8FF3C]" />
                    <div>
                      <p className="text-xs font-bold text-[#F4F4F2]">Vercel Serverless + React TS</p>
                      <p className="font-mono text-[10px] text-[#8F95A5]">Production · Custom DNS · PWA</p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#B8FF3C]/15 text-[#B8FF3C]">
                    LIVE
                  </span>
                </div>

                {/* Interactive Production Layer Nodes */}
                <div className="space-y-2.5 pt-1">
                  {nodes.map((node) => {
                    const Icon = node.icon;
                    const isSelected = activeLayer === node.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setActiveLayer(node.id)}
                        onMouseEnter={() => setActiveLayer(node.id)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all duration-300 flex items-center justify-between gap-3 cursor-pointer ${
                          isSelected
                            ? 'bg-white/[0.06] border-white/25 shadow-[0_0_24px_rgba(184,255,60,0.08)]'
                            : 'bg-white/[0.02] border-white/[0.06] hover:border-white/15'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border"
                            style={{
                              backgroundColor: `${node.color}16`,
                              borderColor: `${node.color}40`,
                              color: node.color,
                            }}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#F4F4F2] truncate">{node.title}</p>
                            <p className="font-mono text-[10px] text-[#8F95A5] truncate">{node.subtitle}</p>
                          </div>
                        </div>
                        <span
                          className="shrink-0 font-mono text-[10px] px-2 py-0.5 rounded-full border"
                          style={{
                            borderColor: isSelected ? `${node.color}66` : 'rgba(255,255,255,0.08)',
                            color: isSelected ? node.color : '#8F95A5',
                          }}
                        >
                          {node.badge}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right 7 cols: Engineering Achievements */}
              <div className="lg:col-span-7 space-y-4">
                {exp.highlights.map((item, idx) => {
                  const isActive = activeLayer === item.id;
                  return (
                    <motion.div
                      key={item.id}
                      onMouseEnter={() => setActiveLayer(item.id)}
                      onClick={() => setActiveLayer(item.id)}
                      initial={{ opacity: 0, x: 18 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      className={`p-5 md:p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'bg-[#141720] border-[#B8FF3C]/45 shadow-[0_12px_36px_rgba(0,0,0,0.4)]'
                          : 'bg-white/[0.02] border-white/[0.06] hover:border-white/15'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <div className="flex items-center gap-2.5">
                          <CheckCircle2
                            className={`w-4 h-4 transition-colors ${
                              isActive ? 'text-[#B8FF3C]' : 'text-[#8F95A5]'
                            }`}
                          />
                          <h4 className="font-display font-bold text-base md:text-lg text-[#F4F4F2]">
                            {item.title}
                          </h4>
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/[0.05] text-[#B8FF3C] border border-white/[0.08]">
                          {item.metric}
                        </span>
                      </div>
                      <p className="text-sm text-[#9CA3B4] leading-relaxed pl-6.5">
                        {item.detail}
                      </p>
                    </motion.div>
                  );
                })}

                {/* Stack Pills */}
                <div className="pt-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8F95A5] mr-2">
                    <GitBranch className="w-3.5 h-3.5 text-[#B8FF3C]" />
                    Stack
                  </span>
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[11px] text-[#D2D6E2] hover:border-[#B8FF3C]/40 hover:text-[#B8FF3C] transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
