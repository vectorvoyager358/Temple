"use client";

import { useLanguage } from "@/lib/i18n-context";
import { Section } from "@/components/ui/Section";
import { TEMPLE_LOCATIONS } from "@/lib/constants";

type MapCardProps = {
  title: string;
  address: string;
  mapLabel: string;
  openMapLabel: string;
  mapUrl: string;
  embedUrl: string;
};

function MapCard({
  title,
  address,
  mapLabel,
  openMapLabel,
  mapUrl,
  embedUrl,
}: MapCardProps) {
  return (
    <address className="relative overflow-hidden rounded-2xl border border-cream-200 bg-cream-50/75 text-sm not-italic leading-relaxed text-earth-800/90">
      <iframe
        src={embedUrl}
        title={`${title} — ${mapLabel}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-44 w-full border-0"
        allowFullScreen
      />
      <a
        href={mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${openMapLabel}: ${title}`}
        title={openMapLabel}
        className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-earth-900 text-white shadow-md transition hover:bg-saffron-600"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M14 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m10 14 9-9" strokeLinecap="round" />
          <path
            d="M19 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
      <div className="p-4">
        <span className="block font-semibold text-earth-900">{title}</span>
        <span className="mt-1 block whitespace-pre-line">{address}</span>
      </div>
    </address>
  );
}

export function Contact() {
  const { t } = useLanguage();
  const mailto = `mailto:${t("contactEmailValue")}?subject=${encodeURIComponent(
    t("contactTitle"),
  )}`;

  return (
    <Section
      id="contact"
      className="border-t border-cream-200/80 bg-cream-100/35 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-semibold text-earth-900 sm:text-4xl">
          {t("contactTitle")}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-earth-800/90 sm:text-lg">
          {t("contactLead")}
        </p>
      </div>

      <div className="mx-auto mt-8 max-w-3xl">
        <div className="rounded-3xl border border-cream-200 bg-white/80 p-8 shadow-sm">
          <dl className="space-y-6">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-earth-700">
                {t("contactEmailLabel")}
              </dt>
              <dd className="mt-2 text-base font-medium text-earth-900">
                <a className="text-saffron-700 hover:text-saffron-600" href={mailto}>
                  {t("contactEmailValue")}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-earth-700">
                {t("contactPhoneLabel")}
              </dt>
              <dd className="mt-2 text-base font-medium text-earth-900">
                <a
                  className="text-saffron-700 hover:text-saffron-600"
                  href={`tel:${t("contactPhoneValue").replace(/\s+/g, "")}`}
                >
                  {t("contactPhoneValue")}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-earth-700">
                {t("contactAddressesLabel")}
              </dt>
              <dd className="mt-3 grid gap-3 sm:grid-cols-2">
                <MapCard
                  title={t("contactPochammaAddressLabel")}
                  address={t("contactPochammaAddressValue")}
                  mapLabel={t("contactMapLabel")}
                  openMapLabel={t("contactOpenMap")}
                  mapUrl={TEMPLE_LOCATIONS.pochamma.mapUrl}
                  embedUrl={TEMPLE_LOCATIONS.pochamma.embedUrl}
                />
                <MapCard
                  title={t("contactShivalayamAddressLabel")}
                  address={t("contactShivalayamAddressValue")}
                  mapLabel={t("contactMapLabel")}
                  openMapLabel={t("contactOpenMap")}
                  mapUrl={TEMPLE_LOCATIONS.shivalayam.mapUrl}
                  embedUrl={TEMPLE_LOCATIONS.shivalayam.embedUrl}
                />
              </dd>
            </div>
          </dl>
        </div>

      </div>
    </Section>
  );
}
