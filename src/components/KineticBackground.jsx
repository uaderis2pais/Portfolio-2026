import { useEffect, useRef } from 'react';

export const KineticBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animId;

    const pointer = { x: width * 0.65, y: height * 0.35, tx: width * 0.65, ty: height * 0.35 };

    const orbs = [
      { x: 0.2, y: 0.22, r: 440, vx: 0.00018, vy: 0.00012, color: 'rgba(184, 255, 60, 0.07)' },
      { x: 0.82, y: 0.28, r: 520, vx: -0.00015, vy: 0.00016, color: 'rgba(56, 189, 248, 0.075)' },
      { x: 0.52, y: 0.82, r: 480, vx: 0.00012, vy: -0.00014, color: 'rgba(167, 139, 250, 0.065)' },
    ];

    const nodes = Array.from({ length: 34 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      size: Math.random() * 1.4 + 0.7,
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMove = (e) => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });

    let t = 0;

    const render = () => {
      t += 1;
      ctx.clearRect(0, 0, width, height);

      // Smooth pointer inertia
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      // Ambient fluid aurora glows
      orbs.forEach((orb, idx) => {
        const cx = (orb.x + Math.sin(t * orb.vx * 20 + idx * 2.1) * 0.1) * width;
        const cy = (orb.y + Math.cos(t * orb.vy * 20 + idx * 1.7) * 0.1) * height;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, orb.r);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(1, 'rgba(7, 8, 11, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      });

      // Cursor reactive soft halo
      const cursorGrad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 320);
      cursorGrad.addColorStop(0, 'rgba(184, 255, 60, 0.055)');
      cursorGrad.addColorStop(0.45, 'rgba(56, 189, 248, 0.025)');
      cursorGrad.addColorStop(1, 'rgba(7, 8, 11, 0)');
      ctx.fillStyle = cursorGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle architectural constellation
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }

        const dxP = pointer.x - n.x;
        const dyP = pointer.y - n.y;
        const distP = Math.hypot(dxP, dyP);

        if (distP < 180) {
          const alpha = (1 - distP / 180) * 0.22;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(184, 255, 60, ${alpha})`;
          ctx.lineWidth = 0.7;
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < 135) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - d / 135) * 0.05})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.size, 0, Math.PI * 2);
        ctx.fillStyle = distP < 180 ? 'rgba(184, 255, 60, 0.7)' : 'rgba(244, 244, 242, 0.22)';
        ctx.fill();
      }

      if (!prefersReduced) {
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full opacity-95" />
      <div className="absolute inset-0 bg-architect-grid opacity-35 [mask-image:radial-gradient(ellipse_at_50%_20%,black_25%,transparent_80%)]" />
    </div>
  );
};
