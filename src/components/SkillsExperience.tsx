"use client";

import * as React from "react";
import { motion, type Variants, useInView } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import { data } from "@/lib/data";

const ease = [0.16, 1, 0.3, 1] as const;

const wrap: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

const slideLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.65, ease } },
};

function joinInline(items: readonly string[]) {
  return items.join("  ");
}

function useCountUpInt(target: number, enabled: boolean, durationMs = 1200) {
  const [value, setValue] = React.useState(0);

  React.useEffect(() => {
    if (!enabled) return;

    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      setValue(Math.round(target * t));
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [durationMs, enabled, target]);

  return value;
}

function Stat({
  target,
  suffix,
  label,
}: {
  target: number;
  suffix?: string;
  label: string;
}) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const value = useCountUpInt(target, inView);

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      className="px-8 py-6"
      aria-label={`${target}${suffix ?? ""} ${label}`}
    >
      <div
        className="text-7xl font-bold leading-none md:text-8xl"
        style={{
          fontFamily: "var(--font-display)",
          color: "var(--text-primary)",
        }}
      >
        {value}
        {suffix ?? ""}
      </div>
      <div
        className="mt-2 text-sm tracking-wide uppercase"
        style={{ fontFamily: "var(--font-mono)", color: "var(--accent)" }}
      >
        {label}
      </div>
      <div className="mt-4 h-px w-full bg-[color:var(--border)]" />
    </motion.div>
  );
}

export default function SkillsExperience() {
  const skills = data.skills;

  const categories: Array<{ name: string; items: readonly string[] }> = [
    { name: "Frontend", items: skills.frontend },
    { name: "Styling", items: skills.styling },
    { name: "State & API", items: skills.backend },
    { name: "Tooling", items: skills.tools },
    {
      name: "Methodologies",
      items: ["Atomic Design", "Accessibility", "Performance", "Agile"],
    },
  ];

  return (
    <SectionWrapper id="skills" className="w-full bg-[var(--bg-primary)] py-28 px-6">
      <motion.div
        variants={wrap}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto w-full max-w-6xl"
      >
        <div className="grid items-start gap-16 md:grid-cols-2">
          <motion.div variants={fadeUp}>
            <p className="ui-kicker mb-6 text-sm">SKILLS</p>

            <div className="flex flex-col gap-6">
              {categories.map((c) => (
                <div key={c.name} className="border-b border-[color:var(--border)] pb-6">
                  <div className="flex items-center justify-between gap-6">
                    <p className="text-base font-semibold text-[color:var(--text-primary)]">
                      {c.name}
                    </p>
                    <span
                      className="text-sm"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: "var(--accent)",
                      }}
                    >
                      {"</>"}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-[color:var(--text-muted)]">
                    {/* {joinInline(c.items)} */}
                    {c.items.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={slideLeft} className="relative">
            {/* <p
              className="mt-[2px] text-xs tracking-widest uppercase"
              style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}
            >
              CAREER
            </p> */}
            <p className="ui-kicker mb-6 text-sm">CAREER</p>

            <h2
              className="mt-2 text-4xl font-semibold"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--text-primary)",
              }}
            >
              Experience
            </h2>
            <p className="mt-3 mb-8 max-w-xl text-sm text-[color:var(--text-muted)]">
              Recent professional work focused on production UI, maintainable
              components, and performance.
            </p>

            <div className="relative">
              <div className="absolute left-4 top-0 h-full w-px bg-[color:var(--border)]" />
              <div className="absolute left-4 top-2 h-3 w-3 -translate-x-1/2 rounded-full bg-[var(--accent)] shadow-[0_0_0_6px_color-mix(in_oklab,var(--accent)_22%,transparent)]" />

              <div className="relative pl-12">
                <div className="rounded-2xl border border-[color:var(--border)] bg-[var(--bg-card)] p-6 md:p-[28px]">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                    <p className="text-lg font-semibold text-[color:var(--text-primary)]">
                      Codewave
                    </p>
                    <p
                      className="text-sm"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: "var(--text-muted)",
                      }}
                    >
                      2024 — Present
                    </p>
                  </div>
                  <p className="mt-1 text-sm italic text-[color:var(--text-muted)]">
                    Frontend Developer
                  </p>

                  <div className="mt-5 space-y-2 text-sm leading-relaxed text-[color:var(--text-secondary)]">
                    <p>
                      • Built responsive Next.js interfaces with TypeScript and
                      Tailwind CSS.
                    </p>
                    <p>
                      • Developed reusable component libraries following Atomic
                      Design principles.
                    </p>
                    <p>
                      • Integrated REST APIs and Strapi CMS across multiple client
                      projects.
                    </p>
                    <p>
                      • Collaborated with design and backend teams in Agile sprints
                      to ship production features.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <a
                href="/resume.pdf"
                className="inline-flex w-fit items-center gap-2 px-6 py-2 font-medium text-white transition-transform duration-300 hover:scale-[1.02]"
                style={{ background: "var(--accent)" }}
              >
                Download Resume
              </a>
            </div>
          </motion.div>
        </div>

        <div className="mt-20">
          <div className="grid grid-cols-1 divide-y divide-[color:var(--border)] md:grid-cols-3 md:divide-x md:divide-y-0">
            <Stat target={2} suffix="+" label="Years of Experience" />
            <Stat target={4} suffix="+" label="Projects Delivered" />
            <Stat target={15} suffix="+" label="Technologies Used" />
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}

