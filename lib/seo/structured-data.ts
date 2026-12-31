import { localizedUrl, type SiteLocale } from "@/lib/constants/metadata";

const SITE_URL = (
  process.env.NEXT_PUBLIC_APP_URL || "https://www.studioonejo.com"
).replace(/\/$/, "");

const ORG_ID = `${SITE_URL}/#organization`;
const LOGO_URL = `${SITE_URL}/logo-open-graph.png`;

const SOCIAL_LINKS = [
  "https://web.facebook.com/Studioone.jo",
  "https://www.instagram.com/studio.1.design",
];

export interface BreadcrumbItem {
  name: string;
  path: string;
}

function getLanguageTag(locale: SiteLocale): string {
  return locale === "ar" ? "ar-JO" : "en-US";
}

function getOrganizationName(locale: SiteLocale): string {
  return locale === "ar" ? "ستوديو ون" : "Studio One";
}

function getAlternateOrganizationName(locale: SiteLocale): string {
  return locale === "ar" ? "Studio One" : "ستوديو ون";
}

/**
 * Builds Organization + LocalBusiness (HomeAndConstructionBusiness) JSON-LD for the home page.
 */
export function buildOrganizationLocalBusinessJsonLd(locale: SiteLocale) {
  const isAr = locale === "ar";
  const pageUrl = localizedUrl(locale, "/");

  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "HomeAndConstructionBusiness"],
    "@id": ORG_ID,
    name: getOrganizationName(locale),
    alternateName: getAlternateOrganizationName(locale),
    url: pageUrl,
    logo: {
      "@type": "ImageObject",
      url: LOGO_URL,
    },
    image: LOGO_URL,
    description: isAr
      ? "ستوديو ون مكتب هندسي متخصص في التصميم الداخلي والديكور وإدارة وتنفيذ المشاريع السكنية والتجارية في عمّان، الأردن."
      : "Studio One is an interior design and engineering office in Amman, Jordan, specializing in residential and commercial interiors, 3D visualization, and turnkey fit-out.",
    email: "info@studioonejo.com",
    telephone: ["+962798633345", "+962799773512"],
    address: {
      "@type": "PostalAddress",
      streetAddress: isAr
        ? "شارع وصفي التل، مجمع مراقي سبيس رقم 335، الطابق الأول، مكتب رقم 2"
        : "Wasfi Al-Tal St., Maraqa Spaces Complex No. 335, 1st Floor, Office No. 2",
      addressLocality: isAr ? "عمّان" : "Amman",
      addressCountry: "JO",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 31.988,
      longitude: 35.876,
    },
    areaServed: {
      "@type": "Country",
      name: isAr ? "الأردن" : "Jordan",
    },
    sameAs: SOCIAL_LINKS,
    inLanguage: getLanguageTag(locale),
  };
}

/**
 * Builds a Schema.org BreadcrumbList for any public page.
 */
export function buildBreadcrumbJsonLd(
  locale: SiteLocale,
  items: BreadcrumbItem[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: localizedUrl(locale, item.path),
    })),
  };
}

/**
 * Builds a Schema.org Service JSON-LD object for a service detail page.
 */
export function buildServiceJsonLd(
  locale: SiteLocale,
  service: {
    id: string;
    name: string;
    description?: string | null;
    image?: string | null;
  }
) {
  const serviceUrl = localizedUrl(locale, `/services/${service.id}`);

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceUrl}#service`,
    name: service.name,
    ...(service.description?.trim()
      ? { description: service.description.trim() }
      : {}),
    url: serviceUrl,
    ...(service.image ? { image: service.image } : {}),
    provider: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: getOrganizationName(locale),
      url: localizedUrl(locale, "/"),
    },
    areaServed: {
      "@type": "Country",
      name: locale === "ar" ? "الأردن" : "Jordan",
    },
    inLanguage: getLanguageTag(locale),
  };
}

/**
 * Builds a Schema.org CreativeWork JSON-LD object for a project detail page.
 */
export function buildCreativeWorkJsonLd(
  locale: SiteLocale,
  project: {
    id: string;
    name: string;
    description?: string | null;
    image?: string | null;
    category?: string | null;
  }
) {
  const projectUrl = localizedUrl(locale, `/projects/${project.id}`);

  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${projectUrl}#creativework`,
    name: project.name,
    ...(project.description?.trim()
      ? { description: project.description.trim() }
      : {}),
    url: projectUrl,
    image: project.image || LOGO_URL,
    ...(project.category?.trim() ? { genre: project.category.trim() } : {}),
    creator: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: getOrganizationName(locale),
      url: localizedUrl(locale, "/"),
    },
    inLanguage: getLanguageTag(locale),
  };
}
