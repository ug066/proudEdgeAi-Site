import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import LegalSections from "@/components/LegalSections";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the Proud Edge AI privacy policy. Learn what data we collect, how we use it, and how we keep your information safe.",
};

const sections = [
  {
    title: "What We Collect",
    body: [
      "We collect the details you share with us when you create an account. This includes your first name, last name, email address, and phone number.",
      "We do not collect payment card details on this website.",
    ],
  },
  {
    title: "How We Use Your Data",
    body: [
      "We use your details to set up your account, send you service updates, and answer your support questions.",
      "We never sell your personal data to third parties.",
    ],
  },
  {
    title: "Exchange API Keys",
    body: [
      "Proud Edge AI connects to your exchange through read only API keys. We cannot and never request withdrawal access.",
      "Your funds always stay in your own exchange account.",
    ],
  },
  {
    title: "Cookies",
    body: [
      "We use basic cookies to keep the site working and to understand which pages are most useful.",
      "You can block cookies in your browser at any time.",
    ],
  },
  {
    title: "Third Party Services",
    body: [
      "Your signup details are processed through our secure email provider so we can reply to you.",
      "These providers only receive the data they need to deliver the service.",
    ],
  },
  {
    title: "Data Security",
    body: [
      "We keep your data on protected servers and limit access to the team members who need it.",
      "While no system is perfect, we follow industry practices to keep your information safe.",
    ],
  },
  {
    title: "Your Rights",
    body: [
      "You can ask us to view, update, or delete your personal data at any time.",
      "Email hello@proudedge.ai and we will respond within 24 hours.",
    ],
  },
  {
    title: "Contact Us",
    body: ["For any privacy question, reach out to hello@proudedge.ai."],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        sub="How we collect, use, and protect your data."
      />
      <LegalSections sections={sections} />
    </>
  );
}
