export const SITE_URL = "https://www.safhajadida.com";
export const SITE_NAME = "Safha Jadida";
export const SITE_NAME_AR = "صفحة جديدة";
export const SITE_NAME_FULL = "Safha Jadida - صفحة جديدة";
export const SITE_EMAIL = "hello@safhajadida.com";
export const SITE_LOGO_PATH = "/brand/logo.svg";

/**
 * Bump this when the homepage's visible content changes.
 * Sitemap lastModified for `/` uses it instead of a build timestamp.
 */
export const HOME_CONTENT_UPDATED = "2026-12-17";

export const SITE_SOCIAL = [
  "https://www.instagram.com/safhajadida.site/",
  "https://www.linkedin.com/company/safhajadida/",
  "https://www.tiktok.com/@safhajadida",
] as const;

export function absoluteUrl(path = "/"): string {
  if (path === "/" || path === "") return SITE_URL;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}
