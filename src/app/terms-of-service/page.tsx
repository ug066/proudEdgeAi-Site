import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import LegalSections from "@/components/LegalSections";

export const metadata: Metadata = {
  alternates: { canonical: "/terms-of-service" },
  title: "Terms Of Service",
  description:
    "Read the Proud Edge AI terms of service. Understand your rights, your responsibilities, and how our AI trading bot service works.",
};

const sections = [
  {
    title: "Acceptance Of Terms",
    body: [
      "By using the Proud Edge AI website and services, you agree to these terms. If you do not agree, please do not use the service.",
    ],
  },
  {
    title: "Eligibility",
    body: [
      "You must be at least 18 years old and legally allowed to use trading services in your country.",
      "By signing up, you confirm that you meet these requirements.",
    ],
  },
  {
    title: "About The Service",
    body: [
      "Proud Edge AI provides an AI trading bot, market analysis tools, trading signals, a paper trading simulator, and related features.",
      "Some features may change or improve over time.",
    ],
  },
  {
    title: "Not Financial Advice",
    body: [
      "Nothing on this website is financial advice. Our tools, signals, and reports are for informational and educational purposes only.",
      "Always do your own research before making a trading decision.",
    ],
  },
  {
    title: "Your Responsibilities",
    body: [
      "You are responsible for the decisions you make with your account. Keep your login details private and follow your local laws.",
      "Trade only with money you can afford to lose.",
    ],
  },
  {
    title: "Account Security",
    body: [
      "You are responsible for keeping your login details safe.",
      "Tell us right away if you believe your account has been accessed by someone else.",
    ],
  },
  {
    title: "Acceptable Use",
    body: [
      "You agree not to misuse the service. This includes attempting to breach our systems, disrupting other users, or using the platform for any unlawful activity.",
    ],
  },
  {
    title: "Exchange Connections",
    body: [
      "We connect to exchanges using read only API keys. This means the bot can trade within your exchange account but can never withdraw your funds.",
    ],
  },
  {
    title: "No Profit Guarantees",
    body: [
      "We do not guarantee profits, returns, or performance. Markets move against every strategy sometimes, and losses are always possible.",
    ],
  },
  {
    title: "Intellectual Property",
    body: [
      "All content on this website, including text, graphics, and code, belongs to Proud Edge AI.",
      "You may not copy or reuse it without written permission.",
    ],
  },
  {
    title: "Third Party Links",
    body: [
      "The site may link to external websites. We do not control those websites and are not responsible for their content or practices.",
    ],
  },
  {
    title: "Disclaimer Of Warranties",
    body: [
      "The service is provided on an as is basis. We work hard to keep it reliable, but we do not promise it will always be available or free of errors.",
    ],
  },
  {
    title: "Limitation Of Liability",
    body: [
      "To the fullest extent allowed by law, Proud Edge AI is not liable for trading losses, market events, service interruptions, or decisions made based on our content.",
    ],
  },
  {
    title: "Termination",
    body: [
      "You can stop using the service at any time. We may suspend accounts that violate these terms or the law.",
    ],
  },
  {
    title: "Governing Law",
    body: [
      "These terms are governed by the laws of the jurisdiction where Proud Edge AI operates.",
      "Any disputes will be handled in that jurisdiction.",
    ],
  },
  {
    title: "Changes To These Terms",
    body: [
      "We may update these terms as the service evolves. The latest version always appears on this page.",
    ],
  },
  {
    title: "Contact",
    body: ["Questions about these terms? Email hello@proudedge.ai and we will respond within 24 hours."],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms Of Service"
        sub="The rules that keep Proud Edge AI fair and clear for everyone."
      />
      <LegalSections sections={sections} />
    </>
  );
}
