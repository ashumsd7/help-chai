"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const evidence = [
  {
    src: "https://i.ibb.co/ccSJ54TK/sick-3.jpg",
    alt: "Chai injured — plaster on her legs",
    label: "Now",
  },
  {
    src: "https://i.ibb.co/6SpcbdV/sick-2.jpg",
    alt: "Chai after the accident",
    label: "Injured",
  },
  {
    src: "https://i.ibb.co/DHcHQ9XR/xray-1.jpg",
    alt: "Chai X-ray showing fractures",
    label: "X-ray",
  },
] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,#e8dcc8_0%,transparent_50%),radial-gradient(ellipse_at_85%_15%,#d4e3d8_0%,transparent_45%),linear-gradient(160deg,#f7f3ec_0%,#ebe4d6_100%)]" />
      <div className="grain absolute inset-0" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:gap-12 lg:py-20">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 lg:order-1"
        >
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-moss">
            Ayodhya · Mother of two
          </p>
          <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-moss-deep sm:text-6xl lg:text-7xl">
            Donate for{" "}
            <span className="relative inline-block">
              Chai
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  delay: 0.5,
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute -bottom-1 left-0 h-1.5 w-full origin-left rounded-full bg-blush/70"
              />
            </span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft sm:text-xl">
            A small help will save her. She cried for hours with nowhere to go —
            your kindness can keep her alive.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/#donate"
              className="inline-flex items-center justify-center rounded-full bg-blush px-7 py-3.5 text-sm font-semibold text-cream shadow-[0_12px_30px_-12px_rgba(196,107,90,0.7)] transition hover:bg-[#b55d4d] hover:shadow-[0_16px_36px_-12px_rgba(196,107,90,0.85)]"
            >
              Donate Now
            </Link>
            <Link
              href="/story"
              className="inline-flex items-center justify-center rounded-full border border-moss/25 bg-cream/60 px-7 py-3.5 text-sm font-medium text-moss-deep transition hover:border-moss/50 hover:bg-cream"
            >
              Read her story
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-ink-soft"
          >
            <span>
              <strong className="font-semibold text-ink">1.5</strong> years old
            </span>
            <span>
              <strong className="font-semibold text-ink">2</strong> babies · 4
              months
            </span>
            <span>
              Needs <strong className="font-semibold text-ink">24×7</strong> care
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 relative lg:order-2"
        >
          <div className="grid grid-cols-[1fr_5.5rem] gap-2 sm:grid-cols-[1fr_7rem] sm:gap-3">
            <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[5/6]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/chai_hero.png"
                alt="Chai recovering with plaster on both hind legs"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 " />
            </div>

            <div className="flex flex-col gap-2 sm:gap-3">
              {evidence.map((item, i) => (
                <motion.figure
                  key={item.src}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.35 + i * 0.12,
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative min-h-0 flex-1 overflow-hidden border border-sand/90 bg-bg-deep"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.src}
                    alt={item.alt}
                    className={`absolute inset-0 h-full w-full ${
                      item.label === "X-ray"
                        ? "object-contain bg-[#1a1a1a] p-1"
                        : "object-containe"
                    }`}
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-moss-deep/75 px-1.5 py-1 text-center text-[9px] font-medium uppercase tracking-wider text-cream sm:text-[10px]">
                    {item.label}
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="mt-4 text-center font-display text-lg italic text-moss-deep/80 lg:text-left"
          >
            &ldquo;She still believes someone will come.&rdquo;
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
