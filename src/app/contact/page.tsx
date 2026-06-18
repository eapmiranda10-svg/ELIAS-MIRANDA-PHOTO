import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
};

// Pre-filled mailto link — opens the visitor's default email app.
const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
  "Photography Inquiry",
)}`;

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20 sm:py-28">
      <p className="eyebrow text-muted">Contact</p>
      <h1 className="mt-4 font-serif text-3xl leading-tight text-ink sm:text-4xl">
        Get in touch.
      </h1>

      <p className="mt-6 text-muted">
        For print orders, collaborations, or general inquiries, I&rsquo;d love to
        hear from you. Reach out and I&rsquo;ll get back to you as soon as I can.
      </p>

      {/* Prominent mailto button */}
      <div className="mt-10">
        <a
          href={mailto}
          className="eyebrow inline-block border border-ink px-10 py-4 text-ink transition-colors hover:bg-ink hover:text-paper"
        >
          Contact Elias
        </a>
      </div>

      {/* Direct details */}
      <dl className="mt-12 space-y-6 border-t border-line pt-10">
        <div>
          <dt className="eyebrow text-muted">Email</dt>
          <dd className="mt-1">
            <a
              href={mailto}
              className="text-ink underline underline-offset-4 hover:text-muted"
            >
              {site.email}
            </a>
          </dd>
        </div>
        {site.instagram && (
          <div>
            <dt className="eyebrow text-muted">Instagram</dt>
            <dd className="mt-1">
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                className="text-ink underline underline-offset-4 hover:text-muted"
              >
                {site.instagramHandle}
              </a>
            </dd>
          </div>
        )}
      </dl>
    </div>
  );
}
