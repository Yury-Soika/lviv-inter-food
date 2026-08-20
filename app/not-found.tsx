import Link from "next/link";

const NotFound = () => (
  <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 py-24 text-center">
    <p className="eyebrow text-blue">404</p>
    <h1 className="mt-4 text-3xl font-extrabold">Page not found</h1>
    <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
      That page doesn&apos;t exist. Head back to the home page.
    </p>
    <Link
      href="/"
      className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-blue px-6 text-sm font-bold text-white transition-colors hover:bg-blue-dark"
    >
      Back to home
    </Link>
  </main>
);

export default NotFound;
