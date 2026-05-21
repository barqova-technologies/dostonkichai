"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "./ThemeProvider";

const links = [
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#ambience", label: "Ambience" },
  { href: "#visit", label: "Visit" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-out ${
        scrolled
          ? "bg-cream/85 backdrop-blur-md border-b border-chai/10"
          : "bg-transparent"
      }`}
    >
      <nav className="container-editorial flex h-16 items-center justify-between sm:h-20">
        <Link
          href="#top"
          className="font-serif text-base sm:text-lg text-chai tracking-tight"
          aria-label="दोस्तों की चाय — home"
        >
          <span
            className="hidden sm:inline text-xl"
            style={{ fontFamily: "'Kalam', cursive", fontWeight: 700 }}
          >
            दोस्तों की चाय
          </span>
          <span
            className="sm:hidden text-xl"
            style={{ fontFamily: "'Kalam', cursive", fontWeight: 700 }}
          >
            दो. की चाय
          </span>
        </Link>

        <ul className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-sans text-[11px] uppercase tracking-[0.24em] text-chai/80 transition-colors duration-300 hover:text-chai"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to day" : "Switch to night"}
            aria-pressed={theme === "dark"}
            className="group relative inline-flex h-9 w-16 items-center rounded-full border border-chai/30 bg-cream/60 px-1 backdrop-blur-sm transition-colors duration-500 hover:border-chai/60"
          >
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full bg-saffron text-night shadow-[0_4px_12px_-4px_rgba(232,159,76,0.6)] transition-transform duration-500 ease-out ${
                theme === "dark" ? "translate-x-7" : "translate-x-0"
              }`}
            >
              {theme === "dark" ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3.5 w-3.5"
                  aria-hidden
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3.5 w-3.5"
                  aria-hidden
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </svg>
              )}
            </span>
          </button>

          <a
            href="#menu"
            className="hidden md:inline-flex font-sans text-[11px] uppercase tracking-[0.24em] text-chai border-b border-chai/40 pb-0.5 transition-colors duration-300 hover:border-chai"
          >
            Order
          </a>
        </div>
      </nav>
    </header>
  );
}
