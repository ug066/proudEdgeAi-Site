import { CheckIcon } from "./Icons";

const points = [
  "Simple setup that takes minutes",
  "Trades run 24/7 without you",
  "A stop loss on every single trade",
];

export default function TradeSection() {
  return (
    <section id="trade" className="bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Automation</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Trade Without Watching Charts
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
            You don&apos;t need to sit in front of a screen all day. Set your plan once, and
            Proud Edge AI handles the entries, the exits, and the boring parts.
          </p>
          <ul className="mt-7 space-y-4">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3 text-sm font-medium text-ink">
                <CheckIcon className="h-5 w-5 shrink-0 text-brand-2" />
                {point}
              </li>
            ))}
          </ul>
          <a
            href="/contact"
            className="mt-9 inline-block rounded-full bg-gradient-to-r from-brand to-brand-2 px-8 py-3.5 text-sm font-semibold text-white hover:opacity-90"
          >
            See The Bot In Action
          </a>
        </div>

        <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold">New Order</p>
            <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand">
              BTC/USDT
            </span>
          </div>
          <p className="mt-5 text-xs font-medium text-muted">Market Price</p>
          <p className="mt-1 text-3xl font-bold tracking-tight">$97,420.50</p>
          <div className="mt-4 flex gap-2">
            <span className="rounded-lg bg-gradient-to-r from-brand to-brand-2 px-5 py-2 text-xs font-bold text-white">
              BUY
            </span>
            <span className="rounded-lg border border-line bg-white px-5 py-2 text-xs font-bold text-muted">
              SELL
            </span>
          </div>
          <div className="mt-4 flex items-center justify-between rounded-lg bg-soft px-4 py-3">
            <span className="text-sm font-semibold">0.42 BTC</span>
            <span className="text-xs font-bold text-brand-2">MAX</span>
          </div>
          <button
            type="button"
            className="mt-4 w-full rounded-lg bg-gradient-to-r from-brand to-brand-2 py-3.5 text-sm font-semibold text-white hover:opacity-90"
          >
            Place Trade
          </button>
          <p className="mt-3 text-center text-xs text-muted">
            Executed by the bot in 0.4 seconds
          </p>
        </div>
      </div>
    </section>
  );
}
