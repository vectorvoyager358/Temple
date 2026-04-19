"use client";

import { useLanguage } from "@/lib/i18n-context";
import { Section } from "@/components/ui/Section";

export function About() {
  const { t } = useLanguage();

  return (
    <Section id="about" className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-semibold text-earth-900 sm:text-4xl">
          {t("aboutTitle")}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-earth-800/90 sm:text-lg">
          {t("aboutLead")}
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <article className="rounded-3xl border border-cream-200 bg-white/70 p-8 shadow-sm">
          <h3 className="text-xl font-semibold text-earth-900">
            {t("aboutTemple1Title")}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-earth-800/90 sm:text-base">
            {t("aboutTemple1Body")}
          </p>
        </article>
        <article className="rounded-3xl border border-cream-200 bg-white/70 p-8 shadow-sm">
          <h3 className="text-xl font-semibold text-earth-900">
            {t("aboutTemple2Title")}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-earth-800/90 sm:text-base">
            {t("aboutTemple2Body")}
          </p>
        </article>
      </div>
    </Section>
  );
}
