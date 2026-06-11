import type { MetadataRoute } from "next";
import { ROUTES } from "@/lib/constants";

const BASE_URL = "https://dharvikatravels.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: BASE_URL, changeFrequency: "weekly" as const, priority: 1.0 },
    { url: `${BASE_URL}/about`, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/services`, changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${BASE_URL}/fleet`, changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${BASE_URL}/routes`, changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${BASE_URL}/contact`, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/faq`, changeFrequency: "monthly" as const, priority: 0.7 },
  ];

  const routePages = ROUTES.map((route) => ({
    url: `${BASE_URL}/routes/${route.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [...staticPages, ...routePages];
}
