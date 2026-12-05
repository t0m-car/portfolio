import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const SITE = "https://tomca.be";

const ROUTES = ["/", "/lab", "/lab/signature", "/lab/ink"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map((path) => ({ url: `${SITE}${path}`, lastModified }));
}
