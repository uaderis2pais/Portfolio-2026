import { useState } from 'react';
import { motion } from 'framer-motion';
import { Percent, CreditCard, ShieldCheck, Sofa, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ITEMS = [
  {
    id: 'sommier',
    nameEs: 'Sommier Queen Resortes',
    nameEn: 'Queen Spring Mattress Set',
    listPrice: 680000,
    tag: '2 Plazas',
  },
  {
    id: 'sillon',
    nameEs: 'Sillón Esquinero Lino',
    nameEn: 'Linen Corner Sofa',
    listPrice: 920000,
    tag: 'Fábrica',
  },
  {
    id: 'mesa',
    nameEs: 'Mesa Comedor Paraíso',
    nameEn: 'Solid Wood Dining Table',
    listPrice: 540000,
    tag: 'A medida',
  },
];

function formatARS(val) {
  return `$${Math.round(val).toLocaleString('es-AR')}`;
}

export const PerezMueblesPreview = () => {
  const { language } = useLanguage();
  const [mode, setMode] = useState('cash'); // 'cash' | 'installments'

  return (
    <div className="w-full rounded-2xl bg-[#181513] border border-[#D9B382]/25 overflow-hidden select-none">
      {/* Top Browser / Store Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-white/[0.08] bg-[#221E1B]">
        <div className="flex items-center gap-2">
          <Sofa className="w-3.5 h-3.5 text-[#D9B382]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5EFE6]">
            perezmueblesycolchones.com.ar
          </span>
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#B8FF3C]">
          <ShieldCheck className="w-3 h-3" />
          Neon DB · CSP
        </span>
      </div>

      {/* Interactive Pricing Mode Switch */}
      <div className="p-4 sm:p-5 space-y-4 bg-[radial-gradient(circle_at_85%_15%,rgba(217,179,130,0.12),transparent_60%)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-display font-bold text-base text-[#F5EFE6]">
              Pérez Muebles &amp; Colchones
            </p>
            <p className="inline-flex items-center gap-1 text-[11px] text-[#B9AFA4]">
              <MapPin className="w-3 h-3 text-[#D9B382]" />
              Concepción del Uruguay · AR-E
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-full bg-black/40 border border-white/10">
            <button
              type="button"
              onClick={() => setMode('cash')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-[10px] transition-all cursor-pointer ${
                mode === 'cash'
                  ? 'bg-[#D9B382] text-[#181513] font-bold'
                  : 'text-[#B9AFA4] hover:text-white'
              }`}
            >
              <Percent className="w-3 h-3" />
              -20% {language === 'es' ? 'Efectivo' : 'Cash'}
            </button>
            <button
              type="button"
              onClick={() => setMode('installments')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-[10px] transition-all cursor-pointer ${
                mode === 'installments'
                  ? 'bg-[#D9B382] text-[#181513] font-bold'
                  : 'text-[#B9AFA4] hover:text-white'
              }`}
            >
              <CreditCard className="w-3 h-3" />
              6 {language === 'es' ? 'Cuotas' : 'x 0%'}
            </button>
          </div>
        </div>

        {/* Dynamic Catalog Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {ITEMS.map((item) => {
            const cashPrice = item.listPrice * 0.8;
            const monthly = item.listPrice / 6;
            return (
              <motion.div
                key={item.id}
                layout
                className="p-3 rounded-xl bg-[#241F1C]/90 border border-[#D9B382]/15 flex flex-col justify-between gap-2.5"
              >
                <div>
                  <span className="inline-block px-2 py-0.5 rounded bg-[#D9B382]/15 text-[#D9B382] font-mono text-[9px] uppercase mb-1.5">
                    {item.tag}
                  </span>
                  <p className="text-xs font-semibold text-[#F5EFE6] leading-snug">
                    {language === 'es' ? item.nameEs : item.nameEn}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/[0.06]">
                  {mode === 'cash' ? (
                    <>
                      <p className="font-mono text-[10px] text-[#8F857B] line-through">
                        {formatARS(item.listPrice)}
                      </p>
                      <motion.p
                        key={`cash-${item.id}`}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-display font-bold text-sm text-[#B8FF3C]"
                      >
                        {formatARS(cashPrice)}
                      </motion.p>
                    </>
                  ) : (
                    <>
                      <p className="font-mono text-[10px] text-[#D9B382]">
                        6x {language === 'es' ? 'sin interés' : 'interest-free'}
                      </p>
                      <motion.p
                        key={`inst-${item.id}`}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-display font-bold text-sm text-[#F5EFE6]"
                      >
                        {formatARS(monthly)}/mes
                      </motion.p>
                    </>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom Hint */}
      <div className="px-4 py-2.5 border-t border-white/[0.07] bg-[#141110] flex items-center justify-between font-mono text-[10px] text-[#A89E93]">
        <span>{language === 'es' ? 'Motor de precios en vivo' : 'Live pricing preview'}</span>
        <span className="text-[#D9B382]">WhatsApp Checkout</span>
      </div>
    </div>
  );
};
