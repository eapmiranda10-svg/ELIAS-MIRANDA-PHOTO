import PrintCard from "@/components/PrintCard";
import { getAllPrints } from "@/data/prints";
import { site } from "@/data/site";

export default function PrintShopPage() {
  const prints = getAllPrints();

  return (
    <div className="mx-auto max-w-6xl px-6">
      {/* Intro */}
      <section className="border-b border-line py-16 sm:py-24">
        <p className="eyebrow text-muted">{site.tagline}</p>
        <h1 className="mt-4 max-w-2xl font-serif text-4xl leading-tight text-ink sm:text-5xl">
          Prints from the water&rsquo;s edge.
        </h1>
        <p className="mt-6 max-w-xl text-muted">
          A small, rotating collection of surf and landscape photographs —
          printed to order on archival paper and shipped flat. Replace this text
          with your own studio statement.
        </p>
      </section>

      {/* Grid of prints */}
      <section className="py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {prints.map((print) => (
            <PrintCard key={print.slug} print={print} />
          ))}
        </div>
      </section>
    </div>
  );
}
