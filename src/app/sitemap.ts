import type { MetadataRoute } from "next";
import { getBlogPosts } from "@/lib/notion";
import { servicios } from "@/lib/servicios";

const baseUrl = "https://webcode.es";
// Fecha de la última revisión de contenido del sitio (lanzamiento del
// revamp a producción); se actualiza al publicar cambios reales, no en
// cada build.
const revision = new Date("2026-12-31");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const estaticas: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: revision, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/soluciones`, lastModified: revision, changeFrequency: "monthly", priority: 0.9 },
    ...servicios.map((s) => ({
      url: `${baseUrl}${s.ruta}`,
      lastModified: revision,
      changeFrequency: "monthly" as const,
      priority: 0.8
    })),
    { url: `${baseUrl}/proceso`, lastModified: revision, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/quien-soy`, lastModified: revision, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/faqs`, lastModified: revision, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/blog`, lastModified: revision, changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/contacto`, lastModified: revision, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/briefing`, lastModified: revision, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/politica-privacidad`, lastModified: revision, changeFrequency: "yearly", priority: 0.2 },
    { url: `${baseUrl}/cookies`, lastModified: revision, changeFrequency: "yearly", priority: 0.2 },
    { url: `${baseUrl}/terms`, lastModified: revision, changeFrequency: "yearly", priority: 0.2 }
  ];

  try {
    const { posts } = await getBlogPosts(50);
    return [
      ...estaticas,
      ...posts.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: post.date ? new Date(post.date) : revision,
        changeFrequency: "monthly" as const,
        priority: 0.6
      }))
    ];
  } catch {
    return estaticas;
  }
}
