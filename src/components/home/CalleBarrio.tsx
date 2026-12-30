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
        {/* Remate superior: las piezas generadas no traen tejado y
            quedaban cortadas. Cornisa principal con tejas
            terracota y cumbrera sobre cada edificio, chimeneas,
            casetones de azotea y barandilla con plantas y ropa
            tendida, en el mismo estilo, para que ningún edificio
            quede sin tejado. Va en la capa de fachadas, así que
            se mueve con su parallax */}
        {[-70, 604, 1278].map((x) => (
          <g key={`tejado-${x}`}>
            {/* Tejas y cumbrera por edificio */}
            {[
              [x, 190],
              [x + 190, 296],
              [x + 486, 188]
            ].map(([bx, bw]) => (
              <g key={bx}>
                <polygon points={`${bx - 4},112 ${bx + 14},92 ${bx + bw - 14},92 ${bx + bw + 4},112`} fill={C.terracota} />
                <rect x={bx + 12} y="88" width={bw - 24} height="7" rx="3.5" fill={C.terracotaOscuro} />
                <path d={`M ${bx + 6} 104 h ${bw - 12}`} stroke={C.terracotaOscuro} strokeWidth="3" opacity="0.55" />
                <rect x={bx - 6} y="110" width={bw + 12} height="8" rx="3" fill={C.borde} />
              </g>
            ))}
            {/* Chimeneas y casetones de azotea */}
            <g fill={C.terracotaOscuro}>
              <rect x={x + 42} y="66" width="16" height="28" rx="3" />
              <rect x={x + 38} y="62" width="24" height="8" rx="3" />
              <rect x={x + 392} y="64" width="16" height="30" rx="3" />
              <rect x={x + 388} y="60" width="24" height="8" rx="3" />
              <rect x={x + 560} y="68" width="15" height="26" rx="3" />
              <rect x={x + 556} y="64" width="23" height="8" rx="3" />
            </g>
            <g>
              <rect x={x + 238} y="70" width="52" height="24" rx="4" fill={C.crema2} stroke={C.borde} strokeWidth="3" />
              <polygon points={`${x + 234},72 ${x + 264},58 ${x + 294},72`} fill={C.verde} />
              <rect x={x + 256} y="78" width="16" height="16" rx="3" fill={C.verdeOscuro} />
            </g>
            {/* Barandilla de azotea con plantas y ropa tendida */}
            <g stroke={C.verdeOscuro} strokeWidth="2.6" strokeLinecap="round">
              <path d={`M ${x + 96} 92 h 76 M ${x + 452} 92 h 70`} />
              {[104, 122, 140, 160, 460, 478, 496, 514].map((dx) => (
                <line key={dx} x1={x + dx} y1="92" x2={x + dx} y2="80" />
              ))}
            </g>
            <circle cx={x + 116} cy="76" r="10" fill={C.verdeMedio} />
            <circle cx={x + 150} cy="74" r="8" fill={C.verde} />
            <circle cx={x + 482} cy="76" r="9" fill={C.verdeMedio} />
            <circle cx={x + 112} cy="70" r="3.5" fill={C.terracotaClaro} />
            <circle cx={x + 486} cy="70" r="3.5" fill={C.mostaza} />
            <path d={`M ${x + 318} 84 q 30 8 60 0`} fill="none" stroke={C.verdeOscuro} strokeWidth="2" opacity="0.6" />
            <path d={`M ${x + 330} 87 h 18 l 2 20 h -22 Z`} fill={C.mostaza} />
            <path d={`M ${x + 354} 88 h 18 l -2 17 h -16 Z`} fill={C.papel} stroke={C.borde} strokeWidth="2" />
          </g>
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
