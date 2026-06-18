import Link from "next/link";
import { navLinks, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-serif text-lg text-ink">{site.name}</p>
          <p className="mt-1 text-sm text-muted">{site.tagline}</p>
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="eyebrow text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
          {site.instagram && (
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="eyebrow text-muted transition-colors hover:text-ink"
            >
              Instagram
            </a>
          )}
        </nav>
      </div>

      <div className="mx-auto max-w-6xl px-6 pb-10">
        <p className="text-xs text-muted">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
