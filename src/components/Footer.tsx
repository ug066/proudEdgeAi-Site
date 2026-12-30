import Link from "next/link";
import Logo from "./Logo";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Home", href: "/" },
      { label: "Features", href: "/features" },
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms Of Service", href: "/terms-of-service" },
      { label: "Risk Disclaimer", href: "/risk-disclaimer" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 py-14 md:grid-cols-[1.5fr_1fr_1fr] lg:px-8">
        <div>
          <Logo variant="dark" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
            The AI trading bot that plans, practices, and trades with you.
          </p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <p className="text-xs font-bold uppercase tracking-widest text-white/60">
              {column.title}
            </p>
            <ul className="mt-4 space-y-3">
              {column.links.map((link) => (
                <li key={link.label}>
                  {link.href === "#" ? (
                    <a href="#" className="text-sm font-medium text-white/70 hover:text-brand-2">
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-sm font-medium text-white/70 hover:text-brand-2"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-5 py-6 lg:px-8">
          <p className="text-xs leading-relaxed text-white/50">
            Risk Disclaimer: Trading cryptocurrencies involves significant risk and may result
            in the loss of your invested capital. Proud Edge AI does not guarantee profits, and
            past performance does not indicate future results. All signals and tools are
            provided for informational purposes only and do not constitute financial advice.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 lg:px-8">
          <p className="text-xs text-white/50">© 2026 Proud Edge AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
