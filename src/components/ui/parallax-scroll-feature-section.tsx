"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ParallaxFeatureSectionItem {
  id: number | string;
  title: string;
  description: string;
  imageUrl: string;
  reverse?: boolean;
  eyebrow?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

const defaultSections: ParallaxFeatureSectionItem[] = [
  {
    id: 1,
    title: "Feature 1",
    description:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ab maxime sequi, pariatur illum, adipisci ullam optio quod tempora necessitatibus consectetur eaque deleniti id totam possimus unde dolorum inventore incidunt. Ea.",
    imageUrl:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    reverse: false,
  },
  {
    id: 2,
    title: "Feature 2",
    description:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ab maxime sequi, pariatur illum, adipisci ullam optio quod tempora necessitatibus consectetur eaque deleniti id totam possimus unde dolorum inventore incidunt. Ea.",
    imageUrl:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
    reverse: true,
  },
  {
    id: 3,
    title: "Feature 3",
    description:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ab maxime sequi, pariatur illum, adipisci ullam optio quod tempora necessitatibus consectetur eaque deleniti id totam possimus unde dolorum inventore incidunt. Ea.",
    imageUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    reverse: false,
  },
];

type Theme = "dark" | "light";

/**
 * A single feature row with its own scroll-linked progress.
 * Each row owns its own ref + useScroll call so the number of hook calls
 * stays constant across renders, regardless of how many sections are passed in
 * (calling useRef/useScroll inside a parent-level .map would violate the
 * rules of hooks).
 */
function FeatureRow({
  section,
  landingSpeed,
  theme,
}: {
  section: ParallaxFeatureSectionItem;
  landingSpeed: number;
  theme: Theme;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center start"],
  });

  const opacityContent = useTransform(scrollYProgress, [0, 0.7], [0, 1]);
  const clipProgress = useTransform(
    scrollYProgress,
    [0, 0.7],
    ["inset(0 100% 0 0)", "inset(0 0% 0 0)"],
  );
  // Narrower input range than the full [0, 1] scroll progress makes the
  // translate settle earlier (i.e. faster) while remaining fully reversible
  // when the user scrolls back up — useTransform is continuous, not a
  // one-shot "whileInView" animation, so it always tracks scroll direction.
  const translateContent = useTransform(scrollYProgress, [0, landingSpeed], [-50, 0]);

  const light = theme === "light";

  return (
    <div
      ref={ref}
      className={cn(
        "flex min-h-[70vh] flex-col items-center justify-center gap-10 py-16 md:flex-row md:gap-24 lg:gap-32",
        section.reverse ? "md:flex-row-reverse" : "",
      )}
    >
      <motion.div style={{ y: translateContent }} className="max-w-sm">
        {section.eyebrow && (
          <p className={cn("label mb-5", light ? "text-amber-600" : "text-white/50")}>
            {section.eyebrow}
          </p>
        )}
        <div className={cn("font-display text-4xl leading-tight sm:text-6xl", light ? "text-ink" : "")}>
          {section.title}
        </div>
        <motion.p
          style={{ y: translateContent }}
          className={cn("mt-7 leading-relaxed", light ? "text-ink-soft" : "text-white/70")}
        >
          {section.description}
        </motion.p>
        {section.ctaLabel && section.ctaHref && (
          <Link
            href={section.ctaHref}
            target={section.ctaHref.startsWith("http") ? "_blank" : undefined}
            rel={section.ctaHref.startsWith("http") ? "noopener noreferrer" : undefined}
            className={cn(
              "group mt-9 inline-flex items-center gap-2 border px-7 py-3.5 text-sm tracking-wide transition-colors cursor-pointer",
              light
                ? "border-ink bg-ink text-sand hover:bg-amber-600 hover:border-amber-600"
                : "border-white/40 text-white hover:bg-white hover:text-neutral-950",
            )}
          >
            {section.ctaLabel}
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </motion.div>
      <motion.div
        style={{
          opacity: opacityContent,
          clipPath: clipProgress,
        }}
        className="relative size-72 overflow-hidden sm:size-80 lg:size-96"
      >
        <Image
          src={section.imageUrl}
          fill
          className="object-cover"
          alt={section.title}
          sizes="(min-width: 1024px) 384px, (min-width: 640px) 320px, 288px"
        />
      </motion.div>
    </div>
  );
}

export const Component = ({
  sections = defaultSections,
  showIntro = true,
  showOutro = true,
  introTitle = "PARALLAX SCROLL FEATURE SECTION",
  outroTitle = "The End",
  landingSpeed = 0.4,
  theme = "dark",
}: {
  sections?: ParallaxFeatureSectionItem[];
  showIntro?: boolean;
  showOutro?: boolean;
  introTitle?: string;
  outroTitle?: string;
  /** Fraction of scroll progress (0-1) over which the text translate settles. Lower = faster landing. */
  landingSpeed?: number;
  /** "dark" matches the original registry demo; "light" matches a sand/ink site theme. */
  theme?: Theme;
}) => {
  const light = theme === "light";

  return (
    <div className={light ? "bg-sand text-ink" : "bg-neutral-950 text-white"}>
      {showIntro && (
        <div className="flex min-h-screen w-screen flex-col items-center justify-center">
          <h1 className="max-w-2xl text-center text-6xl">{introTitle}</h1>
          <p className="mt-20 flex items-center gap-1.5 text-sm">
            SCROLL <ArrowDown size={15} />
          </p>
        </div>
      )}

      <div className="flex flex-col px-6 md:px-0">
        {sections.map((section) => (
          <FeatureRow key={section.id} section={section} landingSpeed={landingSpeed} theme={theme} />
        ))}
      </div>

      {showOutro && (
        <div className="flex min-h-screen w-screen flex-col items-center justify-center">
          <h1 className="text-8xl">{outroTitle}</h1>
        </div>
      )}
    </div>
  );
};
