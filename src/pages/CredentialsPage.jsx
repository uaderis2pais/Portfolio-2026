import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Download, Eye, X, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { certificationsData } from '../data/portfolioData';

export const CredentialsPage = ({ onBack, embedded = false }) => {
  const { language, t } = useLanguage();
  const certs = certificationsData[language];
  const [filter, setFilter] = useState('all');
  const [previewCert, setPreviewCert] = useState(null);

  const featuredCert = certs.find((c) => c.featured);
  const regularCerts = certs.filter((c) => !c.featured);

  const showFeatured =
    featuredCert && (filter === 'all' || filter === featuredCert.category);
  const filteredRegular =
    filter === 'all'
      ? regularCerts
      : regularCerts.filter((c) => c.category === filter);

  const filters = [
    { key: 'all', label: t('certifications.allFilter') },
    { key: 'degree', label: t('certifications.degreeFilter') },
    { key: 'ai', label: t('certifications.aiFilter') },
    { key: 'security', label: t('certifications.secFilter') },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35 }}
      className={`relative ${embedded ? 'py-6 md:py-10' : 'min-h-screen pt-28 pb-24'}`}
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        {!embedded && (
          <button
            type="button"
            onClick={onBack}
            className="mb-8 inline-flex items-center gap-1.5 text-xs font-mono text-[#7D8496] hover:text-[#B8FF3C] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t('certifications.backHome')}</span>
          </button>
        )}

        {/* Header + Minimal Underline Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-white/[0.08]">
          <div>
            <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-[-0.03em] text-[#F4F4F2]">
              {t('certifications.title')}{' '}
              <span className="font-serif italic font-normal text-[#B8FF3C]">
                {t('certifications.titleItalic')}
              </span>
            </h1>
            <p className="text-sm sm:text-base text-[#8F95A5] mt-3 max-w-xl">
              {t('certifications.subtitle')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {filters.map((item) => {
              const active = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFilter(item.key)}
                  className={`font-mono text-xs pb-1 border-b transition-colors cursor-pointer ${
                    active
                      ? 'text-[#B8FF3C] border-[#B8FF3C]'
                      : 'text-[#7D8496] border-transparent hover:text-[#F4F4F2]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Highlighted University Diploma (Clean & Prominent) */}
        <AnimatePresence mode="wait">
          {showFeatured && (
            <motion.div
              key="featured-diploma"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="mb-12 rounded-3xl bg-[#0D0F15]/90 border border-[#FBBF24]/30 p-5 sm:p-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
                <div
                  onClick={() => setPreviewCert(featuredCert)}
                  className="lg:col-span-6 rounded-2xl overflow-hidden bg-white p-2 border border-[#FBBF24]/35 cursor-pointer group/diploma"
                >
                  <div className="aspect-[16/11] rounded-xl overflow-hidden bg-white">
                    <img
                      src={featuredCert.imagePreview}
                      alt={featuredCert.title}
                      className="w-full h-full object-contain group-hover/diploma:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[#FBBF24]">
                    <Star className="w-3.5 h-3.5 fill-[#FBBF24]" />
                    <span>{language === 'es' ? 'Destacado · 2026' : 'Featured · 2026'}</span>
                  </div>

                  <div>
                    <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#F4F4F2] tracking-tight">
                      {featuredCert.title}
                    </h2>
                    <p className="text-sm text-[#B8FF3C] mt-1">{featuredCert.issuer}</p>
                    <p className="font-mono text-[11px] text-[#8F95A5] mt-1">
                      {featuredCert.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-[#B8C0D0] leading-relaxed">
                    {featuredCert.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <a
                      href={featuredCert.file}
                      download="Diploma_Analista_de_Sistemas_Facundo_Pais_UADER.pdf"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FBBF24] text-[#07080B] text-xs font-bold hover:bg-[#B8FF3C] transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{language === 'es' ? 'Descargar Diploma (PDF)' : 'Download Diploma (PDF)'}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setPreviewCert(featuredCert)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#C7CCD8] hover:text-[#FBBF24] transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{t('certifications.preview')}</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Clean Grid of Courses & Certifications */}
        {filteredRegular.length > 0 && (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredRegular.map((cert) => (
                <motion.div
                  layout
                  key={cert.title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl bg-[#0D0F15]/75 border border-white/[0.07] hover:border-white/[0.16] transition-colors overflow-hidden flex flex-col"
                >
                  <div
                    onClick={() => setPreviewCert(cert)}
                    className="relative aspect-[16/10] overflow-hidden bg-[#0A0B10] cursor-pointer group/cert"
                  >
                    <img
                      src={cert.imagePreview}
                      alt={cert.title}
                      className="w-full h-full object-cover opacity-85 group-hover/cert:opacity-100 group-hover/cert:scale-[1.03] transition-all duration-500"
                    />
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <p className="font-mono text-[11px] text-[#7D8496]">
                        {cert.issuer} · {cert.year}
                      </p>
                      <h3 className="font-display font-semibold text-base text-[#F4F4F2] mt-1 leading-snug">
                        {cert.title}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-xs font-mono">
                      <button
                        type="button"
                        onClick={() => setPreviewCert(cert)}
                        className="inline-flex items-center gap-1.5 text-[#9CA3B4] hover:text-[#F4F4F2] transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{t('certifications.preview')}</span>
                      </button>
                      <a
                        href={cert.file}
                        download={cert.title}
                        className="inline-flex items-center gap-1 text-[#B8FF3C] hover:underline underline-offset-4"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{t('certifications.download')}</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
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
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-[#0D0F14] border border-white/10"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.08]">
                <p className="font-display font-semibold text-sm text-[#F4F4F2] truncate pr-4">
                  {previewCert.title}
                </p>
                <div className="flex items-center gap-3 shrink-0">
                  <a
                    href={previewCert.file}
                    download={previewCert.title}
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#B8FF3C] hover:underline"
                  >
                    <Download className="w-3.5 h-3.5" />
                    PDF
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewCert(null)}
                    className="p-1.5 rounded-full text-[#8F95A5] hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="p-4 bg-[#07080B]">
                <img
                  src={previewCert.imagePreview}
                  alt={previewCert.title}
                  className="w-full max-h-[76vh] object-contain rounded-lg bg-white/95"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};
