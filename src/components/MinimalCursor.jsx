import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [data-cursor="pointer"], .cursor-pointer';
const TEXT_INPUT_SELECTOR = 'input, textarea, [contenteditable="true"]';

export const MinimalCursor = () => {
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState('default'); // 'default' | 'pointer' | 'text'
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Outer hairline ring trails smoothly with spring physics
  const ringX = useSpring(mouseX, { stiffness: 460, damping: 34, mass: 0.35 });
  const ringY = useSpring(mouseY, { stiffness: 460, damping: 34, mass: 0.35 });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const enableCustom = () => {
      document.documentElement.classList.add('has-custom-cursor');
      setActive(true);
    };

    const disableCustom = () => {
      document.documentElement.classList.remove('has-custom-cursor');
      setActive(false);
      setVisible(false);
    };

    // Enable upfront if any fine pointer (mouse/trackpad) is available
    if (window.matchMedia('(any-pointer: fine)').matches) {
      enableCustom();
    }

    const handleMove = (e) => {
      if (e.pointerType === 'touch') {
        disableCustom();
        return;
      }

      if (!document.documentElement.classList.contains('has-custom-cursor')) {
        enableCustom();
      }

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

    const handleDown = (e) => {
      if (e.pointerType !== 'touch') setPressed(true);
    };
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

  if (!active) return null;

  const isPointer = mode === 'pointer';
  const isText = mode === 'text';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Trailing Hairline Ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="fixed top-0 left-0 will-change-transform"
      >
        <motion.div
          animate={{
            opacity: visible ? (isText ? 0.28 : 1) : 0,
            width: isPointer ? 42 : isText ? 18 : 28,
            height: isPointer ? 42 : isText ? 18 : 28,
            scale: pressed ? 0.8 : 1,
            borderColor: isPointer
              ? 'rgba(184, 255, 60, 0.9)'
              : 'rgba(244, 244, 242, 0.42)',
            backgroundColor: isPointer
              ? 'rgba(184, 255, 60, 0.1)'
              : 'rgba(244, 244, 242, 0)',
          }}
          transition={{
            width: { type: 'spring', stiffness: 360, damping: 26 },
            height: { type: 'spring', stiffness: 360, damping: 26 },
            scale: { type: 'spring', stiffness: 500, damping: 24 },
            opacity: { duration: 0.15 },
            borderColor: { duration: 0.16 },
            backgroundColor: { duration: 0.16 },
          }}
          style={{ x: '-50%', y: '-50%' }}
          className="rounded-full border"
        />
      </motion.div>

      {/* Instant Center Precision Dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        className="fixed top-0 left-0 will-change-transform"
      >
        <motion.div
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
            opacity: { duration: 0.1 },
            backgroundColor: { duration: 0.14 },
          }}
          style={{ x: '-50%', y: '-50%' }}
          className="shadow-[0_0_12px_rgba(184,255,60,0.55)]"
        />
      </motion.div>
    </div>
  );
};
