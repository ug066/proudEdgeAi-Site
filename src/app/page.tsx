import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import WhatIs from "@/components/WhatIs";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import GetStarted from "@/components/GetStarted";
import LiveMarket from "@/components/LiveMarket";
import WhyProud from "@/components/WhyProud";
import SecurityTrust from "@/components/SecurityTrust";
import Reviews from "@/components/Reviews";
import Faqs from "@/components/Faqs";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Proud Edge AI | AI Trading Bot",
  description:
    "Proud Edge AI is an AI trading bot for crypto. Automate your trading with AI market analysis, chart reading, signals, backtesting, risk controls, and a paper trading simulator.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <WhatIs />

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
              Inside The Bot
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Seven Tools. One Trading Bot.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Everything you need to plan, practice, and trade lives inside Proud Edge AI.
              Here is what each tool does for you.
            </p>
          </div>
          <div className="mt-12">
            <Features />
          </div>
          <div className="mt-14 text-center">
            <Link
              href="#signup"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-brand-2 px-8 py-3.5 text-sm font-semibold text-white hover:opacity-90"
            >
              Create Your Free Account Now
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <HowItWorks />
      <GetStarted />
      <LiveMarket />
      <WhyProud />
      <SecurityTrust />
      <Reviews />
      <Faqs />
    </>
  );
}
