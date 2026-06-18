import Image from "next/image";
import Link from "next/link";
import type { Print } from "@/data/prints";

export default function PrintCard({ print }: { print: Print }) {
  return (
    <article className="group flex flex-col">
      <Link
        href={`/prints/${print.slug}`}
        className="relative block aspect-[4/5] overflow-hidden bg-line"
      >
        <Image
          src={print.image}
          alt={print.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </Link>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="font-serif text-lg text-ink">{print.title}</h3>
        <p className="text-sm text-muted">{print.priceFrom}</p>
      </div>

      <Link
        href={`/prints/${print.slug}`}
        className="eyebrow mt-3 inline-block text-ink underline-offset-4 hover:underline"
      >
        View print →
      </Link>
    </article>
  );
}
