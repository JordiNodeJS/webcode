// Viñetas ilustradas de las 6 fases del proceso, en la paleta Barrio
// cálido (crema, verde botella, terracota, mostaza). Decorativas:
// cada fase se entiende de un vistazo sin textos ni marcas inventadas.

const CREMA = "#FAF3E7";
const CREMA2 = "#F3E7D3";
const VERDE = "#1E4634";
const VERDE_SUAVE = "#7FA08C";
const TERRACOTA = "#C8552E";
const MOSTAZA = "#E3A72F";
const PAPEL = "#FFFDF8";

function Fondo() {
  return (
    <>
      <rect width="320" height="200" fill={CREMA2} />
      <circle cx="278" cy="36" r="17" fill={MOSTAZA} />
      <rect y="168" width="320" height="32" fill={VERDE_SUAVE} opacity="0.45" />
      <rect y="166" width="320" height="4" fill={VERDE} opacity="0.35" />
    </>
  );
}

function Hablamos() {
  return (
    <>
      <rect x="52" y="42" width="150" height="88" rx="20" fill={VERDE} />
      <path d="M84 130 L74 162 L116 130 Z" fill={VERDE} />
      <circle cx="92" cy="86" r="9" fill={CREMA} />
      <circle cx="127" cy="86" r="9" fill={MOSTAZA} />
      <circle cx="162" cy="86" r="9" fill={CREMA} />
      <rect x="150" y="92" width="122" height="66" rx="18" fill={TERRACOTA} />
      <path d="M238 158 L250 184 L208 158 Z" fill={TERRACOTA} />
      <rect x="172" y="112" width="78" height="9" rx="4.5" fill={CREMA} />
      <rect x="172" y="130" width="52" height="9" rx="4.5" fill={CREMA} opacity="0.75" />
    </>
  );
}

function Estructura() {
  return (
    <>
      <rect x="56" y="30" width="208" height="140" rx="10" fill={PAPEL} stroke={VERDE} strokeWidth="4" />
      <rect x="56" y="30" width="208" height="30" rx="10" fill={VERDE} />
      <circle cx="76" cy="45" r="6" fill={TERRACOTA} />
      <circle cx="96" cy="45" r="6" fill={MOSTAZA} />
      <circle cx="116" cy="45" r="6" fill={CREMA} />
      <rect x="72" y="74" width="104" height="18" rx="5" fill={MOSTAZA} />
      <rect x="72" y="102" width="80" height="52" rx="6" fill={VERDE_SUAVE} />
      <rect x="164" y="102" width="84" height="24" rx="6" fill={TERRACOTA} opacity="0.85" />
      <rect x="164" y="134" width="84" height="20" rx="6" fill={CREMA2} stroke={VERDE_SUAVE} strokeWidth="3" />
      <path d="M188 74 h60 M188 84 h44" stroke={VERDE} strokeWidth="5" strokeLinecap="round" opacity="0.55" />
    </>
  );
}

function Diseno() {
  return (
    <>
      <rect x="62" y="58" width="196" height="112" rx="10" fill={PAPEL} stroke={VERDE} strokeWidth="4" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M${62 + i * 32.7} 58 h32.7 l-5 26 h-22.7 Z`}
          fill={i % 2 === 0 ? TERRACOTA : CREMA}
          stroke={VERDE}
          strokeWidth="2"
        />
      ))}
      <rect x="84" y="102" width="70" height="48" rx="6" fill={VERDE_SUAVE} opacity="0.7" />
      <path d="M170 108 h66 M170 124 h66 M170 140 h44" stroke={VERDE} strokeWidth="6" strokeLinecap="round" opacity="0.5" />
      <g transform="rotate(32 252 138)">
        <rect x="242" y="86" width="20" height="78" rx="6" fill={MOSTAZA} />
        <path d="M242 164 h20 l-10 24 Z" fill={CREMA} stroke={VERDE} strokeWidth="3" />
        <path d="M248 178 h8 l-4 10 Z" fill={VERDE} />
        <rect x="242" y="86" width="20" height="14" rx="6" fill={TERRACOTA} />
      </g>
    </>
  );
}

function Programo() {
  return (
    <>
      <rect x="52" y="34" width="216" height="136" rx="12" fill={VERDE} />
      <rect x="52" y="34" width="216" height="28" rx="12" fill="#16382A" />
      <circle cx="72" cy="48" r="6" fill={TERRACOTA} />
      <circle cx="92" cy="48" r="6" fill={MOSTAZA} />
      <circle cx="112" cy="48" r="6" fill={CREMA} />
      <path d="M96 92 l-22 18 22 18 M224 92 l22 18 -22 18" fill="none" stroke={MOSTAZA} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M172 84 l-24 56" stroke={CREMA} strokeWidth="9" strokeLinecap="round" />
      <rect x="76" y="146" width="58" height="8" rx="4" fill={CREMA} opacity="0.55" />
      <rect x="146" y="146" width="38" height="8" rx="4" fill={TERRACOTA} />
      <rect x="196" y="146" width="70" height="8" rx="4" fill={CREMA} opacity="0.35" />
    </>
  );
}

function Pruebo() {
  return (
    <>
      <rect x="82" y="26" width="140" height="150" rx="10" fill={PAPEL} stroke={VERDE} strokeWidth="4" />
      <rect x="122" y="16" width="60" height="24" rx="10" fill={TERRACOTA} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="102" y={62 + i * 36} width="22" height="22" rx="6" fill={i === 2 ? CREMA2 : VERDE} stroke={VERDE} strokeWidth="3" />
          {i < 2 && (
            <path
              d={`M107 ${73 + i * 36} l5 5 l8 -10`}
              fill="none"
              stroke={CREMA}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          <rect x="136" y={68 + i * 36} width={i === 1 ? 52 : 66} height="9" rx="4.5" fill={VERDE} opacity={i === 2 ? 0.3 : 0.55} />
        </g>
      ))}
      <circle cx="226" cy="128" r="34" fill={MOSTAZA} opacity="0.28" stroke={VERDE} strokeWidth="7" />
      <path d="M250 154 l30 30" stroke={VERDE} strokeWidth="13" strokeLinecap="round" />
    </>
  );
}

function Publico() {
  return (
    <>
      <rect x="66" y="66" width="188" height="104" rx="8" fill={PAPEL} stroke={VERDE} strokeWidth="4" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M${58 + i * 34} 66 h34 l-6 28 h-22 Z`}
          fill={i % 2 === 0 ? TERRACOTA : CREMA}
          stroke={VERDE}
          strokeWidth="2"
        />
      ))}
      <rect x="86" y="104" width="86" height="66" fill={MOSTAZA} opacity="0.35" />
      <rect x="86" y="104" width="86" height="10" fill={VERDE_SUAVE} />
      <rect x="96" y="126" width="66" height="7" rx="3.5" fill={VERDE} opacity="0.45" />
      <rect x="96" y="142" width="66" height="7" rx="3.5" fill={VERDE} opacity="0.45" />
      <rect x="190" y="104" width="44" height="66" fill={VERDE} />
      <circle cx="224" cy="138" r="4" fill={MOSTAZA} />
      <g transform="rotate(-5 129 122)">
        <rect x="94" y="108" width="70" height="28" rx="7" fill={VERDE} />
        <text x="129" y="127" textAnchor="middle" fontSize="14" fontWeight="700" fill={CREMA} fontFamily="inherit">
          ABIERTO
        </text>
      </g>
    </>
  );
}

const VINETAS = [Hablamos, Estructura, Diseno, Programo, Pruebo, Publico];

/** Viñeta de una fase del proceso (0–5), decorativa. */
export function VinetaProceso({ fase, className }: { fase: number; className?: string }) {
  const Dibujo = VINETAS[fase] ?? Hablamos;
  return (
    <svg viewBox="0 0 320 200" className={className} aria-hidden="true" role="presentation" focusable="false">
      <Fondo />
      <Dibujo />
    </svg>
  );
}
