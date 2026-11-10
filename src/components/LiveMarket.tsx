const rows = [
  {
    pair: "BTC/USDT",
    price: "97,420.50",
    change: "+1.24%",
    up: true,
    action: "Trading",
    points: "0,26 15,24 30,20 45,22 60,14 75,16 90,8",
  },
  {
    pair: "ETH/USDT",
    price: "3,512.80",
    change: "+0.87%",
    up: true,
    action: "Trading",
    points: "0,18 15,16 30,18 45,14 60,12 75,8 90,6",
  },
  {
    pair: "SOL/USDT",
    price: "214.65",
    change: "+2.31%",
    up: true,
    action: "Trading",
    points: "0,24 15,22 30,24 45,16 60,18 75,8 90,4",
  },
  {
    pair: "BNB/USDT",
    price: "612.40",
    change: "-0.42%",
    up: false,
    action: "Watching",
    points: "0,10 15,12 30,8 45,14 60,12 75,18 90,16",
  },
  {
    pair: "XRP/USDT",
    price: "0.5284",
    change: "+0.15%",
    up: true,
    action: "Watching",
    points: "0,14 15,12 30,14 45,10 60,12 75,8 90,10",
  },
];

export default function LiveMarket() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
              Live Market Data
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Live Market Data
            </h2>
            <p className="mt-3 text-base text-muted">
              The pairs your bot watches around the clock.
            </p>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-brand-soft px-3.5 py-1.5 text-xs font-bold text-brand">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-2" />
            Live
          </span>
        </div>

        <div className="mt-12 overflow-hidden rounded-md border border-white/10 bg-[#0e1319] shadow-2xl shadow-black/30">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-[11px] uppercase tracking-widest text-white/40">
                <th className="px-6 py-4 font-bold">Pair</th>
                <th className="px-6 py-4 font-bold">Last Price</th>
                <th className="px-6 py-4 font-bold">24h Change</th>
                <th className="hidden px-6 py-4 font-bold sm:table-cell">Trend</th>
                <th className="px-6 py-4 text-right font-bold">Bot Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {rows.map((row) => (
                <tr key={row.pair}>
                  <td className="px-6 py-5 font-semibold text-white">{row.pair}</td>
                  <td className="px-6 py-5 font-medium text-white">{row.price}</td>
                  <td className="px-6 py-5">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                        row.up
                          ? "bg-brand-2/15 text-brand-2"
                          : "bg-[#e5484d]/15 text-[#e5484d]"
                      }`}
                    >
                      {row.change}
                    </span>
                  </td>
                  <td className="hidden px-6 py-5 sm:table-cell">
                    <svg viewBox="0 0 90 30" className="h-7 w-20" aria-hidden="true">
                      <polyline
                        points={row.points}
                        fill="none"
                        stroke={row.up ? "#03c0f3" : "#e5484d"}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <span
                      className={`text-xs font-bold ${
                        row.action === "Trading" ? "text-brand-2" : "text-white/40"
                      }`}
                    >
                      {row.action}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
