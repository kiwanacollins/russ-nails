"use client";

import { services } from "@/lib/static-content";
import { buildWhatsAppLink } from "@/lib/utils";

const fieldClass =
  "w-full border-b border-white/45 bg-transparent pb-3 text-lg text-white placeholder:text-white/88 focus:border-white focus:outline-none sm:text-xl";

export function FooterBookingForm() {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    const message = [
      "Hello Russ Nails, I'd like to book an appointment.",
      "",
      `Name: ${value("name")}`,
      `Phone: ${value("phone")}`,
      `Service: ${value("service") || "Not sure yet"}`,
      value("comment") ? `Comment: ${value("comment")}` : null,
    ]
      .filter((line) => line !== null)
      .join("\n");

    window.open(
      buildWhatsAppLink(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "256762267569", message),
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form className="mt-12 space-y-8" onSubmit={handleSubmit}>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">Your Name</span>
          <input name="name" type="text" autoComplete="name" required placeholder="Your Name" className={fieldClass} />
        </label>
        <label className="block">
          <span className="sr-only">Your Phone</span>
          <input name="phone" type="tel" autoComplete="tel" required placeholder="Your Phone" className={fieldClass} />
        </label>
      </div>

      <div className="group relative">
        <label className="sr-only" htmlFor="footer-service">Choose a service</label>
        <select id="footer-service" name="service" defaultValue="" className={`${fieldClass} appearance-none pr-12`}>
          <option value="" disabled className="text-brand-cocoa">Choose a Service</option>
          {services.map((service) => (
            <option key={service.slug} value={service.name} className="text-brand-cocoa">
              {service.name}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-white/90 transition group-focus-within:rotate-180">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      <label className="block">
        <span className="sr-only">Your Comment</span>
        <textarea name="comment" placeholder="Your Comment" className={`${fieldClass} h-30 resize-none leading-[1.2]`} />
      </label>

      <button
        type="submit"
        className="inline-flex h-14 items-center justify-center bg-white px-10 text-xs font-semibold tracking-[0.24em] text-brand-cocoa uppercase transition hover:-translate-y-0.5"
      >
        Book on WhatsApp
      </button>
    </form>
  );
}
