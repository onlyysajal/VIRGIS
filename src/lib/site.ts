export const SITE_NAME = "VIRGIS";
export const SITE_TITLE = "VIRGIS — Web Design, Three.js & Full-Stack Studio";
export const SITE_DESCRIPTION =
  "VIRGIS is a modern web design and development studio crafting interactive 3D WebGL experiences, high-speed Next.js websites, and scalable Node.js platforms.";

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }
  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }
  return "https://virgis.vercel.app";
}

export const SITE_URL = resolveSiteUrl();
export const SITE_EMAIL = "hello@virgis.studio";
