"use client";

import { motion } from "framer-motion";
import { qrCode } from "@/lib/images";

export function DonateSection() {
  return (
    <section
      id="donate"
      className="relative overflow-hidden bg-moss-deep text-cream"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(111,155,122,0.35)_0%,transparent_55%)]" />
      <div className="grain absolute inset-0 opacity-[0.06]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-leaf">
            UPI · Scan &amp; pay
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-5xl">
            Help her heal today
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-cream/80 sm:text-lg">
            Scan the QR code with any UPI app — PhonePe, Google Pay, Paytm, or
            your bank app — and donate directly. Even a small amount matters.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-cream/75">
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blush-soft" />
              Supports 24×7 nursing &amp; observation in Lucknow
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blush-soft" />
              Covers transport, treatment &amp; plaster care
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blush-soft" />
              Gives a mother of two a chance to come home
            </li>
          </ul>
          <p className="mt-8 text-sm italic text-cream/60">
            Please donate if you can — and share this page so others can help
            Chai heal. Thank you for standing by her.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex justify-center lg:justify-end"
        >
          <div className="w-full max-w-sm border border-cream/15 bg-cream p-6 text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)] sm:p-8">
            <p className="text-center text-xs font-medium uppercase tracking-[0.22em] text-moss">
              Scan to donate
            </p>
            <div className="relative mx-auto mt-5 aspect-square w-full max-w-[260px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={qrCode}
                alt="UPI QR code to donate for Chai"
                className="absolute inset-0 h-full w-full object-contain"
              />
            </div>
            <p className="mt-5 text-center font-display text-xl font-semibold text-moss-deep">
              For Chai&apos;s recovery
            </p>
            <p className="mt-2 text-center text-sm text-ink-soft">
              Open your UPI app → Scan → Pay any amount
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
