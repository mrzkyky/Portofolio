import React from "react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProjectsSection } from "@/components/projects/ProjectsSection";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.pages.projects" });
  const baseUrl = "https://mrnf.engineering";
  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `${baseUrl}/${locale}/projects`,
      languages: {
        id: `${baseUrl}/id/projects`,
        en: `${baseUrl}/en/projects`,
        "x-default": `${baseUrl}/id/projects`,
      },
    },
  };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="pt-4">
      <ProjectsSection />
    </div>
  );
}
