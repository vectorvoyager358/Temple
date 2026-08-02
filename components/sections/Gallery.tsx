"use client";

import { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n-context";
import { Section } from "@/components/ui/Section";
import type { Dictionary } from "@/lib/translations";

/** Local assets in `/public/images/gallery` — replace files to update visuals. */
const IMAGES: { src: string; altKey: keyof Dictionary }[] = [
  { src: "/images/gallery/01-arch.jpeg", altKey: "galleryImageAlt1" },
  { src: "/images/gallery/02-ammavaru.png", altKey: "galleryImageAlt2" },
  { src: "/images/gallery/03-temple-progress.jpg", altKey: "galleryImageAlt3" },
  { src: "/images/gallery/04-temple-progress-02.jpeg", altKey: "galleryImageAlt4" },
  { src: "/images/gallery/05-old-temple.png", altKey: "galleryImageAlt5" },
];

export function Gallery() {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);

  function showPrevious() {
    setCurrent((index) => (index - 1 + IMAGES.length) % IMAGES.length);
  }

  function showNext() {
    setCurrent((index) => (index + 1) % IMAGES.length);
  }

  return (
    <Section id="gallery" className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-semibold text-earth-900 sm:text-4xl">
          {t("galleryTitle")}
        </h2>
      </div>

      <div
        className="relative mx-auto mt-8 max-w-4xl"
        role="region"
        aria-label={t("galleryCarouselLabel")}
      >
        <div className="aspect-[16/10] overflow-hidden rounded-3xl border border-cream-200 bg-cream-100 shadow-sm">
          <div
            className="flex h-full transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {IMAGES.map((item, index) => (
              <figure
                key={item.src}
                className="relative h-full min-w-full"
                aria-hidden={current !== index}
              >
                <Image
                  src={item.src}
                  alt={t(item.altKey)}
                  fill
                  sizes="(max-width: 896px) 100vw, 896px"
                  className="object-contain"
                  priority={index === 0}
                />
              </figure>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={showPrevious}
          aria-label={t("galleryPrevious")}
          className="absolute top-1/2 left-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-earth-900/80 text-2xl text-white shadow-md backdrop-blur-sm transition hover:bg-earth-900 sm:left-5"
        >
          <span aria-hidden="true">‹</span>
        </button>
        <button
          type="button"
          onClick={showNext}
          aria-label={t("galleryNext")}
          className="absolute top-1/2 right-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-earth-900/80 text-2xl text-white shadow-md backdrop-blur-sm transition hover:bg-earth-900 sm:right-5"
        >
          <span aria-hidden="true">›</span>
        </button>

        <div className="mt-4 flex items-center justify-center gap-2">
          {IMAGES.map((item, index) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setCurrent(index)}
              aria-label={`${t("galleryGoToImage")} ${index + 1}`}
              aria-current={current === index ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all ${
                current === index
                  ? "w-7 bg-saffron-600"
                  : "w-2.5 bg-earth-700/30 hover:bg-earth-700/55"
              }`}
            />
          ))}
        </div>

        <p className="sr-only" aria-live="polite">
          {current + 1} / {IMAGES.length}: {t(IMAGES[current].altKey)}
        </p>
      </div>
    </Section>
  );
}
