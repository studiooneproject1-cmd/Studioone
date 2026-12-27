import Header from "@/components/page-sections/header";
import CategoriesSection from "@/components/page-sections/categories-section";
import Section from "@/components/sections/section1";
import ContactUs from "@/components/page-sections/contact-us";
import Image2 from "@/public/separator-overlay.png";
import { getProjectsByLocale, formatCategories } from "@/app/models/db/lib/services/projects";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getPageMetadata } from "@/lib/constants/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo/structured-data";

type Locale = "en" | "ar";

interface PageProps {
  params: Promise<{ locale: Locale }>;
  searchParams?: Promise<{ category?: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  return getPageMetadata(locale, "projects", "/projects");
}

export default async function ProjectsPage({ params, searchParams }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const categoryParam = resolvedSearchParams?.category;
  const t = await getTranslations("header");
  const rawProjects = await getProjectsByLocale(locale);
  const categories = formatCategories(rawProjects, locale);

  return (
    <div>
      <JsonLd
        data={buildBreadcrumbJsonLd(locale, [
          { name: t("home"), path: "/" },
          { name: t("projects"), path: "/projects" },
        ])}
      />
      <Header
        title={t("projectsTitle")}
        description={t("projectsDescription")}
        link="/projects"
        homeText={t("home")}
      />
      <Section image={Image2.src} className="flex-row justify-between gap-8">
        <CategoriesSection categories={categories} initialCategoryId={categoryParam} />
      </Section>
      <ContactUs />
    </div>
  );
}
