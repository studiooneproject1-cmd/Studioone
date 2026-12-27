import Header from "@/components/page-sections/header";
import Section from "@/components/sections/section1";
import ContactUs from "@/components/page-sections/contact-us";
import ContactForm from "@/components/contact-form";
import ContactList from "@/components/ContactList";
import Image2 from "@/public/separator-overlay.png";
import Image1 from "@/public/hero-overlay.png";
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
  return getPageMetadata(locale, "contact", "/contact");
}

export default async function ContactPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("header");

  return (
    <div>
      <JsonLd
        data={buildBreadcrumbJsonLd(locale, [
          { name: t("home"), path: "/" },
          { name: t("contactTitle"), path: "/contact" },
        ])}
      />
      <Header
        title={t("contactTitle")}
        description={t("contactDescription")}
        link="/contact"
        homeText={t("home")}
      />
      <Section image={Image2.src} className="flex-row justify-between gap-8">
        <ContactList />
      </Section>
      <Section image={Image1.src}>
        <ContactForm />
      </Section>
      <ContactUs />
    </div>
  );
}
