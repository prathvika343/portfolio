import { data } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-black/5 py-10 dark:border-white/10">
      <div className="ui-container flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <p className="text-sm text-black/60 dark:text-white/60">
          © {new Date().getFullYear()} {data.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-4 text-sm font-medium">
          <a
            href={data.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-black/70 transition-colors hover:text-orange-500 dark:text-white/70 dark:hover:text-orange-400"
          >
            LinkedIn
          </a>
          <a
            href={data.github}
            target="_blank"
            rel="noreferrer"
            className="text-black/70 transition-colors hover:text-orange-500 dark:text-white/70 dark:hover:text-orange-400"
          >
            GitHub
          </a>
          <a
            href={`mailto:${data.email}`}
            className="text-black/70 transition-colors hover:text-orange-500 dark:text-white/70 dark:hover:text-orange-400"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}

