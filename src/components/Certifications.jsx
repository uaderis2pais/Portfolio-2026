import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Download, Eye, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { certificationsData } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

export const Certifications = () => {
  const { language, t } = useLanguage();
  const certs = certificationsData[language];
  const [previewCert, setPreviewCert] = useState(null);

  return (
    <section id="certifications" className="relative py-24 md:py-32">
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
              {t('certifications.eyebrow')}
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-[-0.03em] text-[#F4F4F2]">
              {t('certifications.title')}{' '}
              <span className="font-serif italic font-normal text-[#B8FF3C]">
                {t('certifications.titleItalic')}
              </span>
            </h2>
          </div>
          <p className="text-sm md:text-base text-[#8F95A5] max-w-md leading-relaxed">
            {t('certifications.subtitle')}
          </p>
        </motion.div>

        {/* 3D Tilt Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <SpotlightCard tilt className="h-full flex flex-col overflow-hidden">
                {/* Preview Thumbnail */}
                <div
                  onClick={() => setPreviewCert(cert)}
                  className="relative aspect-[16/10] overflow-hidden bg-[#0A0B10] cursor-pointer group/cert"
                >
                  <img
                    src={cert.imagePreview}
                    alt={cert.title}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-80 group-hover/cert:opacity-100 group-hover/cert:scale-105 transition-all duration-700"
                  />
                  {/* Diagonal sheen sweep */}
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

                {/* Details */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#8F95A5] mb-1.5">
                      <Award className="w-3.5 h-3.5 text-[#B8FF3C]" />
                      <span>{cert.issuer}</span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#F4F4F2] leading-snug">
                      {cert.title}
                    </h3>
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
        </div>
      </div>

      {/* Certificate Lightbox */}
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
    </section>
  );
};
