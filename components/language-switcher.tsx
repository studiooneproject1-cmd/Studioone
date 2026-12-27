"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const locale = useLocale();
  const router = useRouter();

  const toggleLocale = () => {
    const newLocale = locale === "en" ? "ar" : "en";
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <button
      onClick={toggleLocale}
      className="border rounded-lg px-2 py-0.5 text-[#e1b261] border-[#e1b261] cursor-pointer"
    >
      {locale === "en" ? "العربية" : "English"}
    </button>
  );
}
