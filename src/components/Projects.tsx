"use client";

import { motion, type Variants } from "framer-motion";
import { data } from "@/lib/data";

const ease = [0.16, 1, 0.3, 1] as const;

const wrap: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
};

const projectImages: Record<string, string> = {
  "Discovery Village": "/images/discovery-banner.png",
  "Newbert.ai": "/images/newbert-dashboard.png",
  "Booknow.health Admin": "/images/booknow-dashboard.png",
  "Bhima Gold E-commerce": "/images/bhima-banner.png",
};

const projectMeta: Record<
  string,
  { accent: string; domain: string; subtitle: string }
> = {
  "Discovery Village": {
    accent: "#22C55E",
    domain: "discoveryvillage.in",
    subtitle: "Resort booking platform",
  },
  "Newbert.ai": {
    accent: "#8B5CF6",
    domain: "newbert.ai",
    subtitle: "AI-powered learning platform",
  },
  "Booknow.health Admin": {
    accent: "#FB7185",
    domain: "booknow.health",
    subtitle: "Healthcare admin dashboard",
  },
  "Bhima Gold E-commerce": {
    accent: "#F59E0B",
    domain: "bhimagold.com",
    subtitle: "Jewelry e-commerce site",
  },
};

function BrowserBar({ domain }: { domain: string }) {
  return (
    <div className="flex h-9 items-center justify-center bg-[#1e1e1e] px-4 transition-colors duration-300 group-hover:bg-[#2a2a2a]">
      <div className="absolute left-4 flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
      </div>
      <div className="rounded-full bg-white/10 px-3 py-0.5 text-xs font-semibold text-white/50">
        {domain}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="ui-container ui-section">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="ui-kicker">WORK</p>
          <h2 className="ui-h2 mt-2">Featured projects</h2>
          <p className="mt-3 ui-p max-w-2xl">
            A selection of production-grade work focused on performance, UX, and
            clean architecture.
          </p>
        </div>

        <a href="#contact" className="ui-btn ui-btn-ghost w-fit">
          Collaborate
        </a>
      </div>

      <motion.div
        variants={wrap}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="mt-10 grid gap-6 md:grid-cols-2"
      >
        {data.projects.map((project, i) => {
          const hasLive = "live" in project && typeof project.live === "string";
          const liveHref = hasLive ? (project.live as string) : undefined;
          const meta = projectMeta[project.title] ?? {
            accent: "var(--accent)",
            domain: "example.com",
            subtitle: "Project",
          };
          const imgSrc = projectImages[project.title];

          return (
            <motion.article
              variants={card}
              key={`${project.title}-${i}`}
              whileHover={{ y: -8 }}
              className="group relative h-full overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[var(--bg-card)] shadow-xl backdrop-blur-xl"
              style={{ ["--accent" as never]: meta.accent } as never}
            >
              {/* hover glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-20 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(60% 60% at 50% 30%, color-mix(in oklab, var(--accent) 40%, transparent), transparent 72%)",
                }}
              />

              <div className="relative flex h-full flex-col">
                {/* top: browser chrome + screenshot */}
                <div className="relative overflow-hidden">
                  <BrowserBar domain={meta.domain} />
                  {imgSrc ? (
                    <img
                      src={imgSrc}
                      alt={`${project.title} screenshot`}
                      className="h-[220px] w-full object-cover object-top transition-transform duration-[400ms] ease-out group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-[220px] w-full items-center justify-center bg-black/5 text-xs font-semibold text-[color:var(--text-muted)] dark:bg-white/5">
                      Add screenshot at {`public${imgSrc ?? "/images/<file>.png"}`}
                    </div>
                  )}
                </div>

                {/* bottom: info */}
                <div className="relative flex flex-1 flex-col gap-4 p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold text-[color:var(--text-primary)]">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm italic text-[color:var(--text-muted)]">
                        {meta.subtitle}
                      </p>
                      <p className="mt-2 line-clamp-2 text-sm text-[color:var(--text-muted)]">
                        {project.desc}
                      </p>
                    </div>

                    {hasLive ? (
                      <a
                        aria-label={`Open ${project.title} live site`}
                        href={liveHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[color:var(--border)] bg-white/55 text-sm font-semibold text-[color:var(--text-primary)] shadow-sm backdrop-blur transition-all duration-300 hover:scale-[1.03] hover:bg-white/75 dark:bg-white/6 dark:hover:bg-white/10"
                      >
                        ↗
                      </a>
                    ) : null}
                  </div>

                  <div className="mt-auto flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[color:var(--border)] bg-white/40 px-3 py-1 text-xs font-semibold text-[color:var(--text-muted)] backdrop-blur dark:bg-white/5"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
}

