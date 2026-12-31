/**
 * Fachada de tienda ilustrada para la sección «Cómo trabajo».
 *
 * Solo presentacional: la animación (GSAP) desplaza el grupo
 * `data-tienda="persiana"` hacia arriba con `transform`. La persiana va
 * recortada por el hueco del escaparate, así que al subir desaparece tras
 * el toldo, que va en una capa posterior del DOM. Un desplazamiento de
 * unos -232px deja el borde inferior recogido bajo el toldo y el
 * escaparate al descubierto. Sin JS se ve bajada, con su cartelito.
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

/** Lamas de la persiana: de y=202 a y=430, borde inferior aparte. */
const LAMAS = Array.from({ length: 13 }, (_, i) => 202 + i * 18);

/** Rayas del toldo grande (recortadas por su silueta). */
const RAYAS_TOLDO = Array.from({ length: 12 }, (_, i) => 44 + i * 32.7);

/** Rayas del toldito dibujado en el rótulo. */
const RAYAS_ROTULO = Array.from({ length: 6 }, (_, i) => 204 + i * 12);

/** Cajas y botes de las estanterías del interior. */
const CAJAS: ReadonlyArray<{
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
}> = [
  { x: 94, y: 272, w: 22, h: 28, fill: C.terracota },
  { x: 120, y: 278, w: 16, h: 22, fill: C.mostaza },
  { x: 140, y: 268, w: 26, h: 32, fill: C.verdeMedio },
  { x: 96, y: 318, w: 18, h: 24, fill: C.mostaza },
  { x: 118, y: 312, w: 24, h: 30, fill: C.terracotaClaro },
  { x: 146, y: 320, w: 16, h: 22, fill: C.verde },
  { x: 224, y: 274, w: 20, h: 26, fill: C.verdeMedio },
  { x: 248, y: 280, w: 15, h: 20, fill: C.terracota },
  { x: 267, y: 270, w: 24, h: 30, fill: C.mostaza },
];

/** Banderines colgados dentro del escaparate. */
const BANDERINES: ReadonlyArray<{ x: number; y: number; fill: string }> = [
  { x: 92, y: 222, fill: C.terracota },
  { x: 122, y: 230, fill: C.mostaza },
  { x: 152, y: 234, fill: C.verdeMedio },
  { x: 222, y: 234, fill: C.mostaza },
  { x: 252, y: 230, fill: C.terracotaClaro },
  { x: 282, y: 222, fill: C.verdeMedio },
];

/** Hojas de la planta del mostrador. */
const HOJAS: ReadonlyArray<{ cx: number; cy: number; giro: number; fill: string }> = [
  { cx: 272, cy: 346, giro: -28, fill: C.verdeMedio },
  { cx: 286, cy: 340, giro: 4, fill: C.verde },
  { cx: 298, cy: 348, giro: 30, fill: C.verdeMedio },
  { cx: 279, cy: 356, giro: -12, fill: C.verde },
  { cx: 293, cy: 357, giro: 16, fill: C.verdeMedio },
];

/** Festón del toldo: diez ondas seguidas. */
const FESTON_TOLDO = Array.from({ length: 10 }, () => "a19.6 13 0 0 0 39.2 0").join(" ");
/** Festón del toldito del rótulo: seis ondas. */
const FESTON_ROTULO = Array.from({ length: 6 }, () => "a6 4.5 0 0 0 12 0").join(" ");

export function TiendaProceso({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 560"
      className={className}
      aria-hidden="true"
      focusable="false"
      role="presentation"
    >
      <defs>
        <clipPath id="tienda-proceso-escaparate">
          <rect x="74" y="208" width="236" height="238" rx="8" />
        </clipPath>
        <clipPath id="tienda-proceso-persiana">
          <rect x="70" y="202" width="244" height="250" rx="8" />
        </clipPath>
        <clipPath id="tienda-proceso-toldo">
          <path d={`M60 148 L44 190 ${FESTON_TOLDO} L420 148 Z`} />
        </clipPath>
        <clipPath id="tienda-proceso-rotulo">
          <path d={`M210 82 L204 98 ${FESTON_ROTULO} L270 82 Z`} />
        </clipPath>
      </defs>

      {/* Suelo */}
      <ellipse cx="240" cy="526" rx="212" ry="16" fill={C.verde} opacity="0.12" />
      <path
        d="M36 524 H444"
        stroke={C.borde}
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Fachada */}
      <g data-tienda="fachada">
        <rect x="40" y="46" width="400" height="476" rx="18" fill={C.crema} stroke={C.borde} strokeWidth="2" />
        <rect x="40" y="452" width="400" height="70" fill={C.crema2} />
        <path d="M40 452 H440" stroke={C.borde} strokeWidth="3" />
        {[104, 168, 232, 296, 360].map((x) => (
          <path key={x} d={`M${x} 456 V518`} stroke={C.borde} strokeWidth="2" opacity="0.7" />
        ))}
        <rect x="30" y="28" width="420" height="26" rx="10" fill={C.verde} />
        <rect x="30" y="28" width="420" height="9" rx="4.5" fill={C.verdeMedio} />
        {/* Pilastras laterales */}
        <rect x="40" y="54" width="14" height="398" fill={C.crema2} />
        <rect x="426" y="54" width="14" height="398" fill={C.crema2} />
      </g>

      {/* Rótulo vacío, con un toldito dibujado y sin palabras */}
      <g data-tienda="rotulo">
        <rect x="84" y="66" width="312" height="64" rx="14" fill={C.papel} stroke={C.borde} strokeWidth="3" />
        <circle cx="118" cy="98" r="6" fill={C.mostaza} />
        <circle cx="362" cy="98" r="6" fill={C.mostaza} />
        <circle cx="142" cy="98" r="4" fill={C.terracotaClaro} />
        <circle cx="338" cy="98" r="4" fill={C.terracotaClaro} />
        <g clipPath="url(#tienda-proceso-rotulo)">
          {RAYAS_ROTULO.map((x, i) => (
            <rect
              key={x}
              x={x}
              y="78"
              width="12"
              height="28"
              fill={i % 2 === 0 ? C.terracota : C.crema}
            />
          ))}
        </g>
        <path
          d={`M210 82 L204 98 ${FESTON_ROTULO} L270 82`}
          fill="none"
          stroke={C.terracotaOscuro}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <rect x="216" y="114" width="48" height="6" rx="3" fill={C.verdeMedio} />
      </g>

      {/* Escaparate con el interior encendido */}
      <g data-tienda="escaparate">
        <rect x="62" y="196" width="260" height="262" rx="14" fill={C.verde} />
        <g data-tienda="interior" clipPath="url(#tienda-proceso-escaparate)">
          <rect x="74" y="208" width="236" height="238" fill={C.crema2} />
          <path d="M92 446 V268 a100 62 0 0 1 200 0 V446 Z" fill={C.papel} opacity="0.55" />
          <rect x="74" y="420" width="236" height="26" fill={C.terracotaClaro} opacity="0.45" />

          {/* Banderines */}
          <path d="M84 216 Q192 248 300 216" fill="none" stroke={C.verdeOscuro} strokeWidth="2" opacity="0.45" />
          {BANDERINES.map((b) => (
            <path
              key={b.x}
              d={`M${b.x} ${b.y} h18 l-9 15 Z`}
              fill={b.fill}
            />
          ))}

          {/* Estanterías con cajas */}
          {[300, 342].map((y) => (
            <rect key={y} x="88" y={y} width="84" height="7" rx="3.5" fill={C.verde} />
          ))}
          <rect x="218" y="300" width="78" height="7" rx="3.5" fill={C.verde} />
          {CAJAS.map((caja) => (
            <g key={`${caja.x}-${caja.y}`}>
              <rect x={caja.x} y={caja.y} width={caja.w} height={caja.h} rx="3" fill={caja.fill} />
              <path
                d={`M${caja.x + 3} ${caja.y + caja.h / 2} H${caja.x + caja.w - 3}`}
                stroke={C.papel}
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.55"
              />
            </g>
          ))}

          {/* Lámpara colgante encendida */}
          <circle cx="192" cy="272" r="48" fill={C.mostaza} opacity="0.22" />
          <circle cx="192" cy="272" r="29" fill={C.mostaza} opacity="0.28" />
          <path d="M192 208 V240" stroke={C.verdeOscuro} strokeWidth="3" strokeLinecap="round" />
          <path d="M172 262 L182 240 H202 L212 262 Z" fill={C.mostaza} />
          <rect x="168" y="260" width="48" height="7" rx="3.5" fill={C.terracotaOscuro} />
          <circle cx="192" cy="274" r="8" fill={C.papel} />

          {/* Mostrador */}
          <rect x="88" y="398" width="208" height="48" fill={C.verde} />
          <rect x="80" y="388" width="224" height="14" rx="6" fill={C.terracota} />
          {[128, 176, 224].map((x) => (
            <path key={x} d={`M${x} 410 V436`} stroke={C.verdeOscuro} strokeWidth="3" strokeLinecap="round" />
          ))}
          {/* Cajas y bote sobre el mostrador */}
          <rect x="98" y="364" width="30" height="24" rx="3" fill={C.mostaza} />
          <rect x="104" y="346" width="20" height="18" rx="3" fill={C.terracotaClaro} />
          <rect x="140" y="366" width="14" height="22" rx="4" fill={C.verdeMedio} />
          <rect x="143" y="358" width="8" height="9" rx="2" fill={C.verdeOscuro} />
          {/* Caja registradora sencilla */}
          <rect x="196" y="368" width="36" height="20" rx="4" fill={C.papel} stroke={C.borde} strokeWidth="2" />
          <rect x="203" y="352" width="22" height="17" rx="3" fill={C.verdeMedio} />
          {/* Planta */}
          {HOJAS.map((hoja) => (
            <ellipse
              key={`${hoja.cx}-${hoja.cy}`}
              cx={hoja.cx}
              cy={hoja.cy}
              rx="7"
              ry="15"
              fill={hoja.fill}
              transform={`rotate(${hoja.giro} ${hoja.cx} ${hoja.cy})`}
            />
          ))}
          <path d="M268 366 H302 L297 388 H273 Z" fill={C.terracota} />
          <rect x="265" y="360" width="40" height="9" rx="4" fill={C.terracotaOscuro} />

          {/* Brillo del cristal, tras la persiana */}
          <polygon points="96,446 168,208 204,208 132,446" fill={C.papel} opacity="0.13" />
          <polygon points="226,446 282,262 300,262 252,446" fill={C.papel} opacity="0.1" />
        </g>
      </g>

      {/* Persiana metálica: bajada por defecto, encima del escaparate.
          El recorte fijo del hueco hace que al subir se recoja tras el toldo. */}
      <g clipPath="url(#tienda-proceso-persiana)">
        <g data-tienda="persiana">
          <rect x="70" y="202" width="244" height="250" fill={C.verdeMedio} />
          {LAMAS.map((y) => (
            <g key={y}>
              <rect x="70" y={y} width="244" height="3" fill={C.papel} opacity="0.16" />
              <rect x="70" y={y + 14} width="244" height="4" fill={C.verdeOscuro} opacity="0.5" />
            </g>
          ))}
          {[151, 233].map((x) => (
            <path key={x} d={`M${x} 202 V430`} stroke={C.verdeOscuro} strokeWidth="2" opacity="0.22" />
          ))}

          {/* Cartelito colgante con un sol, sin texto */}
          <path d="M168 292 L182 322 M216 292 L202 322" stroke={C.verdeOscuro} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="168" cy="292" r="3.5" fill={C.mostaza} />
          <circle cx="216" cy="292" r="3.5" fill={C.mostaza} />
          <rect x="152" y="320" width="80" height="62" rx="10" fill={C.papel} stroke={C.borde} strokeWidth="3" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((giro) => (
            <path
              key={giro}
              d="M192 330 V336"
              stroke={C.terracota}
              strokeWidth="3.5"
              strokeLinecap="round"
              transform={`rotate(${giro} 192 351)`}
            />
          ))}
          <circle cx="192" cy="351" r="13" fill={C.mostaza} />
          <circle cx="187" cy="349" r="2" fill={C.verdeOscuro} />
          <circle cx="197" cy="349" r="2" fill={C.verdeOscuro} />
          <path d="M186 355 Q192 360 198 355" fill="none" stroke={C.verdeOscuro} strokeWidth="2.5" strokeLinecap="round" />

          {/* Borde inferior grueso con asa */}
          <rect x="70" y="428" width="244" height="24" fill={C.verde} />
          <rect x="70" y="428" width="244" height="4" fill={C.mostaza} opacity="0.85" />
          <rect x="166" y="436" width="52" height="12" rx="6" fill={C.verdeOscuro} />
          <rect x="178" y="440" width="28" height="4" rx="2" fill={C.mostaza} />
          {[88, 296].map((x) => (
            <circle key={x} cx={x} cy="440" r="3" fill={C.mostaza} />
          ))}
        </g>
      </g>

      {/* Guías laterales y alféizar: tapan los bordes de la persiana al subir */}
      <rect x="66" y="198" width="9" height="258" rx="4.5" fill={C.verdeOscuro} />
      <rect x="309" y="198" width="9" height="258" rx="4.5" fill={C.verdeOscuro} />
      <rect x="54" y="452" width="276" height="15" rx="7" fill={C.verde} />

      {/* Puerta lateral con cristal */}
      <g data-tienda="puerta">
        <rect x="332" y="196" width="82" height="308" rx="12" fill={C.verde} />
        <rect x="342" y="208" width="62" height="150" rx="8" fill={C.crema2} />
        <circle cx="373" cy="252" r="24" fill={C.mostaza} opacity="0.35" />
        <path d="M373 208 V232" stroke={C.verdeOscuro} strokeWidth="3" strokeLinecap="round" />
        <path d="M358 250 L365 232 H381 L388 250 Z" fill={C.mostaza} />
        <circle cx="373" cy="256" r="6" fill={C.papel} />
        <rect x="350" y="300" width="46" height="6" rx="3" fill={C.verdeMedio} opacity="0.7" />
        <rect x="356" y="280" width="14" height="20" rx="2" fill={C.terracota} />
        <rect x="376" y="286" width="12" height="14" rx="2" fill={C.verdeMedio} />
        <polygon points="348,358 378,208 392,208 366,358" fill={C.papel} opacity="0.18" />
        <rect x="342" y="368" width="62" height="122" rx="8" fill={C.verdeMedio} />
        <rect x="352" y="380" width="42" height="44" rx="6" fill="none" stroke={C.verdeOscuro} strokeWidth="3" opacity="0.55" />
        <rect x="352" y="436" width="42" height="40" rx="6" fill="none" stroke={C.verdeOscuro} strokeWidth="3" opacity="0.55" />
        <rect x="358" y="358" width="30" height="7" rx="3.5" fill={C.mostaza} />
        <circle cx="396" cy="372" r="6" fill={C.mostaza} />
        <rect x="322" y="502" width="102" height="14" rx="7" fill={C.borde} />
      </g>

      {/* Macetas a pie de fachada */}
      <g data-tienda="macetas">
        <ellipse cx="66" cy="478" rx="8" ry="17" fill={C.verdeMedio} transform="rotate(-18 66 478)" />
        <ellipse cx="84" cy="472" rx="8" ry="19" fill={C.verde} />
        <ellipse cx="100" cy="479" rx="8" ry="16" fill={C.verdeMedio} transform="rotate(18 100 479)" />
        <path d="M58 492 H108 L101 522 H65 Z" fill={C.terracota} />
        <rect x="54" y="486" width="58" height="11" rx="5" fill={C.terracotaOscuro} />
      </g>

      {/* Toldo a rayas: última capa, encima de la persiana */}
      <g data-tienda="toldo">
        <path d="M64 196 L52 158 M416 196 L428 158" stroke={C.verdeOscuro} strokeWidth="4" strokeLinecap="round" />
        <path
          d={`M60 148 L44 190 ${FESTON_TOLDO} L420 148 Z`}
          fill={C.verdeOscuro}
          opacity="0.16"
          transform="translate(0 7)"
        />
        <g clipPath="url(#tienda-proceso-toldo)">
          {RAYAS_TOLDO.map((x, i) => (
            <rect
              key={x}
              x={x}
              y="142"
              width="33"
              height="70"
              fill={i % 2 === 0 ? C.terracota : C.crema}
            />
          ))}
          <rect x="44" y="186" width="392" height="20" fill={C.verdeOscuro} opacity="0.1" />
        </g>
        <path
          d={`M60 148 L44 190 ${FESTON_TOLDO} L420 148`}
          fill="none"
          stroke={C.terracotaOscuro}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <rect x="52" y="138" width="376" height="17" rx="8.5" fill={C.verde} />
        <rect x="52" y="138" width="376" height="6" rx="3" fill={C.verdeMedio} />
        {[76, 404].map((x) => (
          <circle key={x} cx={x} cy="146.5" r="3.5" fill={C.mostaza} />
        ))}
      </g>
    </svg>
  );
}
