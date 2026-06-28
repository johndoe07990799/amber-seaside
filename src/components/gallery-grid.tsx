"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { staggerItem } from "@/components/reveal";

export default function GalleryGrid({
  images,
}: {
  images: { src: string; alt: string; span?: string }[];
}) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        transition={{ staggerChildren: 0.1 }}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-px bg-ink/10"
      >
        {images.map((img, i) => (
          <motion.button
            key={i}
            variants={staggerItem}
            onClick={() => setActive(i)}
            className={`group relative overflow-hidden cursor-pointer bg-ink ${
              img.span ?? "h-56 sm:h-64"
            }`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover grayscale-[0.25] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            />
          </motion.button>
        ))}
      </motion.div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-ink/90 flex items-center justify-center p-6"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-3xl h-[70vh]"
            >
              <Image
                src={images[active].src}
                alt={images[active].alt}
                fill
                className="object-contain"
                sizes="100vw"
              />
            </motion.div>
            <button
              aria-label="Close"
              onClick={() => setActive(null)}
              className="absolute top-6 right-6 text-white/80 hover:text-white cursor-pointer"
            >
              <X size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
