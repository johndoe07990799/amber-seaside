import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/page-hero";
import { Reveal, Stagger } from "@/components/reveal";
import FeatureRow from "@/components/feature-row";
import { MapPin, HeartHandshake, Plane, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Amber Seaside is an oceanfront hotel on Kaani Magu in Malé, Maldives, built on modern hospitality and warm personal service.",
};

const values = [
  {
    icon: HeartHandshake,
    title: "Warm, personal service",
    text: "A small, attentive team that remembers names, not just room numbers.",
  },
  {
    icon: Plane,
    title: "Effortless arrival",
    text: "Airport transfer coordination so your trip starts the moment you land.",
  },
  {
    icon: MapPin,
    title: "Right where you need to be",
    text: "Close to local cafés, shopping, and the Malé waterfront.",
  },
  {
    icon: Users,
    title: "For every kind of traveller",
    text: "Considered for couples, families, and short business visits alike.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="Our Story"
        title="About Amber Seaside"
        image="/images/room-twin.webp"
      />

      <section className="py-28 sm:py-40">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12 grid lg:grid-cols-[1fr_0.85fr] gap-16 lg:gap-24 items-center">
          <Reveal>
            <p className="label text-amber-600">Who we are</p>
            <h2 className="font-display mt-6 text-4xl leading-[1.12] text-ink sm:text-5xl">
              Genuine comfort on the water&rsquo;s edge
            </h2>
            <div className="hairline my-8 max-w-xs text-ink/30" />
            <p className="max-w-md text-ink-soft leading-relaxed">
              Amber Seaside sits on Kaani Magu in Malé, Kaafu Atoll — close
              enough to the city&rsquo;s cafés and shops to feel connected, and
              close enough to the ocean to feel like an escape. We built this
              hotel around a simple idea: that modern hospitality should still
              feel personal.
            </p>
            <p className="mt-4 max-w-md text-ink-soft leading-relaxed">
              Every room looks toward open water. Every stay, whether a quick
              business trip or a longer family holiday, gets the same
              unhurried attention. It&rsquo;s a calm, welcoming kind of
              luxury — understated, considered, and genuinely comfortable.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative h-[440px] sm:h-[560px] overflow-hidden">
              <Image
                src="/images/room-king-seaview.webp"
                alt="Sea view from a balcony room at Amber Seaside"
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
            <p className="label text-amber-300/80">What we stand for</p>
            <h2 className="font-display mt-6 text-4xl text-sand sm:text-5xl">
              Hospitality, done thoughtfully
            </h2>
          </Reveal>

          <Stagger className="mt-16 border-t border-white/10">
            {values.map(({ icon: Icon, title, text }, i) => (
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
