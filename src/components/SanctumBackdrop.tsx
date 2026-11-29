export default function SanctumBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[#111214]"
    >
      {/* Subtle, grounded drifting ambient lighting (warm ochre & gentle sage-slate) */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[1060px] h-[90vw] max-h-[1060px] rounded-full animate-drift-bronze"
        style={{
          background:
            'radial-gradient(circle at 46% 45%, rgba(181, 142, 88, 0.085) 0%, rgba(140, 108, 68, 0.035) 40%, rgba(17, 18, 20, 0) 72%)',
        }}
      />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[84vw] max-w-[960px] h-[84vw] max-h-[960px] rounded-full animate-drift-sage"
        style={{
          background:
            'radial-gradient(circle at 58% 55%, rgba(76, 107, 102, 0.09) 0%, rgba(56, 78, 76, 0.035) 42%, rgba(17, 18, 20, 0) 74%)',
        }}
      />

      {/* Soft edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 72% 60% at 50% 48%, rgba(28, 31, 38, 0.15) 0%, rgba(17, 18, 20, 0.72) 100%)',
        }}
      />

      {/* Subtle geometric line art at low opacity */}
      <svg
        viewBox="0 0 1200 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-[0.04] text-[#C8A26A]"
      >
        <g fill="none" stroke="currentColor">
          <circle cx="600" cy="450" r="390" strokeWidth="0.75" strokeDasharray="3 9" />
          <circle cx="600" cy="450" r="340" strokeWidth="0.6" />
          <circle cx="600" cy="450" r="265" strokeWidth="0.75" strokeDasharray="1 7" />
          <circle cx="600" cy="450" r="185" strokeWidth="0.5" />

          <line x1="600" y1="20" x2="600" y2="880" strokeWidth="0.5" strokeOpacity="0.6" />
          <line x1="120" y1="450" x2="1080" y2="450" strokeWidth="0.5" strokeOpacity="0.6" />
          <line x1="280" y1="130" x2="920" y2="770" strokeWidth="0.4" strokeOpacity="0.45" />
          <line x1="920" y1="130" x2="280" y2="770" strokeWidth="0.4" strokeOpacity="0.45" />

          <polygon points="600,110 940,450 600,790 260,450" strokeWidth="0.55" strokeOpacity="0.5" />
          <rect x="360" y="210" width="480" height="480" strokeWidth="0.5" strokeOpacity="0.4" />

          <polyline points="170,210 230,175 295,215 330,165" strokeWidth="0.6" strokeOpacity="0.6" />
          <polyline points="880,680 945,640 1005,675 1045,620" strokeWidth="0.6" strokeOpacity="0.6" />
        </g>

        <g fill="currentColor" fillOpacity="0.7">
          <circle cx="170" cy="210" r="2" />
          <circle cx="230" cy="175" r="2.5" />
          <circle cx="295" cy="215" r="1.8" />
          <circle cx="330" cy="165" r="2.2" />
          <circle cx="880" cy="680" r="2" />
          <circle cx="945" cy="640" r="2.5" />
          <circle cx="1005" cy="675" r="1.8" />
          <circle cx="1045" cy="620" r="2.2" />
        </g>
      </svg>

      {/* Subtle fine grain */}
      <div className="absolute inset-0 parchment-grain" />
    </div>
  );
}
