"use client";

import { motion } from "framer-motion";
import { galleryImages } from "@/lib/images";

export function Gallery() {
  return (
    <section id="gallery" className="border-y border-sand/60 bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 max-w-2xl"
        >
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-moss">
            Gallery
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-moss-deep sm:text-4xl">
            Meet Chai
          </h2>
          <p className="mt-3 text-ink-soft">
            Before the accident — a gentle mother who still has so much life left
            to live with her puppies.
          </p>
        </motion.div>

        <div className="columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4">
          {galleryImages.map((img, i) => (
            <motion.figure
              key={img.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                delay: Math.min(i * 0.04, 0.4),
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mb-3 break-inside-avoid overflow-hidden border border-sand/80 bg-bg-deep sm:mb-4"
            >
              <div className="relative aspect-[3/4] w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-[1.03]"
                />
              </div>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
