import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import TrustSignals from "@/components/TrustSignals";
import Personas from "@/components/Personas";
import Community from "@/components/Community";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About",
  description:
    "Learn how Proud Edge AI keeps trading transparent, who it is built for, and how our community helps traders grow together.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Meet The Bot Behind Proud Edge AI"
        sub="Transparent, honest, and built for traders at every level."
      />
      <TrustSignals />
      <Personas />
      <Community />
    </>
  );
}
