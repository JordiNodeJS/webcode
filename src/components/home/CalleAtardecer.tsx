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
          <polygon
            points={`${x + 12},206 ${x + ancho - 12},206 ${x + ancho - 18},214 ${x + 18},214`}
            fill={oscuro}
          />
          <rect x={x + 18} y="216" width={ancho - 36} height="24" fill={oscuro} />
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

      {/* Barandillas delante de la luz, acera y farolas en primer plano */}
      {CERCANOS.map((e) => (
        <Balcones key={e.x} e={e} color="#0B2016" />
      ))}
      <rect x="0" y="236" width="1440" height="4" fill="#0B2016" />
      <Farola x={250} />
      <Farola x={720} />
      <Farola x={1190} />
    </svg>
  );
}
