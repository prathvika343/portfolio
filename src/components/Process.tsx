"use client";

import * as React from "react";
import { motion, type Variants, useInView } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";

const wrap: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const col: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function useCountUp(target: number, enabled: boolean, durationMs = 900) {
  const [value, setValue] = React.useState(0);

  React.useEffect(() => {
    if (!enabled) return;

    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const next = Math.round(target * t);
      setValue(next);
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [durationMs, enabled, target]);

  return value;
}

function Step({
  index,
  title,
  description,
}: {
  index: number;
  title: string;
  description: string;
}) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const count = useCountUp(index, inView);
  const label = String(count).padStart(2, "0");

  return (
    <motion.div
      ref={ref}
      variants={col}
      className="flex min-h-[320px] flex-col justify-between px-8 py-10"
    >
      <div className="overflow-hidden">
        <div
          className="ml-[-8px] text-[120px] font-bold leading-none text-[color:var(--accent)] md:text-[160px]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {label}
        </div>
      </div>

      <div className="mt-20">
        <h3 className="text-xl font-bold text-[color:var(--text-primary)]">
          {title}
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-6 text-[color:var(--text-muted)]">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Process() {
  return (
    <SectionWrapper id="process" className="w-full py-28 px-6">
      <div className="mx-auto w-full max-w-6xl">
        <div>
          <div className="md:col-span-4">
            <p className="ui-kicker">PROCESS</p>
            <h2 className="ui-h2 mt-2">My Development Work Process</h2>
          </div>
        </div>

        <div className="my-10 flex items-center gap-3">
          <span
            className="text-sm"
            style={{ fontFamily: "var(--font-mono)", color: "var(--accent)" }}
          >
            {"</"}
          </span>
          <div className="h-px flex-1 bg-[color:var(--border)]" />
          <span
            className="text-sm"
            style={{ fontFamily: "var(--font-mono)", color: "var(--accent)" }}
          >
            {">"}
          </span>
        </div>

        <motion.div
          variants={wrap}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-1 divide-y divide-[color:var(--border)] md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          <Step
            index={1}
            title="Plan & Architect"
            description="Before writing a single line of code, I break down requirements, map component architecture, and define the data flow — so every build decision is intentional."
          />
          <Step
            index={2}
            title="Design & Build"
            description="I translate designs into pixel-perfect, accessible React components using Next.js, Tailwind CSS, and TypeScript — with clean, reusable, scalable code."
          />
          <Step
            index={3}
            title="Optimise & Ship"
            description="I fine-tune performance with SSR, lazy loading, and bundle optimisation, then ship through CI/CD pipelines — ensuring fast, stable, production-ready releases."
          />
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

