import type { Metadata } from "next";
import { HeroSection } from "@/components/landing/hero";
import { CloudBgClient } from "@/components/landing/hero/CloudBgClient";
import { EnhancedServicesSection } from "@/components/landing/services";
import { WorkflowSection } from "@/components/landing/workflow";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* Fondo de nubes consistente para toda la página (no bloqueante) */}
      <CloudBgClient />

      <div className="relative z-10">
        <HeroSection />
        <EnhancedServicesSection />
        <WorkflowSection />
      </div>
    </main>
  );
}

export const metadata: Metadata = {
  alternates: {
    canonical: "https://webcode.es"
  }
};
