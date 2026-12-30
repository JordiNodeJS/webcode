/**
 * Hojas de otoño dibujadas a mano en los huecos laterales.
 *
 * Solo aparecen en pantallas anchas (>= 1440px), cuando el contenido
 * centrado (max-w-6xl) deja hueco a los lados. La tira ocupa exactamente
 * ese hueco, así nunca tapa contenido ni interfiere con clics
 * (pointer-events-none, aria-hidden). En pantallas estrechas y móvil
 * no se renderiza nada visible.
 *
 * Piezas SVG en código, en la paleta Barrio cálido, con un balanceo
 * sutil como si cayeran despacio; con prefers-reduced-motion quedan
 * quietas (ver .hoja-lateral en globals.css).
 */

type Hoja = {
  tipo: "arce" | "roble" | "ginkgo" | "simple" | "ramita";
  color: string;
  /** Posición dentro de la tira, en % (x) y vh (y). */
  x: number;
  y: number;
  tamano: number;
  giro: number;
  opacidad: number;
  duracion: number;
  retraso: number;
};

const HOJAS: Hoja[] = [
  { tipo: "arce", color: "#C8552E", x: 18, y: 4, tamano: 118, giro: -18, opacidad: 0.92, duracion: 7.5, retraso: 0 },
  { tipo: "simple", color: "#E3A72F", x: 62, y: 11, tamano: 62, giro: 24, opacidad: 0.85, duracion: 6.4, retraso: 0.8 },
  { tipo: "simple", color: "#1E4634", x: 8, y: 17, tamano: 46, giro: -32, opacidad: 0.8, duracion: 5.8, retraso: 1.6 },
  { tipo: "arce", color: "#A8431F", x: 30, y: 24, tamano: 90, giro: 14, opacidad: 0.9, duracion: 8.2, retraso: 0.4 },
  { tipo: "roble", color: "#E3A72F", x: 12, y: 35, tamano: 100, giro: -24, opacidad: 0.88, duracion: 7.1, retraso: 1.2 },
  { tipo: "ramita", color: "#2E6B4F", x: 66, y: 40, tamano: 108, giro: 18, opacidad: 0.85, duracion: 6.8, retraso: 2 },
  { tipo: "ginkgo", color: "#1E4634", x: 20, y: 50, tamano: 74, giro: -12, opacidad: 0.82, duracion: 5.6, retraso: 0.6 },
  { tipo: "ginkgo", color: "#C8552E", x: 52, y: 56, tamano: 92, giro: 28, opacidad: 0.9, duracion: 7.9, retraso: 1.4 },
  { tipo: "ramita", color: "#1E4634", x: 14, y: 66, tamano: 74, giro: -20, opacidad: 0.84, duracion: 6.2, retraso: 0.2 },
  { tipo: "arce", color: "#2E6B4F", x: 34, y: 74, tamano: 108, giro: 10, opacidad: 0.9, duracion: 8.6, retraso: 1 },
  { tipo: "ginkgo", color: "#C8552E", x: 16, y: 86, tamano: 96, giro: -26, opacidad: 0.88, duracion: 7.3, retraso: 1.8 },
  { tipo: "simple", color: "#E3A72F", x: 58, y: 93, tamano: 70, giro: 16, opacidad: 0.86, duracion: 6.6, retraso: 0.9 },
];

function DibujoHoja({ hoja }: { hoja: Hoja }) {
  const trazo = "rgba(20,51,39,0.35)";
  switch (hoja.tipo) {
    case "arce":
      return (
        <g>
          <path
            d="M50 4 L57 24 L74 12 L70 32 L90 28 L76 44 L94 50 L74 58 L82 76 L62 66 L56 86 L50 70 L44 86 L38 66 L18 76 L26 58 L6 50 L24 44 L10 28 L30 32 L26 12 L43 24 Z"
            fill={hoja.color}
          />
          <path d="M50 70 L50 96" stroke={trazo} strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M50 68 L50 16 M50 52 L72 34 M50 52 L28 34 M50 62 L76 54 M50 62 L24 54" stroke={trazo} strokeWidth="1.6" fill="none" />
        </g>
      );
    case "roble":
      return (
        <g>
          <path
            d="M50 6 C60 2 68 10 64 20 C76 16 84 26 78 36 C90 36 94 50 84 56 C94 64 88 78 76 76 C80 88 68 96 58 88 L50 96 L42 88 C32 96 20 88 24 76 C12 78 6 64 16 56 C6 50 10 36 22 36 C16 26 24 16 36 20 C32 10 40 2 50 6 Z"
            fill={hoja.color}
          />
          <path d="M50 92 L50 14 M50 70 L70 58 M50 70 L30 58 M50 48 L72 40 M50 48 L28 40" stroke={trazo} strokeWidth="1.6" fill="none" />
        </g>
      );
    case "ginkgo":
      return (
        <g>
          <path
            d="M50 88 L50 52 C34 50 12 40 8 22 C6 10 16 4 28 8 C40 12 46 22 50 30 C54 22 60 12 72 8 C84 4 94 10 92 22 C88 40 66 50 50 52 Z"
            fill={hoja.color}
          />
          <path d="M50 88 L50 52 M50 52 L24 18 M50 52 L38 14 M50 52 L62 14 M50 52 L76 18" stroke={trazo} strokeWidth="1.6" fill="none" />
        </g>
      );
    case "ramita":
      return (
        <g>
          <path d="M14 92 C34 64 58 36 88 10" stroke={hoja.color} strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M34 66 C22 62 14 50 14 38 C26 40 36 50 38 62 Z" fill={hoja.color} />
          <path d="M50 46 C40 36 38 24 42 12 C52 18 56 30 54 42 Z" fill={hoja.color} />
          <path d="M66 30 C58 18 58 8 64 0 C72 8 74 20 70 30 Z" fill={hoja.color} />
          <path d="M44 56 C56 54 66 58 74 68 C64 74 52 70 46 62 Z" fill={hoja.color} opacity="0.85" />
        </g>
      );
    default:
      return (
        <g>
          <path
            d="M50 4 C74 22 84 48 74 72 C66 90 52 98 38 94 C20 88 12 66 20 42 C27 22 38 10 50 4 Z"
            fill={hoja.color}
          />
          <path d="M44 92 C46 64 48 34 50 10 M47 66 L66 52 M47 66 L30 54 M48 42 L64 32 M48 42 L34 32" stroke={trazo} strokeWidth="1.6" fill="none" />
          <path d="M44 92 L38 100" stroke={trazo} strokeWidth="3" strokeLinecap="round" fill="none" />
        </g>
      );
  }
}

/**
 * Prueba de acumulación: hojas que caen por el lateral y se posan
 * unas sobre otras formando una pequeña montañita en la base, como
 * granos de arena en un cúmulo desordenado. Física simulada ligera,
 * sin motor: cada hoja cae en zigzag suavecito,
 * planeando de lado a lado, aterriza a la altura que
 * le toca según el perfil de la pila —más alto en el centro, más
 * bajo en los bordes—, se asienta con un pequeño rebote y rodadura
 * según su forma y se queda en la pila hasta que el ciclo se
 * reinicia fundiéndose. La montañita de base crece en sincronía.
 * Solo transform/opacity; reduced-motion sin caída ni crecimiento.
 */
type HojaCayendo = Hoja & { aterrizaje: number; ciclo: number };

const HOJAS_CAYENDO: HojaCayendo[] = [
  { tipo: "arce", color: "#C8552E", x: 30, y: 0, tamano: 64, giro: -20, opacidad: 0.95, duracion: 36, retraso: 0, aterrizaje: 88, ciclo: 36 },
  { tipo: "simple", color: "#E3A72F", x: 55, y: 0, tamano: 44, giro: 30, opacidad: 0.9, duracion: 36, retraso: 2.4, aterrizaje: 90, ciclo: 36 },
  { tipo: "ginkgo", color: "#1E4634", x: 16, y: 0, tamano: 50, giro: -14, opacidad: 0.9, duracion: 36, retraso: 4.8, aterrizaje: 92, ciclo: 36 },
  { tipo: "roble", color: "#E3A72F", x: 42, y: 0, tamano: 58, giro: 18, opacidad: 0.92, duracion: 36, retraso: 7.2, aterrizaje: 87, ciclo: 36 },
  { tipo: "simple", color: "#A8431F", x: 68, y: 0, tamano: 40, giro: -34, opacidad: 0.9, duracion: 36, retraso: 9.6, aterrizaje: 91, ciclo: 36 },
  { tipo: "arce", color: "#2E6B4F", x: 24, y: 0, tamano: 56, giro: 12, opacidad: 0.92, duracion: 36, retraso: 12, aterrizaje: 86, ciclo: 36 },
  { tipo: "ginkgo", color: "#C8552E", x: 50, y: 0, tamano: 52, giro: -26, opacidad: 0.95, duracion: 36, retraso: 14.4, aterrizaje: 85, ciclo: 36 },
  { tipo: "ramita", color: "#1E4634", x: 36, y: 0, tamano: 48, giro: 22, opacidad: 0.88, duracion: 36, retraso: 16.8, aterrizaje: 84, ciclo: 36 },
  { tipo: "simple", color: "#E3A72F", x: 60, y: 0, tamano: 42, giro: -18, opacidad: 0.9, duracion: 36, retraso: 19.2, aterrizaje: 86, ciclo: 36 },
  { tipo: "arce", color: "#C8552E", x: 44, y: 0, tamano: 60, giro: 28, opacidad: 0.95, duracion: 36, retraso: 21.6, aterrizaje: 83, ciclo: 36 },
];

function Montanita() {
  const hojasBase: Array<[number, number, number, string, number]> = [
    [18, 96, 54, "#A8431F", -24], [52, 100, 62, "#E3A72F", 14], [92, 94, 58, "#C8552E", -10],
    [132, 100, 64, "#1E4634", 20], [172, 96, 56, "#E3A72F", -18], [210, 100, 60, "#C8552E", 8],
    [248, 96, 52, "#2E6B4F", -28], [36, 78, 48, "#E3A72F", 22], [76, 72, 54, "#2E6B4F", -16],
    [116, 68, 58, "#C8552E", 12], [156, 72, 50, "#E3A72F", -22], [196, 78, 52, "#A8431F", 18],
    [62, 52, 44, "#C8552E", -12], [104, 46, 50, "#E3A72F", 16], [146, 52, 46, "#1E4634", -20],
    [86, 30, 40, "#2E6B4F", 10], [126, 26, 44, "#C8552E", -14],
  ];
  const tipos: Hoja["tipo"][] = ["arce", "simple", "ginkgo", "roble", "ramita"];
  return (
    <svg viewBox="0 0 300 130" className="monton-hojas absolute bottom-0 left-1/2 w-[92%] -translate-x-1/2" focusable="false">
      {hojasBase.map(([x, y, tamano, color, giro], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${giro}) scale(${tamano / 100})`} opacity="0.95">
          <DibujoHoja hoja={{ tipo: tipos[i % tipos.length], color, x: 0, y: 0, tamano, giro, opacidad: 1, duracion: 1, retraso: 0 }} />
        </g>
      ))}
    </svg>
  );
}

function Tira({ lado }: { lado: "izquierda" | "derecha" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-y-0 z-[5] hidden overflow-hidden min-[1440px]:block ${
        lado === "izquierda" ? "left-0" : "right-0"
      }`}
      style={{ width: "min(340px, calc((100vw - 1180px) / 2))" }}
    >
      <div className="relative h-full w-full" style={lado === "derecha" ? { transform: "scaleX(-1)" } : undefined}>
        {HOJAS.map((hoja, i) => (
          <svg
            key={i}
            viewBox="0 0 100 100"
            className="hoja-lateral absolute"
            style={
              {
                left: `${hoja.x}%`,
                top: `${hoja.y}vh`,
                width: hoja.tamano,
                height: hoja.tamano,
                opacity: hoja.opacidad,
                "--giro-base": `${hoja.giro}deg`,
                animationDuration: `${hoja.duracion}s`,
                animationDelay: `${hoja.retraso}s`,
              } as React.CSSProperties
            }
          >
            <DibujoHoja hoja={hoja} />
          </svg>
        ))}

        {HOJAS_CAYENDO.map((hoja, i) => (
          <svg
            key={`cae-${i}`}
            viewBox="0 0 100 100"
            className="hoja-acumula absolute top-0"
            style={
              {
                left: `${hoja.x}%`,
                width: hoja.tamano,
                height: hoja.tamano,
                "--giro-base": `${hoja.giro}deg`,
                "--aterrizaje": `${hoja.aterrizaje}vh`,
                "--opacidad-hoja": hoja.opacidad,
                "--amplitud-zigzag": `${36 + (i % 3) * 9}px`,
                animationDuration: `${hoja.ciclo}s`,
                animationDelay: `${hoja.retraso}s`,
              } as React.CSSProperties
            }
          >
            <DibujoHoja hoja={hoja} />
          </svg>
        ))}
        <Montanita />
      </div>
    </div>
  );
}

export function HojasLaterales() {
  return (
    <>
      <Tira lado="izquierda" />
      <Tira lado="derecha" />
    </>
  );
}
