const strategies = [
  {
    name: "BTC Scalper",
    market: "BTC Markets",
    initials: "BS",
    change: "+15.14%",
    up: true,
    risk: 5,
  },
  {
    name: "ETH Swing",
    market: "ETH Markets",
    initials: "ES",
    change: "+3.85%",
    up: true,
    risk: 3,
  },
  {
    name: "Alt Explorer",
    market: "Top Altcoins",
    initials: "AE",
    change: "-1.87%",
    up: false,
    risk: 5,
  },
];

function riskLabel(level: number) {
  return level >= 5 ? "High" : level >= 3 ? "Medium" : "Low";
}

export default function Strategies() {
  return (
    <section id="how-it-works" className="bg-soft">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="max-w-xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
            AI Trading Signals
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Follow Signals Backed By Real Trades
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Our AI scans the market and turns what it finds into clear signals. Each signal
            shows the entry, the exit, and the risk before you follow it. No guesses, just a
            plan.
          </p>
        </div>

        <div className="mt-12">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line text-[11px] uppercase tracking-widest text-muted">
                <th className="py-4 pr-4 font-bold">Strategy</th>
                <th className="py-4 pr-4 font-bold">7 Day Return</th>
                <th className="hidden py-4 pr-4 font-bold md:table-cell">Risk</th>
                <th className="py-4 text-right font-bold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {strategies.map((strategy) => (
                <tr key={strategy.name}>
                  <td className="py-5 pr-4">
                    <div className="flex items-center gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-bold text-brand">
                        {strategy.initials}
                      </span>
                      <div>
                        <p className="font-bold">{strategy.name}</p>
                        <p className="text-xs text-muted">{strategy.market}</p>
                      </div>
                    </div>
                  </td>
                  <td
                    className={`py-5 pr-4 font-bold ${
                      strategy.up ? "text-brand" : "text-[#e5484d]"
                    }`}
                  >
                    {strategy.change}
                  </td>
                  <td className="hidden py-5 pr-4 md:table-cell">
                    <div className="flex items-center gap-3">
                      <span className="h-1 w-24 overflow-hidden rounded-full bg-line">
                        <span
                          className="block h-full rounded-full bg-gradient-to-r from-brand to-brand-2"
                          style={{ width: `${strategy.risk * 20}%` }}
                        />
                      </span>
                      <span className="text-xs font-semibold text-muted">
                        {riskLabel(strategy.risk)}
                      </span>
                    </div>
                  </td>
                  <td className="py-5 text-right">
                    <a
                      href="/contact"
                      className="rounded-full border border-line px-5 py-2 text-xs font-bold text-ink hover:border-brand hover:text-brand"
                    >
                      Follow
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-xs text-muted">
            Sample data shown for illustration. Past results never guarantee future returns.
          </p>
        </div>
      </div>
    </section>
  );
}
