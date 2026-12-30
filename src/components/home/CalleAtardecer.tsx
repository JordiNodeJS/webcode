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
        {/* Las piezas Eixample a la luz del atardecer: más
            oscuras y cálidas que de día */}
        <filter id="piezas-atardecer">
          <feColorMatrix type="matrix" values="0.62 0.12 0 0 0.03  0.08 0.5 0.04 0 0.01  0.02 0.06 0.42 0 0.02  0 0 0 1 0" />
        </filter>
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

      {/* Fachadas cercanas: misma técnica que la escena de FAQ,
          edificios Eixample por piezas (casa, tienda y casa de la
          imagen elegida) repetidos a lo ancho y oscurecidos a la
          luz del atardecer. Las hojas de puerta van cerradas */}
      <g filter="url(#piezas-atardecer)">
        {[-30, 393, 816, 1239].map((x) => (
          <g key={x}>
            <image href="/images/casa-izq-eixample-faq-v2.svg" x={x} y="55" width="119" height="185" />
            <image href="/images/tienda-eixample-faq.svg" x={x + 119} y="55" width="186" height="185" />
            <image href="/images/casa-der-eixample-faq-v2.svg" x={x + 305} y="55" width="118" height="185" />
            <image href="/images/puerta-izq-eixample-faq.svg" x={x + 73} y="154" width="27" height="78" />
            <image href="/images/puerta-der-eixample-faq.svg" x={x + 392} y="165" width="25" height="67" />
          </g>
        ))}
      </g>
      {/* Velo de anochecer sobre las fachadas */}
      <rect x="0" y="55" width="1440" height="185" fill="#122E21" opacity="0.28" />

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
