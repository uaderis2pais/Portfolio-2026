import { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

export const SpotlightCard = ({
  children,
  className = '',
  spotlightColor = 'rgba(184, 255, 60, 0.14)',
  borderColor = 'rgba(184, 255, 60, 0.35)',
  tilt = false,
  ...props
}) => {
  const ref = useRef(null);
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 260, damping: 24 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);

    if (tilt) {
      const rx = ((y / rect.height) - 0.5) * -7;
      const ry = ((x / rect.width) - 0.5) * 7;
      rotateXRaw.set(rx);
      rotateYRaw.set(ry);
    }
  };

  const handleMouseLeave = () => {
    mouseX.set(-400);
    mouseY.set(-400);
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  const background = useMotionTemplate`radial-gradient(460px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;
  const borderMask = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, ${borderColor}, transparent 75%)`;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tilt ? { rotateX, rotateY, transformPerspective: 1000 } : undefined}
      className={`group relative rounded-3xl bg-[#0E1016]/85 border border-white/[0.08] overflow-hidden backdrop-blur-xl transition-colors duration-300 ${className}`}
      {...props}
    >
      {/* Dynamic spotlight fill */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
        style={{ background }}
      />
      {/* Dynamic illuminated edge highlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
        style={{
          padding: '1px',
          background: borderMask,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
};
