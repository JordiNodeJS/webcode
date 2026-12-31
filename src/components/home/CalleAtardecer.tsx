// La calle del barrio al atardecer para el pie: el sol mostaza baja
// POR DETRÁS de la montaña y los edificios (siluetas opacas encima) y
// se encienden ventanas y farolas al llegar al final de la página.
// Ilustración SVG decorativa en la paleta Barrio cálido, sin textos.
//
// La geometría va por edificios, no como un solo bloque: cada casa
// tiene su ancho, su altura y su tejado (plano con pretil, a dos aguas
// con cumbrera o a una agua), chimeneas con sombrerete, casetones,
// antenas, cornisas y una rejilla de ventanas alineada con la fachada,
// para que la silueta se lea como un barrio y no como cajas.

type Tejado = "plano" | "dos-aguas" | "una-agua";

interface Edificio {
  x: number;
  ancho: number;
  /** Cota superior de la fachada; el tejado va por encima. */
  techo: number;
  tejado: Tejado;
  /** Desplazamiento de la chimenea desde el borde izquierdo. */
  chimenea?: number;
  caseton?: boolean;
  antena?: boolean;
  buhardilla?: boolean;
  balcones?: boolean;
  tienda?: boolean;
  /** Semilla para repartir ventanas encendidas sin que se repita el patrón. */
  semilla: number;
}

const LEJANOS: Edificio[] = [
  { x: -10, ancho: 150, techo: 156, tejado: "dos-aguas", chimenea: 96, semilla: 1 },
  { x: 148, ancho: 118, techo: 144, tejado: "plano", caseton: true, semilla: 2 },
  { x: 274, ancho: 142, techo: 162, tejado: "plano", chimenea: 30, semilla: 3 },
  { x: 424, ancho: 126, techo: 148, tejado: "dos-aguas", buhardilla: true, semilla: 4 },
  { x: 558, ancho: 158, techo: 166, tejado: "plano", antena: true, semilla: 5 },
  { x: 724, ancho: 132, techo: 142, tejado: "plano", caseton: true, chimenea: 88, semilla: 6 },
  { x: 864, ancho: 148, techo: 158, tejado: "dos-aguas", chimenea: 34, semilla: 7 },
  { x: 1020, ancho: 122, techo: 150, tejado: "plano", semilla: 8 },
  { x: 1150, ancho: 156, techo: 164, tejado: "plano", antena: true, semilla: 9 },
  { x: 1314, ancho: 136, techo: 146, tejado: "dos-aguas", buhardilla: true, chimenea: 92, semilla: 10 },
];

const CERCANOS: Edificio[] = [
  { x: -16, ancho: 176, techo: 186, tejado: "dos-aguas", chimenea: 118, balcones: true, semilla: 11 },
  { x: 168, ancho: 148, techo: 172, tejado: "plano", caseton: true, balcones: true, semilla: 12 },
  { x: 324, ancho: 164, techo: 190, tejado: "plano", tienda: true, semilla: 13 },
  { x: 496, ancho: 138, techo: 176, tejado: "dos-aguas", buhardilla: true, chimenea: 28, balcones: true, semilla: 14 },
  { x: 642, ancho: 172, techo: 166, tejado: "plano", caseton: true, antena: true, balcones: true, semilla: 15 },
  { x: 822, ancho: 146, techo: 188, tejado: "dos-aguas", chimenea: 96, semilla: 16 },
  { x: 976, ancho: 158, techo: 174, tejado: "plano", tienda: true, balcones: true, semilla: 17 },
  { x: 1142, ancho: 140, techo: 184, tejado: "plano", chimenea: 92, semilla: 18 },
  { x: 1290, ancho: 166, techo: 170, tejado: "dos-aguas", buhardilla: true, balcones: true, semilla: 19 },
];

interface Ventana {
  x: number;
  y: number;
  encendida: boolean;
}

/** Rejilla de ventanas de una fachada: columnas y filas regulares. */
function ventanasDe(e: Edificio, cercana: boolean): Ventana[] {
  const pasoX = cercana ? 38 : 32;
  const pasoY = cercana ? 32 : 28;
  const margen = cercana ? 22 : 18;
  const columnas = Math.max(1, Math.floor((e.ancho - margen * 2) / pasoX) + 1);
  const hueco = (e.ancho - margen * 2) / Math.max(1, columnas - 1 || 1);
  const ventanas: Ventana[] = [];
  let fila = 0;
  for (let y = e.techo + 18; y < 218; y += pasoY, fila++) {
    if (e.tienda && y > 196) break;
    for (let c = 0; c < columnas; c++) {
      const x = columnas === 1 ? e.x + e.ancho / 2 - 7 : e.x + margen + c * hueco - 7;
      // Patrón determinista: unas encendidas, otras apagadas, sin filas enteras.
      const encendida = (e.semilla * 7 + fila * 3 + c * 5) % 5 < 2;
      ventanas.push({ x, y, encendida });
    }
  }
  return ventanas;
}

function Chimenea({ x, base, color }: { x: number; base: number; color: string }) {
  return (
    <g fill={color}>
      <rect x={x} y={base - 22} width="14" height="22" />
      <rect x={x - 2} y={base - 26} width="18" height="5" rx="1" />
      <rect x={x + 2} y={base - 31} width="4" height="6" />
      <rect x={x + 8} y={base - 31} width="4" height="6" />
    </g>
  );
}

function EdificioSilueta({
  e,
  color,
  oscuro,
  cercana,
}: {
  e: Edificio;
  color: string;
  oscuro: string;
  cercana: boolean;
}) {
  const { x, ancho, techo } = e;
  const alturaTejado = cercana ? 20 : 17;
  const cumbreraY = techo - alturaTejado;
  const ventanas = ventanasDe(e, cercana).filter((v) => !v.encendida);
  const anchoVentana = cercana ? 14 : 12;
  const altoVentana = cercana ? 18 : 15;

  return (
    <g>
      {/* Cuerpo y cornisa que remata la fachada */}
      <rect x={x} y={techo} width={ancho} height={240 - techo} fill={color} />
      <rect x={x - 4} y={techo - 3} width={ancho + 8} height="5" fill={color} />

      {/* Tejado según tipo, con alero que sobresale de la fachada */}
      {e.tejado === "dos-aguas" && (
        <g fill={color}>
          <polygon
            points={`${x - 6},${techo - 2} ${x + ancho * 0.22},${cumbreraY} ${x + ancho * 0.78},${cumbreraY} ${x + ancho + 6},${techo - 2}`}
          />
          <rect x={x + ancho * 0.22 - 3} y={cumbreraY - 3} width={ancho * 0.56 + 6} height="4" rx="2" />
        </g>
      )}
      {e.tejado === "una-agua" && (
        <polygon
          points={`${x - 6},${techo - 2} ${x + ancho + 6},${techo - 14} ${x + ancho + 6},${techo - 8} ${x - 6},${techo + 4}`}
          fill={color}
        />
      )}
      {e.tejado === "plano" && (
        <g fill={color}>
          <rect x={x + 6} y={techo - 10} width={ancho - 12} height="8" />
          <rect x={x + 3} y={techo - 13} width={ancho - 6} height="4" rx="1" />
          {/* Macetas en la azotea asomando sobre el pretil */}
          {cercana && (
            <g>
              <path
                d={`M${x + 26} ${techo - 13} q-8 -12 -18 -13 q3 10 12 14 M${x + 30} ${techo - 13} q1 -14 9 -20 q4 11 -3 19`}
                fill="#2E6B4F"
              />
              <polygon
                points={`${x + 20},${techo - 13} ${x + 38},${techo - 13} ${x + 35},${techo - 4} ${x + 23},${techo - 4}`}
              />
            </g>
          )}
        </g>
      )}

      {/* Buhardilla asomando por la pendiente */}
      {e.buhardilla && e.tejado === "dos-aguas" && (
        <g fill={color}>
          <rect x={x + ancho / 2 - 11} y={cumbreraY + 8} width="22" height="18" />
          <polygon
            points={`${x + ancho / 2 - 14},${cumbreraY + 9} ${x + ancho / 2},${cumbreraY - 2} ${x + ancho / 2 + 14},${cumbreraY + 9}`}
          />
          <rect x={x + ancho / 2 - 5} y={cumbreraY + 12} width="10" height="12" fill={oscuro} />
        </g>
      )}

      {/* Casetón de azotea con su puertecita */}
      {e.caseton && (
        <g fill={color}>
          <rect x={x + ancho * 0.58} y={techo - 30} width="28" height="17" />
          <rect x={x + ancho * 0.58 - 3} y={techo - 34} width="34" height="5" rx="1" />
        </g>
      )}

      {/* Antena de televisión de toda la vida */}
      {e.antena && (
        <g stroke={color} strokeWidth="2" strokeLinecap="round">
          <path d={`M${x + ancho * 0.24} ${techo - 8} V${techo - 34}`} />
          <path d={`M${x + ancho * 0.24 - 10} ${techo - 32} h20`} />
          <path d={`M${x + ancho * 0.24 - 7} ${techo - 26} h14`} />
        </g>
      )}

      {e.chimenea !== undefined && (
        <Chimenea
          x={x + e.chimenea}
          base={e.tejado === "plano" ? techo - 8 : cumbreraY + 10}
          color={color}
        />
      )}

      {/* Ventanas apagadas, en la rejilla de la fachada */}
      <g fill={oscuro}>
        {ventanas.map((v) => (
          <rect
            key={`${v.x}-${v.y}`}
            x={v.x}
            y={v.y}
            width={anchoVentana}
            height={altoVentana}
            rx="2"
          />
        ))}
      </g>

      {/* Escaparate en planta baja con su toldo en silueta */}
      {e.tienda && (
        <g>
          {/* Rótulo sin palabras sobre el toldo, con sus farolillos */}
          <rect x={x + ancho / 2 - 34} y="188" width="68" height="13" rx="3" fill={oscuro} />
          <g fill="#FAF3E7" opacity="0.55">
            <circle cx={x + ancho / 2 - 22} cy="194.5" r="2.4" />
            <rect x={x + ancho / 2 - 14} y="192.5" width="26" height="4" rx="2" />
            <circle cx={x + ancho / 2 + 22} cy="194.5" r="2.4" />
          </g>
          <polygon
            points={`${x + 12},206 ${x + ancho - 12},206 ${x + ancho - 18},214 ${x + 18},214`}
            fill={oscuro}
          />
          {/* Festón del toldo */}
          <path
            d={`M${x + 18} 214 ${Array.from({ length: 7 }, () => `q${(ancho - 36) / 14} 6 ${(ancho - 36) / 7} 0`).join(" ")}`}
            fill={oscuro}
          />
          <rect x={x + 18} y="216" width={ancho - 36} height="24" fill={oscuro} />
          {/* Cajas de mercado a pie de escaparate */}
          <g fill={oscuro}>
            <rect x={x + 8} y="228" width="20" height="12" />
            <rect x={x + 12} y="218" width="17" height="11" />
            <circle cx={x + 17} cy="216" r="4" />
            <circle cx={x + 25} cy="215" r="4" />
          </g>
        </g>
      )}
    </g>
  );
}

/** Balcón bajo cada ventana: losa corta y barandilla de barrotes. */
function Balcones({ e, color }: { e: Edificio; color: string }) {
  if (!e.balcones) return null;
  const ventanas = ventanasDe(e, true).filter((v) => v.y < 200);
  return (
    <g stroke={color} strokeLinecap="round">
      {ventanas.map((v) => (
        <g key={`${v.x}-${v.y}`}>
          <path d={`M${v.x - 7} ${v.y + 22} h28`} strokeWidth="3" />
          <path
            d={`M${v.x - 4} ${v.y + 22} v-10 M${v.x + 3} ${v.y + 22} v-10 M${v.x + 10} ${v.y + 22} v-10 M${v.x + 17} ${v.y + 22} v-10`}
            strokeWidth="2"
          />
          <path d={`M${v.x - 6} ${v.y + 13} h26`} strokeWidth="2" />
        </g>
      ))}
    </g>
  );
}

/** Maceta con planta en algunos balcones, repartida por semilla. */
function MacetasBalcon({ e }: { e: Edificio }) {
  if (!e.balcones) return null;
  const ventanas = ventanasDe(e, true).filter(
    (v, i) => v.y < 200 && (e.semilla + i) % 3 === 0,
  );
  return (
    <g>
      {ventanas.map((v) => (
        <g key={`m${v.x}-${v.y}`}>
          <path
            d={`M${v.x - 2} ${v.y + 13} q-6 -8 -12 -7 q4 7 9 9 M${v.x + 4} ${v.y + 12} q0 -10 6 -14 q3 8 -2 13 M${v.x + 10} ${v.y + 13} q7 -7 13 -5 q-3 7 -10 8`}
            fill="#2E6B4F"
          />
          <polygon
            points={`${v.x - 4},${v.y + 13} ${v.x + 16},${v.y + 13} ${v.x + 13},${v.y + 22} ${v.x - 1},${v.y + 22}`}
            fill="#0B2016"
          />
        </g>
      ))}
    </g>
  );
}

/** Ropa tendida entre azoteas: cuerda combada y prendas en silueta. */
function RopaTendida({
  x1,
  y1,
  x2,
  y2,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}) {
  const medioX = (x1 + x2) / 2;
  const comba = Math.max(y1, y2) + 14;
  const prendas: Array<[number, string]> = [
    [0.22, "#0B2016"],
    [0.46, "#A8431F"],
    [0.7, "#0B2016"],
  ];
  return (
    <g>
      <path
        d={`M${x1} ${y1 + 16} V${y1} M${x2} ${y2 + 16} V${y2}`}
        stroke="#0B2016"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d={`M${x1} ${y1} Q${medioX} ${comba} ${x2} ${y2}`}
        fill="none"
        stroke="#0B2016"
        strokeWidth="2"
      />
      {prendas.map(([t, color]) => {
        const x = x1 + (x2 - x1) * t;
        const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * comba + t * t * y2;
        return (
          <g key={t} fill={color}>
            <path
              d={`M${x - 11} ${y} h22 l4 9 l-7 3 v17 h-16 v-17 l-7 -3 Z`}
            />
          </g>
        );
      })}
    </g>
  );
}

/**
 * Gato sentado en un tejado, cola enroscada, mirando el atardecer.
 * A proporción de la escena: unos 11 de alto, claramente menor que una
 * ventana cercana (18) y un tercio de una chimenea (31), para que no
 * parezca una masa sobre la casa. La escala va desde la base (y), así
 * sigue apoyado en el tejado sin flotar.
 */
function GatoTejado({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(0.62)`} fill="#0B2016">
      <path d="M-7 0 q-2.5 -5.5 0 -9 q1.2 -1.8 3 -2.2 q-0.6 -2.4 1 -3.8 l0.2 -3.4 2.4 2.2 q1.8 -0.7 3.4 0 l2.4 -2.2 0.2 3.4 q1.8 1.6 1.2 4 q2.2 1.2 2.4 4.2 q0.2 2.4 -0.6 4.8 Z" />
      <path
        d="M-7 0 q7 2 13 0 q3 -0.5 2.5 -3"
        fill="none"
        stroke="#0B2016"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </g>
  );
}

/** Árbol de calle en primer plano, copa redonda y tronco con ramas. */
function ArbolCalle({ x, escala = 1 }: { x: number; escala?: number }) {
  return (
    <g transform={`translate(${x} 240) scale(${escala})`} fill="#0B2016">
      <path d="M-3 0 q1 -34 -2 -58 l6 0 q-1 24 3 58 Z" />
      <path
        d="M0 -52 q-16 -10 -26 -26 M1 -56 q14 -12 20 -28 M0 -60 q-2 -16 4 -30"
        fill="none"
        stroke="#0B2016"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="-24" cy="-86" r="26" />
      <circle cx="18" cy="-94" r="30" />
      <circle cx="-2" cy="-112" r="28" />
      <circle cx="-30" cy="-64" r="18" />
      <circle cx="28" cy="-70" r="20" />
    </g>
  );
}

/** Banco, papelera y bolardos: mobiliario de la acera. */
function Mobiliario({ x }: { x: number }) {
  return (
    <g fill="#0B2016">
      <rect x={x} y="222" width="52" height="5" rx="2" />
      <rect x={x + 2} y="212" width="48" height="4" rx="2" />
      <rect x={x + 4} y="216" width="4" height="8" />
      <rect x={x + 44} y="216" width="4" height="8" />
      <rect x={x + 5} y="227" width="5" height="13" />
      <rect x={x + 42} y="227" width="5" height="13" />
      <path d={`M${x + 66} 240 l3 -20 h16 l3 20 Z`} />
      <rect x={x + 67} y="217" width="18" height="4" rx="2" />
    </g>
  );
}

function Farola({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x} 240 V202`} stroke="#0B2016" strokeWidth="5" strokeLinecap="round" />
      <path
        d={`M${x} 204 q0 -10 12 -11`}
        fill="none"
        stroke="#0B2016"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <polygon points={`${x + 4},193 ${x + 20},193 ${x + 16},202 ${x + 8},202`} fill="#0B2016" />
      <circle cx={x + 12} cy="197" r="5" fill="#FAF3E7" />
    </g>
  );
}

export function CalleAtardecer({ className }: { className?: string }) {
  const encendidasLejanas = LEJANOS.flatMap((e) =>
    ventanasDe(e, false).filter((v) => v.encendida),
  );
  const encendidasCercanas = CERCANOS.flatMap((e) =>
    ventanasDe(e, true).filter((v) => v.encendida),
  );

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

      {/* Pájaros volviendo a casa sobre la cresta */}
      <g fill="none" stroke="#122E21" strokeWidth="2.6" strokeLinecap="round">
        <path d="M392 62 q7 -7 14 0 q7 -7 14 0" />
        <path d="M448 44 q6 -6 12 0 q6 -6 12 0" />
        <path d="M820 54 q7 -7 14 0 q7 -7 14 0" />
        <path d="M874 38 q5 -5 10 0 q5 -5 10 0" />
      </g>

      {/* Plano lejano y plano cercano: la diferencia de tono da la profundidad */}
      {LEJANOS.map((e) => (
        <EdificioSilueta key={e.x} e={e} color="#1E4634" oscuro="#16382A" cercana={false} />
      ))}
      {CERCANOS.map((e) => (
        <EdificioSilueta key={e.x} e={e} color="#122E21" oscuro="#0B2016" cercana />
      ))}

      {/* Ventanas, escaparates y farolas que se encienden scrubbed */}
      <g data-atardecer="luces" opacity="0.15">
        <g fill="#E3A72F">
          {encendidasLejanas.map((v) => (
            <rect key={`l${v.x}-${v.y}`} x={v.x} y={v.y} width="12" height="15" rx="2" opacity="0.45" />
          ))}
          {encendidasCercanas.map((v) => (
            <rect key={`c${v.x}-${v.y}`} x={v.x} y={v.y} width="14" height="18" rx="2" />
          ))}
        </g>
        {CERCANOS.filter((e) => e.tienda).map((e) => (
          <g key={e.x}>
            <rect x={e.x + 24} y="219" width={e.ancho - 48} height="18" rx="2" fill="#E3A72F" opacity="0.9" />
            <path
              d={`M${e.x + e.ancho / 2} 219 v18 M${e.x + e.ancho * 0.32} 219 v18 M${e.x + e.ancho * 0.68} 219 v18`}
              stroke="#122E21"
              strokeWidth="4"
            />
          </g>
        ))}
        <circle cx="262" cy="197" r="34" fill="url(#halo-farola)" />
        <circle cx="732" cy="197" r="34" fill="url(#halo-farola)" />
        <circle cx="1202" cy="197" r="34" fill="url(#halo-farola)" />
      </g>

      {/* Humo suave de dos chimeneas cercanas */}
      <g fill="#FAF3E7">
        <circle cx="1018" cy="150" r="7" opacity="0.28" />
        <circle cx="1028" cy="136" r="10" opacity="0.2" />
        <circle cx="1042" cy="120" r="13" opacity="0.13" />
        <circle cx="1226" cy="146" r="6" opacity="0.28" />
        <circle cx="1236" cy="133" r="9" opacity="0.19" />
        <circle cx="1249" cy="118" r="12" opacity="0.12" />
      </g>

      {/* Ropa tendida entre azoteas y gato en un tejado */}
      <RopaTendida x1={486} y1={172} x2={646} y2={162} />
      <RopaTendida x1={1136} y1={180} x2={1296} y2={166} />
      <GatoTejado x={884} y={170} />

      {/* Barandillas delante de la luz, acera y farolas en primer plano */}
      {CERCANOS.map((e) => (
        <Balcones key={e.x} e={e} color="#0B2016" />
      ))}
      {CERCANOS.map((e) => (
        <MacetasBalcon key={`mac-${e.x}`} e={e} />
      ))}
      <rect x="0" y="236" width="1440" height="4" fill="#0B2016" />
      {/* Detalle de calle: tapa de alcantarilla y bolardos */}
      <ellipse cx="560" cy="238" rx="16" ry="2.4" fill="#1E4634" />
      <g fill="#0B2016">
        <rect x="402" y="224" width="7" height="14" rx="3" />
        <rect x="912" y="224" width="7" height="14" rx="3" />
        <rect x="1352" y="224" width="7" height="14" rx="3" />
      </g>
      <ArbolCalle x={86} />
      <ArbolCalle x={1378} escala={0.88} />
      <Mobiliario x={300} />
      <Mobiliario x={770} />
      <Farola x={250} />
      <Farola x={720} />
      <Farola x={1190} />
    </svg>
  );
}
