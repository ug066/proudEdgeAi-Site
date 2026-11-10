import { CoinIcon, UsersIcon, TrendIcon } from "./Icons";

const items = [
  {
    title: "By Holding",
    text: "Keep your assets working. Earn interest on your holdings while the bot manages your trades.",
    icon: CoinIcon,
  },
  {
    title: "By Inviting Friends",
    text: "Share your link and earn rewards when your friends start their trading journey.",
    icon: UsersIcon,
  },
  {
    title: "By Trading",
    text: "Collect points on every closed trade and swap them for trading perks.",
    icon: TrendIcon,
  },
];

export default function Earn() {
  return (
    <section id="earn" className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Earn</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Earn. Anytime.</h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Hold, invite, and trade. Every way you use Proud Edge AI puts value back in your
            pocket.
          </p>
        </div>
        <div className="mt-14 grid gap-12 md:grid-cols-3">
          {items.map((item) => (
            <div key={item.title} className="border-t border-line pt-8">
              <item.icon className="h-6 w-6 text-brand-2" />
              <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
