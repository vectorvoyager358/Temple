import type { Metadata } from "next";
import { Lora, Noto_Sans_Telugu } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n-context";

/**
 * Latin + Telugu stacks: browsers pick glyphs per script; Telugu stays legible.
 */
const bodyLatin = Lora({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const telugu = Noto_Sans_Telugu({
  subsets: ["telugu"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-telugu",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Bharath Nagar Shivalayam | Temple Construction Support",
    template: "%s | Bharath Nagar Shivalayam",
  },
  description:
    "Support the construction of two community temples in India through a simple, transparent donation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${bodyLatin.variable} ${telugu.variable} font-sans min-h-dvh antialiased text-earth-900`}
      >
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
