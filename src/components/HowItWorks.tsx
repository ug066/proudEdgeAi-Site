const steps = [
  {
    number: "01",
    title: "Connect Your Exchange",
    text: "Link your account with a read only API key. It takes under two minutes and your funds never leave your account.",
  },
  {
    number: "02",
    title: "Set Your Strategy",
    text: "Pick a ready made strategy or build your own. Choose your risk level and the pairs you want to trade.",
  },
  {
    number: "03",
    title: "Let The Bot Trade",
    text: "Proud Edge AI runs 24/7, opens and closes positions for you, and sends a clear report after every single trade.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-soft">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">How It Works</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            From Setup To First Trade
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Three simple steps. No downloads, no code, no complicated settings.
          </p>
        </div>

        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-7 hidden border-t border-line lg:block"
          />
          <div className="grid gap-12 lg:grid-cols-3 lg:gap-8">
            {steps.map((step) => (
              <div key={step.number} className="relative">
                <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-line bg-white text-lg font-extrabold text-brand">
                  {step.number}
                </span>
                <h3 className="mt-6 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
