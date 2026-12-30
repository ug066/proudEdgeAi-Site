import {
  RadarIcon,
  ChartLineIcon,
  PlayIcon,
  ShieldCheckIcon,
  SignalIcon,
  SlidersIcon,
  HistoryIcon,
} from "./Icons";

const features = [
  {
    title: "AI Market Analysis",
    icon: RadarIcon,
    text: "The bot reads market conditions around the clock. It spots when a market is trending, ranging, or heating up, so you know the mood before you trade.",
  },
  {
    title: "AI Chart Analysis",
    icon: ChartLineIcon,
    text: "Charts can feel like a foreign language. The bot reads price patterns, trends, and technical indicators for you, and explains what it sees in plain words.",
  },
  {
    title: "Paper Trading Simulator",
    icon: PlayIcon,
    text: "Practice with virtual funds before risking real money. Test your ideas, learn how orders work, and build confidence without losing a single dollar.",
  },
  {
    title: "Risk Management",
    icon: ShieldCheckIcon,
    text: "Every trade gets a clear risk plan. Set your limits once, and the bot keeps your exposure in check even when the market moves fast.",
  },
  {
    title: "AI Trading Signals",
    icon: SignalIcon,
    text: "Get clear entry and exit signals with the reasoning attached. Use them as a guide, not a promise. You stay in control of every decision.",
  },
  {
    title: "Strategy Builder",
    icon: SlidersIcon,
    text: "Create your own trading strategy step by step. Pick your market, set your rules, and the bot turns your plan into action.",
  },
  {
    title: "Backtesting",
    icon: HistoryIcon,
    text: "Test any strategy against past market data before you run it live. See how it would have handled real conditions, then improve it.",
  },
];

export default function Features() {
  return (
    <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {features.map((feature) => (
        <div key={feature.title} className="border-t border-line pt-6">
          <feature.icon className="h-6 w-6 text-brand-2" />
          <h3 className="mt-4 text-base font-bold">{feature.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{feature.text}</p>
        </div>
      ))}
      <div className="border-t border-line pt-6">
        <svg
          viewBox="0 0 240 160"
          className="h-40 w-full rounded-lg bg-gradient-to-b from-soft to-white"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="radarSweep" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#004392" />
              <stop offset="100%" stopColor="#03c0f3" />
            </linearGradient>
          </defs>
          <circle cx="120" cy="80" r="22" stroke="#e3eaf2" strokeWidth="1" fill="none" />
          <circle cx="120" cy="80" r="44" stroke="#e3eaf2" strokeWidth="1" fill="none" />
          <circle cx="120" cy="80" r="66" stroke="#e3eaf2" strokeWidth="1" fill="none" />
          <path d="M54 80H186M120 14V146" stroke="#e3eaf2" strokeWidth="1" />
          <path
            d="M120 80L167 33"
            stroke="url(#radarSweep)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="167" cy="33" r="4" fill="#03c0f3" />
          <circle cx="120" cy="14" r="5" fill="#004392" />
          <circle cx="54" cy="80" r="3.5" fill="#03c0f3" opacity="0.6" />
          <circle cx="186" cy="80" r="3.5" fill="#004392" opacity="0.5" />
          <circle cx="142" cy="118" r="3" fill="#03c0f3" opacity="0.5" />
        </svg>
      </div>
    </div>
  );
}
