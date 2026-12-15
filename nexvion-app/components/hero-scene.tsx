export function HeroScene() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <style>{`
        @keyframes nx-train { from { transform: translateX(-360px); } to { transform: translateX(1500px); } }
        .nx-train { animation: nx-train 26s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .nx-train { animation: none; transform: translateX(520px); } }
      `}</style>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b1530] via-[#16306b] to-[#f5b82e]/60" />
      <svg
        viewBox="0 0 1440 400"
        preserveAspectRatio="xMidYMax slice"
        className="absolute bottom-0 h-[60%] min-h-[240px] w-full"
      >
        <circle cx="1100" cy="250" r="56" fill="#ffe08a" opacity="0.9" />
        <path
          d="M0 260 L120 200 L230 250 L360 170 L500 245 L640 190 L780 255 L930 175 L1080 240 L1230 185 L1360 235 L1440 210 L1440 400 L0 400 Z"
          fill="#2a4a8f"
          opacity="0.55"
        />
        <path
          d="M0 300 L150 235 L280 290 L430 220 L590 295 L740 240 L900 300 L1050 230 L1200 295 L1330 250 L1440 285 L1440 400 L0 400 Z"
          fill="#17306b"
        />
        <g fill="#0e2050">
          <rect x="170" y="262" width="46" height="62" />
          <rect x="222" y="278" width="34" height="46" />
          <rect x="1180" y="268" width="50" height="58" />
          <rect x="1236" y="282" width="34" height="44" />
        </g>
        <g fill="#ffe08a" opacity="0.8">
          <rect x="180" y="274" width="6" height="8" />
          <rect x="196" y="274" width="6" height="8" />
          <rect x="180" y="292" width="6" height="8" />
          <rect x="196" y="292" width="6" height="8" />
          <rect x="1192" y="280" width="6" height="8" />
          <rect x="1210" y="280" width="6" height="8" />
          <rect x="1192" y="298" width="6" height="8" />
          <rect x="1210" y="298" width="6" height="8" />
        </g>
        <path
          d="M0 340 L200 320 L420 335 L700 318 L980 336 L1220 322 L1440 334 L1440 400 L0 400 Z"
          fill="#0b1530"
        />
        <rect x="0" y="352" width="1440" height="4" fill="#f5b82e" opacity="0.5" />
        <g className="nx-train">
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${i * 86} 0)`}>
              <rect x="0" y="326" width="80" height="24" rx="4" fill="#dbe4f5" />
              <rect x="0" y="340" width="80" height="4" fill="#f5b82e" />
              <rect x="8" y="331" width="14" height="8" rx="1" fill="#16306b" />
              <rect x="28" y="331" width="14" height="8" rx="1" fill="#16306b" />
              <rect x="48" y="331" width="14" height="8" rx="1" fill="#16306b" />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}