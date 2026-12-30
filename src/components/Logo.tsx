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
        className={`w-auto ${
          variant === "dark"
            ? "h-11 rounded-lg bg-white px-2.5 py-1.5 sm:h-10"
            : "h-8 sm:h-10"
        }`}
      />
    </Link>
  );
}
