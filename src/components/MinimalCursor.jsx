import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], [data-cursor="pointer"]';
const TEXT_INPUT_SELECTOR = 'input, textarea, [contenteditable="true"]';

// Bespoke Magnetic Corner-Bracket Reticle + Velocity Trail Cursor
// - Free state: rotating precision crosshair + 4 minimal brackets + live kinetic ink ribbon
// - Hovering any button/link: the 4 brackets morph & snap cleanly around the element's bounds
// - Click: crisp diamond shockwave ripple on canvas + bracket snap
export const MinimalCursor = () => {
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState('default'); // 'default' | 'snap' | 'text'
  const [pressed, setPressed] = useState(false);

  const canvasRef = useRef(null);
  const trailRef = useRef([]);
  const ripplesRef = useRef([]);
  const snappedElRef = useRef(null);

  // Instant crosshair coords
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Smooth spring reticle frame (position, width, height, rotation)
  const springCfg = { stiffness: 420, damping: 30, mass: 0.35 };
  const frameX = useSpring(-100, springCfg);
  const frameY = useSpring(-100, springCfg);
  const frameW = useSpring(22, springCfg);
  const frameH = useSpring(22, springCfg);
  const frameRot = useSpring(45, { stiffness: 260, damping: 24 });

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
      snappedElRef.current = null;
    };

    if (window.matchMedia('(any-pointer: fine)').matches) {
      enableCustom();
    }

    const updateFrameForElement = (el, clientX, clientY) => {
      const rect = el.getBoundingClientRect();
      // Only morph-snap to reasonably sized controls (not huge full-page wrappers)
      if (rect.width > 0 && rect.height > 0 && rect.width <= 680 && rect.height <= 140) {
        const padX = Math.min(10, Math.max(6, rect.height * 0.14));
        const padY = Math.min(8, Math.max(5, rect.height * 0.14));
        // Subtle magnetic pull toward cursor inside the snapped bounds
        const pullX = ((clientX - (rect.left + rect.width / 2)) / rect.width) * 5;
        const pullY = ((clientY - (rect.top + rect.height / 2)) / rect.height) * 5;

        frameX.set(rect.left + rect.width / 2 + pullX);
        frameY.set(rect.top + rect.height / 2 + pullY);
        frameW.set(rect.width + padX * 2);
        frameH.set(rect.height + padY * 2);
        frameRot.set(0);
        return true;
      }
      return false;
    };

    let lastX = -100;
    let lastY = -100;

    const handleMove = (e) => {
      if (e.pointerType === 'touch') {
        disableCustom();
        return;
      }

      if (!document.documentElement.classList.contains('has-custom-cursor')) {
        enableCustom();
      }

      const x = e.clientX;
      const y = e.clientY;
      const vx = x - lastX;
      const vy = y - lastY;
      lastX = x;
      lastY = y;

      rawX.set(x);
      rawY.set(y);
      setVisible(true);

      // Push point to velocity trail
      if (Math.hypot(vx, vy) > 1.5) {
        trailRef.current.push({ x, y, life: 1 });
        if (trailRef.current.length > 18) {
          trailRef.current.shift();
        }
      }

      const target = e.target;
      if (target instanceof Element) {
        const textEl = target.closest(TEXT_INPUT_SELECTOR);
        if (textEl) {
          snappedElRef.current = null;
          setMode('text');
          frameX.set(x);
          frameY.set(y);
          frameW.set(10);
          frameH.set(22);
          frameRot.set(0);
          return;
        }

        const interactive = target.closest(INTERACTIVE_SELECTOR);
        if (interactive && updateFrameForElement(interactive, x, y)) {
          snappedElRef.current = interactive;
          setMode('snap');
          return;
        }
      }

      snappedElRef.current = null;
      setMode('default');
      frameX.set(x);
      frameY.set(y);
      frameW.set(22);
      frameH.set(22);
      // Slight dynamic tilt in diamond orientation while moving
      const speed = Math.min(35, Math.hypot(vx, vy));
      frameRot.set(45 + Math.sign(vx || 1) * speed * 0.45);
    };

    const handleScroll = () => {
      if (snappedElRef.current) {
        const rect = snappedElRef.current.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          frameX.set(rect.left + rect.width / 2);
          frameY.set(rect.top + rect.height / 2);
        }
      }
    };

    const handleDown = (e) => {
      if (e.pointerType === 'touch') return;
      setPressed(true);
      ripplesRef.current.push({
        x: e.clientX,
        y: e.clientY,
        size: 6,
        alpha: 0.9,
      });
    };

    const handleUp = () => setPressed(false);
    const handleLeave = () => {
      setVisible(false);
      snappedElRef.current = null;
    };
    const handleEnter = () => setVisible(true);

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [rawX, rawY, frameX, frameY, frameW, frameH, frameRot]);

  // Lightweight 60fps Canvas for kinetic ink trail & geometric click pulse
  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const sync = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    sync();
    window.addEventListener('resize', sync, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Tapered kinetic ribbon trail
      const trail = trailRef.current;
      if (trail.length > 1) {
        for (let i = 1; i < trail.length; i++) {
          const p0 = trail[i - 1];
          const p1 = trail[i];
          const ratio = i / trail.length;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(184, 255, 60, ${ratio * p1.life * 0.34})`;
          ctx.lineWidth = ratio * 2.2;
          ctx.lineCap = 'round';
          ctx.stroke();
        }
      }

      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= 0.085;
        if (trail[i].life <= 0) trail.splice(i, 1);
      }

      // Geometric diamond click shockwave
      const ripples = ripplesRef.current;
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.size += 2.6;
        r.alpha -= 0.065;

        if (r.alpha <= 0) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(r.x, r.y);
        ctx.rotate(Math.PI / 4);
        ctx.strokeStyle = `rgba(184, 255, 60, ${r.alpha})`;
        ctx.lineWidth = 1.25;
        ctx.strokeRect(-r.size / 2, -r.size / 2, r.size, r.size);
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', sync);
    };
  }, [active]);

  if (!active) return null;

  const isSnap = mode === 'snap';
  const isText = mode === 'text';
  const bracketColor = isSnap ? '#B8FF3C' : 'rgba(244, 244, 242, 0.55)';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Kinetic Trail + Click Diamond Pulse Layer */}
      <canvas ref={canvasRef} className="fixed inset-0 w-full h-full" />

      {/* Morphing 4-Corner Bracket Reticle */}
      <motion.div
        style={{ x: frameX, y: frameY }}
        className="fixed top-0 left-0 will-change-transform"
      >
        <motion.div
          style={{
            width: frameW,
            height: frameH,
            rotate: frameRot,
            x: '-50%',
            y: '-50%',
          }}
          animate={{
            opacity: visible ? 1 : 0,
            scale: pressed ? 0.92 : 1,
          }}
          transition={{
            scale: { type: 'spring', stiffness: 520, damping: 24 },
            opacity: { duration: 0.14 },
          }}
          className="relative"
        >
          {/* Top-Left Bracket */}
          <span
            style={{ borderColor: bracketColor }}
            className="absolute top-0 left-0 w-2.5 h-2.5 border-t-[1.5px] border-l-[1.5px] rounded-tl-[2px] transition-colors duration-150"
          />
          {/* Top-Right Bracket */}
          <span
            style={{ borderColor: bracketColor }}
            className="absolute top-0 right-0 w-2.5 h-2.5 border-t-[1.5px] border-r-[1.5px] rounded-tr-[2px] transition-colors duration-150"
          />
          {/* Bottom-Left Bracket */}
          <span
            style={{ borderColor: bracketColor }}
            className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-[1.5px] border-l-[1.5px] rounded-bl-[2px] transition-colors duration-150"
          />
          {/* Bottom-Right Bracket */}
          <span
            style={{ borderColor: bracketColor }}
            className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-[1.5px] border-r-[1.5px] rounded-br-[2px] transition-colors duration-150"
          />
        </motion.div>
      </motion.div>

      {/* Instant Minimal Precision Crosshair / Caret */}
      <motion.div
        style={{ x: rawX, y: rawY }}
        className="fixed top-0 left-0 will-change-transform"
      >
        <motion.div
          animate={{
            opacity: visible ? 1 : 0,
            scale: pressed ? 0.7 : 1,
          }}
          transition={{
            scale: { type: 'spring', stiffness: 520, damping: 22 },
            opacity: { duration: 0.1 },
          }}
          style={{ x: '-50%', y: '-50%' }}
          className="relative flex items-center justify-center"
        >
          {isText ? (
            <span className="block w-[1.5px] h-4 bg-[#B8FF3C] shadow-[0_0_8px_rgba(184,255,60,0.8)]" />
          ) : (
            <div className="relative w-2.5 h-2.5 flex items-center justify-center">
              <span
                className={`absolute w-2.5 h-[1.5px] transition-colors duration-150 ${
                  isSnap ? 'bg-[#B8FF3C]' : 'bg-[#F4F4F2]'
                }`}
              />
              <span
                className={`absolute h-2.5 w-[1.5px] transition-colors duration-150 ${
                  isSnap ? 'bg-[#B8FF3C]' : 'bg-[#F4F4F2]'
                }`}
              />
            </div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
};
