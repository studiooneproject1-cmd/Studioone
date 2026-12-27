import Header from "@/components/page-sections/header";
import Section from "@/components/sections/section1";
import ContactUs from "@/components/page-sections/contact-us";
import OurServices from "@/components/page-sections/our-services";
import OurProcess from "@/components/page-sections/our-process";
import Image2 from "@/public/separator-overlay.png";
import { getServicesByLocale } from "@/app/models/db/lib/services/services";
import { getTranslations, setRequestLocale } from "next-intl/server";

export const revalidate = 3600;
import { getPageMetadata } from "@/lib/constants/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo/structured-data";

type Locale = "en" | "ar";

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  return getPageMetadata(locale, "services", "/services");
}

export default async function ServicesPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("header");
  const ServicesData = await getServicesByLocale(locale);
  /** */
  return (
    <div>
      <JsonLd
        data={buildBreadcrumbJsonLd(locale, [
          { name: t("home"), path: "/" },
          { name: t("servicesTitle"), path: "/services" },
        ])}
      />
      <Header
        title={t("servicesTitle")}
        description={t("servicesDescription")}
        link="/services"
        homeText={t("home")}
      />
      <Section image={Image2.src} className="py-12 px-3 md:px-32 md:py-24">
        <OurServices ServicesData={ServicesData} />
      </Section>
      <Section image={Image2.src} className="py-12 px-3 md:px-32 md:py-24">
        <OurProcess />
      </Section>
      <ContactUs />
    </div>
  );
}
