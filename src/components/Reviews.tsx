import { StarIcon } from "./Icons";

const featured = {
  quote:
    "The dashboard is simple enough to read in one glance. I can check my trades, review the signals, and know exactly what the bot did while I was away.",
  name: "Bob Cheng",
  role: "Crypto Trader, Singapore",
};

const others = [
  {
    quote:
      "I started with paper trading and it took me three weeks to feel ready for real money. That confidence came from the simulator, not from luck.",
    name: "Aisha Khan",
    role: "New Trader, Dubai",
  },
  {
    quote:
      "The reports are the best part. One message every morning tells me exactly what happened while I slept.",
    name: "Daniel Rossi",
    role: "Full Time Trader, Milan",
  },
];

export default function Reviews() {
  return (
    <section className="bg-soft">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
            What Traders Say?
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            What Traders Say?
          </h2>
        </div>

        <div className="mx-auto mt-12 max-w-3xl text-center">
          <span
            aria-hidden="true"
            className="bg-gradient-to-r from-brand to-brand-2 bg-clip-text text-6xl font-extrabold leading-none text-transparent"
          >
            &ldquo;
          </span>
          <blockquote className="mt-2 text-xl font-medium leading-relaxed text-ink sm:text-2xl">
            {featured.quote}
          </blockquote>
          <p className="mt-6 text-base font-bold">{featured.name}</p>
          <p className="mt-1 text-sm text-muted">{featured.role}</p>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          {others.map((review) => (
            <div key={review.name} className="border-t border-line pt-8">
              <div className="flex gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, index) => (
                  <StarIcon key={index} className="h-4 w-4" />
                ))}
              </div>
              <p className="mt-4 text-base leading-relaxed text-ink/80">{review.quote}</p>
              <p className="mt-5 text-sm font-bold">{review.name}</p>
              <p className="mt-1 text-sm text-muted">{review.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
