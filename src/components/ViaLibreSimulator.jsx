import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Sparkles, RotateCcw, Route } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

// Urban intersection graph (coordinates in 480x290 viewBox)
const NODES = {
  A: { x: 52, y: 235 },
  B: { x: 170, y: 235 },
  C: { x: 295, y: 235 },
  D: { x: 425, y: 235 },
  E: { x: 52, y: 145 },
  F: { x: 170, y: 145 },
  G: { x: 295, y: 145 },
  H: { x: 425, y: 145 },
  I: { x: 52, y: 58 },
  J: { x: 170, y: 58 },
  K: { x: 295, y: 58 },
  L: { x: 425, y: 58 },
};

// Weighted accessible street graph:
// Fastest direct corridor (no hazards): A -> B -> F -> G -> K -> L = 370m
// With h1 (F-G) blocked:                A -> B -> C -> G -> K -> L = 390m
// With h1 + h2 (B-C) blocked:           A -> B -> F -> J -> K -> L = 430m
// With h1 + h3 (G-K) blocked:           A -> B -> C -> D -> H -> L = 415m
// With h3 (G-K) only blocked:           A -> B -> F -> G -> H -> L = 405m
// With all 3 (h1 + h2 + h3) blocked:    A -> B -> F -> J -> K -> L = 430m
const EDGES = [
  ['A', 'B', 80],  ['B', 'C', 85],  ['C', 'D', 80],
  ['E', 'F', 120], ['F', 'G', 70],  ['G', 'H', 95],
  ['I', 'J', 120], ['J', 'K', 105], ['K', 'L', 80],
  ['A', 'E', 120], ['E', 'I', 120],
  ['B', 'F', 70],  ['F', 'J', 95],
  ['C', 'G', 75],  ['G', 'K', 70],
  ['D', 'H', 85],  ['H', 'L', 85],
];

const HAZARDS = [
  {
    id: 'h1',
    edge: 'F-G',
    x: 232,
    y: 145,
    labelEs: 'Rampa rota',
    labelEn: 'Broken ramp',
  },
  {
    id: 'h2',
    edge: 'B-C',
    x: 232,
    y: 235,
    labelEs: 'Vereda obstruida',
    labelEn: 'Blocked sidewalk',
  },
  {
    id: 'h3',
    edge: 'G-K',
    x: 295,
    y: 102,
    labelEs: 'Obra peatonal',
    labelEn: 'Roadwork',
  },
];

function computeAccessibleRoute(activeHazardIds) {
  const blocked = new Set(
    HAZARDS.filter((h) => activeHazardIds.includes(h.id)).map((h) => h.edge)
  );

  const adj = {};
  Object.keys(NODES).forEach((n) => {
    adj[n] = [];
  });

  EDGES.forEach(([u, v, w]) => {
    const isBlocked = blocked.has(`${u}-${v}`) || blocked.has(`${v}-${u}`);
    if (!isBlocked) {
      adj[u].push({ to: v, w });
      adj[v].push({ to: u, w });
    }
  });

  const dist = {};
  const prev = {};
  const visited = new Set();
  Object.keys(NODES).forEach((n) => {
    dist[n] = Infinity;
  });
  dist.A = 0;

  while (visited.size < Object.keys(NODES).length) {
    let u = null;
    let best = Infinity;
    for (const n of Object.keys(NODES)) {
      if (!visited.has(n) && dist[n] < best) {
        best = dist[n];
        u = n;
      }
    }
    if (!u || best === Infinity) break;
    visited.add(u);
    for (const { to, w } of adj[u]) {
      if (dist[u] + w < dist[to]) {
        dist[to] = dist[u] + w;
        prev[to] = u;
      }
    }
  }

  const path = [];
  let curr = 'L';
  while (curr) {
    path.unshift(curr);
    curr = prev[curr];
  }
  return { path, distance: dist.L, blocked };
}

export const ViaLibreSimulator = () => {
  const { language } = useLanguage();
  // Start with h1 active so toggling h1, h2, OR h3 immediately changes the route
  const [activeHazards, setActiveHazards] = useState(['h1']);

  const toggleHazard = (id) => {
    setActiveHazards((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const { path, distance, blocked } = useMemo(
    () => computeAccessibleRoute(activeHazards),
    [activeHazards]
  );

  const pathD = useMemo(() => {
    return path
      .map((nodeKey, idx) => {
        const pt = NODES[nodeKey];
        return `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`;
      })
      .join(' ');
  }, [path]);

  const routeSignature = path.join(' → ');

  return (
    <div className="relative w-full rounded-2xl bg-[#080A0F] border border-white/[0.08] overflow-hidden select-none">
      {/* Top Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-white/[0.07] bg-white/[0.02]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#B8FF3C] animate-pulse" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F4F4F2]">
            pgRouting · PostGIS Live Sim
          </span>
        </div>
        <div className="flex items-center gap-3">
          <motion.span
            key={`${distance}-${routeSignature}`}
            initial={{ scale: 1.15, color: '#ffffff' }}
            animate={{ scale: 1, color: '#B8FF3C' }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-1 font-mono text-[11px] font-bold"
          >
            <Route className="w-3.5 h-3.5" />
            {distance}m · {activeHazards.length}{' '}
            {language === 'es' ? 'obst.' : 'hazards'}
          </motion.span>
          <button
            type="button"
            onClick={() => setActiveHazards(['h1'])}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/[0.06] text-[10px] font-mono text-[#8F95A5] hover:text-white transition-colors cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        </div>
      </div>

      {/* Interactive Map Canvas */}
      <div className="relative p-3 sm:p-4 bg-dot-matrix">
        <svg viewBox="0 0 480 290" className="w-full h-auto block">
          {/* City Blocks */}
          {[
            { x: 68, y: 74, w: 86, h: 55 },
            { x: 186, y: 74, w: 92, h: 55 },
            { x: 311, y: 74, w: 98, h: 55 },
            { x: 68, y: 161, w: 86, h: 58 },
            { x: 186, y: 161, w: 92, h: 58 },
            { x: 311, y: 161, w: 98, h: 58 },
          ].map((block, i) => (
            <rect
              key={i}
              x={block.x}
              y={block.y}
              width={block.w}
              height={block.h}
              rx="8"
              fill="rgba(255,255,255,0.025)"
              stroke="rgba(255,255,255,0.05)"
            />
          ))}

          {/* Base Street Graph (blocked edges highlighted in dashed rose) */}
          {EDGES.map(([u, v], idx) => {
            const isBlocked = blocked.has(`${u}-${v}`) || blocked.has(`${v}-${u}`);
            return (
              <line
                key={idx}
                x1={NODES[u].x}
                y1={NODES[u].y}
                x2={NODES[v].x}
                y2={NODES[v].y}
                stroke={isBlocked ? 'rgba(251, 113, 133, 0.45)' : 'rgba(148,163,184,0.2)'}
                strokeWidth={isBlocked ? '3' : '4'}
                strokeDasharray={isBlocked ? '6 6' : undefined}
                strokeLinecap="round"
              />
            );
          })}

          {/* Computed Accessible Route Glow */}
          <motion.path
            key={`glow-${pathD}`}
            d={pathD}
            fill="none"
            stroke="rgba(184, 255, 60, 0.28)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Computed Accessible Route Core */}
          <motion.path
            key={`core-${pathD}`}
            d={pathD}
            fill="none"
            stroke="#B8FF3C"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Intersections */}
          {Object.entries(NODES).map(([key, pt]) => {
            const isStart = key === 'A';
            const isEnd = key === 'L';
            const onPath = path.includes(key);
            return (
              <g key={key}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isStart || isEnd ? 8 : 4.5}
                  fill={isStart ? '#38BDF8' : isEnd ? '#B8FF3C' : onPath ? '#B8FF3C' : '#1E2433'}
                  stroke="#080A0F"
                  strokeWidth="2"
                />
                {isStart && (
                  <text
                    x={pt.x}
                    y={pt.y + 22}
                    textAnchor="middle"
                    fill="#38BDF8"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="700"
                  >
                    START
                  </text>
                )}
                {isEnd && (
                  <text
                    x={pt.x}
                    y={pt.y - 14}
                    textAnchor="middle"
                    fill="#B8FF3C"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="700"
                  >
                    DEST
                  </text>
                )}
              </g>
            );
          })}

          {/* Interactive Obstacle Nodes */}
          {HAZARDS.map((h) => {
            const active = activeHazards.includes(h.id);
            return (
              <g
                key={h.id}
                onClick={() => toggleHazard(h.id)}
                className="cursor-pointer"
              >
                {active && (
                  <circle
                    cx={h.x}
                    cy={h.y}
                    r="18"
                    fill="rgba(251, 113, 133, 0.18)"
                    className="animate-pulse"
                  />
                )}
                <circle
                  cx={h.x}
                  cy={h.y}
                  r="11"
                  fill={active ? '#FB7185' : '#1A202E'}
                  stroke={active ? '#FFE4E6' : 'rgba(255,255,255,0.28)'}
                  strokeWidth="1.5"
                />
                <text
                  x={h.x}
                  y={h.y + 3.5}
                  textAnchor="middle"
                  fill={active ? '#07080B' : '#8F95A5'}
                  fontSize="11"
                  fontWeight="800"
                >
                  {active ? '!' : '+'}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Live Route Path Telemetry Overlay */}
        <div className="mt-2 px-3 py-1.5 rounded-lg bg-black/45 border border-white/[0.06] flex items-center justify-between gap-2 font-mono text-[10px]">
          <span className="text-[#8F95A5]">
            {language === 'es' ? 'Ruta activa:' : 'Active path:'}{' '}
            <span className="text-[#B8FF3C]">{routeSignature}</span>
          </span>
          <span className="text-[#F4F4F2]">
            {activeHazards.length === 0
              ? language === 'es'
                ? 'Corredor óptimo'
                : 'Optimal corridor'
              : language === 'es'
                ? 'Desvío accesible'
                : 'Accessible detour'}
          </span>
        </div>
      </div>

      {/* Interactive Hazard Controls Footer */}
      <div className="px-4 py-3 border-t border-white/[0.07] bg-[#0B0D14] flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {HAZARDS.map((h) => {
            const active = activeHazards.includes(h.id);
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => toggleHazard(h.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[10px] border transition-all cursor-pointer ${
                  active
                    ? 'bg-rose-500/18 border-rose-400/60 text-rose-200'
                    : 'bg-white/[0.03] border-white/10 text-[#8F95A5] hover:text-white hover:border-white/25'
                }`}
              >
                <AlertTriangle className="w-3 h-3" />
                {language === 'es' ? h.labelEs : h.labelEn}
              </button>
            );
          })}
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#8F95A5]">
          <Sparkles className="w-3 h-3 text-[#FBBF24]" />
          {language === 'es' ? 'Tocá un obstáculo para recalcular' : 'Click any hazard to reroute'}
        </span>
      </div>
    </div>
  );
};
