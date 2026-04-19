"use client";

import { useLanguage } from "@/lib/i18n-context";
import { Section } from "@/components/ui/Section";

const points = [
  { title: "whyPoint1Title", body: "whyPoint1Body" },
  { title: "whyPoint2Title", body: "whyPoint2Body" },
  { title: "whyPoint3Title", body: "whyPoint3Body" },
] as const;

export function WhyDonate() {
  const { t } = useLanguage();

  return (
    <Section
      id="why"
      className="border-y border-cream-200/80 bg-cream-100/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-semibold text-earth-900 sm:text-4xl">
          {t("whyTitle")}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-earth-800/90 sm:text-lg">
          {t("whyLead")}
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {points.map((item, index) => (
          <article
            key={item.title}
            className="rounded-3xl border border-cream-200 bg-white/80 p-6 shadow-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-saffron-600">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-2 text-lg font-semibold text-earth-900">
              {t(item.title)}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-earth-800/90">
              {t(item.body)}
            </p>
          </article>
        ))}
      </div>

      <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-lotus-700/15 bg-lotus-600/10 p-8 text-center">
        <h3 className="text-xl font-semibold text-earth-900">
          {t("whyTransparencyTitle")}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-earth-800/90 sm:text-base">
          {t("whyTransparencyBody")}
        </p>
      </div>
    </Section>
  );
}
