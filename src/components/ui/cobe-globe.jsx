import { useEffect, useRef, useCallback, useState } from "react";

// Compact 256x128 equirectangular world land-mask PNG (offline, 1KB)
const WORLD_MAP_DATA_URI =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAACAAQAAAADMzoqnAAAECklEQVR42u3VsW4jRRzH8d94gzfF4Q0VQaC4vBLTRTp0mze4ggfAPAE5XQEFsGNAVIjwBrmW7h7gJE+giKjyABTZE4g06LKJETdRJvtD65kdz6yduKABiW+TVfzRf2bXYxtcE/59YJCz6YdbgQF6ACSRrwYKYImmh5PbwOewlV3wlQNbAN6SEExjUOO+BU0aCSnxReHABUlK4YFQeJeUT3da8IIkZ6NGoSnFY5KsMoVzMKfECUnqxgPYRArarmUCndHwzIEaQEpg5xVdBXROl8mpAQx5dUgPiHoYAAkg5w3JABR06byGAVgcRGAz5bznj6phBQNRFwyqgdxebH6gshJAesWoFhgYpApAFoG8BIZ/fEhSox5jDjQXmV0Ar5XJfAIrALi3URVs09gHIL4XJCkLC5LH9JWiArABFCSrQjdgkBzRJ0WJeUOSNyQAfJJwUSWUBRlJQ8oGHATACGlBynnzy2kEYLNjrxouigD8BZcgOeVPqh12RtufaCN5wCPVDpvQ9lsIrqndsJtDcWqBCpf4hWN7OdWHBw58FwIaNOU/n1TpMW2DFaD48cmr4185T8NHkpUFX749pQPVdgRKC/DGoQPVeAEKv+WHvY8OOWNTPRp5kHuwSf8wzXtVBKR7YwEH9H3lQUaypUfSATOALyVNu5vZJW31Bnx98nkLfDUWJaz6ixvm+RIQRdl3kmRxxiaDoGnZW4CpPfkaQadlcPim1xOSvETQo7Lv75enVAXJ3xGUlony4KQBBWUM1NiDc6qhyS8RgQs18OCMMtPDaAUIyg0PZkRWDqs+wnKJBTDI1Js6BolegOsKmUxNDBAAKqQyMQmidhegBlLZ+wwKYdv5M/8x1khkb1cgKqP2H+MKyV5vS+whrE8DQDgAlUAoRBX056EElJCjJVACeJBZgNfVp+iCCm4RBWCgKsRxASSA9KgDhDtCiTuMyfHsKXzhC6wNAIjjWb8LKAOA2ctk3FmCOlgKFy8f1N0JJtgsxinYnVAHt4t3gPzZXSCTyCWCQmBT91QE3B5yarSN40dNHYPka4TlDhTUI8zLvl0JSL3vZn6DsCFZOeB2yROEpR68sECQQA++xIGCR2X7DwlEoLRgUrZrqlUg50S1uy43YqDcN6UFBVkhAjWiCV2Q0jgQPdplMKxvBXodcOfAwJYvgdL+1etA1YJJfBcZlQV7sO1i2gHoNiyxtQ5sBsCgWyoxCHiFFd2L5nUTCqMAqGUgsQ9f5kCcCiZgRYkMgMTd5WsB1rTzj0Em14BE4r+QxN1lCEsVur2PoF5Wbg8RJXR4djgvBgauhLywoEZQrt1KKRdVS4CdlJ8qafyP+9KIj/nE/d7kKwH9jgS72e9DV+kvfTWgct4ZyP8Byb8BPG7MaaIIkAQAAAAASUVORK5CYII=";

const MARKERS = [
  { lat: -32.48, lon: -58.23, name: "Entre Ríos, AR", color: "#B8FF3C", primary: true },
  { lat:  40.71, lon: -74.01, name: "North America",  color: "#38BDF8" },
  { lat:  48.85, lon:   2.35, name: "Europe",         color: "#A78BFA" },
  { lat:  35.68, lon: 139.65, name: "Asia",           color: "#FBBF24" },
  { lat: -33.87, lon: 151.21, name: "Oceania",        color: "#34D399" },
];

const ARCS = [
  { from: 0, to: 1, color: "#B8FF3C", speed: 0.42, phase: 0.0 },
  { from: 0, to: 2, color: "#38BDF8", speed: 0.36, phase: 0.33 },
  { from: 0, to: 3, color: "#A78BFA", speed: 0.32, phase: 0.66 },
];

// Convert geographic (lat, lon) in degrees to unit 3D sphere coordinates
// Standard orientation: +Y is North Pole, +X is East, +Z faces camera at lon = 0
function latLonToVec3(lat, lon) {
  const latR = (lat * Math.PI) / 180;
  const lonR = (lon * Math.PI) / 180;
  const cosLat = Math.cos(latR);
  return [
    cosLat * Math.sin(lonR),
    Math.sin(latR),
    cosLat * Math.cos(lonR),
  ];
}

// Rotate point around Y by phi, then around X by theta
function rotatePoint(x, y, z, sinP, cosP, sinT, cosT) {
  const x1 = x * cosP + z * sinP;
  const z1 = -x * sinP + z * cosP;
  const y2 = y * cosT - z1 * sinT;
  const z2 = y * sinT + z1 * cosT;
  return [x1, y2, z2];
}

// Build elevated 3D geodesic arc points between two unit vectors
function buildArcSamples(v0, v1, steps = 36, lift = 0.22) {
  const dot = Math.max(-1, Math.min(1, v0[0] * v1[0] + v0[1] * v1[1] + v0[2] * v1[2]));
  const omega = Math.acos(dot);
  const sinOmega = Math.sin(omega) || 1;
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = Math.sin((1 - t) * omega) / sinOmega;
    const b = Math.sin(t * omega) / sinOmega;
    const h = 1 + Math.sin(t * Math.PI) * lift;
    pts.push([
      (v0[0] * a + v1[0] * b) * h,
      (v0[1] * a + v1[1] * b) * h,
      (v0[2] * a + v1[2] * b) * h,
    ]);
  }
  return pts;
}

// Fallback procedural Fibonacci sphere if image decode ever fails
function buildFallbackPoints() {
  const pts = [];
  const N = 650;
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    pts.push([Math.cos(theta) * r, y, Math.sin(theta) * r]);
  }
  return pts;
}

// Sample real continent points using Fibonacci sphere + equirectangular land mask
function sampleContinentsFromImage(img) {
  const w = img.width || 256;
  const h = img.height || 128;
  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const octx = off.getContext("2d");
  if (!octx) return buildFallbackPoints();
  octx.drawImage(img, 0, 0, w, h);
  const pixels = octx.getImageData(0, 0, w, h).data;

  const landPoints = [];
  const N = 3400;
  const golden = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2; // +1 north to -1 south
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;

    const latDeg = (Math.asin(y) * 180) / Math.PI;
    const lonDeg = (Math.atan2(x, z) * 180) / Math.PI; // [-180, 180]

    const px = Math.min(w - 1, Math.max(0, Math.floor(((lonDeg + 180) / 360) * w)));
    const py = Math.min(h - 1, Math.max(0, Math.floor(((90 - latDeg) / 180) * h)));
    const idx = (py * w + px) * 4;

    if (pixels[idx] > 110) {
      landPoints.push([x, y, z]);
    }
  }

  return landPoints.length > 200 ? landPoints : buildFallbackPoints();
}

export function GlobeInteractive({ className = "", speed = 0.0042, onCycleComplete }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const onCycleCompleteRef = useRef(onCycleComplete);

  useEffect(() => {
    onCycleCompleteRef.current = onCycleComplete;
  }, [onCycleComplete]);

  // Start facing South America (Entre Ríos is at lon -58.23° -> phi ≈ +1.02 rad)
  const phiRef = useRef(1.02);
  const thetaRef = useRef(0.26);
  const velRef = useRef({ phi: 0, theta: 0 });
  const dragRef = useRef(null);
  const autoRotatedRef = useRef(0);
  const cycleFiredRef = useRef(false);
  const landPointsRef = useRef(buildFallbackPoints());

  const [labels, setLabels] = useState(
    MARKERS.map(() => ({ sx: 0.5, sy: 0.5, opacity: 0 }))
  );

  // Load real world continent mask once
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      landPointsRef.current = sampleContinentsFromImage(img);
    };
    img.src = WORLD_MAP_DATA_URI;
  }, []);

  const handlePointerDown = useCallback((e) => {
    dragRef.current = { x: e.clientX, y: e.clientY };
    velRef.current = { phi: 0, theta: 0 };
    if (containerRef.current) containerRef.current.style.cursor = "grabbing";
  }, []);

  const handlePointerUp = useCallback(() => {
    dragRef.current = null;
    if (containerRef.current) containerRef.current.style.cursor = "grab";
  }, []);

  useEffect(() => {
    const onMove = (e) => {
      if (!dragRef.current) return;
      const dx = e.clientX - dragRef.current.x;
      const dy = e.clientY - dragRef.current.y;
      dragRef.current = { x: e.clientX, y: e.clientY };

      const dPhi = dx * 0.0075;
      const dTheta = dy * 0.0055;
      phiRef.current += dPhi;
      thetaRef.current = Math.max(-0.68, Math.min(0.78, thetaRef.current + dTheta));
      velRef.current = { phi: dPhi, theta: dTheta };
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [handlePointerUp]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const markerVecs = MARKERS.map((m) => latLonToVec3(m.lat, m.lon));
    const arcGeometries = ARCS.map((a) => ({
      ...a,
      samples: buildArcSamples(markerVecs[a.from], markerVecs[a.to], 34, 0.24),
    }));

    let rafId = 0;
    let size = 340;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      const nextSize = Math.max(220, Math.floor(rect.width || 340));
      size = nextSize;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(size * dpr);
      canvas.height = Math.floor(size * dpr);
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(container);

    let frame = 0;

    const draw = (now) => {
      frame += 1;
      const timeSec = now * 0.001;

      if (!dragRef.current) {
        phiRef.current += speed + velRef.current.phi;
        autoRotatedRef.current += Math.abs(speed);
        if (!cycleFiredRef.current && autoRotatedRef.current >= Math.PI * 2) {
          cycleFiredRef.current = true;
          autoRotatedRef.current = 0;
          onCycleCompleteRef.current?.();
        }
        thetaRef.current = Math.max(
          -0.68,
          Math.min(0.78, thetaRef.current + velRef.current.theta)
        );
        velRef.current.phi *= 0.92;
        velRef.current.theta *= 0.92;
      }

      const phi = phiRef.current;
      const theta = thetaRef.current;
      const sinP = Math.sin(phi);
      const cosP = Math.cos(phi);
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      const cx = size / 2;
      const cy = size / 2;
      const R = size * 0.41;

      // 1. Soft atmospheric outer halo
      const halo = ctx.createRadialGradient(cx, cy, R * 0.78, cx, cy, R * 1.24);
      halo.addColorStop(0, "rgba(184, 255, 60, 0.14)");
      halo.addColorStop(0.45, "rgba(56, 189, 248, 0.06)");
      halo.addColorStop(1, "rgba(7, 8, 11, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.24, 0, Math.PI * 2);
      ctx.fill();

      // 2. Volumetric dark obsidian sphere body
      const bodyGrad = ctx.createRadialGradient(
        cx - R * 0.28,
        cy - R * 0.28,
        R * 0.08,
        cx,
        cy,
        R
      );
      bodyGrad.addColorStop(0, "#171C27");
      bodyGrad.addColorStop(0.58, "#0B0E15");
      bodyGrad.addColorStop(1, "#06080D");
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // Subtle sphere rim outline
      ctx.strokeStyle = "rgba(184, 255, 60, 0.22)";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // 3. Subtle 3D latitude & longitude graticule lines
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();

      ctx.strokeStyle = "rgba(255, 255, 255, 0.045)";
      ctx.lineWidth = 0.8;

      // Parallels
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 10) {
          const [vx, vy, vz] = latLonToVec3(lat, lon);
          const [rx, ry, rz] = rotatePoint(vx, vy, vz, sinP, cosP, sinT, cosT);
          if (rz > -0.05) {
            const px = cx + rx * R;
            const py = cy - ry * R;
            if (!started) {
              ctx.moveTo(px, py);
              started = true;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Meridians
      for (let lon = -180; lon < 180; lon += 30) {
        ctx.beginPath();
        let started = false;
        for (let lat = -85; lat <= 85; lat += 10) {
          const [vx, vy, vz] = latLonToVec3(lat, lon);
          const [rx, ry, rz] = rotatePoint(vx, vy, vz, sinP, cosP, sinT, cosT);
          if (rz > -0.05) {
            const px = cx + rx * R;
            const py = cy - ry * R;
            if (!started) {
              ctx.moveTo(px, py);
              started = true;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // 4. Real continent Fibonacci dot matrix
      const points = landPointsRef.current;
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const [rx, ry, rz] = rotatePoint(p[0], p[1], p[2], sinP, cosP, sinT, cosT);
        const px = cx + rx * R;
        const py = cy - ry * R;

        if (rz < -0.15) {
          // Far-side faint holographic dots
          ctx.fillStyle = "rgba(148, 163, 184, 0.08)";
          ctx.fillRect(px - 0.6, py - 0.6, 1.2, 1.2);
        } else {
          const depth = Math.max(0, Math.min(1, (rz + 0.15) / 1.15));
          const dotRadius = 1.05 + depth * 1.15;
          const alpha = 0.2 + depth * 0.78;
          ctx.fillStyle =
            depth > 0.72
              ? `rgba(184, 255, 60, ${alpha})`
              : `rgba(148, 226, 130, ${alpha * 0.88})`;
          ctx.beginPath();
          ctx.arc(px, py, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Fresnel top-left specular highlight
      const rim = ctx.createRadialGradient(
        cx - R * 0.35,
        cy - R * 0.38,
        R * 0.1,
        cx,
        cy,
        R
      );
      rim.addColorStop(0, "rgba(255, 255, 255, 0.06)");
      rim.addColorStop(0.55, "rgba(255, 255, 255, 0)");
      rim.addColorStop(1, "rgba(184, 255, 60, 0.08)");
      ctx.fillStyle = rim;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 5. Animated 3D geodesic arcs from Entre Ríos -> World
      for (let a = 0; a < arcGeometries.length; a++) {
        const arc = arcGeometries[a];
        const projected = [];

        for (let i = 0; i < arc.samples.length; i++) {
          const s = arc.samples[i];
          const [rx, ry, rz] = rotatePoint(s[0], s[1], s[2], sinP, cosP, sinT, cosT);
          const distFromCenter = Math.hypot(rx, ry);
          const visible = rz >= 0 || distFromCenter > 0.99;
          projected.push({
            x: cx + rx * R,
            y: cy - ry * R,
            z: rz,
            visible,
          });
        }

        // Base arc stroke
        ctx.beginPath();
        let drawing = false;
        for (let i = 0; i < projected.length; i++) {
          const pt = projected[i];
          if (pt.visible) {
            if (!drawing) {
              ctx.moveTo(pt.x, pt.y);
              drawing = true;
            } else {
              ctx.lineTo(pt.x, pt.y);
            }
          } else {
            drawing = false;
          }
        }
        ctx.strokeStyle = `${arc.color}55`;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Moving data pulse along the arc
        const tPulse = (timeSec * arc.speed + arc.phase) % 1;
        const idxPulse = Math.floor(tPulse * (projected.length - 1));
        const pulsePt = projected[idxPulse];
        if (pulsePt && pulsePt.visible) {
          ctx.fillStyle = arc.color;
          ctx.shadowColor = arc.color;
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(pulsePt.x, pulsePt.y, 2.7, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      // 6. Glowing city markers + projected label coordinates
      const nextLabels = [];
      for (let i = 0; i < MARKERS.length; i++) {
        const m = MARKERS[i];
        const v = markerVecs[i];
        const [rx, ry, rz] = rotatePoint(v[0], v[1], v[2], sinP, cosP, sinT, cosT);
        const px = cx + rx * R;
        const py = cy - ry * R;

        const opacity = Math.min(1, Math.max(0, (rz - 0.05) / 0.25));
        nextLabels.push({
          sx: px / size,
          sy: py / size,
          opacity,
        });

        if (rz > -0.05) {
          const pulse = (Math.sin(timeSec * 3.2 + i) + 1) * 0.5;
          const baseR = m.primary ? 4.2 : 3.0;

          // Pulsing outer ring
          ctx.strokeStyle = m.color;
          ctx.globalAlpha = (1 - pulse) * 0.65 * Math.max(0.2, opacity);
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(px, py, baseR + pulse * (m.primary ? 9 : 6), 0, Math.PI * 2);
          ctx.stroke();

          // Core glowing dot
          ctx.globalAlpha = Math.max(0.25, opacity);
          ctx.fillStyle = m.color;
          ctx.shadowColor = m.color;
          ctx.shadowBlur = m.primary ? 14 : 8;
          ctx.beginPath();
          ctx.arc(px, py, baseR, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.globalAlpha = 1;
        }
      }

      // Update React overlay labels smoothly every 2 frames
      if (frame % 2 === 0) {
        setLabels(nextLabels);
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [speed]);

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      className={`relative w-full aspect-square select-none ${className}`}
      style={{ cursor: "grab", touchAction: "none" }}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
      />

      {MARKERS.map((m, i) => {
        const pos = labels[i];
        return (
          <div
            key={m.name}
            style={{
              position: "absolute",
              left: `${pos.sx * 100}%`,
              top: `${pos.sy * 100}%`,
              transform: "translate(-50%, -145%)",
              pointerEvents: "none",
              opacity: pos.opacity,
              transition: "opacity 0.12s linear",
              zIndex: 10,
            }}
          >
            <div
              style={{
                background: "rgba(7,8,11,0.86)",
                border: `1px solid ${m.color}70`,
                borderRadius: "999px",
                padding: "3px 8px",
                display: "flex",
                alignItems: "center",
                gap: "5px",
                backdropFilter: "blur(8px)",
                boxShadow: `0 4px 16px ${m.color}28`,
                whiteSpace: "nowrap",
              }}
            >
              <div
                style={{
                  width: "5px",
                  height: "5px",
                  borderRadius: "50%",
                  backgroundColor: m.color,
                  boxShadow: `0 0 8px ${m.color}`,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: "9px",
                  fontWeight: 700,
                  color: m.color,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                {m.name}
              </span>
            </div>
            <div
              style={{
                width: "1px",
                height: "8px",
                background: `linear-gradient(${m.color}90, transparent)`,
                margin: "0 auto",
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
