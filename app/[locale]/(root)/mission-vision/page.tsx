import Header from "@/components/page-sections/header";
import MissionVisionR from "@/components/page-sections/mission-vision-r";
import ContactUs from "@/components/page-sections/contact-us";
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
  return getPageMetadata(locale, "mission", "/mission-vision");
}

export default async function MissionVisionPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("header");
  const vision = await getPostByLocale("our vision", locale);
  const mission = await getPostByLocale("our mission", locale);

  return (
    <div>
      <JsonLd
        data={buildBreadcrumbJsonLd(locale, [
          { name: t("home"), path: "/" },
          { name: t("missionVisionTitle"), path: "/mission-vision" },
        ])}
      />
      <Header
        title={t("missionVisionTitle")}
        description={t("missionVisionDescription")}
        link="/mission-vision"
        homeText={t("home")}
      />
      <MissionVisionR vision={vision} mission={mission} />
      <ContactUs />
    </div>
  );
}
