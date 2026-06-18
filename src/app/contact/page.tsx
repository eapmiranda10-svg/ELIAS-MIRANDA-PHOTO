import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Intro + direct links */}
        <div>
          <p className="eyebrow text-muted">Contact</p>
          <h1 className="mt-4 font-serif text-3xl leading-tight text-ink sm:text-4xl">
            Let&rsquo;s talk prints.
          </h1>
          <p className="mt-6 max-w-md text-muted">
            Questions about sizing, framing, or a custom request? Send a note and
            I&rsquo;ll get back to you. To order a print, mention the title and
            the size you&rsquo;d like.
          </p>

          <dl className="mt-10 space-y-6">
            <div>
              <dt className="eyebrow text-muted">Email</dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${site.email}`}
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

        {/* Form */}
        <div>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
