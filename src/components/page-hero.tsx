"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function PageHero({
  eyebrow,
  title,
  image,
}: {
  eyebrow: string;
  title: string;
  image: string;
}) {
  return (
    <section className="relative h-[56vh] min-h-[420px] flex items-end overflow-hidden">
      <Image
        src={image}
        alt=""
        fill
        priority
        className="object-cover scale-105"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/35 to-ink/35" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-[1400px] w-full px-6 lg:px-12 pb-16"
      >
        <div className="mb-5 flex items-center gap-3">
          <span className="h-px w-8 bg-amber-300" />
          <span className="label text-amber-200">{eyebrow}</span>
        </div>
        <h1 className="font-display text-5xl leading-[1.05] text-white sm:text-6xl lg:text-7xl">
          {title}
        </h1>
      </motion.div>
    </section>
  );
}
