import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SignupForm from "@/components/SignupForm";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description:
    "Talk to the Proud Edge AI team. Questions, feedback, or partnership ideas? We reply within 24 hours.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk To Our Team"
        sub="Questions, feedback, or partnership ideas? We reply within 24 hours."
      />
      <section className="bg-soft">
        <div className="mx-auto max-w-xl px-5 py-20 lg:px-8 lg:py-24">
          <SignupForm />
        </div>
      </section>
    </>
  );
}
