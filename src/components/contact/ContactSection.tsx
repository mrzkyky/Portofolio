"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { socialLinks } from "@/data/social-links";
import {
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function ContactSection() {
  const t = useTranslations("contact");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submittedName, setSubmittedName] = useState("");

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = t("validation.nameRequired");
    if (!formData.email.trim()) {
      errs.email = t("validation.emailRequired");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = t("validation.emailInvalid");
    }
    if (!formData.subject.trim()) errs.subject = t("validation.subjectRequired");
    if (!formData.message.trim()) {
      errs.message = t("validation.messageRequired");
    } else if (formData.message.trim().length < 10) {
      errs.message = t("validation.messageMinLength");
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");

    setTimeout(() => {
      setStatus("success");
      setSubmittedName(formData.name);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 900);
  };

  return (
    <section id="contact" className="py-20 border-t border-slate-200/80 dark:border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-600 dark:text-accent-cyan mb-2">
            <Mail className="w-4 h-4" />
            <span>{t("badge")}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t("title")}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        {/* Content Layout */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Direct Channels (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-7 rounded-2xl glass-panel border border-slate-200/90 dark:border-slate-800/90 space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Terminal className="w-4 h-4 text-brand-600 dark:text-accent-cyan" />
                {t("endpointsTitle")}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {t("endpointsDesc")}
              </p>

              <div className="space-y-3 pt-2">
                {socialLinks.map((link) => (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800/70 hover:border-brand-500/50 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-brand-500/10 text-brand-600 dark:text-accent-cyan flex items-center justify-center font-mono text-xs">
                        {link.platform[0]}
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-slate-900 dark:text-white block group-hover:text-brand-600 dark:group-hover:text-accent-cyan transition-colors">
                          {link.platform}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">
                          {link.isAvailable ? link.handle : `${link.handle} (${t("unavailable")})`}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs text-brand-600 dark:text-accent-cyan font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                      &rarr;
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Security & Integrity Assurance */}
            <div className="p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-500/20 flex items-start gap-3 text-xs text-slate-700 dark:text-slate-300 font-mono">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>
                <strong>{t("spamBadgeTitle")}</strong> {t("spamBadgeDesc")}
              </span>
            </div>
          </div>

          {/* Contact Transmission Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl glass-panel border border-slate-200/90 dark:border-slate-800/90 shadow-soft">
              {status === "success" ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {t("successTitle")}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                    {t("successMsg", { name: submittedName })}
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-4 px-5 py-2 rounded-xl bg-brand-600 text-white font-mono text-xs hover:bg-brand-700 transition-colors"
                  >
                    {t("sendAnother")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-mono font-medium text-slate-700 dark:text-slate-300 mb-1">
                        {t("nameLabel")}
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={t("namePlaceholder")}
                        className={cn(
                          "w-full px-3.5 py-2.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40 font-mono transition-colors",
                          errors.name
                            ? "border-rose-500"
                            : "border-slate-200 dark:border-slate-800"
                        )}
                      />
                      {errors.name && (
                        <p className="mt-1 text-[11px] text-rose-500 font-mono flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-mono font-medium text-slate-700 dark:text-slate-300 mb-1">
                        {t("emailLabel")}
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder={t("emailPlaceholder")}
                        className={cn(
                          "w-full px-3.5 py-2.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40 font-mono transition-colors",
                          errors.email
                            ? "border-rose-500"
                            : "border-slate-200 dark:border-slate-800"
                        )}
                      />
                      {errors.email && (
                        <p className="mt-1 text-[11px] text-rose-500 font-mono flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-xs font-mono font-medium text-slate-700 dark:text-slate-300 mb-1">
                      {t("subjectLabel")}
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder={t("subjectPlaceholder")}
                      className={cn(
                        "w-full px-3.5 py-2.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40 font-mono transition-colors",
                        errors.subject
                          ? "border-rose-500"
                          : "border-slate-200 dark:border-slate-800"
                      )}
                    />
                    {errors.subject && (
                      <p className="mt-1 text-[11px] text-rose-500 font-mono flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-mono font-medium text-slate-700 dark:text-slate-300 mb-1">
                      {t("messageLabel")}
                    </label>
                    <textarea
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={t("messagePlaceholder")}
                      className={cn(
                        "w-full px-3.5 py-2.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40 font-mono transition-colors",
                        errors.message
                          ? "border-rose-500"
                          : "border-slate-200 dark:border-slate-800"
                      )}
                    />
                    {errors.message && (
                      <p className="mt-1 text-[11px] text-rose-500 font-mono flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white font-medium text-sm shadow-md transition-all duration-200 hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-brand-500/40 disabled:opacity-70"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>{t("sending")}</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>{t("sendBtn")}</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
