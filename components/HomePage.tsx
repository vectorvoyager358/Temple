"use client";

import { SkipLink } from "@/components/layout/SkipLink";
import { EventBanner } from "@/components/layout/EventBanner";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyDonateBar } from "@/components/layout/StickyDonateBar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { WhyDonate } from "@/components/sections/WhyDonate";
import { Donation } from "@/components/sections/Donation";
import { Gallery } from "@/components/sections/Gallery";
import { Contact } from "@/components/sections/Contact";

export function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SkipLink />
      <EventBanner />
      <Navbar />
      <main
        id="main"
        tabIndex={-1}
        className="flex-1 outline-none pb-28 md:pb-0"
      >
        <Hero />
        <About />
        <WhyDonate />
        <Donation />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <StickyDonateBar />
    </div>
  );
}
