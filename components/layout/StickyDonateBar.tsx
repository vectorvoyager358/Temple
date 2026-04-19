"use client";

import { useLanguage } from "@/lib/i18n-context";
import { RAZORPAY_DONATION_URL } from "@/lib/constants";

/**
 * Mobile-only sticky CTA so the primary action is always one tap away.
 */
export function StickyDonateBar() {
  const { t } = useLanguage();

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-cream-200 bg-cream-50/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_rgba(0,0,0,0.08)] md:hidden">
      <a
        href={RAZORPAY_DONATION_URL}
        className="flex w-full items-center justify-center rounded-full bg-gold-300 px-4 py-3 text-sm font-semibold text-earth-900 shadow-sm hover:bg-gold-400"
        target="_blank"
        rel="noopener noreferrer"
      >
        {t("navDonateCta")}
      </a>
    </div>
  );
}
