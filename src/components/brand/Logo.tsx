import { cn } from "@/lib/utils";

// Logotipo Barrio cálido: toldo de tienda sobre la w.
// Dibujado en SVG propio; la palabra va en texto para que escale y se lea.
export function AwningSymbol({ className }: { className?: string }) {
  const stripes = ["#C8552E", "#FAF3E7", "#C8552E", "#FAF3E7", "#C8552E", "#FAF3E7", "#C8552E"];
  return (
    <svg viewBox="0 0 70 30" className={className} aria-hidden="true" focusable="false">
      {stripes.map((fill, i) => (
        <path
          key={i}
          d={`M${i * 10} 2 h10 v14 a5 5 0 0 1 -10 0 z`}
          fill={fill}
          stroke="#1E4634"
          strokeWidth="1.6"
        />
      ))}
    </svg>
  );
}

export function Logo({
  inverse = false,
  descriptor = false,
  className
}: {
  inverse?: boolean;
  descriptor?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex flex-col leading-none", className)}>
      <span className="relative inline-flex items-baseline font-sans text-[1.65rem] font-extrabold tracking-tight">
        <AwningSymbol className="absolute -top-[0.62em] left-[0.02em] w-[0.92em]" />
        <span className={inverse ? "text-crema" : "text-verde"}>webcode</span>
        <span className="text-terracota">.</span>
      </span>
      {descriptor && (
        <span
          className={cn(
            "mt-1 text-[0.68rem] font-medium tracking-[0.18em] uppercase",
            inverse ? "text-crema/80" : "text-texto-suave"
          )}
        >
          estudio web en Barcelona
        </span>
      )}
    </span>
  );
}
