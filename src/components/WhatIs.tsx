import Image from "next/image";

export default function WhatIs() {
  return (
    <section className="bg-soft">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div>
          <h2 className="text-[28px] font-bold leading-tight tracking-tight sm:text-[38px]">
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

        <Image
          src="/phones.webp"
          alt="Proud Edge AI mobile app"
          width={915}
          height={1651}
          sizes="266px"
          quality={60}
          className="mx-auto h-[480px] w-auto"
        />
      </div>
    </section>
  );
}
