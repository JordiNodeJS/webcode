// Adornos de fiesta de barrio en la paleta Barrio cálido: guirnalda de
// banderines, macetas con flores y flores sueltas. Decorativos, sin
// textos ni marcas; se colocan sin tapar contenido ni precios.

const COLORES = ["#C8552E", "#E3A72F", "#1E4634", "#FAF3E7"];

/** Guirnalda de banderines colgando de dos cuerdas, ancho completo. */
export function GuirnaldaBanderines({ className }: { className?: string }) {
  const cuerdas = [
    { d: "M0 6 Q 360 74 720 18", puntos: 13, y: (t: number) => 6 + 68 * 2 * t * (1 - t) + 12 * t },
    { d: "M720 18 Q 1080 74 1440 6", puntos: 13, y: (t: number) => 18 + 68 * 2 * t * (1 - t) - 12 * t }
  ];
  return (
    <svg viewBox="0 0 1440 96" className={className} aria-hidden focusable="false" preserveAspectRatio="xMidYMin slice">
      {cuerdas.map((cuerda, c) => (
        <g key={c}>
          <path d={cuerda.d} fill="none" stroke="#1E4634" strokeWidth="3" opacity="0.55" />
          {Array.from({ length: cuerda.puntos }, (_, i) => {
            const t = (i + 0.5) / cuerda.puntos;
            const x = c * 720 + t * 720;
            const y = cuerda.y(t);
            return (
              <path
                key={i}
                d={`M${x - 17} ${y} h34 l-17 34 Z`}
                fill={COLORES[(i + c * 2) % COLORES.length]}
                stroke="#1E4634"
                strokeWidth="1.5"
                strokeOpacity="0.25"
              />
            );
          })}
        </g>
      ))}
    </svg>
  );
}

function Flor({ x, y, r, petalo }: { x: number; y: number; r: number; petalo: string }) {
  return (
    <g>
      {[0, 72, 144, 216, 288].map((a) => (
        <circle
          key={a}
          cx={x + r * 0.95 * Math.cos((a * Math.PI) / 180)}
          cy={y + r * 0.95 * Math.sin((a * Math.PI) / 180)}
          r={r * 0.72}
          fill={petalo}
        />
      ))}
      <circle cx={x} cy={y} r={r * 0.55} fill="#E3A72F" />
    </g>
  );
}

/** Maceta de barro con flores y hojas. */
export function MacetaFlores({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 190" className={className} aria-hidden focusable="false">
      <path d="M80 108 C70 84 52 72 34 74 C40 94 58 106 80 108 Z" fill="#2A5A43" />
      <path d="M80 108 C90 82 108 68 128 70 C122 92 102 106 80 108 Z" fill="#1E4634" />
      <path d="M80 112 C78 88 84 66 96 52 C104 74 96 100 80 112 Z" fill="#7FA08C" />
      <Flor x={42} y={52} r={15} petalo="#C8552E" />
      <Flor x={86} y={34} r={17} petalo="#E3A72F" />
      <Flor x={124} y={56} r={14} petalo="#C8552E" />
      <path d="M34 112 h92 l-10 62 a10 10 0 0 1 -10 8 H54 a10 10 0 0 1 -10 -8 Z" fill="#C8552E" />
      <rect x="26" y="100" width="108" height="20" rx="8" fill="#A8431F" />
      <path d="M48 140 h64" stroke="#FAF3E7" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}

/** Flor suelta con tallo y hoja, para flotar con parallax. */
export function FlorSuelta({ className, petalo = "#C8552E" }: { className?: string; petalo?: string }) {
  return (
    <svg viewBox="0 0 90 130" className={className} aria-hidden focusable="false">
      <path d="M45 44 C43 74 47 102 45 126" fill="none" stroke="#1E4634" strokeWidth="5" strokeLinecap="round" />
      <path d="M46 92 C30 84 18 86 10 96 C22 106 38 104 46 92 Z" fill="#2A5A43" />
      <Flor x={45} y={30} r={17} petalo={petalo} />
    </svg>
  );
}
