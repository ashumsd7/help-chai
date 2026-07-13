"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function NeedHelp() {
  return (
    <section className="relative border-y border-sand/60 bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-blush">
            Why we need help
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-moss-deep sm:text-4xl">
            The last 15 days changed everything
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-soft sm:text-lg">
            <p>
              Chai is currently under treatment in Kumarganj after suffering
              multiple fractures. While she is stable, she now requires{" "}
              <strong className="font-semibold text-ink">
                24-hour observation
              </strong>
              , nursing care, and regular monitoring.
            </p>
            <p>
              In Ayodhya there is no home, place, or person who can give her this
              critical service. To ensure she receives continuous care during her
              recovery, we are shifting her to a foster facility — a shelter-kind
              hospital — in Lucknow.
            </p>
            <p className="font-medium text-moss-deep">
              Your help will keep her alive. Please donate, share, and keep her
              in your prayers.
            </p>
          </div>
          <Link
            href="/story"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blush transition hover:gap-3"
          >
            Full story &amp; X-rays
            <span aria-hidden>→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
