import React from "react";

export function NonHongSongLaWatermark({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Vòng tròn thanh thoát biểu trưng vùng đất Non Hồng - Sông La */}
      <circle cx="200" cy="200" r="186" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.65" />
      <circle cx="200" cy="200" r="172" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.45" />
      {/* Đường nét núi Hồng Lĩnh */}
      <path
        d="M52 232 L120 148 L166 196 L208 128 L256 194 L296 154 L348 232"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.55"
      />
      {/* Đường sóng nước Sông La & nhịp điệu Ví Giặm */}
      <path
        d="M44 258 C108 232 162 284 224 256 C278 232 320 264 356 250"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
      <path
        d="M62 288 C126 264 176 310 236 284 C284 264 316 288 340 278"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
      <path
        d="M92 316 C148 296 196 332 252 310 C282 298 302 308 316 304"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeOpacity="0.35"
      />
    </svg>
  );
}

export const TrongDongWatermark = NonHongSongLaWatermark;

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
