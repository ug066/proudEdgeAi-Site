import { ShieldCheckIcon, CheckIcon } from "./Icons";

const points = [
  "Read only API keys on every connection",
  "Your funds stay in your own exchange account",
  "The bot can never withdraw your money",
  "Every action is recorded in your trade log",
  "A clear report lands in your inbox every morning",
];

export default function SecurityTrust() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div className="order-last lg:order-first">
          <div className="relative mx-auto flex h-72 w-72 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#0e1319] shadow-2xl shadow-black/30 lg:h-80 lg:w-80">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="absolute inset-10 rounded-full border border-brand-2/20"
            />
            <div
              aria-hidden="true"
              className="absolute inset-20 rounded-full border border-brand-2/30"
            />
            <ShieldCheckIcon className="relative h-20 w-20 text-brand-2" />
          </div>
          <p className="mt-6 text-center text-sm font-bold text-ink">Read Only. Always.</p>
        </div>
        <div>
          <h2 className="text-[28px] font-bold leading-tight tracking-tight sm:text-[38px]">
            Security &amp; Trust
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">
            Your money stays in your own exchange account. The bot only gets a read only API
            key, so it can trade for you but it can never withdraw your funds.
          </p>
          <ul className="mt-8 divide-y divide-line">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 py-4">
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-2" />
                <span className="text-sm font-medium text-ink">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
