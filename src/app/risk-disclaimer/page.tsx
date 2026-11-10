import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import LegalSections from "@/components/LegalSections";

export const metadata: Metadata = {
  title: "Risk Disclaimer",
  description:
    "Read the Proud Edge AI risk disclaimer. Trading cryptocurrencies involves significant risk, and no bot or signal can guarantee profits.",
};

const sections = [
  {
    title: "Trading Is Risky",
    body: [
      "Trading cryptocurrencies involves significant risk. Prices can move sharply in either direction, and you may lose part or all of your invested capital.",
    ],
  },
  {
    title: "No Guaranteed Returns",
    body: [
      "Proud Edge AI does not promise profits. No bot, signal, or strategy can remove trading risk or guarantee results.",
    ],
  },
  {
    title: "Past Performance",
    body: [
      "Any performance figures shown on this website are sample data for illustration.",
      "Past results never indicate future results.",
    ],
  },
  {
    title: "Informational Purposes Only",
    body: [
      "All tools, signals, charts, and reports are provided for informational and educational purposes only.",
      "They do not constitute financial, investment, or tax advice.",
    ],
  },
  {
    title: "Your Decisions Are Yours",
    body: [
      "Every trade you take, manually or through automation, is your decision. You carry full responsibility for the outcomes.",
    ],
  },
  {
    title: "Market Volatility",
    body: [
      "Crypto markets run 24/7 and can be highly volatile. Sudden price swings can trigger stop losses and result in unexpected outcomes.",
    ],
  },
  {
    title: "Seek Professional Advice",
    body: [
      "If you are unsure about any financial decision, speak to a licensed financial adviser before trading.",
    ],
  },
];

export default function RiskDisclaimerPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Risk Disclaimer"
        sub="Please read this carefully before you trade."
      />
      <LegalSections sections={sections} />
    </>
  );
}
