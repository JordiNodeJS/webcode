import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://webcode.es";
  const currentDate = new Date();

  const staticUrls: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 1.0
    },
    {
      url: `${baseUrl}/servicios`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.9
    },
    {
      url: `${baseUrl}/soluciones/mantenimiento`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8
    },
    {
      url: `${baseUrl}/soluciones`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.9
    },
    {
      url: `${baseUrl}/soluciones/web-development`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8
    },
    {
      url: `${baseUrl}/soluciones/e-commerce`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8
    },
    {
      url: `${baseUrl}/soluciones/landing-pages`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8
    },
    {
      url: `${baseUrl}/soluciones/rediseno`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8
    },
    {
      url: `${baseUrl}/soluciones/reservas`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8
    },
    {
      url: `${baseUrl}/soluciones/seo`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8
    },
    {
      url: `${baseUrl}/soluciones/seo/on-page`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7
    },
    {
      url: `${baseUrl}/soluciones/seo/off-page`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7
    },
    {
      url: `${baseUrl}/soluciones/seo/local`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7
    },
    {
      url: `${baseUrl}/soluciones/consulting`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7
    },
    {
      url: `${baseUrl}/contacto`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7
    },
    {
      url: `${baseUrl}/faqs`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8
    },
    {
      url: `${baseUrl}/proceso`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8
    },
    {
      url: `${baseUrl}/briefing`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8
    },
    {
      url: `${baseUrl}/briefing/formulario`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.9
    },
    {
      url: `${baseUrl}/politica-privacidad`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.3
    },
    {
      url: `${baseUrl}/cookies`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.3
    }
  ];

  // Blog: índice, artículos y etiquetas (desde Notion, igual que /blog/sitemap.xml).
  // /terms y /sobre-nosotros quedan fuera a propósito: contenido placeholder.
  const blogUrls: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/blog`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8
    }
  ];

  try {
    // Import dinámico: el cliente de Notion lanza al evaluarse si falta
    // NOTION_API_KEY, y eso no debe tumbar el sitemap principal.
    const { getBlogPosts } = await import("@/lib/notion");
    const { posts } = await getBlogPosts(100);
    for (const post of posts) {
      blogUrls.push({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: post.updatedAt || post.date,
        changeFrequency: "weekly",
        priority: 0.7
      });
    }
    const tags = Array.from(
      new Set(posts.flatMap((post) => post.tags.map((tag) => tag.name.toLowerCase())))
    );
    for (const tag of tags) {
      blogUrls.push({
        url: `${baseUrl}/blog/tag/${encodeURIComponent(tag)}`,
        lastModified: currentDate,
        changeFrequency: "weekly",
        priority: 0.5
      });
    }
  } catch (error) {
    // Sin credenciales de Notion (p. ej. build local) el sitemap sigue
    // sirviendo las páginas estáticas y el índice del blog.
    console.error("Sitemap: no se pudieron cargar los posts del blog", error);
  }

  return [...staticUrls, ...blogUrls];
}
