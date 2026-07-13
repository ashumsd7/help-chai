"use client";

import { motion } from "framer-motion";

export function AnimalMessage() {
  return (
    <section className="bg-bg">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="font-display text-2xl leading-snug text-moss-deep sm:text-3xl sm:leading-snug">
            &ldquo;The greatness of a nation and its moral progress can be
            judged by the way its animals are treated.&rdquo;
          </p>
          <footer className="mt-6 text-sm tracking-wide text-ink-soft">
            — Mahatma Gandhi
          </footer>
          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-ink-soft">
            Chai did not choose this pain. She waited eight hours for help that
            almost never came. Today, we are her voice. A share, a prayer, a few
            rupees — each one says she matters.
          </p>
        </motion.blockquote>
      </div>
    </section>
  );
}
