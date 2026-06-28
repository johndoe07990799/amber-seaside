import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { hotel, nav } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-ocean-700 text-white/90">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12 pt-24 pb-16">
        <div className="grid gap-16 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <p className="label text-amber-300/80">Maldives, Kaafu Atoll</p>
            <h2 className="font-display mt-6 text-4xl leading-[1.08] text-white sm:text-5xl">
              Ready for the
              <br />
              ocean breeze?
            </h2>
            <Link
              href={hotel.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2 border border-white/40 px-6 py-3.5 text-sm tracking-wide text-white transition-colors hover:bg-white hover:text-ocean-700 cursor-pointer"
            >
              Book your stay
              <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div>
            <p className="label text-white/40">Explore</p>
            <ul className="mt-6 space-y-3 text-[0.95rem] text-white/70">
              {nav.slice(1).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label text-white/40">Contact</p>
            <ul className="mt-6 space-y-3 text-[0.95rem] text-white/70">
              <li className="max-w-[220px] leading-relaxed">{hotel.address}</li>
              <li>
                <a href={`tel:${hotel.phoneHref}`} className="hover:text-white transition-colors">
                  {hotel.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${hotel.email}`} className="hover:text-white transition-colors">
                  {hotel.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline mt-20 text-white" />

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs tracking-wide text-white/40 sm:flex-row">
          <p>Amber Seaside, Est. Malé. &copy; {new Date().getFullYear()}</p>
          <Link href="/privacy-policy" className="hover:text-white/70 transition-colors">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
