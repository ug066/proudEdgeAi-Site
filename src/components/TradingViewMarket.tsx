"use client";

import { useEffect, useRef } from "react";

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

export default function TradingViewMarket() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || containerRef.current.childElementCount > 1) return;
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js";
    script.async = true;
    script.innerHTML = JSON.stringify(widgetConfig);
    containerRef.current.appendChild(script);
  }, []);

  return (
    <div ref={containerRef} className="tradingview-widget-container">
      <div className="tradingview-widget-container__widget" />
    </div>
  );
}
