"use client";

import { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n-context";
import { Section } from "@/components/ui/Section";
import { DONATION_DETAILS } from "@/lib/constants";

type CopyButtonProps = {
  value: string;
  label: string;
  copiedLabel: string;
};

function CopyButton({ value, label, copiedLabel }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function copyValue() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copyValue}
      className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xl border border-cream-200 bg-cream-50 text-saffron-600 transition hover:border-saffron-500/40 hover:bg-cream-100"
      aria-label={copied ? copiedLabel : label}
      title={copied ? copiedLabel : label}
    >
      {copied ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            d="m5 12 4 4L19 6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <rect x="8" y="8" width="11" height="12" rx="2" />
          <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h2" />
        </svg>
      )}
    </button>
  );
}

const paymentMethods = [
  { name: "PhonePe", icon: "phonepe" },
  { name: "Google Pay", icon: "google-pay" },
] as const;

export function Donation() {
  const { t } = useLanguage();

  const bankFields = [
    { label: t("donateAccountName"), value: DONATION_DETAILS.bank.accountName },
    { label: t("donateBankName"), value: DONATION_DETAILS.bank.bankName },
    {
      label: t("donateAccountNumber"),
      value: DONATION_DETAILS.bank.accountNumber,
    },
    { label: t("donateIfsc"), value: DONATION_DETAILS.bank.ifsc },
  ];

  return (
    <Section id="donate" className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-saffron-600">
          {t("donateEyebrow")}
        </p>
        <h2 className="mt-3 text-3xl font-semibold text-earth-900 sm:text-4xl">
          {t("donateTitle")}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-earth-800/90 sm:text-lg">
          {t("donateLead")}
        </p>
      </div>

      <div className="mx-auto mt-8 grid max-w-5xl overflow-hidden rounded-3xl border border-cream-200 bg-white/85 shadow-sm lg:grid-cols-2">
        <div className="p-6 sm:p-8 lg:p-10">
          <h3 className="text-xl font-semibold text-earth-900">
            {t("donateUpiTitle")}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-earth-700/80">
            {t("donateUpiHint")}
          </p>

          <ul className="mt-6 space-y-3">
            {paymentMethods.map((method) => (
              <li
                key={method.name}
                className="flex items-center gap-3 rounded-2xl border border-cream-200 bg-cream-50/70 p-3 sm:p-4"
              >
                {method.icon === "phonepe" ? (
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#5f259f] text-lg font-bold text-white"
                  >
                    पे
                  </span>
                ) : (
                  <Image
                    src="/images/google-pay-icon.svg"
                    alt=""
                    aria-hidden="true"
                    width={55}
                    height={38}
                    className="h-11 w-14 shrink-0 object-contain"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-earth-700/70">
                    {method.name}
                  </span>
                  <span className="mt-0.5 block break-all text-base font-semibold text-earth-900 sm:text-lg">
                    {DONATION_DETAILS.upiDisplayNumber}
                  </span>
                </div>
                <CopyButton
                  value={DONATION_DETAILS.upiNumber}
                  label={`${t("donateCopy")} ${method.name}`}
                  copiedLabel={t("donateCopied")}
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-cream-200 bg-cream-100/45 p-6 sm:p-8 lg:border-t-0 lg:border-l lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xl font-semibold text-earth-900">
              {t("donateBankTitle")}
            </h3>
            <span className="rounded-full border border-gold-300/70 bg-white px-3 py-1 text-xs font-semibold text-earth-700">
              {t("donateComingSoon")}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-earth-700/80">
            {t("donateBankHint")}
          </p>

          <dl className="mt-6 divide-y divide-cream-200 rounded-2xl border border-cream-200 bg-white/80 px-4 sm:px-5">
            {bankFields.map((field) => (
              <div
                key={field.label}
                className="py-4 sm:flex sm:items-center sm:justify-between sm:gap-6"
              >
                <dt className="text-sm font-medium text-earth-700/75">
                  {field.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-earth-900 sm:mt-0 sm:text-right">
                  {field.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
