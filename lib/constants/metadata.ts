import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export type SiteLocale = "en" | "ar";
export type StaticSeoPageKey =
  | "home"
  | "about"
  | "services"
  | "projects"
  | "contact"
  | "mission";

const SITE_URL = (
  process.env.NEXT_PUBLIC_APP_URL || "https://www.studioonejo.com"
).replace(/\/$/, "");

export const NOINDEX_METADATA: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export function localizedUrl(locale: SiteLocale, path: string): string {
  const normalizedPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  const prefix = locale === "ar" ? "/ar" : "";
  return `${SITE_URL}${prefix}${normalizedPath}`;
}

interface BuildMetadataOptions {
  locale: SiteLocale;
  path: string;
  title: string;
  description: string;
  image?: string;
}

export function buildMetadata({
  locale,
  path,
  title,
  description,
  image,
}: BuildMetadataOptions): Metadata {
  const canonicalUrl = localizedUrl(locale, path);
  const enUrl = localizedUrl("en", path);
  const arUrl = localizedUrl("ar", path);
  const siteName = locale === "ar" ? "ستوديو ون" : "Studio One";
  const ogImage = image || `${SITE_URL}/logo-open-graph.png`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: enUrl,
        ar: arUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: canonicalUrl,
      siteName,
      locale: locale === "ar" ? "ar_JO" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_JO",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export async function getPageMetadata(
  locale: SiteLocale,
  pageKey: StaticSeoPageKey,
  path: string
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "seo" });

  return buildMetadata({
    locale,
    path,
    title: t(`pages.${pageKey}.title`),
    description: t(`pages.${pageKey}.description`),
  });
}

export const generateDynamicMetadata = {
    project: async (project: {
      locale: SiteLocale;
      id: string;
      name: string;
      description?: string;
      image?: string;
    }): Promise<Metadata> => {
      const t = await getTranslations({ locale: project.locale, namespace: "seo" });
      const description =
      project.description?.trim() ||
        t("dynamic.projectFallback", { name: project.name });

        return buildMetadata({
          locale: project.locale,
          path: `/projects/${project.id}`,
          title: project.name,
          description,
        image: project.image,
      });
    },

        service: async (service: {
          locale: SiteLocale;
          id: string;
          name: string;
          description?: string;
          image?: string;
        }): Promise<Metadata> => {
          const t = await getTranslations({ locale: service.locale, namespace: "seo" });
          const description =
          service.description?.trim() ||
            t("dynamic.serviceFallback", { name: service.name });

            return buildMetadata({
              locale: service.locale,
              path: `/services/${service.id}`,
              title: service.name,
              description,
            image: service.image,
          });
        },
};
