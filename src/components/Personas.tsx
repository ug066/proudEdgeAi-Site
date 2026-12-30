import { CompassIcon, ActivityIcon, ClockIcon } from "./Icons";

const personas = [
  {
    number: "01",
    label: "The Newbie",
    name: "Ali",
    icon: CompassIcon,
    text: "Ali is new to crypto. He wants a safe way to learn the market and see how trading really works before he puts money on the line.",
  },
  {
    number: "02",
    label: "Experienced Trader",
    name: "Sara",
    icon: ActivityIcon,
    text: "Sara trades often. She wants automation that runs her setup while she sleeps, so she can stop staring at charts all day.",
  },
  {
    number: "03",
    label: "Busy Investor",
    name: "Omar",
    icon: ClockIcon,
    text: "Omar has a full schedule. He wants his portfolio working for him without checking prices every hour.",
  },
];

export default function Personas() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[28px] font-bold leading-tight tracking-tight sm:text-[38px]">
            Made For Every Kind Of Trader
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            New to crypto or trading every day? Proud Edge AI adapts to how you want to trade,
            so you never feel out of place.
          </p>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3">
          {personas.map((persona) => (
            <div key={persona.number} className="border-t border-line pt-8">
              <div className="flex items-center justify-between">
                <persona.icon className="h-6 w-6 text-brand-2" />
                <span className="text-[13px] font-bold text-brand">{persona.number}</span>
              </div>
              <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.18em] text-brand">
                {persona.label}
              </p>
              <h3 className="mt-1 text-xl font-bold">{persona.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{persona.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
