import React from "react";
import ContactUs from "@/components/page-sections/contact-us";
import Header from "@/components/page-sections/header";
import AboutUs from "@/components/page-sections/about-us";
import OurClients from "@/components/page-sections/our-clients";
import { getClientsByLocale } from "@/app/models/db/lib/services/clients";
import { getPostByLocale } from "@/app/models/db/lib/services/posts";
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
  return getPageMetadata(locale, "about", "/about");
}

export default async function page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("header");
  const about = await getPostByLocale("about us", locale);
  const clientsData = await getClientsByLocale(locale);

  return (
    <div>
      <JsonLd
        data={buildBreadcrumbJsonLd(locale, [
          { name: t("home"), path: "/" },
          { name: t("aboutUsTitle"), path: "/about" },
        ])}
      />
      <Header
        title={t("aboutUsTitle")}
        description={t("aboutUsDescription")}
        link="/about"
        homeText={t("home")}
      />
      <AboutUs about={about} />
      <OurClients clientsData={clientsData} />
      <ContactUs />
    </div>
  );
}
