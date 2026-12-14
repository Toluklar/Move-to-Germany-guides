export const SITE_NAME = "Germany Move Guides";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://germanymoveguides.com";
export const SITE_DESCRIPTION =
  "Independent, practical guides for non-EU nationals moving to Germany through university studies, Ausbildung, Au pair, or a German language course. Up-to-date visa steps, costs, and trusted resources.";
export const SITE_LOCALE = "en_US";
export const CONTACT_EMAIL = "hello@germanymoveguides.com";

export function absoluteUrl(path: string) {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
