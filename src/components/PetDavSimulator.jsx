import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mic, Terminal } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const COMMANDS = [
  {
    id: 'box',
    voiceEs: '"crear cubo 40mm"',
    voiceEn: '"create cube 40mm"',
    python: 'Part.makeBox(40, 40, 40)',
    transform: { scale: 1, rotate: 0, skewY: 0, borderRadius: '14px' },
    color: '#B8FF3C',
  },
  {
    id: 'extrude',
    voiceEs: '"extruir eje Z +25"',
    voiceEn: '"extrude Z axis +25"',
    python: 'obj.extrude(Vector(0, 0, 25))',
    transform: { scale: 1.12, rotate: -10, skewY: -6, borderRadius: '18px' },
    color: '#38BDF8',
  },
  {
    id: 'rotate',
    voiceEs: '"rotar pieza 45°"',
    voiceEn: '"rotate part 45°"',
    python: 'obj.rotate(Vector(0,0,1), 45)',
    transform: { scale: 0.96, rotate: 45, skewY: 0, borderRadius: '16px' },
    color: '#A78BFA',
  },
  {
    id: 'fillet',
    voiceEs: '"redondear aristas"',
    voiceEn: '"fillet all edges"',
    python: 'obj.makeFillet(6.0, obj.Edges)',
    transform: { scale: 1.04, rotate: 12, skewY: 0, borderRadius: '38px' },
    color: '#FBBF24',
  },
];

export const PetDavSimulator = () => {
  const { language } = useLanguage();
  const [selected, setSelected] = useState(COMMANDS[0]);

  return (
    <div className="w-full rounded-2xl bg-[#080A0F] border border-white/[0.08] overflow-hidden select-none">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.07] bg-white/[0.02]">
        <div className="flex items-center gap-2">
          <Mic className="w-3.5 h-3.5 text-[#B8FF3C]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F4F4F2]">
            PET DAV · Voice → FreeCAD Python
          </span>
        </div>
        <span className="font-mono text-[10px] text-[#8F95A5]">UADER</span>
      </div>

      {/* Viewport */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 items-center bg-dot-matrix">
        {/* CAD Wireframe Preview */}
        <div className="h-44 rounded-xl bg-[#0D1018]/90 border border-white/[0.06] flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-architect-grid opacity-30" />
          <motion.div
            animate={{
              scale: selected.transform.scale,
              rotate: selected.transform.rotate,
              skewY: selected.transform.skewY,
              borderRadius: selected.transform.borderRadius,
              borderColor: selected.color,
              boxShadow: `0 0 36px ${selected.color}30`,
            }}
            transition={{ type: 'spring', stiffness: 180, damping: 16 }}
            className="w-24 h-24 border-2 bg-white/[0.03] backdrop-blur-sm relative flex items-center justify-center"
          >
            <div
              className="w-14 h-14 border border-dashed opacity-60 rounded-lg"
              style={{ borderColor: selected.color }}
            />
          </motion.div>
          <span className="absolute bottom-2.5 right-3 font-mono text-[9px] text-[#8F95A5]">
            FreeCAD 3D
          </span>
        </div>

        {/* Python Command Output + Voice Triggers */}
        <div className="space-y-3">
          <div className="p-3 rounded-xl bg-[#0D1018] border border-white/[0.08] font-mono text-[11px] space-y-1.5">
            <div className="flex items-center gap-1.5 text-[#8F95A5] text-[10px]">
              <Terminal className="w-3 h-3 text-[#B8FF3C]" />
              <span>voice_dict.py</span>
            </div>
            <p className="text-[#8F95A5]">
              intent = <span className="text-[#F4F4F2]">{language === 'es' ? selected.voiceEs : selected.voiceEn}</span>
            </p>
            <p style={{ color: selected.color }} className="font-semibold break-all">
              &gt;&gt; {selected.python}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {COMMANDS.map((cmd) => {
              const active = selected.id === cmd.id;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onClick={() => setSelected(cmd)}
                  className={`px-2.5 py-2 rounded-lg font-mono text-[10px] text-left border transition-all cursor-pointer truncate ${
                    active
                      ? 'bg-[#B8FF3C]/12 border-[#B8FF3C]/50 text-[#B8FF3C]'
                      : 'bg-white/[0.03] border-white/[0.07] text-[#8F95A5] hover:text-white'
                  }`}
                >
                  {language === 'es' ? cmd.voiceEs : cmd.voiceEn}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
