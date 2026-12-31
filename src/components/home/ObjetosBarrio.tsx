/**
 * Objetos ilustrados del revamp «Barrio cálido».
 *
 * Componentes presentacionales (Server Components): solo dibujan el SVG.
 * La animación al hacer scroll la aplica el código que los usa, pasándoles
 * `className` para tamaño/posición y animando el elemento envolvente.
 */

type ObjetoProps = {
  className?: string;
};

/** Paleta «Barrio cálido». */
const C = {
  crema: "#FAF3E7",
  crema2: "#F3E8D2",
  papel: "#FFFDF8",
  verde: "#1E4634",
  verdeOscuro: "#143327",
  verdeMedio: "#2E6B4F",
  terracota: "#C8552E",
  terracotaOscuro: "#A8431F",
  terracotaClaro: "#E88A63",
  mostaza: "#E3A72F",
  borde: "#DCC9A8",
} as const;

/** Sombra suave elíptica bajo el objeto. */
function Sombra({ cx, cy, rx }: { cx: number; cy: number; rx: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={11} fill={C.verde} opacity={0.14} />;
}

/** Silla clásica de peluquería/barbería, vista tres cuartos simplificada. */
export function SillaPeluqueria({ className }: ObjetoProps) {
  return (
    <svg viewBox="0 0 240 260" className={className} aria-hidden="true" focusable="false">
      <Sombra cx={120} cy={242} rx={80} />

      {/* Base hidráulica */}
      <ellipse cx={120} cy={232} rx={60} ry={13} fill={C.verde} />
      <ellipse cx={120} cy={229} rx={43} ry={9} fill={C.verdeMedio} />
      <rect x={111} y={192} width={18} height={38} rx={7} fill={C.borde} />
      <rect x={116} y={172} width={8} height={24} rx={4} fill={C.verdeOscuro} />
      <rect x={102} y={188} width={36} height={13} rx={6.5} fill={C.mostaza} />

      {/* Reposapiés */}
      <path
        d="M104 198 L78 214 M136 198 L162 214"
        fill="none"
        stroke={C.verdeOscuro}
        strokeWidth={7}
        strokeLinecap="round"
      />
      <path d="M66 212 H174 L188 230 H52 Z" fill={C.verde} />
      <path d="M66 212 H174 L180 221 H60 Z" fill={C.verdeMedio} />
      <path
        d="M84 216 L80 226 M104 216 L102 226 M124 216 L124 226 M144 216 L146 226"
        stroke={C.crema}
        strokeWidth={4}
        strokeLinecap="round"
        opacity={0.55}
      />

      {/* Reposacabezas */}
      <rect x={96} y={38} width={7} height={20} rx={3.5} fill={C.borde} />
      <rect x={133} y={38} width={7} height={20} rx={3.5} fill={C.borde} />
      <rect x={76} y={8} width={84} height={34} rx={16} fill={C.verde} />
      <rect x={87} y={16} width={62} height={18} rx={9} fill={C.verdeMedio} />

      {/* Respaldo: canto lateral desplazado para el efecto tres cuartos */}
      <rect x={72} y={50} width={112} height={104} rx={30} fill={C.terracotaOscuro} />
      <rect x={54} y={46} width={112} height={104} rx={30} fill={C.terracota} />
      <rect x={70} y={62} width={80} height={72} rx={24} fill={C.terracotaClaro} opacity={0.45} />
      <rect
        x={64}
        y={56}
        width={92}
        height={84}
        rx={26}
        fill="none"
        stroke={C.crema}
        strokeWidth={3}
        strokeDasharray="2 7"
        strokeLinecap="round"
        opacity={0.85}
      />
      <g fill={C.verdeOscuro} opacity={0.28}>
        <circle cx={90} cy={86} r={3.5} />
        <circle cx={110} cy={86} r={3.5} />
        <circle cx={130} cy={86} r={3.5} />
        <circle cx={100} cy={110} r={3.5} />
        <circle cx={120} cy={110} r={3.5} />
      </g>

      {/* Reposabrazos */}
      <path
        d="M56 140 V170 M184 140 V170"
        stroke={C.verdeOscuro}
        strokeWidth={9}
        strokeLinecap="round"
      />
      <rect x={32} y={126} width={64} height={19} rx={9.5} fill={C.verde} transform="rotate(-4 64 135)" />
      <rect x={144} y={126} width={64} height={19} rx={9.5} fill={C.verde} transform="rotate(4 176 135)" />

      {/* Asiento */}
      <path d="M44 166 Q120 190 196 166 L189 187 Q120 207 51 187 Z" fill={C.terracotaOscuro} />
      <ellipse cx={120} cy={165} rx={76} ry={22} fill={C.terracotaClaro} />
      <ellipse cx={120} cy={161} rx={62} ry={16} fill={C.terracota} opacity={0.55} />
      <path
        d="M60 180 Q120 198 180 180"
        fill="none"
        stroke={C.crema}
        strokeWidth={3}
        strokeDasharray="2 7"
        strokeLinecap="round"
        opacity={0.8}
      />

      {/* Palanca de altura */}
      <path
        d="M186 184 Q205 190 209 177"
        fill="none"
        stroke={C.verdeOscuro}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <circle cx={210} cy={174} r={7} fill={C.mostaza} />
    </svg>
  );
}

/** Caja de madera de mercado con tomates y hojas. */
export function CajaTomates({ className }: ObjetoProps) {
  return (
    <svg viewBox="0 0 260 222" className={className} aria-hidden="true" focusable="false">
      <Sombra cx={130} cy={206} rx={96} />

      {/* Interior de la caja, detrás de los tomates */}
      <polygon points="36,116 70,90 240,92 210,118" fill={C.verdeOscuro} />

      {/* Tomates del fondo */}
      <circle cx={72} cy={94} r={27} fill={C.terracota} />
      <circle cx={112} cy={78} r={32} fill={C.terracotaOscuro} />
      <circle cx={154} cy={82} r={30} fill={C.terracota} />
      <circle cx={194} cy={96} r={26} fill={C.terracotaClaro} />

      {/* Hojas y tallos */}
      <g fill={C.verdeMedio}>
        <path d="M112 52 C100 39 87 38 79 45 C89 55 101 57 112 54 C123 57 135 55 145 45 C137 38 124 39 112 52 Z" />
        <path d="M154 57 C144 46 133 45 126 51 C135 60 145 62 154 59 C163 62 173 60 182 51 C175 45 164 46 154 57 Z" />
        <path d="M72 72 C63 62 53 61 47 66 C55 74 64 76 72 73 C80 76 89 74 97 66 C91 61 81 62 72 72 Z" />
        <path d="M194 75 C186 66 177 65 171 70 C178 77 186 79 194 76 C202 79 210 77 217 70 C211 65 202 66 194 75 Z" />
      </g>
      <path
        d="M112 50 Q115 38 125 34 M154 55 Q157 45 165 41"
        fill="none"
        stroke={C.verde}
        strokeWidth={5}
        strokeLinecap="round"
      />

      {/* Tomates del frente */}
      <circle cx={92} cy={110} r={26} fill={C.terracotaClaro} />
      <circle cx={136} cy={104} r={29} fill={C.terracota} />
      <circle cx={178} cy={112} r={25} fill={C.terracotaOscuro} />
      <ellipse cx={82} cy={100} rx={8} ry={5} fill={C.crema} opacity={0.75} transform="rotate(-25 82 100)" />
      <ellipse cx={125} cy={93} rx={9} ry={5.5} fill={C.crema} opacity={0.75} transform="rotate(-25 125 93)" />
      <ellipse cx={102} cy={67} rx={9} ry={5.5} fill={C.crema} opacity={0.6} transform="rotate(-25 102 67)" />
      <ellipse cx={145} cy={71} rx={8} ry={5} fill={C.crema} opacity={0.6} transform="rotate(-25 145 71)" />

      {/* Hojas entre los tomates del frente */}
      <ellipse cx={114} cy={118} rx={15} ry={7} fill={C.verdeMedio} transform="rotate(-18 114 118)" />
      <ellipse cx={158} cy={120} rx={15} ry={7} fill={C.verde} transform="rotate(14 158 120)" />

      {/* Lateral de la caja (perspectiva) */}
      <polygon points="210,118 240,92 232,176 202,198" fill={C.borde} />
      <path
        d="M208 144 L236 122 M205 170 L233 150"
        stroke={C.mostaza}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <ellipse cx={221} cy={140} rx={10} ry={5} fill={C.verdeOscuro} opacity={0.8} transform="rotate(-38 221 140)" />

      {/* Frente de la caja */}
      <polygon points="36,116 210,118 202,198 46,198" fill={C.crema2} />
      <path d="M40 150 H207 M43 176 H204" stroke={C.borde} strokeWidth={7} strokeLinecap="round" />
      <rect x={56} y={128} width={16} height={68} rx={4} fill={C.mostaza} />
      <rect x={176} y={128} width={16} height={68} rx={4} fill={C.mostaza} />
      <rect x={104} y={134} width={40} height={14} rx={7} fill={C.verdeOscuro} opacity={0.85} />
      <g fill={C.verdeOscuro} opacity={0.65}>
        <circle cx={64} cy={140} r={3} />
        <circle cx={64} cy={184} r={3} />
        <circle cx={184} cy={140} r={3} />
        <circle cx={184} cy={184} r={3} />
      </g>

      {/* Borde superior */}
      <polygon points="210,118 244,88 240,106 210,132" fill={C.borde} />
      <polygon points="32,110 214,110 210,130 38,130" fill={C.mostaza} />
    </svg>
  );
}

/** Percha de madera con una camisa colgando. */
export function PerchaCamisa({ className }: ObjetoProps) {
  return (
    <svg viewBox="0 0 240 262" className={className} aria-hidden="true" focusable="false">
      <Sombra cx={120} cy={248} rx={72} />

      {/* Gancho */}
      <path
        d="M120 68 V44 Q120 18 143 18 Q161 18 161 34 Q161 49 146 51"
        fill="none"
        stroke={C.verdeOscuro}
        strokeWidth={7}
        strokeLinecap="round"
      />

      {/* Percha (las puntas asoman tras los hombros) */}
      <path
        d="M120 68 L50 104 M120 68 L190 104"
        stroke={C.mostaza}
        strokeWidth={10}
        strokeLinecap="round"
      />

      {/* Camisa */}
      <path
        d="M92 80 L58 94 L30 134 L62 152 L76 136 V226 Q76 238 90 238 H150 Q164 238 164 226 V136 L178 152 L210 134 L182 94 L148 80 Q134 96 120 96 Q106 96 92 80 Z"
        fill={C.verdeMedio}
      />
      {/* Puños de las mangas */}
      <path d="M30 134 L62 152 L71 137 L40 119 Z" fill={C.verde} />
      <path d="M210 134 L178 152 L169 137 L200 119 Z" fill={C.verde} />
      {/* Costuras de hombro */}
      <path
        d="M76 100 L84 132 M164 100 L156 132"
        stroke={C.verdeOscuro}
        strokeWidth={4}
        strokeLinecap="round"
        opacity={0.35}
      />

      {/* Cuello y abertura */}
      <path d="M106 82 Q120 94 134 82 L120 114 Z" fill={C.crema} />
      <path
        d="M92 80 Q106 96 120 96 Q134 96 148 80 L139 71 Q128 83 120 83 Q112 83 101 71 Z"
        fill={C.verde}
      />

      {/* Tapeta y botones */}
      <path d="M120 114 V234" stroke={C.verdeOscuro} strokeWidth={4} opacity={0.45} />
      <g fill={C.mostaza}>
        <circle cx={120} cy={134} r={4.5} />
        <circle cx={120} cy={158} r={4.5} />
        <circle cx={120} cy={182} r={4.5} />
        <circle cx={120} cy={206} r={4.5} />
      </g>

      {/* Bolsillo */}
      <rect
        x={132}
        y={138}
        width={24}
        height={28}
        rx={4}
        fill={C.verde}
        stroke={C.crema}
        strokeWidth={2.5}
        strokeDasharray="2 5"
        strokeLinecap="round"
      />

      {/* Pliegues y bajo cosido */}
      <path
        d="M90 158 Q96 190 90 218 M150 182 Q145 204 150 222"
        fill="none"
        stroke={C.verdeOscuro}
        strokeWidth={4}
        strokeLinecap="round"
        opacity={0.3}
      />
      <path
        d="M84 227 H156"
        stroke={C.crema}
        strokeWidth={3}
        strokeDasharray="2 6"
        strokeLinecap="round"
        opacity={0.7}
      />
    </svg>
  );
}

/** Furgoneta de mudanzas de perfil, con cajas de cartón en el techo. Sin texto ni logo. */
export function FurgonetaMudanzas({ className }: ObjetoProps) {
  return (
    <svg viewBox="0 0 330 218" className={className} aria-hidden="true" focusable="false">
      <Sombra cx={165} cy={202} rx={142} />

      {/* Cajas de cartón sobre el techo */}
      <rect x={52} y={18} width={64} height={38} rx={4} fill={C.crema2} />
      <rect x={80} y={18} width={8} height={38} fill={C.borde} />
      <path d="M52 32 H116" stroke={C.borde} strokeWidth={4} />
      <rect x={124} y={28} width={54} height={30} rx={4} fill={C.mostaza} />
      <rect x={147} y={28} width={8} height={30} fill={C.terracotaClaro} />
      <path d="M124 40 H178" stroke={C.terracotaClaro} strokeWidth={4} />
      {/* Baca */}
      <path
        d="M42 62 H196 M58 56 V62 M110 56 V62 M162 56 V62"
        stroke={C.verdeOscuro}
        strokeWidth={6}
        strokeLinecap="round"
      />

      {/* Caja de carga (lateral liso, sin logo) */}
      <rect x={28} y={64} width={176} height={104} rx={16} fill={C.papel} />
      <rect
        x={46}
        y={80}
        width={140}
        height={56}
        rx={12}
        fill={C.crema}
        stroke={C.borde}
        strokeWidth={3}
        strokeDasharray="2 7"
        strokeLinecap="round"
      />
      <path d="M42 74 V158" stroke={C.borde} strokeWidth={4} strokeLinecap="round" />
      <circle cx={50} cy={116} r={4} fill={C.verdeOscuro} opacity={0.6} />
      <rect x={28} y={142} width={176} height={15} fill={C.terracota} />

      {/* Cabina */}
      <path
        d="M198 168 V94 Q198 80 212 78 L238 76 Q254 76 264 90 L284 116 Q304 122 308 138 V156 Q308 168 296 168 Z"
        fill={C.terracota}
      />
      <polygon points="198,142 308,142 308,157 198,157" fill={C.verde} />
      {/* Ventanilla */}
      <path d="M212 88 H236 Q247 88 254 99 L265 115 H212 Z" fill={C.crema2} />
      <path d="M239 88 V115" stroke={C.terracotaOscuro} strokeWidth={4} />
      {/* Puerta y maneta */}
      <path
        d="M208 122 H270 V164"
        fill="none"
        stroke={C.terracotaOscuro}
        strokeWidth={4}
        strokeLinecap="round"
        opacity={0.65}
      />
      <rect x={248} y={128} width={18} height={6} rx={3} fill={C.verdeOscuro} />
      {/* Retrovisor, faro y parachoques */}
      <path d="M264 106 L279 100" stroke={C.verdeOscuro} strokeWidth={6} strokeLinecap="round" />
      <ellipse cx={283} cy={98} rx={7} ry={10} fill={C.verde} />
      <circle cx={299} cy={134} r={8} fill={C.mostaza} />
      <rect x={290} y={156} width={24} height={14} rx={7} fill={C.verdeOscuro} />
      <rect x={18} y={156} width={26} height={14} rx={7} fill={C.verdeOscuro} />

      {/* Ruedas */}
      <circle cx={84} cy={168} r={32} fill={C.verdeOscuro} opacity={0.14} />
      <circle cx={262} cy={168} r={32} fill={C.verdeOscuro} opacity={0.14} />
      <circle cx={84} cy={170} r={26} fill={C.verdeOscuro} />
      <circle cx={262} cy={170} r={26} fill={C.verdeOscuro} />
      <circle cx={84} cy={170} r={12} fill={C.crema2} />
      <circle cx={262} cy={170} r={12} fill={C.crema2} />
      <circle cx={84} cy={170} r={5} fill={C.mostaza} />
      <circle cx={262} cy={170} r={5} fill={C.mostaza} />
    </svg>
  );
}

/**
 * Cartel colgante «ABIERTO» con dos cadenitas.
 * Pensado para balancearse: animar con `transform-origin: 50% 0`
 * (el eje queda en la parte superior, entre los dos ganchos).
 */
export function CartelAbierto({ className }: ObjetoProps) {
  return (
    <svg viewBox="0 0 240 214" className={className} aria-hidden="true" focusable="false">
      {/* Cadenitas */}
      <path
        d="M62 16 V80 M178 16 V80"
        stroke={C.verdeOscuro}
        strokeWidth={6}
        strokeDasharray="0.1 11"
        strokeLinecap="round"
      />
      {/* Ganchos superiores */}
      <circle cx={62} cy={11} r={7} fill="none" stroke={C.mostaza} strokeWidth={5} />
      <circle cx={178} cy={11} r={7} fill="none" stroke={C.mostaza} strokeWidth={5} />

      {/* Tabla del cartel */}
      <rect x={20} y={84} width={200} height={104} rx={22} fill={C.verde} />

      {/* Cenefa de toldo sobre el borde superior */}
      <g>
        <circle cx={32} cy={84} r={12} fill={C.terracota} />
        <circle cx={57} cy={84} r={12} fill={C.crema} />
        <circle cx={82} cy={84} r={12} fill={C.terracota} />
        <circle cx={107} cy={84} r={12} fill={C.crema} />
        <circle cx={132} cy={84} r={12} fill={C.terracota} />
        <circle cx={157} cy={84} r={12} fill={C.crema} />
        <circle cx={182} cy={84} r={12} fill={C.terracota} />
        <circle cx={207} cy={84} r={12} fill={C.crema} />
      </g>

      {/* Argollas de sujeción */}
      <circle cx={62} cy={84} r={7} fill={C.mostaza} stroke={C.verdeOscuro} strokeWidth={3} />
      <circle cx={178} cy={84} r={7} fill={C.mostaza} stroke={C.verdeOscuro} strokeWidth={3} />

      {/* Borde interior cosido */}
      <rect
        x={33}
        y={103}
        width={174}
        height={72}
        rx={15}
        fill="none"
        stroke={C.crema}
        strokeWidth={3}
        strokeDasharray="2 8"
        strokeLinecap="round"
        opacity={0.85}
      />

      <text
        x={120}
        y={146}
        textAnchor="middle"
        fontSize={31}
        fontWeight={700}
        letterSpacing={2}
        fill={C.crema}
      >
        ABIERTO
      </text>
      <path d="M74 162 H166" stroke={C.mostaza} strokeWidth={5} strokeLinecap="round" />
      <circle cx={60} cy={162} r={4} fill={C.mostaza} />
      <circle cx={180} cy={162} r={4} fill={C.mostaza} />
    </svg>
  );
}

/**
 * Pegatina circular dentada tipo sello, vacía por dentro:
 * el precio (si hace falta) lo pone otro código encima, centrado.
 */
export function PegatinaPrecio({ className }: ObjetoProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <polygon
        points="100.0,6.0 110.7,18.7 124.3,9.2 131.4,24.2 147.0,18.6 149.9,34.9 166.5,33.5 165.1,50.1 181.4,53.0 175.8,68.6 190.8,75.7 181.3,89.3 194.0,100.0 181.3,110.7 190.8,124.3 175.8,131.4 181.4,147.0 165.1,149.9 166.5,166.5 149.9,165.1 147.0,181.4 131.4,175.8 124.3,190.8 110.7,181.3 100.0,194.0 89.3,181.3 75.7,190.8 68.6,175.8 53.0,181.4 50.1,165.1 33.5,166.5 34.9,149.9 18.6,147.0 24.2,131.4 9.2,124.3 18.7,110.7 6.0,100.0 18.7,89.3 9.2,75.7 24.2,68.6 18.6,53.0 34.9,50.1 33.5,33.5 50.1,34.9 53.0,18.6 68.6,24.2 75.7,9.2 89.3,18.7"
        fill={C.mostaza}
        stroke={C.terracotaOscuro}
        strokeWidth={2}
        strokeLinejoin="round"
        opacity={0.98}
      />
      <circle cx={100} cy={100} r={70} fill={C.papel} />
      <circle
        cx={100}
        cy={100}
        r={59}
        fill="none"
        stroke={C.terracota}
        strokeWidth={3}
        strokeDasharray="3 7"
        strokeLinecap="round"
      />
      {/* Brillo suave en el anillo dentado, fuera del centro libre */}
      <path
        d="M46 62 Q58 36 88 25"
        fill="none"
        stroke={C.crema}
        strokeWidth={6}
        strokeLinecap="round"
        opacity={0.65}
      />
    </svg>
  );
}
