import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell py-20 sm:py-28">
      <div className="luxury-card p-8 text-center sm:p-12">
        <p className="text-sm tracking-[0.18em] text-brand-cocoa/70 uppercase">Page not found</p>
        <h1 className="mt-3 font-serif text-4xl text-brand-cocoa sm:text-5xl">That page has moved on</h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
          Browse our services or get in touch and we will help you find what you need.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/services"
            className="inline-flex rounded-full bg-brand-cocoa px-6 py-3 text-xs font-semibold tracking-[0.16em] text-white! uppercase transition hover:bg-brand-clay"
          >
            View services
          </Link>
          <Link
            href="/contact"
            className="inline-flex rounded-full border border-brand-cocoa/25 bg-white/75 px-6 py-3 text-xs font-semibold tracking-[0.16em] text-brand-cocoa uppercase"
          >
            Contact us
          </Link>
        </div>
      </div>
    </div>
  );
}
