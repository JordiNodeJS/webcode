import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Reglas personalizadas del proyecto
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_"
        }
      ],
      "react/no-unescaped-entities": "warn",
      "react-hooks/exhaustive-deps": "warn"
    }
  },
  {
    // Componentes heredados que el revamp retira (fondos animados, Spline,
    // rejilla tech, timeline y monitor de rendimiento de depuración).
    // Se eximen solo de las reglas nuevas de react-hooks hasta su borrado
    // en las fases F2/F4/F6; el código nuevo cumple todas las reglas.
    files: [
      "src/components/custom/SplineBackground*.tsx",
      "src/components/landing/hero/Hero.CloudLightningBackground.Optimized.tsx",
      "src/components/landing/hero/Hero.ValuePropsGrid.Optimized.tsx",
      "src/components/proceso/PhaseTimeline.tsx",
      "src/hooks/use-performance-monitor.ts"
    ],
    rules: {
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/purity": "off",
      "react-hooks/immutability": "off"
    }
  },
  // Override default ignores of eslint-config-next
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Additional project ignores:
    "node_modules/**",
    "pnpm-lock.yaml",
    "public/**",
    "scripts/**" // Ignore CommonJS scripts
  ])
]);

export default eslintConfig;
