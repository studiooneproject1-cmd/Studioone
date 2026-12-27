import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import NextAuthProviders from "../../providers/NextAuthProviders";
import FontSwitcher from "@/components/fontswitcher/FontSwitcher";
import { Toaster } from "@/components/ui/sonner";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
  const t = await getTranslations({ locale: validLocale, namespace: "seo" });
  const siteName = t("siteName");

  return {
    title: {
      template: `%s | ${siteName}`,
      default: siteName,
    },
    description: t("defaultDescription"),
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = (await import(`../../messages/${locale}.json`)).default;
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir} suppressHydrationWarning>
      <body className="antialiased bg-white text-white">
        <NextAuthProviders>
          <NextIntlClientProvider locale={locale} messages={messages}>
            <FontSwitcher locale={locale}>
              {children}
            </FontSwitcher>
            <Toaster position="bottom-right" richColors duration={3000} />
          </NextIntlClientProvider>
        </NextAuthProviders>
      </body>
    </html>
  );
}
