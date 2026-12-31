import fs from "node:fs";
import path from "node:path";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import {
  SITE_ORIGIN,
  STATIC_SUBROUTE_SEO_CONFIGS,
  type PageSeoConfig,
} from "./src/utils/routeSeoData.ts";

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const replaceMetaContent = (
  html: string,
  attr: "name" | "property",
  key: string,
  value: string,
) => {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(
    `(<meta\\s+${attr}="${escapedKey}"\\s+content=")([^"]*)("\\s*/>)`,
    "s",
  );
  return html.replace(pattern, `$1${escapeHtml(value)}$3`);
};

const renderRouteHtml = (baseHtml: string, route: PageSeoConfig) => {
  const canonicalUrl = `${SITE_ORIGIN}${route.path}`;
  const ogType = route.ogType ?? "website";
  const ogImage = route.ogImage ?? `${SITE_ORIGIN}/og-image.png`;
  const ogImageAlt =
    route.ogImageAlt ??
    "Alongio app preview showing Tiny Planner, Heart Diary, Little Sparks, and Alongio mascots on a warm cream canvas";

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(route.title)}</title>`)
    .replace(
      /(<link\s+rel="canonical"\s+href=")([^"]*)("\s*\/>)/s,
      `$1${escapeHtml(canonicalUrl)}$3`,
    );

  html = replaceMetaContent(html, "name", "description", route.description);
  html = replaceMetaContent(html, "property", "og:type", ogType);
  html = replaceMetaContent(html, "property", "og:title", route.title);
  html = replaceMetaContent(html, "property", "og:description", route.description);
  html = replaceMetaContent(html, "property", "og:url", canonicalUrl);
  html = replaceMetaContent(html, "property", "og:image", ogImage);
  html = replaceMetaContent(html, "property", "og:image:alt", ogImageAlt);
  html = replaceMetaContent(html, "name", "twitter:title", route.title);
  html = replaceMetaContent(html, "name", "twitter:description", route.description);
  html = replaceMetaContent(html, "name", "twitter:image", ogImage);
  html = replaceMetaContent(html, "name", "twitter:image:alt", ogImageAlt);

  if (route.jsonLd) {
    const safeJson = JSON.stringify(route.jsonLd, null, 2).replaceAll(
      "</",
      "<\\/",
    );
    html = html.replace(
      /<script\s+type="application\/ld\+json"\s+data-route-seo="true">[\s\S]*?<\/script>/,
      `<script type="application/ld+json" data-route-seo="true">\n${safeJson}\n    </script>`,
    );
  }

  return html;
};

// Emit per-route static HTML files so non-JS social crawlers & Googlebot receive exact route meta immediately.
const staticRouteSeoPlugin = (): Plugin => {
  let outDir = "dist";

  return {
    name: "alongio-static-route-seo",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const rootIndexPath = path.join(outDir, "index.html");
      if (!fs.existsSync(rootIndexPath)) return;

      const baseHtml = fs.readFileSync(rootIndexPath, "utf-8");

      for (const route of STATIC_SUBROUTE_SEO_CONFIGS) {
        const cleanSegment = route.path.replace(/^\/+|\/+$/g, "");
        if (!cleanSegment) continue;

        const targetDir = path.join(outDir, cleanSegment);
        fs.mkdirSync(targetDir, { recursive: true });
        fs.writeFileSync(
          path.join(targetDir, "index.html"),
          renderRouteHtml(baseHtml, route),
          "utf-8",
        );
      }
    },
  };
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
    staticRouteSeoPlugin(),
  ],
});
