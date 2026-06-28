"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { staggerItem } from "@/components/reveal";
import { cn } from "@/lib/utils";

export default function FeatureRow({
  index,
  icon,
  title,
  text,
  dark = false,
}: {
  index: number;
  icon: ReactNode;
  title: string;
  text: string;
  dark?: boolean;
}) {
  return (
    <motion.div
      variants={staggerItem}
      className={cn(
        "group grid grid-cols-[2.5rem_1fr] items-center gap-6 border-b py-7 sm:grid-cols-[4rem_1fr_2fr] sm:gap-10",
        dark ? "border-white/10" : "border-ink/10",
      )}
    >
      <span className={cn("font-display text-lg", dark ? "text-sand/25" : "text-ink/30")}>
        {String(index).padStart(2, "0")}
      </span>
      <div className="flex items-center gap-3">
        {icon}
        <h3 className={cn("font-display text-xl", dark ? "text-sand" : "text-ink")}>{title}</h3>
      </div>
      <p className={cn("hidden sm:block", dark ? "text-sand/60" : "text-ink-soft")}>{text}</p>
    </motion.div>
  );
}
