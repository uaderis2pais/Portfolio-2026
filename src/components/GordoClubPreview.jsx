import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, IceCreamBowl, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const GordoClubPreview = () => {
  const { language } = useLanguage();
  const [brand, setBrand] = useState('club'); // 'club' | 'tailandia'

  const isClub = brand === 'club';

  return (
    <div className="w-full rounded-2xl bg-[#0D1017] border border-white/[0.1] overflow-hidden select-none">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08] bg-[#10131D]">
        <div className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full transition-colors duration-300"
            style={{ backgroundColor: isClub ? '#FFC72C' : '#D81F8C' }}
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F4F4F2]">
            gordoclub-brown.vercel.app
          </span>
        </div>
        <span className="font-mono text-[10px] text-[#8F95A5]">DUAL BRAND UI</span>
      </div>

      {/* Interactive Split-Brand Stage */}
      <div
        className="relative p-5 transition-colors duration-500 overflow-hidden"
        style={{
          background: isClub
            ? 'linear-gradient(135deg, #1E4D99 0%, #2F7BE0 52%, #1D2B5C 100%)'
            : 'linear-gradient(135deg, #6B2FB3 0%, #D81F8C 55%, #24103B 100%)',
        }}
      >
        {/* Brand Switcher */}
        <div className="flex items-center gap-1.5 p-1 rounded-full bg-black/30 backdrop-blur-md border border-white/15 w-fit mb-5">
          <button
            type="button"
            onClick={() => setBrand('club')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
              isClub ? 'bg-[#FFC72C] text-[#1D2B5C]' : 'text-white/80 hover:text-white'
            }`}
          >
            <Cookie className="w-3.5 h-3.5" />
            GORDO Club
          </button>
          <button
            type="button"
            onClick={() => setBrand('tailandia')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
              !isClub ? 'bg-[#A7C94A] text-[#1D1030]' : 'text-white/80 hover:text-white'
            }`}
          >
            <IceCreamBowl className="w-3.5 h-3.5" />
            GORDO Tailandia
          </button>
        </div>

        {/* Dynamic Brand Showcase */}
        <AnimatePresence mode="wait">
          {isClub ? (
            <motion.div
              key="club"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.3 }}
              className="space-y-3"
            >
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F4E4C1] text-[#2A1810] font-mono text-[10px] font-bold uppercase tracking-wider">
                {language === 'es' ? 'Alfajores Artesanales' : 'Artisanal Alfajores'}
              </span>
              <h4 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F4E4C1] leading-tight tracking-tight">
                {language === 'es' ? 'Alfajores artesanales sin culpa.' : 'Guilt-free artisanal alfajores.'}
              </h4>
              <div className="flex flex-wrap gap-2 pt-1">
                {['01 Elegí tu caja', '02 Combiná sabores', '03 Retirá o pedí'].map((step) => (
                  <span
                    key={step}
                    className="px-2.5 py-1 rounded-lg bg-black/25 border border-white/15 font-mono text-[10px] text-[#F4E4C1]"
                  >
                    {step}
                  </span>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="tailandia"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.3 }}
              className="space-y-3"
            >
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#A7C94A] text-[#1A102B] font-mono text-[10px] font-bold uppercase tracking-wider">
                {language === 'es' ? 'Helados en Rollo · Al Momento' : 'Made-to-Order Rolled Ice Cream'}
              </span>
              <h4 className="font-display font-extrabold text-2xl sm:text-3xl text-[#FBF6EC] leading-tight tracking-tight">
                {language === 'es' ? 'Helados en rollo hechos en plancha fría.' : 'Cold-plate rolled ice cream on the spot.'}
              </h4>
              <div className="flex flex-wrap gap-2 pt-1">
                {['01 Base fresca', '02 Toppings a elección', '03 Listo al instante'].map((step) => (
                  <span
                    key={step}
                    className="px-2.5 py-1 rounded-lg bg-black/25 border border-white/15 font-mono text-[10px] text-[#FBF6EC]"
                  >
                    {step}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="px-4 py-2.5 border-t border-white/[0.07] bg-[#0B0D14] flex items-center justify-between font-mono text-[10px] text-[#8F95A5]">
        <span className="inline-flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-[#FFC72C]" />
          {language === 'es' ? 'Alterná entre las dos marcas' : 'Switch between both brands'}
        </span>
        <span>Concepción del Uruguay</span>
      </div>
    </div>
  );
};
