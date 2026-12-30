import TradingViewMarket from "./TradingViewMarket";

export default function LiveMarket() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-24">
        <div>
          <h2 className="text-[28px] font-bold leading-tight tracking-tight sm:text-[38px]">
            Live Market Data
          </h2>
          <p className="mt-3 text-base text-muted">
            The pairs your bot watches around the clock.
          </p>
        </div>

        <div className="mt-10">
          <TradingViewMarket />
        </div>
      </div>
    </section>
  );
}
