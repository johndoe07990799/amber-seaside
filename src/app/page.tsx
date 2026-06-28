"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Wifi, UtensilsCrossed, Waves, Car, ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal, Stagger, staggerItem } from "@/components/reveal";
import BookingWidget from "@/components/booking-widget";
import FeatureRow from "@/components/feature-row";
import CollageSection from "@/components/collage-section";
import SplitConverge from "@/components/split-converge";
import Testimonials from "@/components/testimonials";
import SmoothScrollHero from "@/components/ui/smooth-scroll-hero";
import { hotel, rooms } from "@/lib/content";

const whyStay = [
  { icon: Wifi, label: "Free WiFi", text: "Fast, complimentary connectivity throughout the property." },
  { icon: Waves, label: "Beach Access", text: "The Indian Ocean, a short walk from your room." },
  { icon: UtensilsCrossed, label: "On-Site Dining", text: "All-day restaurant, no need to leave the property." },
  { icon: Car, label: "Free Parking", text: "Secure, complimentary parking for every stay." },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <SmoothScrollHero
        scrollHeight={1100}
        desktopImage="/images/hero-island.jpg"
        mobileImage="/images/beach-overwater.jpg"
        initialClipPercentage={25}
        finalClipPercentage={75}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/35 to-ink/45" />

        <div className="pointer-events-none relative z-10 flex h-full flex-col justify-center pt-24 sm:pt-20">
          <div className="mx-auto w-full max-w-[1400px] px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 flex items-center gap-3 sm:mb-7"
            >
              <span className="h-px w-8 bg-amber-300" />
              <span className="label text-amber-200">Malé, Maldives</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display max-w-4xl text-[2.75rem] leading-[1.05] text-white sm:text-7xl sm:leading-[0.98] lg:text-8xl"
            >
              An oceanfront
              <br />
              stay, genuinely
              <br />
              comfortable
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 hidden max-w-md text-base text-white/70 sm:mt-8 sm:block"
            >
              Modern hospitality with warm personal service, on the water&rsquo;s
              edge — for couples, families, and travellers passing through
              the Maldives.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto mx-auto mt-8 w-full max-w-[1400px] px-6 pb-6 sm:mt-12 sm:pb-14 lg:px-12"
          >
            <BookingWidget className="gap-3 p-4 sm:gap-4 sm:p-6" />
          </motion.div>
        </div>
      </SmoothScrollHero>

      {/* Intro */}
      <section className="py-28 sm:py-40">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12 grid lg:grid-cols-[0.85fr_1fr] gap-16 lg:gap-24 items-center">
          <Reveal>
            <div className="relative h-[340px] sm:h-[520px] overflow-hidden lg:translate-y-8">
              <Image
                src="/images/room-king-seaview.webp"
                alt="Sea-view room balcony at Amber Seaside"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 45vw, 100vw"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="label text-amber-600">01 — Welcome</p>
            <h2 className="font-display mt-6 text-4xl leading-[1.12] text-ink sm:text-5xl">
              Calm, welcoming, and built around how you actually travel
            </h2>
            <div className="hairline my-8 max-w-xs text-ink/30" />
            <p className="max-w-md text-ink-soft leading-relaxed">
              Set on Kaani Magu in Malé, Amber Seaside keeps things simple: easy
              airport transfers, rooms that look out to open water, and a team
              that treats every stay — a weekend escape or a short business
              trip — with the same unhurried attention.
            </p>
            <Link
              href="/about"
              className="group mt-10 inline-flex items-center gap-2 label text-ink hover:text-amber-600 transition-colors cursor-pointer"
            >
              Discover our story
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Rooms teaser */}
      <section className="py-28 sm:py-40 bg-ink text-sand">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
          <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="label text-amber-300/80">02 — Accommodation</p>
              <h2 className="font-display mt-6 text-4xl text-sand sm:text-5xl">
                Rooms shaped
                <br />
                around the view
              </h2>
            </div>
            <Link
              href="/accommodation"
              className="group hidden items-center gap-2 label text-sand/70 hover:text-sand transition-colors sm:flex cursor-pointer"
            >
              View all rooms
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>

          <Stagger className="mt-16 grid gap-px sm:grid-cols-2 lg:grid-cols-4 bg-white/10">
            {rooms.map((room, i) => (
              <motion.div key={room.slug} variants={staggerItem} className="group bg-ink">
                <Link href="/accommodation" className="block cursor-pointer">
                  <div className="relative h-72 overflow-hidden">
                    <Image
                      src={room.image}
                      alt={room.name}
                      fill
                      className="object-cover grayscale-[0.3] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs tracking-widest text-amber-300/70">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="font-display mt-2 text-lg text-sand">{room.name}</h3>
                    <p className="mt-2 text-sm text-sand/55 leading-relaxed">
                      {room.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </Stagger>

          <Reveal className="mt-12 sm:hidden">
            <Link
              href="/accommodation"
              className="group flex items-center gap-2 label text-sand/70 hover:text-sand transition-colors cursor-pointer"
            >
              View all rooms
              <ArrowUpRight size={14} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Restaurant */}
      <CollageSection
        eyebrow="Dining"
        heading={
          <>
            Honest, regional,
            <br />
            unhurried
          </>
        }
        paragraph="Our on-site restaurant keeps things simple and satisfying — relaxed, restaurant-quality meals for breakfast, lunch, and dinner, prepared with care and served at your pace."
        ctaLabel="Explore dining"
        ctaHref="/dining"
        mainImage={{ src: "/images/dining-deck.jpg", alt: "Waterfront restaurant deck at sunset" }}
        detailImage={{ src: "/images/dining-plate.jpg", alt: "Plated dish with wine" }}
      />

      {/* Beach */}
      <CollageSection
        eyebrow="The Shoreline"
        heading={
          <>
            Steps from the
            <br />
            Indian Ocean
          </>
        }
        paragraph="Warm sand, calm water, and an open horizon — the beach sits just beyond the property, close enough for a morning walk or a sunset you don't have to plan for."
        ctaLabel="View facilities"
        ctaHref="/facilities"
        mainImage={{ src: "/images/beach-lagoon.jpg", alt: "Turquoise lagoon beach" }}
        detailImage={{ src: "/images/beach-overwater.jpg", alt: "Overwater villas aerial view" }}
        reverse
      />

      {/* Split converge */}
      <SplitConverge
        lineLeft="Genuine Flavor,"
        lineRight="Pure Indulgence"
        imageLeft={{ src: "/images/dining-plate.jpg", alt: "Fine dining plate" }}
        imageRight={{ src: "/images/beach-lagoon.jpg", alt: "Tropical lagoon beach" }}
      />

      {/* Testimonials */}
      <Testimonials />

      {/* Why stay */}
      <section className="py-28 sm:py-40">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
          <Reveal className="max-w-xl">
            <p className="label text-amber-600">03 — Why stay with us</p>
            <h2 className="font-display mt-6 text-4xl text-ink sm:text-5xl">
              Everything in easy reach
            </h2>
          </Reveal>

          <Stagger className="mt-16 border-t border-ink/10">
            {whyStay.map(({ icon: Icon, label, text }, i) => (
              <FeatureRow
                key={label}
                index={i + 1}
                icon={<Icon size={18} className="text-amber-500 shrink-0" />}
                title={label}
                text={text}
              />
            ))}
          </Stagger>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 sm:py-44 overflow-hidden">
        <Image
          src="/images/room-king.webp"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-ink/75" />
        <Reveal className="relative z-10 mx-auto max-w-2xl px-6 text-center">
          <p className="label text-amber-300">Direct booking</p>
          <h2 className="font-display mt-6 text-4xl text-white sm:text-5xl leading-[1.1]">
            Stay close to everything, anchored to the sea
          </h2>
          <p className="mt-6 text-white/70 max-w-md mx-auto">
            Reserve directly through our booking partner — quick, secure, and
            confirmed in minutes.
          </p>
          <Link
            href={hotel.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 inline-flex items-center gap-2 border border-white px-8 py-3.5 text-sm tracking-wide text-white hover:bg-white hover:text-ink transition-colors cursor-pointer"
          >
            Book Now
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
