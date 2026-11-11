const candles = [
  { up: false, o: 100, c: 88, h: 108, l: 80 },
  { up: false, o: 88, c: 74, h: 94, l: 66 },
  { up: true, o: 74, c: 92, h: 98, l: 68 },
  { up: true, o: 92, c: 108, h: 114, l: 86 },
  { up: false, o: 108, c: 96, h: 116, l: 90 },
  { up: true, o: 96, c: 112, h: 118, l: 90 },
  { up: false, o: 112, c: 100, h: 120, l: 94 },
  { up: true, o: 100, c: 118, h: 124, l: 94 },
  { up: true, o: 118, c: 132, h: 138, l: 112 },
  { up: false, o: 132, c: 118, h: 140, l: 110 },
  { up: true, o: 118, c: 134, h: 140, l: 112 },
  { up: false, o: 134, c: 122, h: 144, l: 114 },
  { up: true, o: 122, c: 140, h: 146, l: 116 },
  { up: true, o: 140, c: 130, h: 148, l: 124 },
  { up: false, o: 130, c: 116, h: 136, l: 108 },
  { up: true, o: 116, c: 134, h: 140, l: 110 },
];

export default function WhatIs() {
  return (
    <section className="bg-soft">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            What Is Proud Edge AI?
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted">
            Proud Edge AI reads the crypto market around the clock. It finds setups, manages
            risk, and trades automatically while you live your life.
          </p>
          <p className="mt-5 text-base leading-relaxed text-muted">
            You stay in control the whole time. Set your limits, pick your strategy, and follow
            every move in a clear public log. Automation, not guesswork.
          </p>
          <div className="mt-12 border-t border-line pt-6">
            <p className="text-lg font-bold text-ink">
              One bot. Seven tools. Full transparency.
            </p>
            <p className="mt-2 text-sm text-muted">
              Built for first time traders and market veterans alike.
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-xl border border-[#232b36] bg-[#161d28] p-2.5 shadow-2xl shadow-black/40">
            <div className="overflow-hidden rounded-md border border-white/5 bg-[#0e1319]">
              <div className="p-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-widest text-white/40">
                  Portfolio Value
                </p>
                <p className="mt-1 text-2xl font-bold tracking-tight text-white">$128,450.20</p>
              </div>
              <span className="rounded-full bg-brand-2/15 px-3 py-1 text-xs font-bold text-brand-2">
                +4.82% This Week
              </span>
            </div>

            <svg viewBox="0 0 480 150" className="mt-5 h-[118px] w-full" aria-hidden="true">
              {candles.map((candle, index) => {
                const centerIndex = (candles.length - 1) / 2;
                const opacity = 0.12 + 0.88 * (1 - Math.abs(index - centerIndex) / centerIndex);
                const color = candle.up ? "#03c0f3" : "#e5484d";
                const x = 2 + index * 30;
                const bodyTop = Math.min(candle.o, candle.c);
                const bodyHeight = Math.max(Math.abs(candle.o - candle.c), 6);
                return (
                  <g key={index} opacity={opacity}>
                    <line
                      x1={x + 9}
                      y1={candle.h}
                      x2={x + 9}
                      y2={candle.l}
                      stroke={color}
                      strokeWidth="2"
                    />
                    <rect
                      x={x}
                      y={bodyTop}
                      width="18"
                      height={bodyHeight}
                      rx="2"
                      fill={color}
                    />
                  </g>
                );
              })}
            </svg>

            <div className="mt-4 grid grid-cols-3 divide-x divide-white/10">
              <div className="px-2 py-1 text-center">
                <p className="text-base font-bold text-white">24</p>
                <p className="mt-0.5 text-[11px] font-medium text-white/40">Trades Today</p>
              </div>
              <div className="px-2 py-1 text-center">
                <p className="text-base font-bold text-white">94.2%</p>
                <p className="mt-0.5 text-[11px] font-medium text-white/40">Win Rate</p>
              </div>
              <div className="px-2 py-1 text-center">
                <p className="text-base font-bold text-brand-2">+$2,410</p>
                <p className="mt-0.5 text-[11px] font-medium text-white/40">Profit Today</p>
              </div>
            </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-14 right-0 w-40 rounded-lg border border-[#232b36] bg-[#161d28] p-1.5 shadow-2xl shadow-black/60 sm:-right-4">
            <div className="overflow-hidden rounded-md bg-[#0e1319] px-3 pb-4 pt-2.5">
              <div className="mx-auto h-3.5 w-16 rounded-full bg-black" />
              <div className="mt-2 flex items-center justify-between">
                <span className="text-[8px] font-semibold text-white/50">9:41</span>
                <span className="flex items-center gap-1">
                  <span className="h-1.5 w-3 rounded-[2px] border border-white/40" />
                  <span className="h-1 w-1 rounded-full bg-white/40" />
                </span>
              </div>
              <p className="mt-3 text-[9px] font-semibold uppercase tracking-widest text-white/40">
                Today PNL
              </p>
              <p className="mt-0.5 text-xl font-bold text-brand-2">+$2,410</p>
              <svg viewBox="0 0 120 44" className="mt-2.5 h-12 w-full" aria-hidden="true">
                <polyline
                  points="0,36 15,30 30,34 45,24 60,28 75,16 90,20 105,10 120,4"
                  fill="none"
                  stroke="#03c0f3"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="mt-2.5 flex items-center justify-between">
                <span className="text-[9px] text-white/40">24 Trades</span>
                <span className="text-[9px] font-bold text-white/60">94.2% Win</span>
              </div>
              <div className="mx-auto mt-3.5 h-1 w-16 rounded-full bg-white/20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
