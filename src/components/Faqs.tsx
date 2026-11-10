const faqs = [
  {
    q: "What Is Proud Edge AI?",
    a: "Proud Edge AI is an AI trading bot for crypto. It reads the market, finds setups, manages risk, and trades automatically while you stay in control.",
  },
  {
    q: "Do I Need Trading Experience To Use It?",
    a: "No. You can start with the paper trading simulator, follow ready made strategies, and learn at your own pace.",
  },
  {
    q: "Is My Money Safe?",
    a: "Yes. We connect with read only API keys, so the bot can trade but can never withdraw your funds. Your money stays in your exchange account.",
  },
  {
    q: "Can I Try It For Free?",
    a: "Yes. The paper trading simulator is free and unlimited. You can practice with virtual funds for as long as you want.",
  },
  {
    q: "What Happens When The Market Moves Fast?",
    a: "The bot tightens stop losses and reduces position sizes automatically. Protecting your capital comes first.",
  },
  {
    q: "Which Tools Are Included?",
    a: "Seven tools. AI market analysis, AI chart analysis, paper trading, strategy builder, risk management, AI trading signals, and backtesting.",
  },
];

export default function Faqs() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-3xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">FAQs</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-base text-muted">
            Quick answers to the questions we hear most.
          </p>
        </div>
        <div className="mt-12 divide-y divide-line border-y border-line">
          {faqs.map((faq) => (
            <details key={faq.q} className="py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold [&::-webkit-details-marker]:hidden">
                {faq.q}
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-soft text-lg font-bold text-brand">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
