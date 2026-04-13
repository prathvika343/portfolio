"use client";

import { motion, type Variants } from "framer-motion";
import { data } from "@/lib/data";

const ease = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease, staggerChildren: 0.08 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-24"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-24 h-56 w-56 -translate-x-1/2 rounded-full bg-orange-500/20 blur-3xl" />
        <div className="absolute left-10 top-40 h-44 w-44 rounded-full bg-purple-500/20 blur-3xl" />
        <div className="absolute right-10 top-48 h-44 w-44 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-white/40 blur-3xl dark:bg-white/5" />
      </div>

      <div className="ui-container">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative grid items-center gap-8 py-14 sm:py-20 lg:grid-cols-12 lg:gap-10"
        >
          <div className="lg:col-span-7">
            <motion.p variants={item} className="ui-kicker">
              FRONTEND • NEXT.JS • TYPESCRIPT
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-4 text-balance bg-gradient-to-r from-orange-500 via-purple-500 to-sky-500 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-6xl"
            >
              {data.name}
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-4 text-lg font-semibold text-black/75 dark:text-white/75 sm:text-xl"
            >
              {data.role} • {data.location}
            </motion.p>

            <motion.p variants={item} className="mt-4 ui-p max-w-xl">
              {data.about}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="ui-btn ui-btn-primary"
              >
                View Projects
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                className="ui-btn ui-btn-ghost"
              >
                Let’s talk
              </motion.a>
              <a
                href={data.linkedin}
                target="_blank"
                rel="noreferrer"
                className="ui-btn ui-btn-ghost"
              >
                LinkedIn ↗
              </a>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              variants={item}
              className="ui-card ui-card-hover relative overflow-hidden p-7 sm:p-8"
            >
              <div className="pointer-events-none absolute inset-0 opacity-60">
                <div className="absolute -left-20 -top-24 h-56 w-56 rounded-full bg-orange-500/20 blur-3xl" />
                <div className="absolute -right-20 top-0 h-56 w-56 rounded-full bg-purple-500/18 blur-3xl" />
                <div className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-sky-500/14 blur-3xl" />
              </div>

              <div className="relative">
                <p className="ui-kicker">HIGHLIGHTS</p>
                <p className="mt-3 text-base font-semibold text-black dark:text-white">
                  Product-minded frontend developer focused on speed, polish, and
                  maintainability.
                </p>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div className="rounded-2xl border border-black/5 bg-white/40 p-4 backdrop-blur dark:border-white/10 dark:bg-white/5">
                    <p className="text-lg font-extrabold tracking-tight text-black dark:text-white">
                      2+
                    </p>
                    <p className="mt-1 text-xs font-semibold text-black/60 dark:text-white/60">
                      Years exp.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-black/5 bg-white/40 p-4 backdrop-blur dark:border-white/10 dark:bg-white/5">
                    <p className="text-lg font-extrabold tracking-tight text-black dark:text-white">
                      4
                    </p>
                    <p className="mt-1 text-xs font-semibold text-black/60 dark:text-white/60">
                      Projects
                    </p>
                  </div>
                  <div className="rounded-2xl border border-black/5 bg-white/40 p-4 backdrop-blur dark:border-white/10 dark:bg-white/5">
                    <p className="text-lg font-extrabold tracking-tight text-black dark:text-white">
                      Next.js
                    </p>
                    <p className="mt-1 text-xs font-semibold text-black/60 dark:text-white/60">
                      Core stack
                    </p>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 text-xs font-semibold tracking-[0.35em] text-black/40 dark:text-white/40"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        SCROLL
      </motion.div>
    </section>
  );
}

