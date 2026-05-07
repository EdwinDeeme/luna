import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_URL ?? "http://localhost:3000";

  let services: { slug: string; updatedAt: Date }[] = [];
  try {
    services = await prisma.service.findMany({
      where: { active: true },
      select: { slug: true, updatedAt: true },
    });
  } catch {
    // DB not available at build time — return static routes only
  }

  return [
    { url: base, lastModified: new Date(), changeFrequency: "weekly",  priority: 1   },
    { url: `${base}/servicios`, lastModified: new Date(), changeFrequency: "weekly",  priority: 0.9 },
    { url: `${base}/reservar`,  lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    ...services.map((s) => ({
      url: `${base}/servicios/${s.slug}`,
      lastModified: s.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
