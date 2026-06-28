"use client";

import { Star } from "lucide-react";
import { motion } from "framer-motion";

const reviews = [
  {
    country: "Germany",
    quote:
      "The rooms were tastefully furnished, the spa was beautiful, and the food was outstanding. Service was warm and attentive from the moment we arrived.",
    name: "Christian N.",
  },
  {
    country: "United Kingdom",
    quote:
      "A genuinely calm, well-run stay. The sea-view room exceeded what we expected for the price — we'll be booking again next year.",
    name: "Olivia R.",
  },
  {
    country: "Italy",
    quote:
      "Beautiful property, relaxing atmosphere, and excellent dining. The attention to detail and the friendliness of the staff is very highly recommended.",
    name: "Alessandra B.",
  },
  {
    country: "Netherlands",
    quote:
      "Lovely view, quiet, and very good value for money. The team went out of their way to arrange our airport transfer without any hassle.",
    name: "Lisa V.",
  },
  {
    country: "France",
    quote:
      "Amber Seaside is a wonderful base on the water. The family running it pays attention to every request, and the breakfast alone is worth the stay.",
    name: "Émile D.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-ocean-700 py-28 sm:py-40">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end mb-16">
          <div>
            <p className="label text-amber-300/80">Guest reviews</p>
            <h2 className="font-display mt-6 text-4xl text-sand sm:text-5xl">
              What guests are saying
            </h2>
          </div>
        </div>
      </div>

      <div className="flex gap-5 overflow-x-auto px-6 pb-4 lg:px-12 snap-x snap-mandatory scrollbar-none">
        {reviews.map((review, i) => (
          <motion.div
            key={review.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="snap-start shrink-0 w-[300px] border border-white/10 bg-white/[0.03] p-7 sm:w-[330px]"
          >
            <div className="flex gap-1 text-amber-300">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} size={14} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <p className="label mt-5 text-sand/40">{review.country}</p>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-sand/80">
              {review.quote}
            </p>
            <p className="label mt-6 text-sand/50">{review.name}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
