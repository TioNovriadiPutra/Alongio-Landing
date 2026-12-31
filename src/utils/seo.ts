export const SITE_ORIGIN = "https://alongio.id";

export type PageSeoConfig = {
  title: string;
  description: string;
  path: string;
  ogType?: "website" | "profile";
  ogImage?: string;
  ogImageAlt?: string;
  jsonLd?: Record<string, unknown>;
};

const ROUTE_JSON_LD_ATTR = "data-route-seo";

const upsertMeta = (
  attr: "name" | "property",
  key: string,
  content: string,
) => {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`,
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const upsertCanonical = (href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
};

export const applyPageSeo = ({
  title,
  description,
  path,
  ogType = "website",
  ogImage = `${SITE_ORIGIN}/og-image.png`,
  ogImageAlt = "Alongio app preview showing Tiny Planner, Heart Diary, Little Sparks, and Alongio mascots on a warm cream canvas",
  jsonLd,
}: PageSeoConfig) => {
  const canonicalUrl = `${SITE_ORIGIN}${path}`;

  document.title = title;
  upsertCanonical(canonicalUrl);
  upsertMeta("name", "description", description);

  upsertMeta("property", "og:type", ogType);
  upsertMeta("property", "og:title", title);
  upsertMeta("property", "og:description", description);
  upsertMeta("property", "og:url", canonicalUrl);
  upsertMeta("property", "og:image", ogImage);
  upsertMeta("property", "og:image:alt", ogImageAlt);

  upsertMeta("name", "twitter:title", title);
  upsertMeta("name", "twitter:description", description);
  upsertMeta("name", "twitter:image", ogImage);
  upsertMeta("name", "twitter:image:alt", ogImageAlt);

  const existingScript = document.head.querySelector<HTMLScriptElement>(
    `script[${ROUTE_JSON_LD_ATTR}="true"]`,
  );
  if (jsonLd) {
    const scriptEl = existingScript ?? document.createElement("script");
    scriptEl.type = "application/ld+json";
    scriptEl.setAttribute(ROUTE_JSON_LD_ATTR, "true");
    scriptEl.textContent = JSON.stringify(jsonLd);
    if (!existingScript) {
      document.head.appendChild(scriptEl);
    }
  } else if (existingScript) {
    existingScript.remove();
  }
};
