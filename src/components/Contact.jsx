import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Check,
  Copy,
  Github,
  Linkedin,
  Download,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profileInfo } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

export const Contact = () => {
  const { language, t } = useLanguage();
  const [status, setStatus] = useState('IDLE');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profileInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.open(`mailto:${profileInfo.email}`, '_self');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('SENDING');
    const form = e.target;
    const data = new FormData(form);

    try {
      const response = await fetch(profileInfo.formspreeEndpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        setStatus('SUCCESS');
        form.reset();
      } else {
        setStatus('ERROR');
      }
    } catch {
      setStatus('ERROR');
    }
  };

  return (
    <footer id="contact" className="relative pt-24 md:pt-32 pb-12 overflow-hidden">
      {/* Ambient bottom glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl h-72 bg-[#B8FF3C]/[0.07] blur-[140px] rounded-full" />

      <div className="max-w-7xl mx-auto px-5 md:px-8 relative z-10">
        <SpotlightCard className="p-6 sm:p-10 md:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Editorial CTA */}
            <div className="lg:col-span-6 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#B8FF3C]">
                {t('contact.eyebrow')}
              </p>

              <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl leading-[1.02] tracking-[-0.03em] text-[#F4F4F2]">
                {t('contact.title')}{' '}
                <span className="font-serif italic font-normal text-[#B8FF3C] block sm:inline">
                  {t('contact.titleItalic')}
                </span>
              </h2>

              <p className="text-sm md:text-base text-[#9CA3B4] max-w-md leading-relaxed">
                {t('contact.subtitle')}
              </p>

              {/* Quick Copy Email CTA */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#B8FF3C] text-[#07080B] font-bold text-xs tracking-wide hover:shadow-[0_0_30px_rgba(184,255,60,0.35)] transition-all cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? t('contact.copied') : profileInfo.email}</span>
                </button>

                <a
                  href={profileInfo.cvUrl}
                  download="CV_Facundo_Bautista_Pais_2026.pdf"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/[0.05] border border-white/[0.12] text-xs font-semibold text-[#F4F4F2] hover:border-[#B8FF3C]/50 hover:text-[#B8FF3C] transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>{t('nav.cv')}</span>
                </a>
              </div>

              {/* Direct Contact Channels */}
              <div className="space-y-3 pt-4 border-t border-white/[0.08]">
                <a
                  href={`mailto:${profileInfo.email}`}
                  className="flex items-center gap-3 text-sm text-[#C7CCD8] hover:text-[#B8FF3C] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#B8FF3C]" />
                  <span>{profileInfo.email}</span>
                </a>
                <a
                  href={profileInfo.phoneHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-[#C7CCD8] hover:text-[#B8FF3C] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>{profileInfo.phone}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
                <div className="flex items-center gap-3 text-sm text-[#8F95A5]">
                  <MapPin className="w-4 h-4 text-[#A78BFA]" />
                  <span>{profileInfo.location[language]}</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Form */}
            <div className="lg:col-span-6">
              {status === 'SUCCESS' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-3xl bg-[#B8FF3C]/10 border border-[#B8FF3C]/30 p-8 sm:p-10 text-center space-y-3"
                >
                  <CheckCircle2 className="w-12 h-12 text-[#B8FF3C] mx-auto" />
                  <h3 className="font-display font-bold text-2xl text-[#F4F4F2]">
                    {t('contact.successTitle')}
                  </h3>
                  <p className="text-sm text-[#C7CCD8]">{t('contact.successBody')}</p>
                  <button
                    type="button"
                    onClick={() => setStatus('IDLE')}
                    className="mt-4 px-5 py-2 rounded-full bg-white/10 text-xs font-mono text-white hover:bg-white/20 cursor-pointer"
                  >
                    {language === 'es' ? 'Enviar otro mensaje' : 'Send another message'}
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-3xl bg-[#090B10] border border-white/[0.08] p-6 sm:p-8 space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8F95A5]">
                        {language === 'es' ? 'Nombre' : 'Name'}
                      </label>
                      <input
                        name="name"
                        type="text"
                        required
                        placeholder={t('contact.namePlaceholder')}
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-sm text-[#F4F4F2] placeholder:text-[#666C7E] focus:outline-none focus:border-[#B8FF3C]/60 transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8F95A5]">
                        Email
                      </label>
                      <input
                        name="email"
                        type="email"
                        required
                        placeholder={t('contact.emailPlaceholder')}
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-sm text-[#F4F4F2] placeholder:text-[#666C7E] focus:outline-none focus:border-[#B8FF3C]/60 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8F95A5]">
                      {language === 'es' ? 'Mensaje' : 'Message'}
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      required
                      placeholder={t('contact.messagePlaceholder')}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-sm text-[#F4F4F2] placeholder:text-[#666C7E] focus:outline-none focus:border-[#B8FF3C]/60 transition-colors resize-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={status === 'SENDING'}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3.5 px-6 rounded-xl bg-[#F4F4F2] text-[#07080B] font-bold text-sm hover:bg-[#B8FF3C] transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                  >
                    <span>
                      {status === 'SENDING' ? t('contact.sending') : t('contact.send')}
                    </span>
                    <Send className="w-4 h-4" />
                  </motion.button>

                  {status === 'ERROR' && (
                    <p className="text-xs text-rose-400 text-center">{t('contact.errorBody')}</p>
                  )}
                </form>
              )}
            </div>
          </div>
        </SpotlightCard>

        {/* Bottom Copyright & Socials Bar */}
        <div className="mt-10 pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#8F95A5]">
          <p>{t('contact.footerNote')}</p>

          <div className="flex items-center gap-4">
            <a
              href={profileInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#B8FF3C] transition-colors"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
            <a
              href={profileInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
