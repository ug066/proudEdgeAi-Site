import Link from "next/link";
import { ArrowRightIcon } from "./Icons";

const reasons = [
  {
    number: "01",
    title: "Every Trade Is Public",
    text: "No hidden performance. You can check the full trade log any time you want.",
  },
  {
    number: "02",
    title: "Your Funds Stay Yours",
    text: "The bot connects with a read only API key. It can trade but it can never withdraw your money.",
  },
  {
    number: "03",
    title: "Risk Comes First",
    text: "Position sizing, stop losses, and daily limits are built into every single trade.",
  },
  {
    number: "04",
    title: "Built For Real People",
    text: "Plain language reports, simple setup, and a community that helps you grow.",
  },
];

export default function WhyProud() {
  return (
    <section className="bg-soft">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-[28px] font-bold leading-tight tracking-tight sm:text-[38px]">
            Why Proud Edge AI?
          </h2>
          <p className="mt-6 text-xl font-medium leading-relaxed text-ink sm:text-2xl">
            Most bots promise profits and hide their misses. We built Proud Edge AI to do the
            opposite.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2">
          {reasons.map((reason) => (
            <div key={reason.number} className="border-t border-line pt-7">
              <div className="flex items-baseline gap-4">
                <span className="text-sm font-bold text-brand">{reason.number}</span>
                <h3 className="text-lg font-bold">{reason.title}</h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{reason.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/features"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
          >
            Explore All Features
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
