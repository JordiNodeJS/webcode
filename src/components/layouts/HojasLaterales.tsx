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
