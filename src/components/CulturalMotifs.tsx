import React from "react";

export function TrongDongWatermark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
      <circle cx="200" cy="200" r="165" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="200" cy="200" r="138" stroke="currentColor" strokeWidth="2" strokeDasharray="3 7" />
      <circle cx="200" cy="200" r="108" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="200" cy="200" r="78" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="200" cy="200" r="48" stroke="currentColor" strokeWidth="1.2" />
      {/* 12-point Đông Sơn sun star */}
      {Array.from({ length: 12 }).map((_, idx) => {
        const angle = (idx * 30 * Math.PI) / 180;
        const x1 = 200 + Math.cos(angle) * 18;
        const y1 = 200 + Math.sin(angle) * 18;
        const x2 = 200 + Math.cos(angle) * 46;
        const y2 = 200 + Math.sin(angle) * 46;
        const leftAngle = ((idx * 30 - 10) * Math.PI) / 180;
        const rightAngle = ((idx * 30 + 10) * Math.PI) / 180;
        const lx = 200 + Math.cos(leftAngle) * 18;
        const ly = 200 + Math.sin(leftAngle) * 18;
        const rx = 200 + Math.cos(rightAngle) * 18;
        const ry = 200 + Math.sin(rightAngle) * 18;
        return (
          <g key={idx}>
            <polygon
              points={`${lx.toFixed(1)},${ly.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)} ${rx.toFixed(1)},${ry.toFixed(1)}`}
              stroke="currentColor"
              strokeWidth="1"
              fill="currentColor"
              fillOpacity="0.12"
            />
            <line
              x1={x1.toFixed(1)}
              y1={y1.toFixed(1)}
              x2={(200 + Math.cos(angle) * 165).toFixed(1)}
              y2={(200 + Math.sin(angle) * 165).toFixed(1)}
              stroke="currentColor"
              strokeWidth="0.6"
              strokeOpacity="0.35"
            />
          </g>
        );
      })}
      {/* Outer ring Lac bird / geometric ticks */}
      {Array.from({ length: 36 }).map((_, idx) => {
        const angle = (idx * 10 * Math.PI) / 180;
        const x1 = 200 + Math.cos(angle) * 145;
        const y1 = 200 + Math.sin(angle) * 145;
        const x2 = 200 + Math.cos(angle) * 160;
        const y2 = 200 + Math.sin(angle) * 160;
        return (
          <line
            key={idx}
            x1={x1.toFixed(1)}
            y1={y1.toFixed(1)}
            x2={x2.toFixed(1)}
            y2={y2.toFixed(1)}
            stroke="currentColor"
            strokeWidth="1.2"
          />
        );
      })}
    </svg>
  );
}

export function SongLaWaveDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full overflow-hidden leading-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 48"
        preserveAspectRatio="none"
        className="h-8 w-full md:h-10"
      >
        <path
          d="M0,24 C150,46 300,2 450,24 C600,46 750,2 900,24 C1050,46 1125,14 1200,24 L1200,48 L0,48 Z"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <path
          d="M0,28 C180,8 340,42 520,22 C700,2 880,42 1060,20 C1120,14 1165,20 1200,26"
          fill="none"
          stroke="#C59B27"
          strokeWidth="1.8"
          strokeOpacity="0.65"
        />
        <path
          d="M0,36 C200,16 380,46 580,28 C780,10 950,44 1200,32"
          fill="none"
          stroke="#8B2E1E"
          strokeWidth="1.2"
          strokeOpacity="0.4"
        />
      </svg>
    </div>
  );
}

export function HeritageBadgeSeal({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[#F5C767]/45 bg-[#240E09]/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#F5C767] backdrop-blur-sm">
      <span className="inline-block h-2 w-2 rounded-full bg-[#F5C767] shadow-[0_0_8px_rgba(245,199,103,0.8)]" />
      {label}
    </span>
  );
}
