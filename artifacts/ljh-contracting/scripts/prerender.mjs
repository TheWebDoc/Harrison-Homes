import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
import { pages, siteUrl, updateMeta } from "./seo.mjs";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputRoot = path.join(projectRoot, "dist/public");

const vite = await createServer({
  configFile: path.join(projectRoot, "vite.config.ts"),
  root: projectRoot,
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const { renderPage } = await vite.ssrLoadModule("/src/entry-server.tsx");
  const template = await readFile(path.join(outputRoot, "index.html"), "utf8");
  const manifest = JSON.parse(
    await readFile(path.join(outputRoot, ".vite/manifest.json"), "utf8"),
  );
  const assets = new Map(
    Object.values(manifest)
      .filter((entry) => entry.src && entry.file)
      .map((entry) => [path.basename(entry.src), `${vite.config.base}${entry.file}`]),
  );

  for (const page of pages) {
    if (page.title.length < 50 || page.title.length > 60) {
      throw new Error(`SEO title must be 50–60 characters: ${page.pathname} (${page.title.length})`);
    }
    const rendered = renderPage(page.pathname).replace(
      /\/@fs\/[^"'<>\s]+?\/attached_assets\/([^"'<>\s]+)/g,
      (sourceUrl, filename) => {
        const outputUrl = assets.get(decodeURIComponent(filename));
        if (!outputUrl) {
          throw new Error(`No built asset for prerendered image: ${sourceUrl}`);
        }
        return outputUrl;
      },
    );
    if (rendered.includes("/@fs/")) {
      throw new Error(`Local development asset URL remains in ${page.pathname}`);
    }
    if (!rendered.includes("<main")) {
      throw new Error(`Prerender did not produce main page content for ${page.pathname}`);
    }
    for (const image of rendered.matchAll(/<img\b[^>]*>/g)) {
      if (!/\balt="[^"]*"/.test(image[0])) {
        throw new Error(`Image missing alt text on ${page.pathname}: ${image[0]}`);
      }
      if (/\balt=""/.test(image[0]) && !/\baria-hidden="true"/.test(image[0])) {
        throw new Error(`Empty image alt must be explicitly decorative: ${page.pathname}`);
      }
    }

    let html = updateMeta(template, page);
    const rootShell = '<div id="root"></div>';
    if (!html.includes(rootShell)) throw new Error("Missing root element in built HTML shell");
    html = html.replace(rootShell, `<div id="root">${rendered}</div>`);

    const outputPath = path.join(outputRoot, page.output);
    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html);
    console.log(`Prerendered ${page.pathname} -> ${page.output}`);
  }

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((page) => `  <url><loc>${siteUrl}${page.pathname === "/" ? "/" : page.pathname}</loc></url>`).join("\n")}
</urlset>
`;
  await writeFile(path.join(outputRoot, "sitemap.xml"), sitemap);
  await writeFile(
    path.join(outputRoot, "robots.txt"),
    `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`,
  );
} finally {
  await vite.close();
}