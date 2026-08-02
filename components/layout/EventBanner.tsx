"use client";

import { useLanguage } from "@/lib/i18n-context";

export function EventBanner() {
  const { t } = useLanguage();

  return (
    <aside
      className="event-ticker overflow-hidden border-b border-gold-500/30 bg-gold-300 py-2.5 text-earth-900"
      aria-label={t("eventLabel")}
    >
      <div className="event-ticker-track flex w-max items-center">
        <p className="flex shrink-0 items-center gap-3 whitespace-nowrap px-6 text-sm font-semibold sm:px-10">
          <span aria-hidden="true" className="text-saffron-600">
            ✦
          </span>
          <span>{t("eventAnnouncement")}</span>
          <span aria-hidden="true" className="text-saffron-600">
            ✦
          </span>
        </p>
        <p
          aria-hidden="true"
          className="event-ticker-copy flex shrink-0 items-center gap-3 whitespace-nowrap px-6 text-sm font-semibold sm:px-10"
        >
          <span className="text-saffron-600">✦</span>
          <span>{t("eventAnnouncement")}</span>
          <span className="text-saffron-600">✦</span>
        </p>
      </div>
    </aside>
  );
}
