"use client";

import { useState } from "react";
import { site } from "@/data/site";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // No backend by design. To actually receive messages, wire this up to a
    // form service (Formspree, Resend, etc.) — see the README "Contact form".
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border border-line p-8">
        <p className="font-serif text-xl text-ink">Thank you.</p>
        <p className="mt-2 text-muted">
          Your message has been noted. I&rsquo;ll be in touch soon — or email me
          directly at{" "}
          <a className="text-ink underline underline-offset-4" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="eyebrow block text-muted">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="mt-2 w-full border-b border-line bg-transparent py-2 text-ink outline-none focus:border-ink"
        />
      </div>

      <div>
        <label htmlFor="email" className="eyebrow block text-muted">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="mt-2 w-full border-b border-line bg-transparent py-2 text-ink outline-none focus:border-ink"
        />
      </div>

      <div>
        <label htmlFor="message" className="eyebrow block text-muted">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="mt-2 w-full resize-none border-b border-line bg-transparent py-2 text-ink outline-none focus:border-ink"
        />
      </div>

      <button
        type="submit"
        className="eyebrow border border-ink px-8 py-3 text-ink transition-colors hover:bg-ink hover:text-paper"
      >
        Send message
      </button>
    </form>
  );
}
