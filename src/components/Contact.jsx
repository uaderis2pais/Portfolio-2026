import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profileInfo } from '../data/portfolioData';
import { soundEngine } from '../lib/soundEngine';

export const Contact = () => {
  const { language, t } = useLanguage();
  const [status, setStatus] = useState('IDLE');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profileInfo.email);
      soundEngine.playSuccess();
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
        soundEngine.playSuccess();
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
    <section id="contact" className="relative py-6 md:py-10">
      <div className="max-w-5xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Casual Direct Pitch & Links */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-[-0.03em] text-[#F4F4F2]">
                {t('contact.title')}
              </h2>
              <p className="text-sm sm:text-base text-[#9CA3B4] mt-4 leading-relaxed">
                {t('contact.subtitle')}
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/[0.08] text-sm">
              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center gap-2.5 text-[#F4F4F2] hover:text-[#B8FF3C] transition-colors cursor-pointer"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-[#B8FF3C]" />
                ) : (
                  <Copy className="w-4 h-4 text-[#7D8496]" />
                )}
                <span>{copied ? t('contact.copied') : profileInfo.email}</span>
              </button>

              <a
                href={profileInfo.phoneHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#9CA3B4] hover:text-[#F4F4F2] transition-colors w-fit"
              >
                <span>WhatsApp · {profileInfo.phone}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <div className="flex items-center gap-5 pt-2 text-xs font-mono text-[#7D8496]">
                <a
                  href={profileInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F4F4F2] transition-colors"
                >
                  GitHub ↗
                </a>
                <a
                  href={profileInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F4F4F2] transition-colors"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={profileInfo.cvUrl}
                  download="CV_Facundo_Bautista_Pais_2026.pdf"
                  className="text-[#B8FF3C] hover:underline underline-offset-4"
                >
                  CV ↓
                </a>
              </div>
            </div>
          </div>

          {/* Right: Clean Minimal Form */}
          <div className="lg:col-span-7">
            {status === 'SUCCESS' ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl bg-[#0D0F15] border border-[#B8FF3C]/30 p-8 text-center space-y-3"
              >
                <CheckCircle2 className="w-9 h-9 text-[#B8FF3C] mx-auto" />
                <h3 className="font-display font-bold text-xl text-[#F4F4F2]">
                  {t('contact.successTitle')}
                </h3>
                <p className="text-sm text-[#9CA3B4]">{t('contact.successBody')}</p>
                <button
                  type="button"
                  onClick={() => setStatus('IDLE')}
                  className="mt-2 text-xs font-mono text-[#B8FF3C] hover:underline cursor-pointer"
                >
                  {language === 'es' ? 'Enviar otro mensaje' : 'Send another message'}
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder={t('contact.namePlaceholder')}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-[#F4F4F2] placeholder:text-[#666C7E] focus:outline-none focus:border-[#B8FF3C]/50 transition-colors"
                  />
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder={t('contact.emailPlaceholder')}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-[#F4F4F2] placeholder:text-[#666C7E] focus:outline-none focus:border-[#B8FF3C]/50 transition-colors"
                  />
                </div>

                <textarea
                  name="message"
                  rows={5}
                  required
                  placeholder={t('contact.messagePlaceholder')}
                  className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-[#F4F4F2] placeholder:text-[#666C7E] focus:outline-none focus:border-[#B8FF3C]/50 transition-colors resize-none"
                />

                <div className="flex items-center justify-between gap-4 pt-1">
                  <span className="font-mono text-[11px] text-[#666D7E]">
                    {profileInfo.location[language]}
                  </span>
                  <button
                    type="submit"
                    disabled={status === 'SENDING'}
                    className="px-6 py-3 rounded-full bg-[#B8FF3C] text-[#07080B] font-bold text-xs tracking-wide hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer"
                  >
                    {status === 'SENDING' ? t('contact.sending') : t('contact.send')}
                  </button>
                </div>

                {status === 'ERROR' && (
                  <p className="text-xs text-rose-400">{t('contact.errorBody')}</p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
