import { CheckIcon, ShieldCheckIcon } from "./Icons";

const points = [
  "See every trade in a public history",
  "Check every signal before it runs",
  "Your funds stay in your own exchange account",
];

const audit = [
  { label: "Trade History", value: "Full And Public" },
  { label: "API Access", value: "Read Only" },
  { label: "Your Funds", value: "Stay In Your Account" },
  { label: "Daily Reports", value: "Sent Every Morning" },
];

export default function TrustSignals() {
  return (
    <section id="about" className="bg-soft">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
            Why Proud Edge AI
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Signals You Can Check, Not Just Trust
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Plenty of services promise big returns and show you nothing. Proud Edge AI shows
            <strong className="font-semibold text-ink"> every trade, every signal, and every result</strong>{" "}
            in one clear log. You see the full picture before you risk a single dollar.
          </p>
          <ul className="mt-7 space-y-4">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3 text-sm font-medium text-ink">
                <CheckIcon className="h-5 w-5 shrink-0 text-brand-2" />
                {point}
              </li>
            ))}
          </ul>
          <p className="mt-9 border-l-2 border-brand-2 pl-4 text-sm font-medium text-muted">
            No hidden fees. No fake screenshots. Just a bot you can watch in real time.
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between border-b border-line pb-5">
            <p className="text-base font-bold">What You Can Always Check</p>
            <span className="flex items-center gap-2 rounded-full bg-brand-soft px-3.5 py-1.5 text-xs font-bold text-brand">
              <ShieldCheckIcon className="h-4 w-4" />
              Transparent
            </span>
          </div>
          <dl className="divide-y divide-line">
            {audit.map((row) => (
              <div key={row.label} className="flex items-center justify-between py-4">
                <dt className="text-sm text-muted">{row.label}</dt>
                <dd className="text-sm font-bold">{row.value}</dd>
              </div>
            ))}
          </dl>
          <form className="mt-8 flex items-center gap-3 rounded-full border border-line bg-white p-1.5 pl-6">
            <input
              type="email"
              required
              placeholder="Enter Your Email Address"
              className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-gradient-to-r from-brand to-brand-2 px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
            >
              Subscribe
            </button>
          </form>
          <p className="mt-3 pl-6 text-xs text-muted">Useful market notes. No spam, ever.</p>
        </div>
      </div>
    </section>
  );
}
