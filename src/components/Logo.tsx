import Image from "next/image";
import Link from "next/link";

export default function Logo({ variant = "light" }: { variant?: "light" | "dark" }) {
  return (
    <Link href="/" aria-label="Proud Edge AI" className="flex items-center">
      <Image
        src="/proud-edge-ai-logo.webp"
        alt="Proud Edge AI"
        width={351}
        height={79}
        priority
        className={`h-10 w-auto ${variant === "dark" ? "rounded-lg bg-white px-2.5 py-1.5" : ""}`}
      />
    </Link>
  );
}
