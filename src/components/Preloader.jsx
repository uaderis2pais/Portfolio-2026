import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Preloader = ({ onDone }) => {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 820;

    let rafId;
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          setVisible(false);
          onDone?.();
        }, 160);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] bg-[#07080B] flex flex-col justify-between p-6 md:p-12 border-b border-white/10"
        >
          <div className="flex items-center justify-between text-xs font-mono tracking-[0.22em] uppercase text-[#8F95A5]">
            <span className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#B8FF3C] animate-pulse" />
              FACUNDO BAUTISTA PAIS
            </span>
            <span>PORTFOLIO // 2026</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#8F95A5] mb-3">
                Systems Analyst · Full Stack Engineer
              </p>
              <div className="w-56 md:w-72 h-[2px] bg-white/10 overflow-hidden rounded-full">
                <motion.div
                  className="h-full bg-[#B8FF3C]"
                  style={{ width: `${count}%` }}
                />
              </div>
            </div>

            <div className="font-display font-bold text-7xl md:text-9xl tracking-tighter leading-none tabular-nums text-[#F4F4F2]">
              {String(count).padStart(2, '0')}
              <span className="text-[#B8FF3C] text-4xl md:text-6xl">%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
