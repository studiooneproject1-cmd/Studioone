import { getProjectByIdByLocale } from "@/app/models/db/lib/services/projects";
import ProjectHeader from "@/components/projectheader";
import ProjectSection from "@/components/page-sections/project";
import { getTranslations, setRequestLocale } from "next-intl/server";

export const revalidate = 3600;
import { notFound } from "next/navigation";
import { generateDynamicMetadata } from "@/lib/constants/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildCreativeWorkJsonLd,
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
  const project = await getProjectByIdByLocale(id, locale);
  if (!project || !project.project_id) return {};

  return generateDynamicMetadata.project({
    locale,
    id: project.project_id.toString(),
    name: project.project_title ?? "Project",
    description: project.project_description ?? "",
    image: project.project_image ?? "",
  });
}

export default async function page({ params }: PageProps) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("header");
  const project = await getProjectByIdByLocale(id, locale);

  if (!project || !project.project_id) notFound();

  return (
    <div>
      <JsonLd
        data={buildBreadcrumbJsonLd(locale, [
          { name: t("home"), path: "/" },
          { name: t("projects"), path: "/projects" },
          {
            name: project.project_title ?? t("project"),
            path: `/projects/${project.project_id}`,
          },
        ])}
      />
      <JsonLd
        data={buildCreativeWorkJsonLd(locale, {
          id: project.project_id.toString(),
          name: project.project_title ?? t("project"),
          description: project.project_description,
          image: project.project_image,
          category: project.category_name,
        })}
      />
      <ProjectHeader
        id={project.project_id.toString()}
        link="/projects"
        homeText={t("home")}
      />
      <ProjectSection
        image={project.project_image ?? ""}
        description={project.project_description ?? ""}
        category={project.category_name ?? ""}
      />
    </div>
  );
}
