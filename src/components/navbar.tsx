"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { nav, hotel } from "@/lib/content";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = pathname === "/";
  const solid = scrolled || !isHome || open;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        solid ? "bg-sand/97 backdrop-blur-md border-b border-ink/[0.07]" : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12 flex items-center justify-between h-20 lg:h-24">
        <Link href="/" className="flex items-center gap-3.5">
          <Image
            src="/images/logo.webp"
            alt="Amber Seaside"
            width={34}
            height={34}
            className={`h-8 w-8 object-contain transition-all duration-500 ${solid ? "" : "brightness-0 invert"}`}
            priority
          />
          <span
            className={`font-display text-[1.05rem] tracking-[0.04em] transition-colors duration-500 ${
              solid ? "text-ink" : "text-white"
            }`}
          >
            Amber&nbsp;Seaside
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-10">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`label relative pb-1 transition-colors cursor-pointer ${
                  solid
                    ? active
                      ? "text-ink"
                      : "text-ink-soft/70 hover:text-ink"
                    : active
                      ? "text-white"
                      : "text-white/70 hover:text-white"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-0.5 left-0 right-0 h-px bg-amber-500"
                  />
                )}
              </Link>
            );
          })}
          <Link
            href={hotel.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`label group flex items-center gap-1.5 border px-5 py-2.5 transition-colors cursor-pointer ${
              solid
                ? "border-ink text-ink hover:bg-ink hover:text-sand"
                : "border-white/60 text-white hover:bg-white hover:text-ink"
            }`}
          >
            Book Now
            <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </nav>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className={`lg:hidden cursor-pointer p-2 -mr-2 ${solid ? "text-ink" : "text-white"}`}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-sand border-t border-ink/[0.07]"
          >
            <div className="flex flex-col px-6 py-8 gap-6">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-2xl text-ink-soft hover:text-ink transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href={hotel.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="label mt-3 flex items-center justify-center gap-2 border border-ink px-5 py-3.5 text-ink"
              >
                Book Now <ArrowUpRight size={14} />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
