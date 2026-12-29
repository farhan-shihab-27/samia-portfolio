import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-midnight px-6 text-center">
      <p className="text-sm tracking-[0.3em] text-champagne">404</p>
      <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">This page could not be found</h1>
      <p className="mt-4 max-w-md text-muted">The link may be incorrect, or the page may have moved.</p>
      <Link href="/" className="mt-8 inline-flex min-h-11 items-center rounded-full bg-mint px-7 text-sm font-semibold text-midnight hover:bg-teal focus-visible:ring-2 focus-visible:ring-champagne">
        Return to portfolio
      </Link>
    </main>
  );
}