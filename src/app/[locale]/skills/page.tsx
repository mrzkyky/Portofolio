import React from "react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SkillsSection } from "@/components/skills/SkillsSection";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.pages.skills" });
  const baseUrl = "https://mrnf.engineering";
  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `${baseUrl}/${locale}/skills`,
      languages: {
        id: `${baseUrl}/id/skills`,
        en: `${baseUrl}/en/skills`,
        "x-default": `${baseUrl}/id/skills`,
      },
    },
  };
}

export default async function SkillsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="pt-4">
      <SkillsSection />
    </div>
  );
}
