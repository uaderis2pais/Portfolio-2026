import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [data-cursor="pointer"], .cursor-pointer';
const TEXT_INPUT_SELECTOR = 'input, textarea, [contenteditable="true"]';

export const MinimalCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState('default'); // 'default' | 'pointer' | 'text'
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Outer hairline ring trails smoothly with spring physics
  const ringX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.35 });
  const ringY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      if (target instanceof Element) {
        if (target.closest(TEXT_INPUT_SELECTOR)) {
          setMode('text');
        } else if (target.closest(INTERACTIVE_SELECTOR)) {
          setMode('pointer');
        } else {
          setMode('default');
        }
      }
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const isPointer = mode === 'pointer';
  const isText = mode === 'text';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[120] overflow-hidden"
    >
      {/* Trailing Hairline Ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? (isText ? 0.25 : 1) : 0,
          width: isPointer ? 42 : isText ? 18 : 26,
          height: isPointer ? 42 : isText ? 18 : 26,
          scale: pressed ? 0.8 : 1,
          borderColor: isPointer
            ? 'rgba(184, 255, 60, 0.85)'
            : 'rgba(244, 244, 242, 0.32)',
          backgroundColor: isPointer
            ? 'rgba(184, 255, 60, 0.08)'
            : 'rgba(244, 244, 242, 0)',
        }}
        transition={{
          width: { type: 'spring', stiffness: 360, damping: 26 },
          height: { type: 'spring', stiffness: 360, damping: 26 },
          scale: { type: 'spring', stiffness: 500, damping: 24 },
          opacity: { duration: 0.16 },
          borderColor: { duration: 0.18 },
          backgroundColor: { duration: 0.18 },
        }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border will-change-transform"
      />

      {/* Instant Center Precision Dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{
          opacity: visible ? 1 : 0,
          width: isText ? 2 : isPointer ? 5 : 6,
          height: isText ? 18 : isPointer ? 5 : 6,
          borderRadius: isText ? 2 : 9999,
          scale: pressed ? 1.45 : 1,
          backgroundColor: isPointer || isText ? '#B8FF3C' : '#F4F4F2',
        }}
        transition={{
          scale: { type: 'spring', stiffness: 500, damping: 22 },
          opacity: { duration: 0.12 },
          backgroundColor: { duration: 0.15 },
        }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform shadow-[0_0_10px_rgba(184,255,60,0.45)]"
      />
    </div>
  );
};
