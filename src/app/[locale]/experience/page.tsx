import React from "react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ExperienceSection } from "@/components/experience/ExperienceSection";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.pages.experience" });
  const baseUrl = "https://mrnf.engineering";
  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `${baseUrl}/${locale}/experience`,
      languages: {
        id: `${baseUrl}/id/experience`,
        en: `${baseUrl}/en/experience`,
        "x-default": `${baseUrl}/id/experience`,
      },
    },
  };
}

export default async function ExperiencePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="pt-4">
      <ExperienceSection />
    </div>
  );
}
