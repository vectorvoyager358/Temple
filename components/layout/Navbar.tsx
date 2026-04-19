"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/i18n-context";
import type { Locale } from "@/lib/translations";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { RAZORPAY_DONATION_URL } from "@/lib/constants";

const links = [
  { href: "#about", key: "navAbout" as const },
  { href: "#why", key: "navWhy" as const },
  { href: "#donate", key: "navDonate" as const },
  { href: "#gallery", key: "navGallery" as const },
  { href: "#contact", key: "navContact" as const },
];

export function Navbar() {
  const { locale, setLocale, t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-cream-200/80 bg-cream-50/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="flex min-w-0 flex-col leading-tight text-earth-900"
        >
          <span className="truncate text-base font-semibold tracking-tight sm:text-lg">
            {t("navBrand")}
          </span>
          <span className="hidden text-xs text-earth-700/80 sm:block">
            {t("heroEyebrow")}
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <nav
            aria-label={t("navLabel")}
            className="hidden items-center gap-1 md:flex"
          >
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-earth-800 hover:bg-cream-200/70"
              >
                {t(item.key)}
              </a>
            ))}
          </nav>

          <div
            className="hidden items-center rounded-full border border-cream-200 bg-white/70 p-1 md:flex"
            role="group"
            aria-label={t("navLanguageLabel")}
          >
            {(["en", "te"] satisfies Locale[]).map((code) => (
              <button
                key={code}
                type="button"
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  locale === code
                    ? "bg-earth-900 text-cream-50"
                    : "text-earth-800 hover:bg-cream-100"
                }`}
                aria-pressed={locale === code}
                onClick={() => setLocale(code)}
              >
                {code === "en" ? t("langEnglish") : t("langTelugu")}
              </button>
            ))}
          </div>

          <ButtonLink
            href={RAZORPAY_DONATION_URL}
            variant="primary"
            className="hidden px-4 py-2 text-xs sm:text-sm md:inline-flex"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("navDonateCta")}
          </ButtonLink>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full border border-cream-200 bg-white/80 p-2 text-earth-900 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? t("closeMenu") : t("openMenu")}</span>
            <span aria-hidden className="text-lg leading-none">
              {open ? "×" : "≡"}
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-cream-200 bg-cream-50/95 px-4 py-4 md:hidden"
        >
          <nav aria-label={t("navLabel")} className="flex flex-col gap-1">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-3 text-base font-medium text-earth-900 hover:bg-cream-200/70"
                onClick={() => setOpen(false)}
              >
                {t(item.key)}
              </a>
            ))}
            <div
              className="mt-3 flex items-center justify-between gap-2 rounded-2xl border border-cream-200 bg-white/80 p-2"
              role="group"
              aria-label={t("navLanguageLabel")}
            >
              <span className="px-2 text-xs font-semibold uppercase tracking-wide text-earth-700">
                {t("langEnglish")} / {t("langTelugu")}
              </span>
              <div className="flex gap-1">
                {(["en", "te"] satisfies Locale[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    className={`rounded-full px-3 py-2 text-sm font-semibold ${
                      locale === code
                        ? "bg-earth-900 text-cream-50"
                        : "text-earth-800 hover:bg-cream-100"
                    }`}
                    aria-pressed={locale === code}
                    onClick={() => setLocale(code)}
                  >
                    {code === "en" ? t("langEnglish") : t("langTelugu")}
                  </button>
                ))}
              </div>
            </div>
            <ButtonLink
              href={RAZORPAY_DONATION_URL}
              variant="primary"
              className="mt-3 w-full"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              {t("navDonateCta")}
            </ButtonLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
