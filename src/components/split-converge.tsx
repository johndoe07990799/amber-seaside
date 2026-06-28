"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function SplitConverge({
  lineLeft,
  lineRight,
  imageLeft,
  imageRight,
}: {
  lineLeft: string;
  lineRight: string;
  imageLeft: { src: string; alt: string };
  imageRight: { src: string; alt: string };
}) {
  return (
    <section className="relative overflow-hidden bg-sand-100 py-28 sm:py-40">
      <div className="relative mx-auto min-h-[420px] max-w-[1600px] sm:min-h-[560px] lg:min-h-[680px]">
        <motion.h2
          initial={{ x: -160, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display whitespace-nowrap pl-6 text-[3.1rem] leading-[0.95] text-ink sm:text-[6rem] lg:pl-12 lg:text-[8.5rem]"
        >
          {lineLeft}
        </motion.h2>
        <motion.h2
          initial={{ x: 160, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display mt-3 whitespace-nowrap pr-6 text-right text-[3.1rem] leading-[0.95] text-ink sm:mt-6 sm:text-[6rem] lg:pr-12 lg:text-[8.5rem]"
        >
          {lineRight}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-[6%] top-[28%] hidden h-[180px] w-[150px] sm:h-[230px] sm:w-[190px] lg:block lg:h-[280px] lg:w-[230px] lg:left-[24%] lg:top-[22%]"
        >
          <Image src={imageLeft.src} alt={imageLeft.alt} fill className="object-cover" sizes="25vw" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute right-[6%] bottom-[26%] hidden h-[180px] w-[150px] sm:h-[230px] sm:w-[190px] lg:block lg:h-[300px] lg:w-[240px] lg:right-[22%] lg:bottom-[18%]"
        >
          <Image src={imageRight.src} alt={imageRight.alt} fill className="object-cover" sizes="25vw" />
        </motion.div>

        <div className="mt-10 flex justify-center gap-4 lg:hidden">
          <div className="relative h-40 w-32 flex-1 max-w-[160px]">
            <Image src={imageLeft.src} alt={imageLeft.alt} fill className="object-cover" sizes="50vw" />
          </div>
          <div className="relative h-40 w-32 flex-1 max-w-[160px]">
            <Image src={imageRight.src} alt={imageRight.alt} fill className="object-cover" sizes="50vw" />
          </div>
        </div>
      </div>
    </section>
  );
}
