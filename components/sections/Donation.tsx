"use client";

import { useId, useState } from "react";
import { useLanguage } from "@/lib/i18n-context";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { RAZORPAY_DONATION_URL } from "@/lib/constants";

const PRESETS = [501, 1001, 2501, 5001, 11001] as const;

function formatInr(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Preset amounts are UI-only suggestions; Razorpay still controls the final payable amount.
 */
export function Donation() {
  const { t } = useLanguage();
  const groupId = useId();
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <Section id="donate" className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-semibold text-earth-900 sm:text-4xl">
          {t("donateTitle")}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-earth-800/90 sm:text-lg">
          {t("donateLead")}
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-cream-200 bg-white/80 p-8 shadow-sm">
        <fieldset>
          <legend
            id={`${groupId}-legend`}
            className="text-base font-semibold text-earth-900"
          >
            {t("donatePresetsLegend")}
          </legend>
          <p id={`${groupId}-hint`} className="mt-2 text-sm text-earth-800/80">
            {t("donatePresetHint")}
          </p>
          <div
            className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
            role="radiogroup"
            aria-labelledby={`${groupId}-legend`}
            aria-describedby={`${groupId}-hint`}
          >
            {PRESETS.map((amount) => {
              const inputId = `${groupId}-preset-${amount}`;
              const checked = selected === amount;
              return (
                <label
                  key={amount}
                  htmlFor={inputId}
                  className={`flex cursor-pointer items-center justify-center rounded-2xl border px-3 py-3 text-center text-sm font-semibold transition ${
                    checked
                      ? "border-saffron-500 bg-cream-100 text-earth-900"
                      : "border-cream-200 bg-cream-50/80 text-earth-800 hover:border-saffron-500/40"
                  }`}
                >
                  <input
                    id={inputId}
                    className="sr-only"
                    type="radio"
                    name="donation-preset"
                    checked={checked}
                    onChange={() => setSelected(amount)}
                  />
                  <span>{formatInr(amount)}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <p className="mt-4 text-xs text-earth-700/80">{t("donatePresetNote")}</p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <ButtonLink
            href={RAZORPAY_DONATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            {t("donateExternalCta")}
          </ButtonLink>
        </div>
        <p className="mt-4 text-center text-xs text-earth-700/80">
          {t("donateTrustLine")}
        </p>
      </div>
    </Section>
  );
}
