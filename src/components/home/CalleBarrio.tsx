/**
 * CalleBarrio — escena ilustrada en capas de la calle del barrio.
 *
 * Ilustración SVG plana estilo «capas recortadas» (Firewatch) para el hero
 * del revamp «Barrio cálido». Es solo presentacional: cada capa es un <g>
 * con data-capa («cielo», «tejados», «fachadas», «acera») para que el código
 * de animación pueda desplazarlas con parallax.
 *
 * Las siluetas se extienden por debajo del borde inferior del viewBox
 * (hasta y=400) para que al mover una capa no aparezcan huecos. El fondo
 * es transparente: la capa de cielo solo trae sol, nubes y pájaros.
 */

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

/* ------------------------------------------------------------------ */
/* Piezas reutilizables                                                */
/* ------------------------------------------------------------------ */

function Nube({ x, y, escala = 1, opacidad = 0.95 }: { x: number; y: number; escala?: number; opacidad?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`} opacity={opacidad}>
      <ellipse cx="6" cy="10" rx="58" ry="16" fill={C.crema2} />
      <ellipse cx="0" cy="4" rx="52" ry="18" fill={C.papel} />
      <ellipse cx="-30" cy="10" rx="34" ry="13" fill={C.papel} />
      <ellipse cx="34" cy="10" rx="38" ry="14" fill={C.papel} />
      <ellipse cx="2" cy="-8" rx="30" ry="16" fill={C.papel} />
    </g>
  );
}

function Sol({ x, y }: { x: number; y: number }) {
  const rayos = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6);
  return (
    <g>
      <circle cx={x} cy={y} r="66" fill={C.mostaza} opacity="0.18" />
      <circle cx={x} cy={y} r="52" fill={C.mostaza} opacity="0.22" />
      {rayos.map((angulo, i) => (
        <line
          key={i}
          x1={x + Math.cos(angulo) * 52}
          y1={y + Math.sin(angulo) * 52}
          x2={x + Math.cos(angulo) * (i % 2 === 0 ? 74 : 66)}
          y2={y + Math.sin(angulo) * (i % 2 === 0 ? 74 : 66)}
          stroke={C.mostaza}
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.55"
        />
      ))}
      <circle cx={x} cy={y} r="40" fill={C.mostaza} />
      <circle cx={x - 12} cy={y - 12} r="26" fill={C.terracotaClaro} opacity="0.35" />
    </g>
  );
}

function Pajaro({ x, y, escala = 1 }: { x: number; y: number; escala?: number }) {
  return (
    <path
      d={`M ${x} ${y} q ${7 * escala} ${-6 * escala} ${14 * escala} 0 q ${7 * escala} ${-6 * escala} ${14 * escala} 0`}
      fill="none"
      stroke={C.verdeMedio}
      strokeWidth="2.5"
      strokeLinecap="round"
      opacity="0.65"
    />
  );
}

/** Ventana con contraventanas opcionales y jardinera opcional. (x, y) = esquina superior izquierda del cristal. */
function Ventana({
  x,
  y,
  contraventana,
  jardinera = false,
}: {
  x: number;
  y: number;
  contraventana?: string;
  jardinera?: boolean;
}) {
  return (
    <g>
      {contraventana && (
        <>
          <rect x={x - 15} y={y - 2} width="13" height="48" rx="3" fill={contraventana} />
          <rect x={x + 36} y={y - 2} width="13" height="48" rx="3" fill={contraventana} />
          {[10, 20, 30].map((dy) => (
            <g key={dy} stroke={C.verdeOscuro} strokeWidth="1.6" opacity="0.25">
              <line x1={x - 13} y1={y + dy} x2={x - 4} y2={y + dy} />
              <line x1={x + 38} y1={y + dy} x2={x + 47} y2={y + dy} />
            </g>
          ))}
        </>
      )}
      <rect x={x - 3} y={y - 3} width="40" height="50" rx="5" fill={C.papel} />
      <rect x={x} y={y} width="34" height="44" rx="3" fill={C.verdeOscuro} />
      <polygon points={`${x + 4},${y + 40} ${x + 18},${y + 4} ${x + 26},${y + 4} ${x + 12},${y + 40}`} fill={C.papel} opacity="0.16" />
      <line x1={x + 17} y1={y} x2={x + 17} y2={y + 44} stroke={C.papel} strokeWidth="3" />
      <line x1={x} y1={y + 22} x2={x + 34} y2={y + 22} stroke={C.papel} strokeWidth="3" />
      <rect x={x - 6} y={y + 47} width="46" height="5" rx="2.5" fill={C.borde} />
      {jardinera && (
        <g>
          <rect x={x - 4} y={y + 52} width="42" height="10" rx="3" fill={C.terracota} />
          {[-1, 9, 19, 29].map((dx, i) => (
            <g key={dx}>
              <circle cx={x + dx + 4} cy={y + 51} r="7" fill={i % 2 ? C.verdeMedio : C.verde} />
              <circle cx={x + dx + 1} cy={y + 47} r="3" fill={i % 2 ? C.mostaza : C.terracotaClaro} />
            </g>
          ))}
        </g>
      )}
    </g>
  );
}

/** Balcón con puerta acristalada, barandilla y plantas. (x, y) = centro superior de la puerta. */
function Balcon({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 19} y={y - 3} width="38" height="60" rx="5" fill={C.papel} />
      <rect x={x - 16} y={y} width="32" height="57" rx="3" fill={C.verdeOscuro} />
      <polygon points={`${x - 12},${y + 52} ${x + 2},${y + 5} ${x + 9},${y + 5} ${x - 5},${y + 52}`} fill={C.papel} opacity="0.16" />
      <line x1={x} y1={y} x2={x} y2={y + 57} stroke={C.papel} strokeWidth="3" />
      {/* plantas tras la barandilla */}
      <circle cx={x - 26} cy={y + 44} r="11" fill={C.verdeMedio} />
      <circle cx={x + 26} cy={y + 44} r="11" fill={C.verde} />
      <circle cx={x - 30} cy={y + 38} r="3.5" fill={C.terracotaClaro} />
      <circle cx={x + 22} cy={y + 37} r="3.5" fill={C.mostaza} />
      <path d={`M ${x - 34} ${y + 50} h 16 l -3 10 h -10 Z`} fill={C.terracota} />
      <path d={`M ${x + 18} ${y + 50} h 16 l -3 10 h -10 Z`} fill={C.terracotaOscuro} />
      {/* barandilla y losa */}
      {[-36, -24, -12, 0, 12, 24, 36].map((dx) => (
        <line key={dx} x1={x + dx} y1={y + 34} x2={x + dx} y2={y + 60} stroke={C.verdeOscuro} strokeWidth="2.6" />
      ))}
      <rect x={x - 40} y={y + 31} width="80" height="5" rx="2.5" fill={C.verdeOscuro} />
      <rect x={x - 44} y={y + 60} width="88" height="7" rx="3" fill={C.borde} />
    </g>
  );
}

/** Toldo de tienda a rayas con borde festoneado. (x, y) = esquina superior izquierda. */
function Toldo({ x, y, ancho, color }: { x: number; y: number; ancho: number; color: string }) {
  const rayas = 8;
  return (
    <g>
      {Array.from({ length: rayas }, (_, i) => {
        const arribaX = x + 10 + (i * (ancho - 20)) / rayas;
        const arribaAncho = (ancho - 20) / rayas;
        const abajoX = x + (i * ancho) / rayas;
        const abajoAncho = ancho / rayas;
        const relleno = i % 2 === 0 ? color : C.crema;
        return (
          <g key={i}>
            <polygon
              points={`${arribaX},${y} ${arribaX + arribaAncho},${y} ${abajoX + abajoAncho},${y + 26} ${abajoX},${y + 26}`}
              fill={relleno}
            />
            <circle cx={abajoX + abajoAncho / 2} cy={y + 26} r={abajoAncho / 2} fill={relleno} />
          </g>
        );
      })}
      <rect x={x + 6} y={y - 4} width={ancho - 12} height="6" rx="3" fill={C.verdeOscuro} opacity="0.35" />
    </g>
  );
}

/** Escaparate de tienda con estanterías y botes, sin ningún rótulo. */
function Escaparate({ x, y, ancho }: { x: number; y: number; ancho: number }) {
  const botes = [0.14, 0.34, 0.54, 0.74, 0.9];
  return (
    <g>
      <rect x={x - 4} y={y - 4} width={ancho + 8} height="72" rx="7" fill={C.verde} />
      <rect x={x} y={y} width={ancho} height="64" rx="4" fill={C.verdeOscuro} />
      <rect x={x + 8} y={y + 22} width={ancho - 16} height="4" rx="2" fill={C.borde} opacity="0.8" />
      <rect x={x + 8} y={y + 44} width={ancho - 16} height="4" rx="2" fill={C.borde} opacity="0.8" />
      {botes.map((t, i) => (
        <g key={t}>
          <rect x={x + ancho * t - 6} y={y + 8} width="12" height="14" rx="3" fill={[C.mostaza, C.terracotaClaro, C.crema, C.terracota, C.verdeMedio][i]} />
          <circle cx={x + ancho * t} cy={y + 37} r="7" fill={[C.terracota, C.mostaza, C.verdeMedio, C.crema, C.terracotaClaro][i]} />
        </g>
      ))}
      <polygon points={`${x + 14},${y + 62} ${x + 44},${y + 2} ${x + 58},${y + 2} ${x + 28},${y + 62}`} fill={C.papel} opacity="0.13" />
    </g>
  );
}

/** Puerta de portal o de tienda con arco y pomo. (x, y) = esquina superior izquierda. */
function Puerta({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <path d={`M ${x - 4} ${y + 76} V ${y + 14} a 24 14 0 0 1 48 0 V ${y + 76} Z`} fill={C.papel} />
      <path d={`M ${x} ${y + 76} V ${y + 14} a 20 11 0 0 1 40 0 V ${y + 76} Z`} fill={color} />
      <rect x={x + 8} y={y + 16} width="24" height="26" rx="4" fill={C.verdeOscuro} opacity="0.85" />
      <line x1={x + 20} y1={y + 16} x2={x + 20} y2={y + 42} stroke={color} strokeWidth="3" />
      <circle cx={x + 33} cy={y + 52} r="3.2" fill={C.mostaza} />
    </g>
  );
}

/** Maceta grande de acera con planta frondosa. (x, y) = centro de la base. */
function Maceta({ x, y, escala = 1 }: { x: number; y: number; escala?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <path d="M -4 -34 C -26 -52 -34 -66 -30 -84 C -16 -76 -6 -58 -2 -42 Z" fill={C.verdeMedio} />
      <path d="M 4 -34 C 24 -54 34 -64 32 -84 C 18 -74 8 -56 4 -42 Z" fill={C.verde} />
      <path d="M 0 -36 C -6 -60 -4 -78 2 -94 C 10 -78 10 -58 4 -40 Z" fill={C.verdeMedio} />
      <circle cx="-20" cy="-62" r="4" fill={C.terracotaClaro} />
      <circle cx="18" cy="-70" r="4" fill={C.mostaza} />
      <circle cx="0" cy="-82" r="4" fill={C.terracotaClaro} />
      <path d="M -26 -38 h 52 l -7 38 h -38 Z" fill={C.terracota} />
      <rect x="-30" y="-46" width="60" height="11" rx="4" fill={C.terracotaOscuro} />
    </g>
  );
}

/** Caja de mercado con fruta. (x, y) = esquina superior izquierda. */
function Caja({ x, y, fruta }: { x: number; y: number; fruta: string }) {
  return (
    <g>
      {[8, 24, 40, 56].map((dx, i) => (
        <circle key={dx} cx={x + dx} cy={y - 2 - (i % 2) * 5} r="9" fill={fruta} />
      ))}
      <circle cx={x + 32} cy={y - 13} r="9" fill={fruta} />
      <path d={`M ${x} ${y} h 68 l -6 30 h -56 Z`} fill={C.crema2} stroke={C.borde} strokeWidth="3" />
      <line x1={x + 4} y1={y + 11} x2={x + 64} y2={y + 11} stroke={C.borde} strokeWidth="3" />
      <line x1={x + 6} y1={y + 21} x2={x + 62} y2={y + 21} stroke={C.borde} strokeWidth="3" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Componente                                                          */
/* ------------------------------------------------------------------ */

export interface CalleBarrioProps {
  className?: string;
}

export function CalleBarrio({ className }: CalleBarrioProps) {
  return (
    <svg
      viewBox="0 0 1440 360"
      preserveAspectRatio="xMidYMax slice"
      className={className}
      aria-hidden="true"
      role="presentation"
      focusable="false"
    >
      {/* ================= Cielo: sol, nubes y pájaros ================= */}
      <g data-capa="cielo">
        <Sol x={1175} y={74} />
        <Nube x={150} y={58} escala={1.1} />
        <Nube x={470} y={38} escala={0.8} opacidad={0.85} />
        <Nube x={790} y={66} escala={1} />
        <Nube x={1010} y={34} escala={0.65} opacidad={0.8} />
        <Nube x={1360} y={120} escala={0.9} opacidad={0.9} />
        <Nube x={300} y={112} escala={0.7} opacidad={0.75} />
        <Pajaro x={560} y={92} />
        <Pajaro x={612} y={76} escala={0.75} />
        <Pajaro x={905} y={104} escala={0.85} />
      </g>

      {/* ============ Tejados lejanos y campanario ============ */}
      <g data-capa="tejados" fill={C.verdeMedio}>
        <g opacity="0.42">
          {/* chimeneas y antenas tras la silueta */}
          {[
            [96, 128], [318, 112], [528, 124], [884, 116], [1082, 122], [1296, 108],
          ].map(([x, y]) => (
            <rect key={x} x={x} y={y} width="17" height="52" rx="3" />
          ))}
          {[
            [238, 118], [742, 104], [1188, 112],
          ].map(([x, y]) => (
            <g key={x} stroke={C.verdeMedio} strokeWidth="3" strokeLinecap="round">
              <line x1={x} y1={y + 44} x2={x} y2={y} />
              <line x1={x - 12} y1={y + 10} x2={x + 12} y2={y + 10} />
              <line x1={x - 9} y1={y + 20} x2={x + 9} y2={y + 20} />
            </g>
          ))}
          {/* campanario */}
          <rect x="648" y="112" width="46" height="288" />
          <polygon points="640,114 671,76 702,114" />
          <rect x="668" y="60" width="5" height="20" rx="2" />
          {/* silueta continua de tejados, extendida hasta y=400 */}
          <path d="M -40 400 V 196 L 46 152 L 138 196 H 212 L 292 142 L 378 190 H 462 L 540 150 L 626 194 H 716 L 790 140 L 872 188 H 958 L 1036 148 L 1120 192 H 1204 L 1284 138 L 1370 186 H 1480 V 400 Z" />
        </g>
        {/* ventanitas lejanas y arco del campanario */}
        <g fill={C.crema} opacity="0.55">
          {[
            [70, 182], [300, 172], [552, 180], [798, 168], [1046, 178], [1292, 166],
          ].map(([x, y]) => (
            <rect key={x} x={x} y={y} width="11" height="15" rx="4" />
          ))}
          <path d="M 660 158 v -18 a 11 11 0 0 1 22 0 v 18 Z" />
        </g>
      </g>

      {/* ================= Fachadas del barrio ================= */}
      <g data-capa="fachadas">
        {/* Casa 1 — tienda con toldo terracota */}
        <g>
          <rect x="-30" y="182" width="224" height="218" fill={C.crema2} />
          <polygon points="-42,186 82,146 206,186" fill={C.terracota} />
          <rect x="140" y="138" width="18" height="34" rx="3" fill={C.terracotaOscuro} />
          <Ventana x={26} y={202} contraventana={C.verdeMedio} jardinera />
          <Ventana x={116} y={202} contraventana={C.verdeMedio} />
          <Toldo x={18} y={272} ancho={150} color={C.terracota} />
          <Escaparate x={30} y={306} ancho={126} />
        </g>

        {/* Casa 2 — alta, balcón y portal */}
        <g>
          <rect x="186" y="148" width="196" height="252" fill={C.papel} />
          <rect x="178" y="138" width="212" height="14" rx="5" fill={C.terracotaOscuro} />
          <Ventana x={222} y={168} contraventana={C.terracotaClaro} />
          <Ventana x={306} y={168} contraventana={C.terracotaClaro} jardinera />
          <Balcon x={284} y={228} />
          <Ventana x={200} y={234} />
          <Puerta x={322} y={292} color={C.verde} />
          <Ventana x={222} y={300} contraventana={C.verdeMedio} />
          <rect x="196" y="222" width="176" height="5" fill={C.borde} opacity="0.8" />
        </g>

        {/* Casa 3 — tienda con toldo verde */}
        <g>
          <rect x="374" y="188" width="220" height="212" fill={C.crema} />
          <polygon points="362,192 484,152 606,192" fill={C.verde} />
          <Ventana x={414} y={208} contraventana={C.terracota} jardinera />
          <Ventana x={504} y={208} contraventana={C.terracota} />
          <Toldo x={402} y={276} ancho={164} color={C.verdeMedio} />
          <Escaparate x={414} y={310} ancho={140} />
        </g>

        {/* Casa 4 — balcón y tienda pequeña terracota */}
        <g>
          <rect x="586" y="158" width="206" height="242" fill={C.crema2} />
          <rect x="578" y="148" width="222" height="14" rx="5" fill={C.verde} />
          <rect x="730" y="118" width="17" height="34" rx="3" fill={C.terracotaOscuro} />
          <Ventana x={618} y={178} contraventana={C.verdeMedio} />
          <Ventana x={712} y={178} contraventana={C.verdeMedio} jardinera />
          <Balcon x={650} y={230} />
          <Toldo x={700} y={284} ancho={84} color={C.terracota} />
          <Escaparate x={708} y={316} ancho={68} />
        </g>

        {/* Casa 5 — tienda con toldo verde */}
        <g>
          <rect x="784" y="192" width="228" height="208" fill={C.papel} />
          <polygon points="772,196 898,156 1024,196" fill={C.terracotaOscuro} />
          <Ventana x={826} y={212} contraventana={C.verde} />
          <Ventana x={924} y={212} contraventana={C.verde} jardinera />
          <Toldo x={814} y={278} ancho={168} color={C.verdeMedio} />
          <Escaparate x={826} y={312} ancho={144} />
        </g>

        {/* Casa 6 — alta, balcón y portal */}
        <g>
          <rect x="1004" y="152" width="206" height="248" fill={C.crema2} />
          <rect x="996" y="142" width="222" height="14" rx="5" fill={C.terracota} />
          <Ventana x={1040} y={172} contraventana={C.verdeMedio} jardinera />
          <Ventana x={1126} y={172} contraventana={C.verdeMedio} />
          <Balcon x={1072} y={232} />
          <Ventana x={1148} y={238} />
          <Puerta x={1146} y={294} color={C.terracotaOscuro} />
          <rect x="1014" y="226" width="186" height="5" fill={C.borde} opacity="0.8" />
        </g>

        {/* Casa 7 — tienda con toldo terracota, recortada a la derecha */}
        <g>
          <rect x="1202" y="182" width="272" height="218" fill={C.crema} />
          <polygon points="1190,186 1338,144 1486,186" fill={C.verde} />
          <rect x="1420" y="136" width="18" height="34" rx="3" fill={C.terracotaOscuro} />
          <Ventana x={1246} y={202} contraventana={C.terracotaClaro} />
          <Ventana x={1340} y={202} contraventana={C.terracotaClaro} jardinera />
          <Toldo x={1232} y={272} ancho={168} color={C.terracota} />
          <Escaparate x={1244} y={306} ancho={144} />
        </g>

        {/* Ropa tendida entre las casas 4 y 5 */}
        <g>
          <path d="M 742 206 Q 800 224 858 208" fill="none" stroke={C.verdeOscuro} strokeWidth="2.4" opacity="0.55" />
          <path d="M 758 211 h 24 l 3 30 h -30 Z" fill={C.mostaza} />
          <path d="M 790 215 h 26 l -2 24 h -22 Z" fill={C.papel} stroke={C.borde} strokeWidth="2" />
          <path d="M 824 212 h 22 l 4 28 h -30 Z" fill={C.terracotaClaro} />
        </g>

        {/* Bajantes y un aparato de aire acondicionado */}
        <g stroke={C.borde} strokeWidth="5" strokeLinecap="round">
          <line x1="382" y1="196" x2="382" y2="400" />
          <line x1="792" y1="200" x2="792" y2="400" />
          <line x1="1210" y1="190" x2="1210" y2="400" />
        </g>
        <g>
          <rect x="880" y="246" width="38" height="28" rx="4" fill={C.crema2} stroke={C.borde} strokeWidth="2.5" />
          <circle cx="899" cy="260" r="9" fill="none" stroke={C.borde} strokeWidth="2.5" />
        </g>
      </g>

      {/* ================= Acera en primer plano ================= */}
      <g data-capa="acera">
        {/* pavimento y calzada, extendidos hasta y=400 */}
        <rect x="-40" y="344" width="1520" height="34" fill={C.crema2} />
        <rect x="-40" y="344" width="1520" height="5" fill={C.borde} />
        <rect x="-40" y="376" width="1520" height="24" fill={C.verdeOscuro} />
        <g stroke={C.borde} strokeWidth="3" opacity="0.85">
          {[90, 260, 430, 600, 770, 940, 1110, 1280].map((x) => (
            <line key={x} x1={x} y1="350" x2={x - 14} y2="376" />
          ))}
        </g>
        <g fill={C.crema} opacity="0.5">
          {[180, 520, 860, 1200].map((x) => (
            <rect key={x} x={x} y="386" width="64" height="6" rx="3" />
          ))}
        </g>

        {/* farola */}
        <g>
          <circle cx="172" cy="232" r="30" fill={C.mostaza} opacity="0.28" />
          <path d="M 128 378 V 238 q 0 -22 24 -22 h 14" fill="none" stroke={C.verdeOscuro} strokeWidth="8" strokeLinecap="round" />
          <path d="M 156 214 h 32 l -6 30 h -20 Z" fill={C.verdeOscuro} />
          <circle cx="172" cy="232" r="11" fill={C.mostaza} />
          <rect x="166" y="204" width="12" height="10" rx="3" fill={C.verdeOscuro} />
          <path d="M 114 378 h 28 l -5 -18 h -18 Z" fill={C.verdeOscuro} />
        </g>

        {/* banco */}
        <g fill={C.verde}>
          <rect x="640" y="330" width="104" height="9" rx="4" />
          <rect x="640" y="346" width="104" height="9" rx="4" />
          <rect x="636" y="360" width="112" height="9" rx="4" fill={C.terracotaOscuro} />
          <rect x="648" y="369" width="9" height="14" fill={C.verdeOscuro} />
          <rect x="728" y="369" width="9" height="14" fill={C.verdeOscuro} />
        </g>

        {/* bicicleta apoyada junto a la tienda */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="452" cy="356" r="25" stroke={C.verdeOscuro} strokeWidth="5" />
          <circle cx="546" cy="356" r="25" stroke={C.verdeOscuro} strokeWidth="5" />
          <path d="M 452 356 L 492 316 L 530 356 L 478 356 L 500 318" stroke={C.terracota} strokeWidth="6" />
          <path d="M 530 356 L 544 320 M 534 314 q 12 -6 20 2" stroke={C.verdeOscuro} strokeWidth="5" />
          <path d="M 492 316 L 486 306 M 474 304 h 24" stroke={C.verdeOscuro} strokeWidth="6" />
          <circle cx="500" cy="356" r="7" stroke={C.verdeOscuro} strokeWidth="4" />
        </g>
        <g>
          <path d="M 552 318 h 34 l -6 24 h -22 Z" fill={C.borde} />
          <circle cx="562" cy="314" r="8" fill={C.verdeMedio} />
          <circle cx="576" cy="312" r="7" fill={C.terracotaClaro} />
        </g>

        {/* cajas de mercado */}
        <Caja x={872} y={348} fruta={C.terracotaClaro} />
        <Caja x={946} y={348} fruta={C.mostaza} />
        <Caja x={909} y={316} fruta={C.verdeMedio} />

        {/* macetas */}
        <Maceta x={268} y={382} escala={0.95} />
        <Maceta x={1086} y={384} />
        <Maceta x={36} y={388} escala={1.15} />

        {/* gato sentado mirando la calle */}
        <g fill={C.verdeOscuro}>
          <path d="M 1178 382 q -4 -34 12 -40 q 18 -6 24 12 q 5 16 2 28 Z" />
          <circle cx="1198" cy="334" r="12" />
          <polygon points="1189,326 1191,314 1199,322" />
          <polygon points="1200,322 1208,314 1209,327" />
          <path d="M 1178 380 q -24 2 -30 -12 q 16 4 28 2 Z" />
        </g>

        {/* árbol recortado a la derecha */}
        <g>
          <path d="M 1406 400 q 4 -70 -6 -118 l 16 0 q -4 52 6 118 Z" fill={C.verdeOscuro} />
          <circle cx="1408" cy="238" r="58" fill={C.verde} />
          <circle cx="1358" cy="272" r="40" fill={C.verdeMedio} />
          <circle cx="1462" cy="276" r="44" fill={C.verdeOscuro} />
          <circle cx="1384" cy="222" r="6" fill={C.mostaza} />
          <circle cx="1428" cy="258" r="6" fill={C.terracotaClaro} />
          <circle cx="1366" cy="282" r="5" fill={C.mostaza} />
        </g>

        {/* arbustos de las esquinas, extendidos fuera del encuadre */}
        <g fill={C.verdeOscuro}>
          <circle cx="-16" cy="386" r="42" />
          <circle cx="52" cy="398" r="36" />
          <circle cx="1456" cy="390" r="46" />
          <circle cx="1396" cy="402" r="34" />
        </g>
        <g fill={C.verdeMedio}>
          <circle cx="8" cy="372" r="7" />
          <circle cx="1440" cy="376" r="7" />
        </g>
      </g>
    </svg>
  );
}
