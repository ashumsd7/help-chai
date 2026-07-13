"use client";

import { motion } from "framer-motion";
import { expenses, totalExpenses } from "@/lib/images";

function formatINR(n: number) {
  return `₹${n.toLocaleString("en-IN")}`;
}

export function Expenses() {
  return (
    <section className="relative overflow-hidden bg-bg">
      <div className="absolute -right-20 top-10 h-64 w-64 rounded-full bg-leaf/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-moss">
            Expense update
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-moss-deep sm:text-4xl">
            Where your support goes
          </h2>
          <p className="mt-3 max-w-xl text-ink-soft">
            Transparent costs so far — more will be needed for her Lucknow stay
            and ongoing care.
          </p>
        </motion.div>

        <div className="mt-10 max-w-xl space-y-3">
          {expenses.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex items-center justify-between gap-4 border-b border-sand/80 py-4"
            >
              <span className="text-sm text-ink-soft sm:text-base">
                {item.label}
              </span>
              <span className="shrink-0 font-semibold tabular-nums text-ink">
                {formatINR(item.amount)}
              </span>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="flex items-center justify-between gap-4 pt-4"
          >
            <span className="font-display text-xl font-semibold text-moss-deep">
              Total expenses
            </span>
            <span className="font-display text-2xl font-semibold tabular-nums text-blush">
              {formatINR(totalExpenses)}
            </span>
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 max-w-2xl text-sm leading-relaxed text-ink-soft"
        >
          Your support is helping Chai receive the care she desperately needs.
          Every donation, no matter how small, brings her one step closer to
          recovery.
        </motion.p>
      </div>
    </section>
  );
}
