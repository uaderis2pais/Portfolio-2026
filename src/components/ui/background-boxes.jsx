import React, { useCallback } from "react";
import { cn } from "../../lib/utils";

// 50x30 = 1,500 divs — enough to fill the card visually after the skew/scale transform
// Replaced motion.div per cell with native CSS hover via onMouseEnter/Leave
export const BoxesCore = ({ className, ...rest }) => {
  const rows = new Array(30).fill(1);
  const cols = new Array(20).fill(1);
  
  const colors = [
    "rgba(184, 255, 60, 0.72)",
    "rgba(56, 189, 248, 0.68)",
    "rgba(167, 139, 250, 0.68)",
    "rgba(251, 191, 36, 0.65)",
    "rgba(52, 211, 153, 0.68)",
  ];

  const handleMouseEnter = useCallback((e) => {
    const color = colors[Math.floor(Math.random() * colors.length)];
    e.currentTarget.style.backgroundColor = color;
    e.currentTarget.style.transition = "background-color 0s";
  }, []);

  const handleMouseLeave = useCallback((e) => {
    e.currentTarget.style.backgroundColor = "";
    e.currentTarget.style.transition = "background-color 2s";
  }, []);

  const handleTouchTap = useCallback((e) => {
    const el = e.currentTarget;
    const color = colors[Math.floor(Math.random() * colors.length)];
    el.style.backgroundColor = color;
    el.style.transition = "background-color 0s";
    setTimeout(() => {
      el.style.backgroundColor = "";
      el.style.transition = "background-color 1.4s";
    }, 350);
  }, []);

  return (
    <div
      style={{
        transform: `translate(-40%,-30%) skewX(-48deg) skewY(14deg) scale(0.675) rotate(0deg) translateZ(0)`,
      }}
      className={cn(
        "absolute left-1/4 p-4 top-1/2 flex -translate-x-1/2 -translate-y-1/2 w-full h-full z-0",
        className
      )}
      {...rest}
    >
      {rows.map((_, i) => (
        <div
          key={`row` + i}
          className="w-16 h-8 border-l border-white/[0.08] relative"
        >
          {cols.map((_, j) => (
            <div
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onPointerDown={handleTouchTap}
              key={`col` + j}
              className="w-16 h-8 border-r border-t border-white/[0.08] relative cursor-pointer"
            >
              {j % 2 === 0 && i % 2 === 0 ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="absolute h-6 w-10 -top-[14px] -left-[22px] text-white/[0.12] stroke-[1px] pointer-events-none"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6v12m6-6H6"
                  />
                </svg>
              ) : null}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export const Boxes = React.memo(BoxesCore);
