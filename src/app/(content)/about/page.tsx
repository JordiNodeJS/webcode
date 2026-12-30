export const metadata = {
  title: "Sobre Nosotros - WEBCODE",
  description: "Conoce al equipo y la misión de WEBCODE.",
  // Placeholder: fuera del índice hasta que tenga contenido real.
  robots: {
    index: false,
    follow: false
  }
};

export default function AboutPage() {
  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Sobre Nosotros</h1>
      <p className="text-muted-foreground">
        Esta es una página de placeholder para &quot;Sobre Nosotros&quot;. Aquí
        podrás añadir la historia del equipo, valores y formas de colaboración.
      </p>
    </>
  );
}
