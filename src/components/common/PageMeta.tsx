import { useEffect } from "react";
import {
  buildRouteGraph,
  DEFAULT_OG_IMAGE,
  formatCanonicalUrl,
  type BreadcrumbItem,
} from "../../lib/seo";

interface PageMetaProps {
  title: string;
  description: string;
  path?: string;
  ogType?: "website" | "article" | "profile";
  ogImage?: string;
  noindex?: boolean;
  pageType?: "WebPage" | "ProfilePage" | "CollectionPage" | "ContactPage" | "AboutPage";
  breadcrumbs?: BreadcrumbItem[];
  extraSchema?: Record<string, unknown>[];
}

export function PageMeta({
  title,
  description,
  path = "/",
  ogType = "website",
  ogImage = DEFAULT_OG_IMAGE,
  noindex = false,
  pageType = "WebPage",
  breadcrumbs,
  extraSchema,
}: PageMetaProps) {
  useEffect(() => {
    const fullTitle = title.includes("Dhinesh Kumar") ? title : `${title} | Dhinesh Kumar`;
    const canonicalUrl = formatCanonicalUrl(path);
    const robotsValue = noindex ? "noindex, nofollow" : "index, follow";

    document.title = fullTitle;

    const setMeta = (selector: string, attr: "name" | "property", key: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[name="robots"]', "name", "robots", robotsValue);
    setMeta('meta[property="og:type"]', "property", "og:type", ogType);
    setMeta('meta[property="og:site_name"]', "property", "og:site_name", "Dhinesh Kumar");
    setMeta('meta[property="og:title"]', "property", "og:title", fullTitle);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    setMeta('meta[property="og:image"]', "property", "og:image", ogImage);
    setMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", fullTitle);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
    setMeta('meta[name="twitter:url"]', "name", "twitter:url", canonicalUrl);
    setMeta('meta[name="twitter:image"]', "name", "twitter:image", ogImage);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    // Replace existing structured data script cleanly so there are never duplicate graphs
    const existingRouteScripts = document.querySelectorAll('script[type="application/ld+json"]');
    existingRouteScripts.forEach((node) => node.remove());

    if (!noindex) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-seo-route", "true");
      script.textContent = JSON.stringify(
        buildRouteGraph({
          title: fullTitle,
          description,
          path,
          pageType,
          breadcrumbs,
          extraNodes: extraSchema,
        })
      );
      document.head.appendChild(script);
    }
  }, [title, description, path, ogType, ogImage, noindex, pageType, breadcrumbs, extraSchema]);

  return null;
}
