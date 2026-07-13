"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function MovingBanner() {
  return (
    <section className="bg-blush text-cream">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 sm:flex-row sm:items-center sm:px-8"
      >
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-cream/70">
            Urgent update
          </p>
          <p className="mt-1 font-display text-xl font-semibold sm:text-2xl">
            She is moving to Lucknow now — your help will keep her alive.
          </p>
        </div>
        <Link
          href="/#donate"
          className="shrink-0 rounded-full bg-cream px-6 py-3 text-sm font-semibold text-blush transition hover:bg-bg"
        >
          Donate via QR
        </Link>
      </motion.div>
    </section>
  );
}
