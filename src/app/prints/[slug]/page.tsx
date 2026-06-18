import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPrints, getPrintBySlug } from "@/data/prints";

// Pre-render every print page at build time (fully static).
export function generateStaticParams() {
  return getAllPrints().map((print) => ({ slug: print.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const print = getPrintBySlug(slug);
  if (!print) return { title: "Print not found" };
  return {
    title: print.title,
    description: print.description,
  };
}

export default async function PrintDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const print = getPrintBySlug(slug);

  if (!print) notFound();

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <Link
        href="/"
        className="eyebrow text-muted underline-offset-4 hover:text-ink hover:underline"
      >
        ← Print Shop
      </Link>

      <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Large image */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-line">
          <Image
            src={print.image}
            alt={print.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
            priority
          />
        </div>

        {/* Details */}
        <div className="flex flex-col justify-center">
          <h1 className="font-serif text-3xl leading-tight text-ink sm:text-4xl">
            {print.title}
          </h1>
          <p className="mt-2 text-muted">{print.priceFrom}</p>

          <p className="mt-6 max-w-md text-muted">{print.description}</p>

          {/* Size options */}
          <div className="mt-10">
            <p className="eyebrow text-muted">Sizes</p>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {print.sizes.map((size) => (
                <li
                  key={size.label}
                  className="flex items-center justify-between py-3"
                >
                  <span className="text-ink">{size.label}</span>
                  <span className="text-muted">{size.price}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact-to-buy */}
          <Link
            href="/contact"
            className="eyebrow mt-10 inline-block w-fit border border-ink px-8 py-3 text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            Contact to buy
          </Link>
          <p className="mt-3 text-xs text-muted">
            Prints are made to order. Mention the title and size in your message.
          </p>
        </div>
      </div>
    </div>
  );
}
