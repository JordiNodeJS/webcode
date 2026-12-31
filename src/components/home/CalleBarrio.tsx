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

/* ------------------------------------------------------------------ */
/* Piezas de acera                                                     */
/*                                                                     */
/* Misma técnica que la Vespa y el gato de FAQ: cada detalle de la     */
/* calle es una pieza separada, dibujada con detalle en el estilo      */
/* Barrio cálido/Eixample y pegada después en la capa de acera del     */
/* parallax. Todas apoyan su base en la acera con su sombra, así       */
/* ninguna flota sobre el pavimento.                                   */
/* ------------------------------------------------------------------ */

/** Sombra suave de contacto con la acera. */
function Sombra({ x, y, rx }: { x: number; y: number; rx: number }) {
  return <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.16} fill={C.verdeOscuro} opacity="0.18" />;
}

/** Maceta grande de acera con planta frondosa. (x, y) = centro de la base. */
function Maceta({ x, y, escala = 1 }: { x: number; y: number; escala?: number }) {
  const hojas: Array<[number, number, number, string]> = [
    [-24, -66, -32, C.verde], [-13, -80, -16, C.verdeMedio], [0, -88, 0, C.verde],
    [14, -80, 16, C.verdeMedio], [25, -64, 32, C.verde], [-18, -54, -42, C.verdeMedio],
    [19, -52, 42, C.verdeMedio],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <Sombra x={3} y={0} rx={34} />
      {hojas.map(([hx, hy, giro, color]) => (
        <g key={`${hx}-${hy}`} transform={`rotate(${giro} ${hx} ${hy + 22})`}>
          <path d={`M ${hx} ${hy + 24} C ${hx - 9} ${hy + 10} ${hx - 8} ${hy - 4} ${hx} ${hy - 14} C ${hx + 8} ${hy - 4} ${hx + 9} ${hy + 10} ${hx} ${hy + 24} Z`} fill={color} />
          <path d={`M ${hx} ${hy + 22} V ${hy - 10}`} stroke={C.verdeOscuro} strokeWidth="1.6" opacity="0.45" />
        </g>
      ))}
      {([[-20, -70], [16, -76], [0, -92], [-6, -60], [24, -58]] as const).map(([fx, fy], i) => (
        <g key={`${fx}-${fy}`}>
          <circle cx={fx} cy={fy} r="4.6" fill={i % 2 ? C.mostaza : C.terracotaClaro} />
          <circle cx={fx} cy={fy} r="1.8" fill={C.papel} />
        </g>
      ))}
      <path d="M -27 -38 h 54 l -7 38 h -40 Z" fill={C.terracota} />
      <path d="M 12 -38 h 15 l -7 38 h -8 Z" fill={C.terracotaOscuro} opacity="0.55" />
      <path d="M -24 -26 h 48 M -22 -14 h 44" stroke={C.terracotaOscuro} strokeWidth="2.4" opacity="0.65" />
      <rect x="-31" y="-47" width="62" height="11" rx="4" fill={C.terracotaOscuro} />
      <rect x="-31" y="-47" width="62" height="4" rx="2" fill={C.terracotaClaro} opacity="0.7" />
      <ellipse cx="0" cy="-45" rx="26" ry="4" fill="#5A3A28" />
    </g>
  );
}

/** Caja de mercado con fruta. (x, y) = esquina superior izquierda. */
function Caja({ x, y, fruta }: { x: number; y: number; fruta: string }) {
  const piezas: Array<[number, number]> = [[10, -3], [26, -7], [42, -3], [57, -6], [18, -14], [34, -16], [50, -14]];
  return (
    <g>
      <Sombra x={x + 36} y={y + 31} rx={38} />
      {piezas.map(([dx, dy]) => (
        <g key={`${dx}-${dy}`}>
          <circle cx={x + dx} cy={y + dy} r="9.5" fill={fruta} />
          <circle cx={x + dx - 3} cy={y + dy - 3} r="3" fill={C.papel} opacity="0.5" />
          <path d={`M ${x + dx} ${y + dy - 9} q 3 -5 8 -5 q -1 5 -8 5`} fill={C.verdeMedio} />
        </g>
      ))}
      <path d={`M ${x} ${y} h 68 l -6 30 h -56 Z`} fill="#D9A05B" />
      <path d={`M ${x + 48} ${y} h 20 l -6 30 h -14 Z`} fill="#B97F3E" opacity="0.8" />
      {[9, 18, 27].map((dy) => (
        <line key={dy} x1={x + 3} y1={y + dy} x2={x + 65} y2={y + dy} stroke="#A96F32" strokeWidth="2.6" />
      ))}
      {[14, 34, 54].map((dx) => (
        <line key={dx} x1={x + dx} y1={y + 1} x2={x + dx - 2} y2={y + 29} stroke="#A96F32" strokeWidth="3" opacity="0.75" />
      ))}
      <rect x={x - 2} y={y - 3} width="72" height="6" rx="3" fill="#B97F3E" />
      <rect x={x + 25} y={y + 10} width="18" height="11" rx="2" fill={C.papel} opacity="0.92" transform={`rotate(-4 ${x + 34} ${y + 15})`} />
      <circle cx={x + 34} cy={y + 15.5} r="3" fill={fruta} />
    </g>
  );
}

/** Árbol de calle con alcorque, tronco con ramas y copa de naranjo. */
function ArbolCalle({ x, y, escala = 1, variante = 0 }: { x: number; y: number; escala?: number; variante?: number }) {
  const copas: Array<[number, number, number, string]> = [
    [0, -168, 52, C.verde], [-42, -140, 38, C.verdeMedio], [42, -142, 40, C.verde],
    [-20, -182, 36, C.verdeMedio], [24, -184, 34, C.verde], [0, -146, 44, C.verdeMedio],
    [-52, -116, 28, C.verde], [54, -118, 29, C.verdeMedio],
  ];
  const hojas = Array.from({ length: 26 }, (_, i) => {
    const ang = (i * 137.5 + variante * 40) * (Math.PI / 180);
    const radio = 24 + ((i * 29) % 44);
    return [Math.cos(ang) * radio * 1.25, -152 + Math.sin(ang) * radio * 0.82, (i * 47) % 70 - 35] as const;
  });
  const naranjas: Array<[number, number]> = [[-38, -158], [-8, -188], [30, -166], [52, -128], [-56, -124], [12, -136], [-24, -118]];
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <Sombra x={10} y={2} rx={62} />
      {/* alcorque con rejilla y tierra */}
      <polygon points="-46,0 -34,-9 40,-9 52,0" fill="#8A6A4A" />
      <polygon points="-46,0 -34,-9 40,-9 52,0" fill="none" stroke={C.verdeOscuro} strokeWidth="2.4" opacity="0.6" />
      {[-28, -12, 4, 20].map((dx) => (
        <line key={dx} x1={dx} y1="-1" x2={dx + 8} y2="-8" stroke={C.verdeOscuro} strokeWidth="2" opacity="0.55" />
      ))}
      {/* tronco y ramas */}
      <path d="M -8 0 C -6 -34 -5 -62 -9 -92 L -34 -128 M -4 -88 C -2 -108 2 -124 10 -140 M 0 -84 C 8 -102 20 -116 34 -128 M 7 0 C 6 -36 5 -64 8 -94" fill="none" stroke="#6B4630" strokeWidth="11" strokeLinecap="round" />
      <path d="M -3 -6 C -2 -36 -1 -60 -4 -86 M 3 -20 C 3 -44 3 -66 5 -88" fill="none" stroke="#4E3120" strokeWidth="2.4" opacity="0.7" />
      <path d="M -8 0 q -10 2 -16 0 M 7 0 q 10 2 16 0" fill="none" stroke="#6B4630" strokeWidth="6" strokeLinecap="round" />
      {/* copa por capas */}
      {copas.map(([cx, cy, r, color]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill={color} />
      ))}
      {hojas.map(([hx, hy, giro], i) => (
        <ellipse key={i} cx={hx} cy={hy} rx="9" ry="5" fill={i % 3 ? C.verdeMedio : "#7FB069"} opacity="0.85" transform={`rotate(${giro} ${hx} ${hy})`} />
      ))}
      {naranjas.map(([nx, ny]) => (
        <g key={`${nx}-${ny}`}>
          <circle cx={nx} cy={ny} r="6" fill="#E07B2A" />
          <circle cx={nx - 2} cy={ny - 2} r="2" fill={C.papel} opacity="0.65" />
          <path d={`M ${nx} ${ny - 6} q 4 -5 9 -4 q -2 5 -9 4`} fill={C.verdeMedio} />
        </g>
      ))}
    </g>
  );
}

/** Farola clásica de fundición con farol de cristal cálido. */
function Farola({ x, y, escala = 1 }: { x: number; y: number; escala?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <Sombra x={4} y={0} rx={26} />
      <circle cx="46" cy="-146" r="34" fill={C.mostaza} opacity="0.24" />
      <path d="M -16 0 h 32 l -5 -14 h -22 Z" fill={C.verdeOscuro} />
      <rect x="-9" y="-24" width="18" height="11" rx="3" fill={C.verde} />
      <path d="M -4 -24 V -128 q 0 -20 20 -20 h 18" fill="none" stroke={C.verdeOscuro} strokeWidth="7" strokeLinecap="round" />
      <path d="M -1 -30 V -122" stroke={C.verdeMedio} strokeWidth="2" opacity="0.8" />
      {[-52, -88, -118].map((dy) => (
        <rect key={dy} x="-8" y={dy} width="16" height="6" rx="3" fill={C.verde} />
      ))}
      <path d="M 8 -132 q 10 2 12 12 q -10 0 -14 -6" fill="none" stroke={C.verdeOscuro} strokeWidth="3.4" strokeLinecap="round" />
      {/* placa de calle en el fuste, sin texto inventado */}
      <rect x="-13" y="-104" width="26" height="15" rx="3" fill={C.papel} stroke={C.verde} strokeWidth="2.4" />
      <path d="M -8 -97 h 16 M -8 -92.5 h 10" stroke={C.terracota} strokeWidth="2.2" strokeLinecap="round" />
      {/* farol */}
      <rect x="40" y="-166" width="12" height="9" rx="3" fill={C.verdeOscuro} />
      <polygon points="28,-157 64,-157 57,-120 35,-120" fill={C.verdeOscuro} />
      <polygon points="33,-152 59,-152 54,-125 38,-125" fill="#F6C453" />
      <polygon points="46,-152 59,-152 54,-125 46,-125" fill="#E3A72F" opacity="0.75" />
      <circle cx="46" cy="-139" r="7" fill="#FFF3C4" />
      <path d="M 46 -152 V -125 M 33 -139 h 26" stroke={C.verdeOscuro} strokeWidth="2.4" opacity="0.75" />
      <polygon points="24,-157 68,-157 58,-168 34,-168" fill={C.verde} />
      <circle cx="46" cy="-171" r="3.6" fill={C.verdeOscuro} />
      <rect x="38" y="-120" width="16" height="6" rx="3" fill={C.verdeOscuro} />
    </g>
  );
}

/** Banco de listones de madera con patas de fundición. */
function Banco({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Sombra x={58} y={2} rx={66} />
      {/* respaldo */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="4" y={-56 + i * 13} width="108" height="9" rx="4.5" fill={i === 1 ? "#B97F3E" : "#C98D4B"} />
          <path d={`M 12 ${-51.5 + i * 13} h 92`} stroke="#A96F32" strokeWidth="1.8" opacity="0.7" />
        </g>
      ))}
      {/* asiento */}
      {[0, 1].map((i) => (
        <rect key={i} x="0" y={-16 + i * 10} width="116" height="8" rx="4" fill={i ? "#B97F3E" : "#C98D4B"} />
      ))}
      {/* patas y reposabrazos de fundición */}
      {[10, 98].map((px) => (
        <g key={px} fill={C.verdeOscuro}>
          <path d={`M ${px} -58 q -4 26 2 42 l 4 16 h 9 l -5 -18 q -3 -20 0 -40 Z`} />
          <path d={`M ${px - 4} -30 q 14 -6 24 -2 l -1 7 q -12 -3 -21 2 Z`} />
          <rect x={px - 3} y="-3" width="20" height="5" rx="2.5" />
        </g>
      ))}
      {/* libro olvidado en el asiento */}
      <g transform="rotate(-6 78 -20)">
        <rect x="64" y="-25" width="28" height="7" rx="2" fill={C.terracota} />
        <rect x="67" y="-23.5" width="22" height="3.4" fill={C.papel} />
      </g>
    </g>
  );
}

/** Bicicleta de paseo con radios, guardabarros y cesta de flores. */
function Bicicleta({ x, y }: { x: number; y: number }) {
  const radios = (cx: number) =>
    Array.from({ length: 8 }, (_, i) => {
      const a = (i * Math.PI) / 4;
      return <line key={i} x1={cx} y1={y - 26} x2={cx + Math.cos(a) * 23} y2={y - 26 + Math.sin(a) * 23} stroke={C.borde} strokeWidth="1.7" />;
    });
  return (
    <g>
      <Sombra x={x + 52} y={y + 2} rx={66} />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx={x} cy={y - 26} r="26" stroke={C.verdeOscuro} strokeWidth="5" />
        <circle cx={x + 98} cy={y - 26} r="26" stroke={C.verdeOscuro} strokeWidth="5" />
        {radios(x)}
        {radios(x + 98)}
        <path d={`M ${x - 24} ${y - 38} A 27 27 0 0 1 ${x + 22} ${y - 42}`} stroke={C.verde} strokeWidth="4" />
        <path d={`M ${x + 74} ${y - 42} A 27 27 0 0 1 ${x + 122} ${y - 36}`} stroke={C.verde} strokeWidth="4" />
        <path d={`M ${x} ${y - 26} L ${x + 42} ${y - 68} L ${x + 84} ${y - 64} L ${x + 52} ${y - 26} L ${x + 28} ${y - 26} L ${x + 46} ${y - 66}`} stroke={C.terracota} strokeWidth="6" />
        <path d={`M ${x + 84} ${y - 64} L ${x + 98} ${y - 26} M ${x + 84} ${y - 64} L ${x + 90} ${y - 78} M ${x + 80} ${y - 80} q 12 -7 22 1`} stroke={C.verdeOscuro} strokeWidth="5" />
        <path d={`M ${x + 52} ${y - 26} L ${x + 30} ${y - 12} M ${x + 52} ${y - 26} l 12 10`} stroke={C.verdeOscuro} strokeWidth="3.4" />
        <path d={`M ${x + 38} ${y - 24} L ${x + 24} ${y - 2}`} stroke={C.verdeOscuro} strokeWidth="3.4" />
      </g>
      <circle cx={x} cy={y - 26} r="4" fill={C.verdeOscuro} />
      <circle cx={x + 98} cy={y - 26} r="4" fill={C.verdeOscuro} />
      <circle cx={x + 52} cy={y - 26} r="8" fill="none" stroke={C.verdeOscuro} strokeWidth="3.6" />
      <path d={`M ${x + 30} ${y - 78} q 14 -6 26 0 q -4 7 -14 7 h -10 q -6 -3 -2 -7`} fill="#6B4630" />
      {/* cesta de mimbre con flores y pan */}
      <g>
        <path d={`M ${x + 96} ${y - 72} h 38 l -6 28 h -26 Z`} fill="#D9A05B" />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${x + 98 + i * 2} ${y - 62 + i * 8} h ${34 - i * 4}`} stroke="#A96F32" strokeWidth="2.6" />
        ))}
        {[104, 116, 128].map((dx) => (
          <line key={dx} x1={x + dx} y1={y - 70} x2={x + dx - 3} y2={y - 46} stroke="#A96F32" strokeWidth="2.4" opacity="0.8" />
        ))}
        <rect x={x + 94} y={y - 76} width="42" height="7" rx="3.5" fill="#B97F3E" />
        <path d={`M ${x + 104} ${y - 76} q 2 -14 12 -18 q 4 10 -4 18`} fill="#E8B96A" />
        {([[122, -84, C.terracotaClaro], [132, -80, C.mostaza], [114, -88, C.papel]] as const).map(([dx, dy, color]) => (
          <g key={dx}>
            <circle cx={x + dx} cy={y + dy} r="6" fill={color} />
            <circle cx={x + dx} cy={y + dy} r="2.2" fill={C.terracotaOscuro} />
          </g>
        ))}
      </g>
    </g>
  );
}

/** Papelera de fundición con tapa y franjas. */
function Papelera({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Sombra x={3} y={0} rx={24} />
      <path d="M -17 -52 h 34 l -4 52 h -26 Z" fill={C.verde} />
      <path d="M 6 -52 h 11 l -4 52 h -7 Z" fill={C.verdeOscuro} opacity="0.75" />
      {[-40, -28, -16].map((dy) => (
        <path key={dy} d={`M -16 ${dy} h 32`} stroke={C.verdeOscuro} strokeWidth="3" opacity="0.8" />
      ))}
      {[-10, 0, 10].map((dx) => (
        <line key={dx} x1={dx} y1="-50" x2={dx * 0.8} y2="-3" stroke={C.verdeOscuro} strokeWidth="2.4" opacity="0.65" />
      ))}
      <rect x="-20" y="-60" width="40" height="9" rx="4.5" fill={C.verdeOscuro} />
      <rect x="-11" y="-66" width="22" height="7" rx="3.5" fill={C.verde} />
      <circle cx="0" cy="-34" r="6" fill="none" stroke={C.mostaza} strokeWidth="2.6" />
    </g>
  );
}

/** Bolardo de fundición con banda reflectante. */
function Bolardo({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Sombra x={3} y={0} rx={15} />
      <path d="M -8 0 v -34 a 8 8 0 0 1 16 0 v 34 Z" fill={C.verdeOscuro} />
      <path d="M 2 -40 a 8 8 0 0 1 6 6 v 34 h -6 Z" fill={C.verde} opacity="0.85" />
      <rect x="-8" y="-30" width="16" height="6" fill={C.papel} />
      <rect x="-11" y="-4" width="22" height="5" rx="2.5" fill={C.verde} />
    </g>
  );
}

/** Arbusto de esquina por capas de hojas con flores. */
function Arbusto({ x, y, escala = 1 }: { x: number; y: number; escala?: number }) {
  const bolas: Array<[number, number, number, string]> = [
    [0, -26, 34, C.verdeOscuro], [-34, -14, 26, C.verde], [34, -16, 28, C.verde],
    [-14, -40, 24, C.verdeMedio], [18, -42, 22, C.verdeMedio],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      {bolas.map(([cx, cy, r, color]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill={color} />
      ))}
      {Array.from({ length: 14 }, (_, i) => {
        const hx = -44 + ((i * 23) % 88);
        const hy = -52 + ((i * 17) % 40);
        return <ellipse key={i} cx={hx} cy={hy} rx="7" ry="4" fill={i % 3 ? C.verdeMedio : "#7FB069"} opacity="0.9" transform={`rotate(${(i * 39) % 70 - 35} ${hx} ${hy})`} />;
      })}
      {([[-26, -38], [8, -50], [30, -30], [-6, -24]] as const).map(([fx, fy], i) => (
        <circle key={`${fx}-${fy}`} cx={fx} cy={fy} r="3.6" fill={i % 2 ? C.mostaza : C.terracotaClaro} />
      ))}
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
        {/* baldosas panot y tapa de alcantarilla */}
        <g fill={C.borde} opacity="0.55">
          {[150, 320, 490, 660, 830, 1000, 1170, 1340].map((x) => (
            <g key={x}>
              <circle cx={x} cy="360" r="3.2" />
              <circle cx={x + 34} cy="368" r="3.2" />
              <circle cx={x + 68} cy="360" r="3.2" />
            </g>
          ))}
        </g>
        <g>
          <ellipse cx="430" cy="392" rx="34" ry="7" fill={C.verde} />
          <ellipse cx="430" cy="391" rx="27" ry="5" fill="none" stroke={C.verdeMedio} strokeWidth="2.4" />
          <path d="M 410 391 h 40" stroke={C.verdeMedio} strokeWidth="2.4" />
        </g>

        {/* Detalles de la calle, pieza a pieza en la capa de acera.
            Árboles y farolas detrás del resto para dar profundidad;
            banco, bici, cajas y macetas en primer plano, apoyados
            en la acera con su sombra y sin tapar los escaparates */}
        <ArbolCalle x={700} y={356} escala={0.94} variante={1} />
        <Farola x={128} y={358} />
        <Farola x={800} y={358} escala={0.94} />
        <ArbolCalle x={1346} y={360} escala={1.12} variante={2} />

        <Banco x={636} y={360} />
        <Papelera x={782} y={360} />
        <Bicicleta x={452} y={358} />

        {/* cajas de mercado */}
        <Caja x={872} y={324} fruta={C.terracotaClaro} />
        <Caja x={946} y={324} fruta={C.mostaza} />
        <Caja x={909} y={292} fruta={C.verdeMedio} />

        {/* macetas */}
        <Maceta x={268} y={358} escala={0.95} />
        <Maceta x={1086} y={360} />
        <Maceta x={36} y={364} escala={1.15} />

        {/* bolardos del bordillo */}
        <Bolardo x={214} y={360} />
        <Bolardo x={1048} y={360} />
        <Bolardo x={1272} y={360} />

        {/* gato sentado mirando la calle */}
        <g transform="translate(0 -24)">
          <Sombra x={1196} y={384} rx={34} />
          <g fill={C.verdeOscuro}>
            <path d="M 1178 382 q -4 -34 12 -40 q 18 -6 24 12 q 5 16 2 28 Z" />
            <circle cx="1198" cy="334" r="12" />
            <polygon points="1189,326 1191,314 1199,322" />
            <polygon points="1200,322 1208,314 1209,327" />
            <path d="M 1178 380 q -24 2 -30 -12 q 16 4 28 2 Z" />
          </g>
          <path d="M 1188 344 q 10 5 20 1" fill="none" stroke={C.terracota} strokeWidth="4" strokeLinecap="round" />
          <circle cx="1204" cy="333" r="2.2" fill={C.mostaza} />
          <path d="M 1210 340 l 10 -2 M 1210 344 l 10 2" stroke={C.crema} strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
          <path d="M 1158 372 q 8 3 16 2 M 1164 366 q 7 3 14 2" stroke={C.verdeMedio} strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </g>

        {/* arbustos de las esquinas, extendidos fuera del encuadre */}
        <Arbusto x={-6} y={378} escala={1.15} />
        <Arbusto x={1452} y={380} escala={1.2} />
      </g>
    </svg>
  );
}
