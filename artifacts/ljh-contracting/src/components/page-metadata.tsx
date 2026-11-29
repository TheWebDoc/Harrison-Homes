import { useEffect } from "react";
import { useLocation } from "wouter";
import { getPageSchema, pages, siteUrl } from "../../scripts/seo.mjs";

/** Static HTML supplies these tags initially; keep them correct on SPA navigation. */
export function PageMetadata() {
  const [location] = useLocation();

  useEffect(() => {
    const pathname = location.replace(/\/+$/, "") || "/";
    const page = pages.find((item) => item.pathname === pathname);
    if (!page) return;

    document.title = page.title;
    for (const [attribute, key, value] of [
      ["name", "description", page.description],
      ["property", "og:title", page.title],
      ["property", "og:description", page.description],
      ["name", "twitter:title", page.title],
      ["name", "twitter:description", page.description],
      ["property", "og:url", `${siteUrl}${pathname}`],
    ]) {
      let meta = document.querySelector<HTMLMetaElement>(
        `meta[${attribute}="${key}"]`,
      );
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute(attribute, key);
        document.head.appendChild(meta);
      }
      meta.content = value;
    }
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = `${siteUrl}${pathname}`;
    const schema = getPageSchema(page);
    let schemaElement = document.getElementById("page-structured-data");
    if (schema) {
      if (!schemaElement) {
        const script = document.createElement("script");
        script.id = "page-structured-data";
        script.type = "application/ld+json";
        document.head.appendChild(script);
        schemaElement = script;
      }
      schemaElement.textContent = JSON.stringify(schema);
    } else {
      schemaElement?.remove();
    }
  }, [location]);

  return null;
}
