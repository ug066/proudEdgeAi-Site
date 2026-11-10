import { CheckIcon, SendIcon } from "./Icons";

const points = ["Join rooms that match your style", "Ask questions and get real answers"];

export default function Community() {
  return (
    <section id="community" className="bg-soft">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
            Social Features
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Built For The Community
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
            Join rooms where traders share ideas, question signals, and learn together. You
            never have to figure the market out alone.
          </p>
          <ul className="mt-7 space-y-4">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3 text-sm font-medium text-ink">
                <CheckIcon className="h-5 w-5 shrink-0 text-brand-2" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="flex items-center gap-3 border-b border-line pb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand to-brand-2 text-xs font-bold text-white">
              PE
            </span>
            <div>
              <p className="text-sm font-bold">Proud Edge Community</p>
              <p className="text-xs text-muted">2,400 Members Online</p>
            </div>
          </div>
          <div className="mt-5 space-y-4">
            <div className="max-w-[85%]">
              <p className="text-[10px] font-bold uppercase tracking-widest text-brand">
                Proud Edge AI
              </p>
              <div className="mt-1 rounded-xl rounded-tl-none bg-white px-4 py-3 text-sm text-ink">
                BTC long signal triggered. Entry 97,200. Stop 96,800.
              </div>
            </div>
            <div className="ml-auto max-w-[75%]">
              <div className="rounded-xl rounded-tr-none bg-brand-soft px-4 py-3 text-sm text-ink">
                Nice catch! Opening the position now.
              </div>
            </div>
            <div className="max-w-[85%]">
              <p className="text-[10px] font-bold uppercase tracking-widest text-brand">
                Proud Edge AI
              </p>
              <div className="mt-1 rounded-xl rounded-tl-none bg-white px-4 py-3 text-sm text-ink">
                Position opened. I will manage the trade for you.
              </div>
            </div>
          </div>
          <div className="mt-5 flex items-center gap-3 rounded-full border border-line bg-white px-4 py-2.5">
            <span className="flex-1 text-sm text-muted">Type A Message</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand to-brand-2 text-white">
              <SendIcon className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
