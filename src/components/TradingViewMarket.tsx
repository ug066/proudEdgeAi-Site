"use client";

import { useEffect, useRef, useState } from "react";

const widgetConfig = {
  colorTheme: "light",
  dateRange: "1D",
  showChart: true,
  locale: "en",
  width: "100%",
  height: "620",
  largeChartUrl: "",
  isTransparent: true,
  showSymbolLogo: true,
  showFloatingTooltip: true,
  plotLineColorGrowing: "rgba(0, 67, 146, 1)",
  plotLineColorFalling: "rgba(229, 72, 77, 1)",
  gridLineColor: "rgba(227, 234, 242, 0.5)",
  scaleFontColor: "rgba(91, 107, 125, 1)",
  belowLineFillColorGrowing: "rgba(3, 192, 243, 0.08)",
  belowLineFillColorFalling: "rgba(229, 72, 77, 0.08)",
  symbolActiveColor: "rgba(0, 67, 146, 1)",
  tabs: [
    {
      title: "Crypto",
      symbols: [
        { s: "BINANCE:BTCUSDT", d: "Bitcoin" },
        { s: "BINANCE:ETHUSDT", d: "Ethereum" },
        { s: "BINANCE:SOLUSDT", d: "Solana" },
        { s: "BINANCE:BNBUSDT", d: "BNB" },
        { s: "BINANCE:XRPUSDT", d: "XRP" },
        { s: "BINANCE:DOGEUSDT", d: "Dogecoin" },
        { s: "BINANCE:ADAUSDT", d: "Cardano" },
        { s: "BINANCE:LTCUSDT", d: "Litecoin" },
      ],
      originalTitle: "Crypto",
    },
  ],
};

const COIN_IDS = "bitcoin,ethereum,solana,binancecoin,ripple,dogecoin,cardano,litecoin";
const MARKET_API = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${COIN_IDS}&sparkline=true&price_change_percentage=24h`;
const MOBILE_QUERY = "(max-width: 767px)";
const DESKTOP_QUERY = "(min-width: 768px)";

type Coin = {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  price_change_percentage_24h: number | null;
  sparkline_in_7d?: { price: number[] };
};

function formatPrice(value: number) {
  if (!Number.isFinite(value)) return "N/A";
  const decimals = value >= 1 ? 2 : value >= 0.01 ? 4 : 6;
  return `$${value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: decimals,
  })}`;
}

function Sparkline({ values, up }: { values: number[]; up: boolean }) {
  if (values.length < 2) return null;
  const step = Math.max(1, Math.floor(values.length / 48));
  const sampled = values.filter((_, index) => index % step === 0);
  if (sampled[sampled.length - 1] !== values[values.length - 1]) {
    sampled.push(values[values.length - 1]);
  }
  const min = Math.min(...sampled);
  const max = Math.max(...sampled);
  const range = max - min || 1;
  const width = 100;
  const height = 32;
  const points = sampled
    .map((value, index) => {
      const x = (index / (sampled.length - 1)) * width;
      const y = height - ((value - min) / range) * (height - 4) - 2;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className="mt-3 h-10 w-full"
      aria-hidden="true"
    >
      <polyline
        points={points}
        fill="none"
        stroke={up ? "#047857" : "#b42318"}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function MobileMarket() {
  const [coins, setCoins] = useState<Coin[] | null>(null);
  const [failed, setFailed] = useState(false);
  const loadedRef = useRef(false);

  useEffect(() => {
    const query = window.matchMedia(MOBILE_QUERY);
    let active = false;
    let controller: AbortController | null = null;
    let interval: number | undefined;

    async function load() {
      controller?.abort();
      const ctl = new AbortController();
      controller = ctl;
      const timer = window.setTimeout(() => ctl.abort(), 10000);
      try {
        const response = await fetch(MARKET_API, { signal: ctl.signal });
        if (!response.ok) throw new Error("request failed");
        const data: Coin[] = await response.json();
        if (!active || !Array.isArray(data)) return;
        loadedRef.current = true;
        setCoins(data);
        setFailed(false);
      } catch {
        if (active && !loadedRef.current) setFailed(true);
      } finally {
        window.clearTimeout(timer);
      }
    }

    function start() {
      if (active || !query.matches) return;
      active = true;
      load();
      interval = window.setInterval(load, 60000);
    }

    function stop() {
      active = false;
      if (interval !== undefined) window.clearInterval(interval);
      interval = undefined;
      controller?.abort();
    }

    function handleChange() {
      if (query.matches) start();
      else stop();
    }

    start();
    query.addEventListener("change", handleChange);

    return () => {
      query.removeEventListener("change", handleChange);
      stop();
    };
  }, []);

  return (
    <div className="md:hidden">
      {failed && !coins ? (
        <p className="rounded-xl border border-line bg-soft p-5 text-sm text-muted">
          Live prices are unavailable right now. Please try again in a moment.
        </p>
      ) : !coins ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" aria-hidden="true">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-[6.25rem] animate-pulse rounded-xl border border-line bg-soft"
            />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {coins.map((coin) => {
              const change = coin.price_change_percentage_24h;
              const up = (change ?? 0) >= 0;
              const spark = coin.sparkline_in_7d?.price ?? [];
              return (
                <div key={coin.id} className="rounded-xl border border-line bg-white p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-[9px] font-bold uppercase text-brand"
                      >
                        {coin.symbol.slice(0, 4)}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold">
                          {coin.symbol.toUpperCase()}
                          <span className="font-medium text-muted"> / USD</span>
                        </p>
                        <p className="truncate text-xs text-muted">{coin.name}</p>
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-sm font-bold tabular-nums">
                        {formatPrice(coin.current_price)}
                      </p>
                      <p
                        className={`text-xs font-semibold tabular-nums ${
                          up ? "text-[#047857]" : "text-[#b42318]"
                        }`}
                      >
                        {change === null || change === undefined
                          ? "N/A"
                          : `${up ? "▲" : "▼"} ${Math.abs(change).toFixed(2)}%`}
                      </p>
                    </div>
                  </div>
                  {spark.length > 1 && (
                    <div className="flex items-end gap-2">
                      <Sparkline values={spark} up={up} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-muted">
            Live prices from CoinGecko, refreshed every minute. Sparklines show the last 7 days.
          </p>
        </>
      )}
    </div>
  );
}

export default function TradingViewMarket() {
  const containerRef = useRef<HTMLDivElement>(null);
  const loadedRef = useRef(false);

  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY);

    function ensureWidget() {
      if (!query.matches || loadedRef.current) return;
      const container = containerRef.current;
      if (!container) return;
      loadedRef.current = true;
      const script = document.createElement("script");
      script.type = "text/javascript";
      script.src = "https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js";
      script.async = true;
      script.innerHTML = JSON.stringify(widgetConfig);
      container.appendChild(script);
    }

    ensureWidget();
    query.addEventListener("change", ensureWidget);

    return () => query.removeEventListener("change", ensureWidget);
  }, []);

  return (
    <div>
      <div ref={containerRef} className="tradingview-widget-container hidden w-full md:block">
        <div className="tradingview-widget-container__widget" />
      </div>
      <MobileMarket />
    </div>
  );
}
