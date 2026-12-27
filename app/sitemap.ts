import type { MetadataRoute } from "next";
import { AppURL } from "@/lib/constants";
import { getAllProjects } from "@/app/models/db/lib/services/projects";
import { getAllServices } from "@/app/models/db/lib/services/services";

export const dynamic = "force-dynamic";

const staticPaths = [
  "",
  "/about",
  "/services",
  "/projects",
  "/contact",
  "/mission-vision",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = AppURL.replace(/\/$/, "");
  const url = (locale: "en" | "ar", path: string) =>
    `${base}${locale === "ar" ? "/ar" : ""}${path}`;

  const entries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: url("en", path),
    alternates: {
      languages: {
        en: url("en", path),
        ar: url("ar", path),
      },
    },
  }));

  try {
    const [projectsRaw, servicesRaw] = await Promise.all([
      getAllProjects(),
      getAllServices(),
    ]);

    const seenProjects = new Set<number>();
    for (const p of projectsRaw) {
      if (p.project_id == null || seenProjects.has(p.project_id)) continue;
      seenProjects.add(p.project_id);

      const path = `/projects/${p.project_id}`;
      entries.push({
        url: url("en", path),
        ...(p.project_created_at
          ? { lastModified: new Date(p.project_created_at) }
          : {}),
        alternates: {
          languages: {
            en: url("en", path),
            ar: url("ar", path),
          },
        },
      });
    }

    for (const s of servicesRaw) {
      if (!s.id) continue;

      const path = `/services/${s.id}`;
      entries.push({
        url: url("en", path),
        ...(s.created_at ? { lastModified: new Date(s.created_at) } : {}),
        alternates: {
          languages: {
            en: url("en", path),
            ar: url("ar", path),
          },
        },
      });
    }
  } catch (error) {
    console.error("Failed to fetch dynamic sitemap entries:", error);
  }

  return entries;
}

