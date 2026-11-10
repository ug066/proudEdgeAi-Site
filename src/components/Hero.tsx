import SignupForm from "./SignupForm";

const trust = [
  { value: "24/7", label: "Automated Trading" },
  { value: "7", label: "Tools In One Bot" },
  { value: "0", label: "Withdrawals By Bot" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[30rem] bg-gradient-to-b from-soft to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-brand-soft opacity-70 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-16 lg:grid-cols-2 lg:px-8 lg:pb-24 lg:pt-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-brand">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-2" />
            AI Trading Bot For Traders Worldwide
          </span>
          <h1 className="mt-6 max-w-2xl text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl">
            Meet{" "}
            <span className="bg-gradient-to-r from-brand to-brand-2 bg-clip-text text-transparent">
              Proud Edge AI
            </span>
            . Your AI Trading Bot On Autopilot.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Proud Edge AI reads the crypto market for you around the clock. It finds setups,
            manages risk, and <strong className="font-semibold text-ink">trades while you sleep</strong>.
          </p>
          <div className="mt-11 flex divide-x divide-line">
            {trust.map((item, index) => (
              <div key={item.label} className={index === 0 ? "pr-8" : "px-8"}>
                <p className="text-lg font-bold tracking-tight">{item.value}</p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-widest text-muted">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <SignupForm />
      </div>
    </section>
  );
}
