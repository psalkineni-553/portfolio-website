import Link from "next/link";
import { PORTFOLIO_DATA } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-zinc-900 bg-zinc-950">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-zinc-500">
          © {new Date().getFullYear()} {PORTFOLIO_DATA.profile.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-6 text-sm text-zinc-500">
          <Link href="/#work" className="hover:text-zinc-300 transition-colors">
            Case Studies
          </Link>
          <Link href="/#contact" className="hover:text-zinc-300 transition-colors">
            Contact
          </Link>
          <a
            href={PORTFOLIO_DATA.profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-300 transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
