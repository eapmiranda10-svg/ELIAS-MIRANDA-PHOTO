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
            Hi, I&rsquo;m [Your Name].
          </h1>
          <div className="mt-6 space-y-4 text-muted">
            <p>
              I&rsquo;m a surf and landscape photographer based on the [your
              coast] coastline. For the last [number] years I&rsquo;ve been up
              before dawn, chasing the light and the swell along this stretch of
              water.
            </p>
            <p>
              Every print in this shop is made by hand, in small runs, on
              archival paper chosen to hold the quiet tones of early morning.
              This is placeholder copy — swap it for your own story, how you
              shoot, and what these places mean to you.
            </p>
            <p>
              If a frame speaks to you, I&rsquo;d love to help it find a wall.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
