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
/* Piezas de azotea                                                    */
/*                                                                     */
/* Cada detalle del remate es una pieza separada, dibujada en el       */
/* mismo estilo Eixample y pegada después en la capa de fachadas.      */
/* Todas apoyan su base en la misma línea de azotea (y) y el copete    */
/* frontal les tapa el pie, así ninguna queda flotando sobre la        */
/* cumbrera como pasaba con el remate anterior.                        */
/* ------------------------------------------------------------------ */

/** Chimenea de ladrillo con sombrerete, bocas y babero de base. */
function ChimeneaAzotea({ x, y, alto = 38 }: { x: number; y: number; alto?: number }) {
  const arriba = y - alto;
  return (
    <g>
      <ellipse cx={x + 3} cy={y - 1} rx="17" ry="4" fill={C.verdeOscuro} opacity="0.18" />
      <polygon points={`${x - 15},${y} ${x - 9},${y - 8} ${x + 11},${y - 8} ${x + 17},${y}`} fill={C.terracotaOscuro} />
      <rect x={x - 9} y={arriba + 7} width="18" height={alto - 7} fill="#B85A38" />
      <rect x={x + 3} y={arriba + 7} width="6" height={alto - 7} fill={C.terracotaOscuro} opacity="0.72" />
      {[0.34, 0.58, 0.82].map((f) => (
        <line key={f} x1={x - 9} y1={arriba + alto * f} x2={x + 9} y2={arriba + alto * f} stroke={C.terracotaOscuro} strokeWidth="1.6" opacity="0.55" />
      ))}
      <polygon points={`${x - 13},${arriba + 8} ${x - 10},${arriba} ${x + 10},${arriba} ${x + 13},${arriba + 8}`} fill={C.borde} />
      <rect x={x - 7} y={arriba - 5} width="5" height="6" rx="1.5" fill={C.verdeOscuro} />
      <rect x={x + 2} y={arriba - 5} width="5" height="6" rx="1.5" fill={C.verdeOscuro} />
    </g>
  );
}

/** Casetón de azotea con tejadillo de teja, puerta y ventanuco. */
function CasetonAzotea({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x + 4} cy={y - 1} rx="34" ry="4.5" fill={C.verdeOscuro} opacity="0.18" />
      <rect x={x - 27} y={y - 30} width="54" height="30" fill={C.crema2} />
      <rect x={x + 14} y={y - 30} width="13" height="30" fill={C.borde} opacity="0.65" />
      <rect x={x - 29} y={y - 34} width="58" height="6" rx="2" fill={C.borde} />
      <polygon points={`${x - 32},${y - 33} ${x - 18},${y - 45} ${x + 18},${y - 45} ${x + 32},${y - 33}`} fill={C.terracota} />
      <path d={`M ${x - 24} ${y - 38} h 48 M ${x - 14} ${y - 42} h 28`} stroke={C.terracotaOscuro} strokeWidth="2" opacity="0.6" />
      <rect x={x - 19} y={y - 48} width="38" height="5" rx="2.5" fill={C.terracotaOscuro} />
      <path d={`M ${x - 16} ${y} v -17 a 7 7 0 0 1 14 0 v 17 Z`} fill={C.verde} />
      <circle cx={x - 5} cy={y - 9} r="1.8" fill={C.mostaza} />
      <rect x={x + 7} y={y - 24} width="13" height="15" rx="2" fill={C.verdeOscuro} />
      <path d={`M ${x + 13.5} ${y - 24} v 15 M ${x + 7} ${y - 16.5} h 13`} stroke={C.crema2} strokeWidth="1.8" />
    </g>
  );
}

/** Barandilla de azotea con barrotes y remates. */
function BarandillaAzotea({ x, y, ancho }: { x: number; y: number; ancho: number }) {
  const barrotes = Array.from({ length: Math.floor(ancho / 13) + 1 }, (_, i) => x + 4 + i * 13);
  return (
    <g stroke={C.verdeOscuro} strokeLinecap="round">
      <line x1={x} y1={y - 20} x2={x + ancho} y2={y - 20} strokeWidth="3" />
      <line x1={x} y1={y - 4} x2={x + ancho} y2={y - 4} strokeWidth="2.4" />
      {barrotes.map((bx) => (
        <line key={bx} x1={bx} y1={y - 20} x2={bx} y2={y - 2} strokeWidth="2.2" />
      ))}
      <circle cx={x} cy={y - 23} r="3" fill={C.verdeOscuro} stroke="none" />
      <circle cx={x + ancho} cy={y - 23} r="3" fill={C.verdeOscuro} stroke="none" />
    </g>
  );
}

/** Macetero corrido con plantas y flores de azotea. */
function MaceteroAzotea({ x, y, ancho = 58 }: { x: number; y: number; ancho?: number }) {
  const plantas = [0.14, 0.36, 0.58, 0.8].map((f) => x + ancho * f);
  return (
    <g>
      <ellipse cx={x + ancho / 2 + 3} cy={y - 1} rx={ancho / 2} ry="4" fill={C.verdeOscuro} opacity="0.16" />
      {plantas.map((px, i) => (
        <g key={px}>
          <ellipse cx={px - 7} cy={y - 19 - (i % 2) * 3} rx="10" ry="7" fill={i % 2 ? C.verde : C.verdeMedio} transform={`rotate(-18 ${px - 7} ${y - 19})`} />
          <ellipse cx={px + 7} cy={y - 21 - ((i + 1) % 2) * 3} rx="10" ry="7" fill={i % 2 ? C.verdeMedio : C.verde} transform={`rotate(16 ${px + 7} ${y - 21})`} />
          <ellipse cx={px} cy={y - 26 - (i % 2) * 2} rx="9" ry="8" fill={C.verdeMedio} />
          <circle cx={px - 4} cy={y - 24} r="2.6" fill={i % 2 ? C.mostaza : C.terracotaClaro} />
          <circle cx={px + 6} cy={y - 20} r="2.3" fill={i % 2 ? C.terracotaClaro : C.mostaza} />
        </g>
      ))}
      <polygon points={`${x},${y - 12} ${x + ancho},${y - 12} ${x + ancho - 5},${y} ${x + 5},${y}`} fill={C.terracota} />
      <rect x={x - 2} y={y - 16} width={ancho + 4} height="5" rx="2.5" fill={C.terracotaOscuro} />
    </g>
  );
}

/** Tendal con postes, cuerda combada, camisa y toalla. */
function RopaTendida({ x, y, ancho = 82 }: { x: number; y: number; ancho?: number }) {
  const cuerdaY = y - 31;
  return (
    <g>
      <ellipse cx={x + ancho / 2 + 3} cy={y - 1} rx={ancho / 2} ry="4" fill={C.verdeOscuro} opacity="0.14" />
      <path d={`M ${x + 3} ${y} V ${cuerdaY - 3} M ${x + ancho - 3} ${y} V ${cuerdaY - 3}`} stroke={C.verdeOscuro} strokeWidth="3" strokeLinecap="round" />
      <path d={`M ${x + 3} ${cuerdaY} Q ${x + ancho / 2} ${cuerdaY + 9} ${x + ancho - 3} ${cuerdaY}`} fill="none" stroke={C.verdeOscuro} strokeWidth="2" opacity="0.75" />
      {/* camisa mostaza */}
      <path
        d={`M ${x + 18} ${cuerdaY + 3} l 8 -3 q 5 4 10 0 l 8 3 l 5 11 l -8 3 v 17 h -24 v -17 l -8 -3 Z`}
        fill={C.mostaza}
      />
      {/* toalla crema a rayas */}
      <path d={`M ${x + 52} ${cuerdaY + 5} h 22 l -2 27 h -18 Z`} fill={C.papel} stroke={C.borde} strokeWidth="2" />
      <path d={`M ${x + 53} ${cuerdaY + 23} h 20 M ${x + 54} ${cuerdaY + 28} h 18`} stroke={C.terracotaClaro} strokeWidth="2.4" />
      {[20, 42, 54, 72].map((dx) => (
        <rect key={dx} x={x + dx} y={cuerdaY - 1} width="3.5" height="7" rx="1.5" fill={C.terracotaOscuro} />
      ))}
    </g>
  );
}

/**
 * Remate continuo de azotea para un grupo casa-tienda-casa.
 *
 * Sustituye las tres losas trapezoidales separadas de antes, que
 * dejaban muescas en V de cielo entre edificio y edificio y
 * detalles flotando sobre la cumbrera. Ahora hay una azotea plana
 * corrida con pretil trasero, suelo de azotea, copete de teja
 * continuo con su textura, cornisa con dentículos y los detalles
 * como piezas separadas apoyadas en la azotea. La variante cambia
 * la colocación para que los tres grupos no se repitan idénticos.
 */
function RemateAzotea({ x, variante }: { x: number; variante: number }) {
  const ancho = 674;
  const idRecorte = `remate-azotea-${variante}`;
  const juntas = Array.from({ length: 40 }, (_, i) => x - 2 + i * 18);
  const denticulos = Array.from({ length: 40 }, (_, i) => x - 14 + i * 18);
  return (
    <g>
      <defs>
        <clipPath id={idRecorte}>
          <polygon points={`${x - 22},112 ${x - 22},92 ${x + ancho + 22},92 ${x + ancho + 22},112`} />
        </clipPath>
      </defs>

      {/* Pretil trasero y suelo de la azotea */}
      <polygon points={`${x - 22},94 ${x + ancho + 22},94 ${x + ancho + 2},82 ${x - 2},82`} fill="#E7D3AE" />
      <path d={`M ${x + 70} 92 L ${x + 88} 80 M ${x + 250} 92 L ${x + 262} 80 M ${x + 430} 92 L ${x + 422} 80 M ${x + 590} 92 L ${x + 574} 80`} stroke={C.borde} strokeWidth="2" opacity="0.8" />
      <rect x={x - 22} y="74" width={ancho + 44} height="8" fill={C.crema2} />
      <rect x={x - 24} y="71" width={ancho + 48} height="5" fill={C.borde} />

      {/* Detalles por separado, apoyados en la azotea (base y=92).
          El copete frontal de después les tapa el pie */}
      {variante === 0 && (
        <>
          <ChimeneaAzotea x={x + 66} y={92} alto={40} />
          <BarandillaAzotea x={x + 102} y={92} ancho={62} />
          <MaceteroAzotea x={x + 172} y={92} ancho={58} />
          <CasetonAzotea x={x + 292} y={92} />
          <RopaTendida x={x + 356} y={92} ancho={84} />
          <ChimeneaAzotea x={x + 508} y={92} alto={34} />
          <BarandillaAzotea x={x + 548} y={92} ancho={58} />
          <MaceteroAzotea x={x + 612} y={92} ancho={56} />
        </>
      )}
      {variante === 1 && (
        <>
          <BarandillaAzotea x={x + 38} y={92} ancho={58} />
          <MaceteroAzotea x={x + 104} y={92} ancho={58} />
          <ChimeneaAzotea x={x + 190} y={92} alto={36} />
          <RopaTendida x={x + 232} y={92} ancho={86} />
          <CasetonAzotea x={x + 382} y={92} />
          <ChimeneaAzotea x={x + 492} y={92} alto={42} />
          <BarandillaAzotea x={x + 540} y={92} ancho={58} />
          <MaceteroAzotea x={x + 606} y={92} ancho={58} />
        </>
      )}
      {variante === 2 && (
        <>
          <ChimeneaAzotea x={x + 58} y={92} alto={34} />
          <CasetonAzotea x={x + 162} y={92} />
          <BarandillaAzotea x={x + 226} y={92} ancho={58} />
          <MaceteroAzotea x={x + 292} y={92} ancho={58} />
          <ChimeneaAzotea x={x + 402} y={92} alto={40} />
          <RopaTendida x={x + 452} y={92} ancho={84} />
          <MaceteroAzotea x={x + 574} y={92} ancho={58} />
        </>
      )}

      {/* Copete de teja continuo, sin muescas entre edificios */}
      <polygon points={`${x - 22},112 ${x - 22},92 ${x + ancho + 22},92 ${x + ancho + 22},112`} fill={C.terracota} />
      <g clipPath={`url(#${idRecorte})`}>
        <rect x={x - 22} y="92" width={ancho + 44} height="7" fill={C.terracotaClaro} opacity="0.42" />
        <rect x={x - 22} y="104" width={ancho + 44} height="8" fill={C.terracotaOscuro} opacity="0.36" />
        {juntas.map((jx) => (
          <path key={jx} d={`M ${jx} 92 q 4 10 0 20`} fill="none" stroke={C.terracotaOscuro} strokeWidth="2.2" opacity="0.5" />
        ))}
        <path d={`M ${x - 22} 99 h ${ancho + 44} M ${x - 22} 106 h ${ancho + 44}`} stroke={C.terracotaOscuro} strokeWidth="2.2" opacity="0.5" />
        {/* Baberos en las juntas entre edificios, sin abrir hueco */}
        {[x + 190, x + 486].map((sx) => (
          <polygon key={sx} points={`${sx - 5},112 ${sx - 3},92 ${sx + 3},92 ${sx + 5},112`} fill={C.terracotaOscuro} opacity="0.55" />
        ))}
      </g>
      <rect x={x - 22} y="88" width={ancho + 44} height="7" fill={C.terracotaOscuro} />
      <line x1={x - 22} y1="90.5" x2={x + ancho + 22} y2="90.5" stroke={C.terracotaClaro} strokeWidth="2" opacity="0.8" />

      {/* Cornisa con dentículos y sombra sobre la fachada */}
      <rect x={x - 22} y="110" width={ancho + 44} height="5" fill={C.borde} />
      {denticulos.map((dx) => (
        <rect key={dx} x={dx} y="115" width="7" height="4" fill={C.borde} opacity="0.72" />
      ))}
      <rect x={x - 22} y="119" width={ancho + 44} height="4" fill={C.verdeOscuro} opacity="0.14" />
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
      {/* Misma técnica que la escena de FAQ: edificios Eixample
          generados por separado como piezas (casa, tienda y casa
          de la imagen elegida por el usuario), compuestos en
          capas y repetidos a lo ancho de la calle. Las hojas de
          puerta van cerradas sobre cada portal. Los assets ya se
          sirven en /faqs, así que no añaden peso nuevo */}
      <g data-capa="fachadas">
        {[-70, 604, 1278].map((x) => (
          <g key={x}>
            <image href="/images/casa-izq-eixample-faq-v2.svg" x={x} y="105" width="190" height="295" />
            <image href="/images/tienda-eixample-faq.svg" x={x + 190} y="105" width="296" height="295" />
            <image href="/images/casa-der-eixample-faq-v2.svg" x={x + 486} y="105" width="188" height="295" />
            <image href="/images/puerta-izq-eixample-faq.svg" x={x + 116} y="263" width="43" height="125" />
            <image href="/images/puerta-der-eixample-faq.svg" x={x + 625} y="281" width="40" height="106" />
          </g>
        ))}
        {/* Remate de azotea continuo por grupo, con cada detalle
            como pieza separada apoyada en la azotea. Va en la
            capa de fachadas, así que se mueve con su parallax.
            La variante evita que los tres grupos se repitan
            idénticos a lo ancho de la calle */}
        {[-70, 604, 1278].map((x, variante) => (
          <RemateAzotea key={`azotea-${x}`} x={x} variante={variante} />
        ))}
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
