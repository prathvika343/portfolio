"use client";

import { motion } from "framer-motion";
import { data } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="ui-container ui-section">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="ui-card p-7 sm:p-10"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="ui-kicker">ABOUT</p>
            <h2 className="ui-h2 mt-2">A bit about me</h2>
            <p className="mt-4 ui-p">
              I build fast, responsive interfaces with a focus on clean UI,
              scalable architecture, and delightful micro-interactions.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-black/5 bg-white/35 p-6 backdrop-blur dark:border-white/10 dark:bg-white/5 sm:p-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <p className="text-sm font-semibold text-black dark:text-white">
                  Profile
                </p>
                <p className="ui-kicker">{data.location}</p>
              </div>

              <p className="mt-4 ui-p">{data.about}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion"].map(
                  (t) => (
                    <span
                      key={t}
                      className="rounded-full border border-black/5 bg-white/50 px-3 py-1 text-xs font-semibold text-black/70 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-white/70"
                    >
                      {t}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

