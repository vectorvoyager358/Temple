"use client";

import { useLanguage } from "@/lib/i18n-context";

const links = [
  { href: "#about", key: "navAbout" as const },
  { href: "#why", key: "navWhy" as const },
  { href: "#donate", key: "navDonate" as const },
  { href: "#gallery", key: "navGallery" as const },
  { href: "#contact", key: "navContact" as const },
];

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-cream-200 bg-cream-100/60 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-start sm:justify-between sm:px-6 lg:px-8">
        <div className="max-w-xl space-y-2">
          <p className="text-sm font-semibold text-earth-900">{t("navBrand")}</p>
          <p className="text-sm leading-relaxed text-earth-800/90">
            {t("footerTrust")}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-earth-700">
            {t("footerNav")}
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {links.map((item) => (
              <li key={item.href}>
                <a
                  className="text-saffron-700 hover:text-saffron-600"
                  href={item.href}
                >
                  {t(item.key)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-6xl px-4 text-xs text-earth-700/80 sm:px-6 lg:px-8">
        © {year} {t("navBrand")}. {t("footerRights")}
      </div>
    </footer>
  );
}
