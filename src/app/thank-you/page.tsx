import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { CheckIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Your request has been received by the Proud Edge AI team.",
  alternates: { canonical: "/thank-you" },
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <>
      <PageHeader
        title="Thank You!"
        sub="Your request has been received. Our team will reach out to you soon."
      />
      <section className="bg-soft">
        <div className="mx-auto max-w-xl px-5 py-16 text-center lg:px-8">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-soft text-brand">
            <CheckIcon className="h-8 w-8" />
          </span>
          <p className="mt-6 text-base leading-relaxed text-muted">
            Keep an eye on your inbox. We reply within 24 hours.
          </p>
          <Link
            href="/"
            className="mt-8 inline-block rounded-full bg-gradient-to-r from-brand to-brand-2 px-8 py-3.5 text-sm font-semibold text-white hover:opacity-90"
          >
            Back To Home
          </Link>
        </div>
      </section>
    </>
  );
}
