import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Features from "@/components/Features";
import TradeSection from "@/components/TradeSection";
import Strategies from "@/components/Strategies";
import Earn from "@/components/Earn";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata: Metadata = {
  alternates: { canonical: "/features" },
  title: "Features",
  description:
    "Explore the seven tools inside Proud Edge AI, from AI market analysis and chart reading to paper trading, signals, backtesting, and risk management.",
};

export default function FeaturesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Features"
        title="Seven Tools. One Trading Bot."
        sub="Everything you need to plan, practice, and trade lives inside Proud Edge AI. Here is what each tool does for you."
      />
      <section className="bg-soft">
        <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-24">
          <Features />
          <div className="mt-14 text-center">
            <Link
              href="/#signup"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-brand-2 px-8 py-3.5 text-sm font-semibold text-white hover:opacity-90"
            >
              Create Your Free Account Now
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
      <TradeSection />
      <Strategies />
      <Earn />
    </>
  );
}
