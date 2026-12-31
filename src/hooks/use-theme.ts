"use client";

// Barrio cálido es crema siempre: no hay modo oscuro.
// Este hook se mantiene por compatibilidad con componentes heredados.
export function useTheme() {
  return {
    theme: "light" as string,
    setTheme: (_theme: string) => {},
    resolvedTheme: "light" as string,
    toggleTheme: () => {},
    mounted: true
  };
}
