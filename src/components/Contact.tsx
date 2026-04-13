"use client";

import { motion } from "framer-motion";
import { data } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="ui-container ui-section">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="ui-card relative overflow-hidden p-7 text-center sm:p-10"
      >
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-orange-500/18 blur-3xl" />
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-purple-500/16 blur-3xl" />
          <div className="absolute -bottom-28 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-500/12 blur-3xl" />
        </div>

        <div className="relative">
          <p className="ui-kicker">CONTACT</p>
          <h2 className="ui-h2 mt-2">Let’s build something great</h2>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`mailto:${data.email}`}
              className="ui-btn ui-btn-primary"
            >
              Email me
            </a>
            <a
              href={data.linkedin}
              target="_blank"
              rel="noreferrer"
              className="ui-btn ui-btn-ghost"
            >
              LinkedIn ↗
            </a>
            <a
              href={data.github}
              target="_blank"
              rel="noreferrer"
              className="ui-btn ui-btn-ghost"
            >
              GitHub ↗
            </a>
          </div>

          <div className="mt-8 grid gap-3 text-left sm:grid-cols-2">
            <div className="rounded-2xl border border-black/5 bg-white/40 p-5 backdrop-blur dark:border-white/10 dark:bg-white/5">
              <p className="text-xs font-semibold tracking-[0.2em] text-black/55 dark:text-white/55">
                EMAIL
              </p>
              <p className="mt-2 text-sm font-semibold text-black dark:text-white">
                {data.email}
              </p>
            </div>
            <div className="rounded-2xl border border-black/5 bg-white/40 p-5 backdrop-blur dark:border-white/10 dark:bg-white/5">
              <p className="text-xs font-semibold tracking-[0.2em] text-black/55 dark:text-white/55">
                LOCATION
              </p>
              <p className="mt-2 text-sm font-semibold text-black dark:text-white">
                {data.location}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

