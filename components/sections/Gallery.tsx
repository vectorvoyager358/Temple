"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n-context";
import { Section } from "@/components/ui/Section";
import type { Dictionary } from "@/lib/translations";

/** Local assets in `/public/images/gallery` — replace files to update visuals. */
const IMAGES: { src: string; altKey: keyof Dictionary }[] = [
  { src: "/images/gallery/01-shiva-devotional.png", altKey: "galleryImageAlt1" },
  { src: "/images/gallery/02-temple-mandapa.png", altKey: "galleryImageAlt2" },
  { src: "/images/gallery/03-deity-annapurna.png", altKey: "galleryImageAlt3" },
  { src: "/images/gallery/04-deity-devi.png", altKey: "galleryImageAlt4" },
  { src: "/images/gallery/05-adiyogi-shiva.png", altKey: "galleryImageAlt5" },
  { src: "/images/gallery/06-shiva-monument.png", altKey: "galleryImageAlt6" },
];

export function Gallery() {
  const { t } = useLanguage();

  return (
    <Section id="gallery" className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-semibold text-earth-900 sm:text-4xl">
          {t("galleryTitle")}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-earth-800/90 sm:text-lg">
          {t("galleryLead")}
        </p>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
        {IMAGES.map((item) => (
          <figure
            key={item.src}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-cream-200 bg-white shadow-sm"
          >
            <Image
              src={item.src}
              alt={t(item.altKey)}
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              className="object-cover transition duration-500 group-hover:scale-[1.02]"
            />
          </figure>
        ))}
      </div>
    </Section>
  );
}
