// La calle del barrio al atardecer para el pie: el sol mostaza baja tras
// los tejados y se encienden las farolas al llegar al final de la página.
// Ilustración SVG decorativa en la paleta Barrio cálido, sin textos.

export function CalleAtardecer({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 240" className={className} aria-hidden focusable="false" preserveAspectRatio="xMidYMax slice">
      <defs>
        <linearGradient id="cielo-atardecer" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E3A72F" />
          <stop offset="55%" stopColor="#C8552E" />
          <stop offset="100%" stopColor="#1E4634" />
        </linearGradient>
        <radialGradient id="halo-farola" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E3A72F" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#E3A72F" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width="1440" height="240" fill="url(#cielo-atardecer)" />

      {/* Sol que baja scrubbed tras los tejados */}
      <g data-atardecer="sol">
        <circle cx="1080" cy="86" r="52" fill="#FAF3E7" opacity="0.35" />
        <circle cx="1080" cy="86" r="38" fill="#E3A72F" />
      </g>

      {/* Tejados lejanos */}
      <path
        d="M0 240 V168 L120 168 L180 132 L300 132 L360 168 L520 168 L590 126 L720 126 L790 168 L950 168 L1020 138 L1160 138 L1230 168 L1440 168 V240 Z"
        fill="#2A5A43"
        opacity="0.75"
      />

      {/* Fachadas cercanas en silueta */}
      <path
        d="M0 240 V196 H150 V160 H310 V196 H470 V148 H640 V196 H820 V164 H990 V196 H1150 V152 H1320 V196 H1440 V240 Z"
        fill="#16382A"
      />

      {/* Ventanas encendidas */}
      <g fill="#E3A72F">
        <rect x="52" y="208" width="16" height="20" rx="2" />
        <rect x="196" y="176" width="16" height="20" rx="2" opacity="0.85" />
        <rect x="392" y="208" width="16" height="20" rx="2" opacity="0.7" />
        <rect x="540" y="166" width="16" height="20" rx="2" />
        <rect x="706" y="208" width="16" height="20" rx="2" opacity="0.8" />
        <rect x="884" y="180" width="16" height="20" rx="2" />
        <rect x="1058" y="208" width="16" height="20" rx="2" opacity="0.75" />
        <rect x="1216" y="170" width="16" height="20" rx="2" />
        <rect x="1364" y="208" width="16" height="20" rx="2" opacity="0.85" />
      </g>

      {/* Farolas: halo que se enciende scrubbed */}
      <g data-atardecer="luces" opacity="0.15">
        <circle cx="250" cy="196" r="34" fill="url(#halo-farola)" />
        <circle cx="720" cy="196" r="34" fill="url(#halo-farola)" />
        <circle cx="1190" cy="196" r="34" fill="url(#halo-farola)" />
      </g>
      <g stroke="#0F2A1F" strokeWidth="5" strokeLinecap="round">
        <path d="M250 240 V198" />
        <path d="M720 240 V198" />
        <path d="M1190 240 V198" />
      </g>
      <g fill="#FAF3E7">
        <circle cx="250" cy="194" r="7" />
        <circle cx="720" cy="194" r="7" />
        <circle cx="1190" cy="194" r="7" />
      </g>
    </svg>
  );
}
