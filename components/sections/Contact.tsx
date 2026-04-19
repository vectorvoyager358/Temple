"use client";

import { useLanguage } from "@/lib/i18n-context";
import { Section } from "@/components/ui/Section";

export function Contact() {
  const { t } = useLanguage();
  const mailto = `mailto:${t("contactEmailValue")}?subject=${encodeURIComponent(
    t("contactTitle"),
  )}`;

  return (
    <Section
      id="contact"
      className="border-t border-cream-200/80 bg-cream-100/35 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-semibold text-earth-900 sm:text-4xl">
          {t("contactTitle")}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-earth-800/90 sm:text-lg">
          {t("contactLead")}
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-4xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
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
                {t("contactAddressLabel")}
              </dt>
              <dd className="mt-2 whitespace-pre-line text-sm leading-relaxed text-earth-800/90">
                {t("contactAddressValue")}
              </dd>
            </div>
          </dl>
        </div>

        <form
          className="rounded-3xl border border-dashed border-cream-300 bg-cream-50/70 p-8"
          onSubmit={(e) => e.preventDefault()}
          aria-label={t("contactTitle")}
        >
          <p className="text-sm font-semibold text-earth-900">
            {t("contactEmailAction")}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-earth-800/85">
            {t("contactLead")}
          </p>
          <div className="mt-6 space-y-4">
            <div>
              <label
                className="text-xs font-semibold uppercase tracking-wide text-earth-700"
                htmlFor="contact-message"
              >
                {t("contactMessageLabel")}
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                className="mt-2 w-full rounded-2xl border border-cream-200 bg-white px-4 py-3 text-sm text-earth-900 shadow-inner outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
                placeholder={t("contactMessagePlaceholder")}
                readOnly
                aria-readonly="true"
              />
            </div>
          </div>
          <a
            href={mailto}
            className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-earth-900 px-4 py-3 text-sm font-semibold text-cream-50 hover:bg-earth-800"
          >
            {t("contactEmailAction")}
          </a>
          <p className="mt-3 text-center text-xs text-earth-700/75">
            {t("contactFormNote")}
          </p>
        </form>
      </div>
    </Section>
  );
}
