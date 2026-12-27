import Section from "@/components/sections/section1";
import Image1 from "@/public/hero-overlay.png";
import { Link } from "@/i18n/navigation";
import ArrowsComponent from "@/components/arrows-component";

import { getTranslations } from "next-intl/server";

interface HeaderProps {
  id: string;

  link: string;
  homeText: string;
}

export default async function ProjectHeader({
  id,
  link,
  homeText,
}: HeaderProps) {
  const t = await getTranslations("header");
  return (
    <div>
      <Section
        image={Image1.src}
        className="flex items-center justify-center md:p-28 px-8 py-28"
      >
        <div className="text-white text-center flex flex-col items-center max-w-lg">
          <h1 className="text-5xl font-bold mb-4">
            {t("project")} {id}
          </h1>

          <section className="bg-[#222224] px-5 py-2 flex items-center">
            <Link href="/">
              <span className="cursor-pointer mr-1">{homeText}</span>
            </Link>
            <span className="flex">
              <ArrowsComponent />
            </span>
            <Link href={link}>
              <span className="text-white cursor-pointer">{t("projects")}</span>
            </Link>
            <span className="flex">
              <ArrowsComponent />
            </span>

            <span className="text-[#e1b261] cursor-pointer">
              {t("project")} {id}
            </span>
          </section>
        </div>
      </Section>
    </div>
  );
}
