"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { MoonIcon, PlaceholderIcon, SunIcon } from "./icons";

export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <a
      className="text-current p-2 cursor-pointer"
      tabIndex={0}
      role="button"
      aria-label="Toggle theme"
      onClick={toggleTheme}
      onKeyDown={(event) => {
        if (event.key === "Enter") toggleTheme();
      }}
    >
      {!mounted ? (
        <PlaceholderIcon />
      ) : theme === "dark" ? (
        <MoonIcon />
      ) : (
        <SunIcon />
      )}
    </a>
  );
}
