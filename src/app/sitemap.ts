import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://clay-jenkins-redesign.netlify.app",
      lastModified: new Date("2026-12-29"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
