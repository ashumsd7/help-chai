"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { sickImages, xrayImages } from "@/lib/images";

const timeline = [
  {
    title: "The accident",
    body: "A tractor driver struck her. Chai — only 1.5 years old, and a mother of two 4-month-old puppies — was left with serious injuries and fractures.",
  },
  {
    title: "Eight hours of crying",
    body: "She cried for 8 hours. Nobody came to help. Even after calling 1962, help was delayed. After follow-ups, some medicine was provided — but it had no effect.",
  },
  {
    title: "X-rays & the truth",
    body: "Days later we took her for X-rays. The reports confirmed multiple fractures. She needed real treatment — not temporary relief.",
  },
  {
    title: "Kumarganj treatment",
    body: "We took her to Kumarganj for treatment. She now has a plaster and needs 24×7 observation and nursing care while she recovers.",
  },
  {
    title: "No shelter in Ayodhya",
    body: "There are kind people who stepped in to help and still continue to do so. But there is NO shelter in Ayodhya run by the government that provides the critical care she needs. She cannot stay without continuous monitoring.",
  },
  {
    title: "Moving to Lucknow",
    body: "We are sending her to a shelter-kind hospital / foster facility in Lucknow so she can heal under proper care. Your donations make this possible.",
  },
];

export default function StoryPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-sand/60">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_0%,#e8dcc8_0%,transparent_45%),linear-gradient(180deg,#f7f3ec,#ebe4d6)]" />
        <div className="grain absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="max-w-2xl"
          >
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-moss">
              Her story
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-moss-deep sm:text-6xl">
              Chai never asked for this pain
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              She is 1.5 years old. She has two babies, just 4 months old. One
              careless moment on the road left her broken — and fighting for her
              life.
            </p>
            <Link
              href="/#donate"
              className="mt-8 inline-flex rounded-full bg-blush px-7 py-3.5 text-sm font-semibold text-cream transition hover:bg-[#b55d4d]"
            >
              Donate for Chai
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="relative space-y-0 border-l border-sand pl-8 sm:pl-10">
            {timeline.map((item, i) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: 0.05, duration: 0.55 }}
                className="relative pb-12 last:pb-0"
              >
                <span className="absolute -left-[2.15rem] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-moss bg-cream sm:-left-[2.65rem]" />
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-blush">
                  Step {i + 1}
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-moss-deep">
                  {item.title}
                </h2>
                <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
                  {item.body}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-moss">
              After the injury
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-moss-deep">
              What she has been through
            </h2>
          </motion.div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sickImages.map((img, i) => (
              <motion.div
                key={img.src}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative aspect-[3/4] overflow-hidden border border-sand"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-sand/60 bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-moss">
              Medical evidence
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-moss-deep">
              X-ray reports
            </h2>
            <p className="mt-3 max-w-xl text-ink-soft">
              These scans confirmed the fractures that made plaster and
              continuous observation necessary.
            </p>
          </motion.div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {xrayImages.map((img, i) => (
              <motion.div
                key={img.src}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative aspect-[4/3] overflow-hidden border border-sand bg-bg-deep"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-contain p-2"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-moss-deep text-cream">
        <div className="mx-auto max-w-6xl px-5 py-16 text-center sm:px-8 sm:py-20">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Please help her come home to her babies
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-cream/75">
            Donate what you can. Share her story. Keep Chai in your prayers.
          </p>
          <Link
            href="/#donate"
            className="mt-8 inline-flex rounded-full bg-cream px-8 py-3.5 text-sm font-semibold text-moss-deep transition hover:bg-bg"
          >
            Scan QR &amp; Donate
          </Link>
        </div>
      </section>
    </>
  );
}
