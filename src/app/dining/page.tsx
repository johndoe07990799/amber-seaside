import type { Metadata } from "next";
import Image from "next/image";
import { Clock, UtensilsCrossed, Coffee } from "lucide-react";
import PageHero from "@/components/page-hero";
import { Reveal, Stagger } from "@/components/reveal";
import FeatureRow from "@/components/feature-row";

export const metadata: Metadata = {
  title: "Dining",
  description:
    "All-day, on-site dining at Amber Seaside in Malé, Maldives — relaxed, restaurant-quality meals without leaving the property.",
};

const highlights = [
  {
    icon: Coffee,
    title: "Morning",
    text: "A relaxed start with breakfast served fresh each morning.",
  },
  {
    icon: UtensilsCrossed,
    title: "All-Day Menu",
    text: "Comfortable, restaurant-quality dishes available throughout the day.",
  },
  {
    icon: Clock,
    title: "Room Service",
    text: "Prefer to eat in? Our room service brings the same menu to you.",
  },
];

export default function DiningPage() {
  return (
    <div>
      <PageHero
        eyebrow="Dining"
        title="On-site dining, without the fuss"
        image="/images/room-king.webp"
      />

      <section className="py-28 sm:py-40">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12 grid lg:grid-cols-[1fr_0.85fr] gap-16 lg:gap-24 items-center">
          <Reveal>
            <p className="label text-amber-600">Restaurant</p>
            <h2 className="font-display mt-6 text-4xl leading-[1.12] text-ink sm:text-5xl">
              Good food, close to your room
            </h2>
            <div className="hairline my-8 max-w-xs text-ink/30" />
            <p className="max-w-md text-ink-soft leading-relaxed">
              Amber Seaside&rsquo;s on-site restaurant keeps things simple and
              satisfying — a relaxed setting for breakfast, lunch, and
              dinner, with the option to have any dish brought straight to
              your room.
            </p>
            <p className="mt-4 max-w-md text-ink-soft leading-relaxed">
              Whether you&rsquo;re here for a few days of business or a longer
              family stay, dining stays easy: no reservations required, no
              need to leave the property.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative h-[440px] sm:h-[560px] overflow-hidden">
              <Image
                src="/images/room-king-seaview.webp"
                alt="Ocean view at Amber Seaside"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 45vw, 100vw"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-28 sm:py-40 bg-ink text-sand">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
          <Reveal className="max-w-xl">
            <p className="label text-amber-300/80">Through the day</p>
            <h2 className="font-display mt-6 text-4xl text-sand sm:text-5xl">
              Whenever you&rsquo;re hungry
            </h2>
          </Reveal>

          <Stagger className="mt-16 border-t border-white/10">
            {highlights.map(({ icon: Icon, title, text }, i) => (
              <FeatureRow
                key={title}
                index={i + 1}
                icon={<Icon size={18} className="text-amber-500 shrink-0" />}
                title={title}
                text={text}
                dark
              />
            ))}
          </Stagger>
        </div>
      </section>
    </div>
  );
}
