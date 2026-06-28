import type { Metadata } from "next";
import {
  Wifi,
  BellRing,
  Sparkles,
  Car,
  ShowerHead,
  Shirt,
  Waves,
  UtensilsCrossed,
  Compass,
} from "lucide-react";
import PageHero from "@/components/page-hero";
import { Reveal, Stagger } from "@/components/reveal";
import FeatureRow from "@/components/feature-row";
import { amenities } from "@/lib/content";

export const metadata: Metadata = {
  title: "Facilities & Amenities",
  description:
    "Free WiFi, room service, daily housekeeping, free parking, beach access, and more at Amber Seaside, Malé, Maldives.",
};

const icons = [Wifi, BellRing, Sparkles, Car, ShowerHead, Shirt, Waves, UtensilsCrossed, Compass];

export default function FacilitiesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Facilities & Amenities"
        title="Everything you need, included"
        image="/images/room-king.webp"
      />

      <section className="py-28 sm:py-40">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
          <Reveal className="max-w-xl">
            <p className="label text-amber-600">At your service</p>
            <h2 className="font-display mt-6 text-4xl text-ink sm:text-5xl">
              Included with every stay
            </h2>
          </Reveal>

          <Stagger className="mt-16 grid border-t border-ink/10 lg:grid-cols-2 lg:gap-x-16">
            {amenities.map((item, i) => {
              const Icon = icons[i % icons.length];
              return (
                <FeatureRow
                  key={item.name}
                  index={i + 1}
                  icon={<Icon size={18} className="text-amber-500 shrink-0" />}
                  title={item.name}
                  text={item.description}
                />
              );
            })}
          </Stagger>
        </div>
      </section>
    </div>
  );
}
