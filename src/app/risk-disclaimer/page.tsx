import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import LegalSections from "@/components/LegalSections";

export const metadata: Metadata = {
  alternates: { canonical: "/risk-disclaimer" },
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
    title: "Paper Trading Is Different From Live Trading",
    body: [
      "The paper trading simulator uses virtual funds. Results in simulation do not reflect real market conditions such as slippage, fees, or liquidity.",
      "Success with virtual funds does not guarantee success with real money.",
    ],
  },
  {
    title: "Risk Tools Do Not Remove Risk",
    body: [
      "Stop losses, position limits, and other risk tools reduce exposure, but they can never remove risk completely.",
      "Markets can gap through price levels, and orders may fill at worse prices than expected.",
    ],
  },
  {
    title: "Market Volatility",
    body: [
      "Crypto markets run 24/7 and can be highly volatile. Sudden price swings can trigger stop losses and result in unexpected outcomes.",
    ],
  },
  {
    title: "Technical Risks",
    body: [
      "Software, exchanges, and networks can fail. Connection issues, exchange downtime, or bugs may delay or prevent trades from executing.",
    ],
  },
  {
    title: "Regulatory Risks",
    body: [
      "Crypto rules differ between countries and change over time. You are responsible for understanding the rules that apply to you.",
    ],
  },
  {
    title: "Only Risk What You Can Afford To Lose",
    body: [
      "A simple rule. Never trade with money you need for rent, bills, or family.",
      "If a loss would hurt your life, the trade is too big.",
    ],
  },
  {
    title: "Your Decisions Are Yours",
    body: [
      "Every trade you take, manually or through automation, is your decision. You carry full responsibility for the outcomes.",
    ],
  },
  {
    title: "Get Educated First",
    body: [
      "Learn the basics before you risk capital. Use the simulator, read our guides, and start small when you go live.",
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
