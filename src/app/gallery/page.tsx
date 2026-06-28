import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import GalleryGrid from "@/components/gallery-grid";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A look inside Amber Seaside — rooms, views, and details.",
};

const images = [
  { src: "/images/room-king-seaview.webp", alt: "Sea-view balcony room", span: "h-72 sm:h-80 col-span-2 sm:col-span-2" },
  { src: "/images/room-twin.webp", alt: "Twin room with palm-leaf mural" },
  { src: "/images/room-king.webp", alt: "King room with barn door" },
  { src: "/images/room-king-seaview.webp", alt: "View of the Indian Ocean from a balcony" },
  { src: "/images/room-twin.webp", alt: "Twin beds detail" },
  { src: "/images/room-king.webp", alt: "King bed detail", span: "h-72 sm:h-80 col-span-2 sm:col-span-2" },
];

export default function GalleryPage() {
  return (
    <div>
      <PageHero
        eyebrow="Gallery"
        title="A look inside Amber Seaside"
        image="/images/room-twin.webp"
      />

      <section className="py-28 sm:py-40">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
          <Reveal className="max-w-xl mb-16">
            <p className="label text-amber-600">Explore</p>
            <h2 className="font-display mt-6 text-4xl text-ink sm:text-5xl">
              Rooms, views, and quiet details
            </h2>
          </Reveal>

          <GalleryGrid images={images} />
        </div>
      </section>
    </div>
  );
}
