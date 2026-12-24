import React from "react";

interface ArkaLogoProps {
  compact?: boolean;
  className?: string;
}

export function ArkaLogo({ compact = false, className = "" }: ArkaLogoProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Precision silicon die + lithography ray mark */}
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer silicon package with chamfered top-right corner */}
        <path
          d="M5 9C5 6.79086 6.79086 5 9 5H24.5L31 11.5V27C31 29.2091 29.2091 31 27 31H9C6.79086 31 5 29.2091 5 27V9Z"
          fill="#0F172A"
        />
        {/* Lithography interconnect traces */}
        <path
          d="M11 24.5L16.5 11.5H19.5L25 24.5"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Crossbar trace */}
        <path
          d="M13.6 20H22.4"
          stroke="#60A5FA"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Copper-gold wafer alignment node */}
        <circle cx="25.5" cy="11.5" r="2.2" fill="#F59E0B" />
        {/* Micro-pins on left and bottom */}
        <rect x="2" y="12" width="3" height="1.8" rx="0.6" fill="#1D4ED8" />
        <rect x="2" y="17" width="3" height="1.8" rx="0.6" fill="#1D4ED8" />
        <rect x="2" y="22" width="3" height="1.8" rx="0.6" fill="#1D4ED8" />
        <rect x="12" y="31" width="1.8" height="3" rx="0.6" fill="#94A3B8" />
        <rect x="17" y="31" width="1.8" height="3" rx="0.6" fill="#94A3B8" />
        <rect x="22" y="31" width="1.8" height="3" rx="0.6" fill="#94A3B8" />
      </svg>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="text-[18px] font-bold tracking-tight text-slate-900">
            Arka<span className="text-blue-700">Semi</span>
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-slate-500 mt-0.5">
            Silicon Academy
          </span>
        </div>
      )}
    </div>
  );
}
