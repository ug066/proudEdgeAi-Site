import Link from "next/link";
import Logo from "./Logo";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Features", href: "/features" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/85 backdrop-blur">
      <nav className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-5 lg:px-8">
        <Logo />
        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] font-semibold uppercase tracking-wide text-muted hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <Link
          href="/contact"
          className="rounded-full bg-gradient-to-r from-brand to-brand-2 px-6 py-2.5 text-sm font-semibold text-white hover:opacity-90"
        >
          Get Started
        </Link>
      </nav>
    </header>
  );
}
