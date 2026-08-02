"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n-context";
import { Section } from "@/components/ui/Section";

const HERO_IMAGE = "/images/gallery/03-temple-progress.jpg";

export function Hero() {
  const { t } = useLanguage();

  return (
    <Section
      id="hero"
      className="border-b border-gold-300/60 bg-gradient-to-br from-gold-200/70 via-cream-100 to-saffron-500/15 pb-16 pt-12 sm:pb-20 sm:pt-16"
    >
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron-600">
            {t("heroEyebrow")}
          </p>
          <h1 className="text-balance text-3xl font-semibold leading-tight text-earth-900 sm:text-4xl lg:text-5xl">
            {t("heroTitle")}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-earth-800/90">
            {t("heroMessage")}
          </p>
        </div>
        <figure className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-cream-200 bg-earth-900/5 shadow-lg">
          <Image
            src={HERO_IMAGE}
            alt={t("heroImageAlt")}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover object-[center_35%]"
          />
        </figure>
      </div>
    </Section>
  );
}
