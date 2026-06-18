import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-start px-6 py-32">
      <p className="eyebrow text-muted">404</p>
      <h1 className="mt-4 font-serif text-4xl text-ink">
        This print isn&rsquo;t here.
      </h1>
      <p className="mt-4 text-muted">
        The page or print you&rsquo;re looking for doesn&rsquo;t exist.
      </p>
      <Link
        href="/"
        className="eyebrow mt-8 border border-ink px-8 py-3 text-ink transition-colors hover:bg-ink hover:text-paper"
      >
        Back to the shop
      </Link>
    </div>
  );
}
