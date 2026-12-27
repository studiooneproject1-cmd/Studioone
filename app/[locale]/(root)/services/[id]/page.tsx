import { getServiceByIdByLocale } from "@/app/models/db/lib/services/services";
import ServiceHeader from "@/components/serviceheader";
import ServiceSection from "@/components/page-sections/service";
import { getTranslations, setRequestLocale } from "next-intl/server";

export const revalidate = 3600;
import { notFound } from "next/navigation";
import { generateDynamicMetadata } from "@/lib/constants/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildServiceJsonLd,
} from "@/lib/seo/structured-data";

type Locale = "en" | "ar";

interface PageProps {
  params: {
    locale: Locale;
    id: string;
  };
}

export async function generateMetadata({ params }: PageProps) {
  const { locale, id } = await params;
  const service = await getServiceByIdByLocale(id, locale);

  if (!service || !service.id || !service.name) return {};

  return generateDynamicMetadata.service({
    locale,
    id: service.id,
    name: service.name,
    description: service.description,
    image: service.image,
  });
}
export default async function ServicePage({ params }: PageProps) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("header");
  const service = await getServiceByIdByLocale(id, locale);

  if (!service || !service.id || !service.name) notFound();

  return (
    <div>
      <JsonLd
        data={buildBreadcrumbJsonLd(locale, [
          { name: t("home"), path: "/" },
          { name: t("services"), path: "/services" },
          { name: service.name, path: `/services/${service.id}` },
        ])}
      />
      <JsonLd
        data={buildServiceJsonLd(locale, {
          id: service.id,
          name: service.name,
          description: service.description,
          image: service.image,
        })}
      />
      <ServiceHeader
        name={service.name}
        link="/services"
        homeText={t("home")}
      />
      <ServiceSection
        image={service.image}
        description={service.description}
      />
    </div>
  );
}
