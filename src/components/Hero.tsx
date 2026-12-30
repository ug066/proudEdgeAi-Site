import SignupForm from "./SignupForm";

const trust = [
  { value: "24/7", label: "Automated Trading" },
  { value: "7", label: "Tools In One Bot" },
  { value: "0", label: "Withdrawals By Bot" },
];

export default function Hero() {
  return (
    <section className="relative bg-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[30rem] bg-gradient-to-b from-soft to-transparent" />
        <div className="absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-brand-soft opacity-70 blur-3xl" />
      </div>
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-5 pb-20 pt-16 lg:grid-cols-2 lg:px-8 lg:pb-24 lg:pt-24">
        <div className="min-w-0">
          <h1 className="mt-6 max-w-2xl text-balance text-[30px] font-bold leading-[1.15] tracking-tight sm:text-[45px]">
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
          <div className="mt-11 grid grid-cols-3 sm:flex sm:divide-x sm:divide-line">
            {trust.map((item, index) => (
              <div
                key={item.label}
                className={`min-w-0 ${
                  index === 0
                    ? "pr-3 sm:pr-8"
                    : index === 1
                      ? "border-l border-line pl-3 pr-3 sm:border-l-0 sm:px-8"
                      : "border-l border-line pl-3 sm:border-l-0 sm:pl-8"
                }`}
              >
                <p className="text-lg font-bold tracking-tight">{item.value}</p>
                <p className="mt-1 break-words text-[10px] font-semibold uppercase tracking-wide text-muted sm:text-[11px] sm:tracking-widest">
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
