import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ArrowLeft, Download, Eye, X, ShieldCheck, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { certificationsData } from '../data/portfolioData';
import { SpotlightCard } from '../components/SpotlightCard';

export const CredentialsPage = ({ onBack, embedded = false }) => {
  const { language, t } = useLanguage();
  const certs = certificationsData[language];
  const [filter, setFilter] = useState('all');
  const [previewCert, setPreviewCert] = useState(null);

  const filtered = filter === 'all' ? certs : certs.filter((c) => c.category === filter);

  const filters = [
    { key: 'all', label: t('certifications.allFilter') },
    { key: 'ai', label: t('certifications.aiFilter') },
    { key: 'security', label: t('certifications.secFilter') },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`relative ${embedded ? 'py-8 md:py-12' : 'min-h-screen pt-28 md:pt-36 pb-24'}`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Back Breadcrumb (shown only when standalone) */}
        {!embedded && (
          <div className="mb-10">
            <button
              type="button"
              onClick={onBack}
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.09] text-xs font-mono text-[#C7CCD8] hover:text-[#B8FF3C] hover:border-[#B8FF3C]/45 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
              <span>{t('certifications.backHome')}</span>
            </button>
          </div>
        )}

        {/* Page Hero Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 pb-10 border-b border-white/[0.08]">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B8FF3C]/10 border border-[#B8FF3C]/25 text-[11px] font-mono uppercase tracking-[0.2em] text-[#B8FF3C]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{t('certifications.eyebrow')}</span>
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-6xl md:text-7xl tracking-[-0.035em] leading-[1.0] text-[#F4F4F2]">
              {t('certifications.title')}{' '}
              <span className="font-serif italic font-normal text-[#B8FF3C]">
                {t('certifications.titleItalic')}
              </span>
            </h1>

            <p className="text-sm md:text-base text-[#9CA3B4] max-w-2xl leading-relaxed">
              {t('certifications.subtitle')}
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-[#0E1016] border border-white/[0.08] w-fit">
            {filters.map((item) => {
              const active = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFilter(item.key)}
                  className={`relative px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    active ? 'text-[#07080B] font-bold' : 'text-[#8F95A5] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="credFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#B8FF3C] -z-10"
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Summary Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
          <div className="rounded-2xl bg-[#0E1016]/80 border border-white/[0.07] p-4">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#8F95A5]">Total</p>
            <p className="font-display font-bold text-2xl text-[#F4F4F2] mt-1">{certs.length}</p>
          </div>
          <div className="rounded-2xl bg-[#0E1016]/80 border border-white/[0.07] p-4">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#B8FF3C]">IA & Python</p>
            <p className="font-display font-bold text-2xl text-[#F4F4F2] mt-1">3</p>
          </div>
          <div className="rounded-2xl bg-[#0E1016]/80 border border-white/[0.07] p-4">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#38BDF8]">
              {language === 'es' ? 'Ciberseguridad' : 'Cybersecurity'}
            </p>
            <p className="font-display font-bold text-2xl text-[#F4F4F2] mt-1">3</p>
          </div>
          <div className="rounded-2xl bg-[#0E1016]/80 border border-white/[0.07] p-4">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#A78BFA]">
              {language === 'es' ? 'Emisores' : 'Issuers'}
            </p>
            <p className="font-display font-bold text-base text-[#F4F4F2] mt-2 truncate">
              Cisco · BIG · Santander
            </p>
          </div>
        </div>

        {/* 3D Tilt Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((cert, i) => (
              <motion.div
                layout
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
              >
                <SpotlightCard tilt className="h-full flex flex-col overflow-hidden">
                  {/* Thumbnail */}
                  <div
                    onClick={() => setPreviewCert(cert)}
                    className="relative aspect-[16/10] overflow-hidden bg-[#0A0B10] cursor-pointer group/cert"
                  >
                    <img
                      src={cert.imagePreview}
                      alt={cert.title}
                      className="w-full h-full object-cover opacity-85 group-hover/cert:opacity-100 group-hover/cert:scale-105 transition-all duration-700"
                    />
                    <div className="shimmer-sweep pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E1016] via-transparent to-transparent" />

                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 font-mono text-[10px] font-bold text-[#B8FF3C]">
                        {cert.year}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 font-mono text-[10px] text-[#E2E6F0]">
                        {cert.tag}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#8F95A5] mb-1.5">
                        <Award className="w-3.5 h-3.5 text-[#B8FF3C]" />
                        <span>{cert.issuer}</span>
                      </div>
                      <h2 className="font-display font-bold text-lg text-[#F4F4F2] leading-snug">
                        {cert.title}
                      </h2>
                    </div>

                    <div className="flex items-center gap-2 pt-3 border-t border-white/[0.07]">
                      <button
                        type="button"
                        onClick={() => setPreviewCert(cert)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-semibold text-[#F4F4F2] hover:border-[#B8FF3C]/50 hover:text-[#B8FF3C] transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{t('certifications.preview')}</span>
                      </button>
                      <a
                        href={cert.file}
                        download={cert.title}
                        className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#F4F4F2] text-[#07080B] text-xs font-bold hover:bg-[#B8FF3C] transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{t('certifications.download')}</span>
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Return Strip */}
        <div className="mt-16 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#8F95A5]">
            <Sparkles className="w-3.5 h-3.5 text-[#B8FF3C]" />
            <span>
              {language === 'es'
                ? 'Todos los certificados incluyen descarga directa en PDF verificable.'
                : 'Every credential includes direct downloadable PDF verification.'}
            </span>
          </div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B8FF3C] text-[#07080B] text-xs font-bold hover:shadow-[0_0_24px_rgba(184,255,60,0.3)] transition-all cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t('certifications.backHome')}</span>
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-[95] bg-black/88 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-[#0E1016] border border-white/12 shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08]">
                <div>
                  <p className="font-display font-bold text-base text-[#F4F4F2]">
                    {previewCert.title}
                  </p>
                  <p className="font-mono text-[11px] text-[#8F95A5]">
                    {previewCert.issuer} · {previewCert.year}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={previewCert.file}
                    download={previewCert.title}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#B8FF3C] text-[#07080B] text-xs font-bold"
                  >
                    <Download className="w-3.5 h-3.5" />
                    PDF
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewCert(null)}
                    className="p-2 rounded-full bg-white/[0.07] text-white hover:bg-white/15 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="p-4 bg-[#07080B]">
                <img
                  src={previewCert.imagePreview}
                  alt={previewCert.title}
                  className="w-full max-h-[75vh] object-contain rounded-xl"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};
