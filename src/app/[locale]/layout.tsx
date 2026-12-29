import type { Metadata } from "next";
import "../globals.css";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { profileData } from "@/data/profile";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const activeLocale = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
  const t = await getTranslations({ locale: activeLocale, namespace: "metadata" });

  const baseUrl = "https://mrnf.engineering";

  return {
    metadataBase: new URL(baseUrl),
    title: t("siteTitle"),
    description: t("siteDescription"),
    keywords: [
      "MOH RIZKY NUR FADIL",
      "MRNF",
      "Network Engineer",
      "Infrastructure Engineer",
      "MikroTik",
      "DevOps",
      "Linux",
      "Proxmox",
      "FTTH",
      "Homelab",
    ],
    authors: [{ name: profileData.fullName }],
    creator: profileData.fullName,
    alternates: {
      canonical: `${baseUrl}/${activeLocale}`,
      languages: {
        id: `${baseUrl}/id`,
        en: `${baseUrl}/en`,
        "x-default": `${baseUrl}/id`,
      },
    },
    openGraph: {
      type: "website",
      locale: activeLocale === "id" ? "id_ID" : "en_US",
      alternateLocale: activeLocale === "id" ? ["en_US"] : ["id_ID"],
      url: `${baseUrl}/${activeLocale}`,
      title: t("siteTitle"),
      description: t("shortBio"),
      siteName: t("siteName"),
    },
    twitter: {
      card: "summary_large_image",
      title: t("siteTitle"),
      description: t("shortBio"),
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const t = await getTranslations({ locale, namespace: "metadata" });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: profileData.fullName,
        alternateName: profileData.brand,
        jobTitle: profileData.role,
        description: t("shortBio"),
        url: `https://mrnf.engineering/${locale}`,
        sameAs: [
          "https://github.com/mrzkyky",
          "https://www.linkedin.com/in/moh-rizky-nur-fadil/",
        ],
        knowsAbout: [
          "Computer Networking",
          "MikroTik RouterOS",
          "Linux System Administration",
          "Proxmox VE Virtualization",
          "Docker Containers",
          "DevOps Automation",
          "FTTH GIS Mapping",
        ],
      },
      {
        "@type": "WebSite",
        url: `https://mrnf.engineering/${locale}`,
        name: t("siteName"),
        inLanguage: locale,
        author: {
          "@type": "Person",
          name: profileData.fullName,
        },
      },
    ],
  };

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-background text-foreground engineering-grid selection:bg-brand-500 selection:text-white">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ThemeProvider>
            <div className="relative flex min-h-screen flex-col">
              <Navbar />
              <main className="flex-1 pt-24 pb-16">{children}</main>
              <Footer />
            </div>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
