// La calle del barrio al atardecer para el pie: el sol mostaza baja
// POR DETRÁS de la montaña y los edificios (siluetas opacas encima) y
// se encienden ventanas y farolas al llegar al final de la página.
// Ilustración SVG decorativa en la paleta Barrio cálido, sin textos.

const VENTANAS_LEJANAS: Array<[number, number]> = [
  [96, 176], [132, 176], [300, 162], [336, 162], [560, 170], [596, 170],
  [800, 160], [836, 160], [1240, 166], [1276, 166], [1380, 178]
];

const VENTANAS_CERCANAS: Array<[number, number]> = [
  [54, 206], [92, 206], [238, 188], [276, 188], [640, 182], [678, 182], [716, 182], [876, 198], [914, 198],
  [1064, 186], [1102, 186], [1266, 200], [1304, 200]
];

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

      {/* Sol que baja scrubbed: va primero, todo lo demás lo tapa */}
      <g data-atardecer="sol">
        <circle cx="1080" cy="80" r="54" fill="#FAF3E7" opacity="0.35" />
        <circle cx="1080" cy="80" r="39" fill="#E3A72F" />
      </g>

      {/* Montaña tipo Collserola: cresta suave, opaca, con pinos */}
      <path
        d="M0 240 V150 C120 128 210 104 330 96 C450 88 540 116 660 122 C780 128 860 96 980 92 C1100 88 1180 118 1300 128 C1360 133 1400 138 1440 142 V240 Z"
        fill="#2A5A43"
      />
      <g fill="#2A5A43">
        <path d="M238 108 l10 -26 l10 26 Z" />
        <path d="M262 112 l8 -20 l8 20 Z" />
        <path d="M706 126 l10 -24 l10 24 Z" />
        <path d="M1148 112 l10 -26 l10 26 Z" />
        <path d="M1174 116 l8 -19 l8 19 Z" />
      </g>

      {/* Edificios lejanos, opacos, perfiles y tejados variados */}
      <path
        d="M0 240 V186 H70 V158 L120 140 L170 158 V186 H262 V146 H352 V186 H470 V164 L540 144 L610 164 V186 H742 V150 H852 V186 H980 V168 L1048 150 L1116 168 V186 H1206 V154 H1310 V186 H1440 V240 Z"
        fill="#1E4634"
      />
      <g fill="#16382A">
        <rect x="292" y="132" width="16" height="16" />
        <rect x="782" y="136" width="16" height="16" />
        <rect x="1246" y="140" width="16" height="16" />
      </g>

      {/* Fachadas cercanas en silueta opaca, con tejados y chimeneas */}
      <path
        d="M0 240 V198 H44 V172 L104 154 L164 172 V198 H210 V168 H330 V198 H398 V180 L470 160 L542 180 V198 H606 V158 H752 V198 H842 V176 L912 158 L982 176 V198 H1032 V164 H1150 V198 H1234 V182 L1304 164 L1374 182 V198 H1440 V240 Z"
        fill="#122E21"
      />
      <g fill="#122E21">
        <rect x="250" y="150" width="18" height="20" />
        <rect x="664" y="140" width="18" height="20" />
        <rect x="1082" y="146" width="18" height="20" />
      </g>
      {/* Balcones con barandilla en las fachadas cercanas */}
      <g stroke="#0B2016" strokeWidth="4" strokeLinecap="round">
        <path d="M226 196 h76 M418 196 h76 M626 186 h76 M1052 192 h76 M1252 196 h76" />
        <path d="M238 196 v-14 M262 196 v-14 M286 196 v-14 M430 196 v-14 M454 196 v-14 M478 196 v-14 M638 186 v-14 M662 186 v-14 M686 186 v-14 M1064 192 v-14 M1088 192 v-14 M1112 192 v-14" strokeWidth="3" />
      </g>
      {/* Escaparate de tienda en planta baja, sin toldo */}
      <rect x="404" y="206" width="128" height="34" rx="4" fill="#0B2016" />
      <rect x="1040" y="208" width="96" height="32" rx="4" fill="#0B2016" />

      {/* Ventanas y farolas que se encienden scrubbed */}
      <g data-atardecer="luces" opacity="0.15">
        <g fill="#E3A72F">
          {VENTANAS_LEJANAS.map(([x, y]) => (
            <rect key={`l${x}-${y}`} x={x} y={y} width="13" height="16" rx="2" opacity="0.8" />
          ))}
          {VENTANAS_CERCANAS.map(([x, y]) => (
            <rect key={`c${x}-${y}`} x={x} y={y} width="15" height="19" rx="2" />
          ))}
        </g>
        <rect x="410" y="211" width="116" height="24" rx="3" fill="#E3A72F" opacity="0.85" />
        <rect x="1046" y="213" width="84" height="22" rx="3" fill="#E3A72F" opacity="0.85" />
        <circle cx="250" cy="196" r="34" fill="url(#halo-farola)" />
        <circle cx="720" cy="196" r="34" fill="url(#halo-farola)" />
        <circle cx="1190" cy="196" r="34" fill="url(#halo-farola)" />
      </g>
      <g stroke="#0B2016" strokeWidth="5" strokeLinecap="round">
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
