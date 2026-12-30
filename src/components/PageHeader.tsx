export default function PageHeader({ title, sub }: { title: string; sub: string }) {
  return (
    <section className="relative overflow-hidden bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-soft to-transparent"
      />
      <div className="relative mx-auto max-w-3xl px-5 pb-14 pt-16 text-center lg:px-8 lg:pb-16 lg:pt-20">
        <h1 className="text-balance text-[30px] font-bold leading-tight tracking-tight sm:text-[45px]">{title}</h1>
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{sub}</p>
      </div>
    </section>
  );
}
