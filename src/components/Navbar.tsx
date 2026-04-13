"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import DarkModeToggle from "./DarkModeToggle";

const items = ["about", "skills", "projects", "experience", ] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-black/5 bg-white/40 backdrop-blur-xl dark:border-white/10 dark:bg-black/30">
      <div className="ui-container flex items-center justify-between py-3">
        <a
          href="#top"
          className="bg-gradient-to-r from-orange-500 via-purple-500 to-sky-500 bg-clip-text text-sm font-extrabold tracking-tight text-transparent sm:text-base"
        >
          Prathvika
        </a>

        <div className="flex items-center gap-3">
          <div className="group hidden items-center gap-4 sm:flex">
            {items.map((item) => (
              <motion.a
                key={item}
                href={`#${item}`}
                whileHover={{ y: -1 }}
                className="group text-sm font-semibold capitalize text-black/70 transition-all duration-300 hover:text-black dark:text-white/70 dark:hover:text-white"
              >
                <span className="relative">
                  {item}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-orange-500 to-purple-500 transition-all duration-300 group-hover:w-full" />
                </span>
              </motion.a>
            ))}
          </div>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="ui-btn ui-btn-primary hidden sm:inline-flex"
          >
            Contact
          </motion.a>

          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white/40 text-sm font-semibold text-black shadow-sm backdrop-blur transition-colors hover:bg-white/60 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 sm:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "✕" : "≡"}
          </button>

          <DarkModeToggle />
        </div>
      </div>

      {open ? (
        <div className="border-t border-black/5 bg-white/50 backdrop-blur-xl dark:border-white/10 dark:bg-black/40 sm:hidden">
          <div className="ui-container py-4">
            <div className="grid gap-2">
              {items.map((item) => (
                <a
                  key={item}
                  href={`#${item}`}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl border border-black/5 bg-white/40 px-4 py-3 text-sm font-semibold capitalize text-black/80 shadow-sm backdrop-blur transition-colors hover:bg-white/70 dark:border-white/10 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10"
                >
                  {item}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="ui-btn ui-btn-primary w-full"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </nav>
  );
}

