import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Large image */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-line">
          <Image
            src="/images/about-portrait.svg"
            alt="Portrait of the photographer on the coast"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
            priority
          />
        </div>

        {/* Bio */}
        <div className="flex flex-col justify-center">
          <p className="eyebrow text-muted">About</p>
          <h1 className="mt-4 font-serif text-3xl leading-tight text-ink sm:text-4xl">
            About Elias Miranda
          </h1>
          <div className="mt-6 space-y-4 text-muted">
            <p>
              Elias Miranda is a surf and ocean photographer dedicated to
              documenting the connection between people, waves, and wild
              coastlines. His work focuses on the moments that define surf
              culture—from early-morning paddles and empty lineups to the beauty
              of the ocean in motion.
            </p>
            <p>
              Raised with a connection to Mexico&rsquo;s coastline, Elias
              photographs the landscapes and experiences that shape life around
              the ocean.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
