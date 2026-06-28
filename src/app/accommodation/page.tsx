import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import PageHero from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { hotel, rooms } from "@/lib/content";

export const metadata: Metadata = {
  title: "Accommodation",
  description:
    "Four room types at Amber Seaside, Malé — Modern Double, Twin or King with Transfer, Premium Balcony Sea View, and Premium Family Suite.",
};

export default function AccommodationPage() {
  return (
    <div>
      <PageHero
        eyebrow="Accommodation"
        title="Rooms shaped around the view"
        image="/images/room-twin.webp"
      />

      <section className="py-28 sm:py-40">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12 divide-y divide-ink/10">
          {rooms.map((room, i) => (
            <Reveal key={room.slug} className="py-16 first:pt-0 sm:py-24">
              <div
                className={`grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-center ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative h-[340px] sm:h-[480px] overflow-hidden">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                </div>
                <div>
                  <p className="text-xs tracking-widest text-amber-600">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h2 className="font-display mt-3 text-3xl text-ink sm:text-4xl">
                    {room.name}
                  </h2>
                  <div className="hairline my-7 max-w-xs text-ink/30" />
                  <p className="max-w-md text-ink-soft leading-relaxed">
                    {room.description}
                  </p>
                  <ul className="mt-7 grid grid-cols-2 gap-3">
                    {room.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-ink-soft"
                      >
                        <Check size={15} className="text-amber-500 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={hotel.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-9 inline-flex items-center gap-2 border border-ink px-6 py-3 text-sm tracking-wide text-ink hover:bg-ink hover:text-sand transition-colors cursor-pointer"
                  >
                    Check availability
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
