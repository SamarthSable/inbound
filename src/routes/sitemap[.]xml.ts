import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

// Replace this with your actual domain before deployment
const BASE_URL = "https://inboundtech.in";

interface SitemapEntry {
  path: string;
  changefreq?: "weekly" | "monthly" | "yearly";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          {
            path: "/",
            changefreq: "weekly",
            priority: "1.0",
          },
          {
            path: "/services",
            changefreq: "weekly",
            priority: "0.9",
          },
          {
            path: "/contact",
            changefreq: "monthly",
            priority: "0.9",
          },
          {
            path: "/about",
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/portfolio",
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/industries",
            changefreq: "monthly",
            priority: "0.7",
          },
          {
            path: "/privacy",
            changefreq: "yearly",
            priority: "0.3",
          },
          {
            path: "/terms",
            changefreq: "yearly",
            priority: "0.3",
          },
        ];

        const urls = entries.map(
          (entry) => `
  <url>
    <loc>${BASE_URL}${entry.path}</loc>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
        );

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("")}
</urlset>`;

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});