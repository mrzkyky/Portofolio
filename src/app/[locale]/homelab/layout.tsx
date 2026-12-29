import React from "react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.pages.homelab" });
  const baseUrl = "https://mrnf.engineering";
  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `${baseUrl}/${locale}/homelab`,
      languages: {
        id: `${baseUrl}/id/homelab`,
        en: `${baseUrl}/en/homelab`,
        "x-default": `${baseUrl}/id/homelab`,
      },
    },
  };
}

export default async function HomelabLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return children;
}
