import Link from "next/link";

export default function GetStarted() {
  return (
    <section className="bg-ink">
      <div className="relative mx-auto max-w-4xl overflow-hidden px-5 py-20 text-center lg:px-8 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -right-24 h-[28rem] w-[28rem] rounded-full border border-white/10"
        />
        <div className="relative">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-2">Get Started</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Start Trading In Three Minutes
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/70">
            Open a free paper trading account, try all seven tools with virtual funds, and
            upgrade when you feel ready. No credit card required.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="#signup"
              className="rounded-full bg-gradient-to-r from-brand to-brand-2 px-8 py-3.5 text-sm font-semibold text-white hover:opacity-90"
            >
              Create Free Account
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-white/25 px-8 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              Talk To Our Team
            </Link>
          </div>
          <p className="mt-7 text-xs font-medium text-white/50">
            No credit card required. Cancel anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
