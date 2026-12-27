import type { MetadataRoute } from "next";
import { AppURL } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  const base = AppURL.replace(/\/$/, "");

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin/",
          "/ar/admin/",
          "/api/",
          "/login",
          "/register",
          "/ar/login",
          "/ar/register",
        ],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}

