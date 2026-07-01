import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const outputDir = resolve(process.argv[2] ?? "public");
const siteUrl = (process.env.SITE_URL || process.env.VITE_SITE_URL || "http://127.0.0.1:5173").replace(/\/+$/, "");

const routes = [
  "/",
  "/services",
  "/portfolio",
  "/pricing",
  "/blog",
  "/about",
  "/contact"
];

mkdirSync(outputDir, { recursive: true });

const robots = `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`;
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
  .map((route) => `  <url><loc>${siteUrl}${route}</loc></url>`)
  .join("\n")}\n</urlset>\n`;

writeFileSync(resolve(outputDir, "robots.txt"), robots, "utf8");
writeFileSync(resolve(outputDir, "sitemap.xml"), sitemap, "utf8");

console.log(`SEO files written to ${outputDir}`);
