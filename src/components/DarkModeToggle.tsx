"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

export default function DarkModeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const currentTheme = theme === "system" ? resolvedTheme : theme;
  const isDark = currentTheme === "dark";

  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Toggle dark mode"
        className="h-9 w-9 rounded-full border border-black/10 dark:border-white/15"
      />
    );
  }

  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="h-9 w-9 rounded-full border border-black/10 bg-white text-black transition-colors hover:bg-black/5 dark:border-white/15 dark:bg-black dark:text-white dark:hover:bg-white/10"
      title={isDark ? "Switch to light" : "Switch to dark"}
    >
      {isDark ? "☀️" : "🌙"}
    </button>
  );
}

