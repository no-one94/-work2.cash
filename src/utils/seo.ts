import { getRouteByTab, SITE_ORIGIN, type AppRouteTab } from "../config/routes";

function upsertMeta(selector: string, attrName: "name" | "property", attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(url: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", url);
}

export function applyPageSeo(tab: AppRouteTab, lang: "ar" | "en"): void {
  const route = getRouteByTab(tab);
  const title = lang === "ar" ? route.titleAr : route.titleEn;
  const description = lang === "ar" ? route.descriptionAr : route.descriptionEn;
  const canonicalUrl = `${SITE_ORIGIN}${route.path}`;

  document.title = title;
  upsertMeta('meta[name="description"]', "name", "description", description);
  upsertMeta('meta[property="og:title"]', "property", "og:title", title);
  upsertMeta('meta[property="og:description"]', "property", "og:description", description);
  upsertMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
  upsertMeta('meta[property="og:site_name"]', "property", "og:site_name", lang === "ar" ? "ساعدني — خطة العمل السريع" : "Help me — Fast Action Plan");
  upsertMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
  upsertMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
  upsertCanonical(canonicalUrl);
}
