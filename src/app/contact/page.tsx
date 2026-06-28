import type { Metadata } from "next";
import { MapPin, Phone, Mail } from "lucide-react";
import PageHero from "@/components/page-hero";
import BookingWidget from "@/components/booking-widget";
import InquiryForm from "@/components/inquiry-form";
import { Reveal } from "@/components/reveal";
import { hotel } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Amber Seaside in Malé, Maldives, or check room availability directly.",
};

export default function ContactPage() {
  return (
    <div>
      <PageHero
        eyebrow="Contact"
        title="We’d love to hear from you"
        image="/images/room-king.webp"
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
          <Reveal>
            <p className="label mb-6 text-center text-amber-600">Check availability</p>
            <BookingWidget />
          </Reveal>
        </div>
      </section>

      <section className="py-16 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12 grid lg:grid-cols-2 gap-16 lg:gap-24">
          <Reveal>
            <p className="label text-amber-600">Get in touch</p>
            <h2 className="font-display mt-6 text-3xl text-ink sm:text-4xl">Send an enquiry</h2>
            <div className="hairline my-7 max-w-xs text-ink/30" />
            <InquiryForm />
          </Reveal>

          <Reveal delay={0.1}>
            <p className="label text-amber-600">Location</p>
            <h2 className="font-display mt-6 text-3xl text-ink sm:text-4xl">Find us</h2>
            <div className="hairline my-7 max-w-xs text-ink/30" />
            <ul className="space-y-5">
              <li className="flex gap-3">
                <MapPin size={18} className="shrink-0 mt-0.5 text-amber-500" />
                <span className="text-ink-soft">{hotel.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="shrink-0 text-amber-500" />
                <a href={`tel:${hotel.phoneHref}`} className="text-ink-soft hover:text-amber-600 transition-colors">
                  {hotel.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail size={18} className="shrink-0 text-amber-500" />
                <a href={`mailto:${hotel.email}`} className="text-ink-soft hover:text-amber-600 transition-colors">
                  {hotel.email}
                </a>
              </li>
            </ul>

            <div className="mt-10 overflow-hidden h-72 border border-ink/10">
              <iframe
                title="Amber Seaside location map"
                src="https://www.google.com/maps?q=Mal%C3%A9+Maldives&output=embed"
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
