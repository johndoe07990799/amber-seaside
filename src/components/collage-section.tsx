"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CollageSection({
  eyebrow,
  heading,
  paragraph,
  ctaLabel,
  ctaHref,
  mainImage,
  detailImage,
  reverse = false,
}: {
  eyebrow: string;
  heading: React.ReactNode;
  paragraph: string;
  ctaLabel: string;
  ctaHref: string;
  mainImage: { src: string; alt: string };
  detailImage: { src: string; alt: string };
  reverse?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const mainY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const detailY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  return (
    <section ref={ref} className="py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
        <div
          className={`grid items-center gap-16 lg:gap-8 lg:grid-cols-2 ${
            reverse ? "" : "lg:[&>*:first-child]:order-2"
          }`}
        >
          <div>
            <p className="label text-amber-600">{eyebrow}</p>
            <h2 className="font-display mt-6 text-4xl leading-[1.1] text-ink sm:text-5xl">
              {heading}
            </h2>
            <p className="mt-7 max-w-md text-ink-soft leading-relaxed">
              {paragraph}
            </p>
            <Link
              href={ctaHref}
              target={ctaHref.startsWith("http") ? "_blank" : undefined}
              rel={ctaHref.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group mt-9 inline-flex items-center gap-2 border border-ink bg-ink px-7 py-3.5 text-sm tracking-wide text-sand hover:bg-amber-600 hover:border-amber-600 transition-colors cursor-pointer"
            >
              {ctaLabel}
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="relative h-[420px] sm:h-[560px] lg:h-[640px]">
            <div className="absolute inset-0 overflow-hidden">
              <motion.div style={{ y: mainY }} className="absolute -inset-x-0 -top-[8%] -bottom-[8%]">
                <Image
                  src={mainImage.src}
                  alt={mainImage.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 45vw, 100vw"
                />
              </motion.div>
            </div>
            <motion.div
              style={{ y: detailY }}
              className="absolute -bottom-10 left-0 h-[42%] w-[58%] border-4 border-sand sm:-bottom-12 sm:left-[-2rem]"
            >
              <Image
                src={detailImage.src}
                alt={detailImage.alt}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
