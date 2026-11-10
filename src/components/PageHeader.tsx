export default function PageHeader({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub: string;
}) {
  return (
    <section className="relative overflow-hidden bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-soft to-transparent"
      />
      <div className="relative mx-auto max-w-3xl px-5 pb-14 pt-16 text-center lg:px-8 lg:pb-16 lg:pt-20">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">{eyebrow}</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{sub}</p>
      </div>
    </section>
  );
}
