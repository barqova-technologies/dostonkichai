"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTheme } from "./ThemeProvider";

const TICKER_ITEMS = [
  "अदरक",
  "इलायची",
  "केसर",
  "कुल्हड़ चाय",
  "मसाला",
  "तुलसी",
  "सौंफ",
  "दूध मलाई",
];

export default function Hero() {
  const reduce = useReducedMotion();
  const { theme } = useTheme();
  const ticker = [...TICKER_ITEMS, ...TICKER_ITEMS];
  const heroSrc = theme === "dark" ? "/hero-dark.png" : "/hero-light.png";

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] w-full items-end overflow-hidden bg-night"
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={heroSrc}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={heroSrc}
            alt={
              theme === "dark"
                ? "Doston Ki Chai tapri glowing under warm bulbs at night"
                : "Doston Ki Chai tapri in soft afternoon light"
            }
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* saffron → nawabi → chai wash */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-saffron/25 via-nawabi/35 to-night/90"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-night/55 via-transparent to-nawabi/30"
      />

      {/* paper grain texture */}
      <div aria-hidden className="paper-grain absolute inset-0 opacity-60 mix-blend-overlay" />

      {/* faint Devanagari watermark */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[6vw] top-[8%] select-none text-[42vw] leading-none text-cream/[0.04] sm:text-[32vw] lg:text-[24vw]"
        style={{ fontFamily: "'Kalam', 'Tiro Devanagari Hindi', cursive", fontWeight: 700 }}
      >
        चाय
      </div>

      <div className="container-editorial relative z-10 pb-24 pt-32 sm:pb-28 sm:pt-36 lg:pb-36 lg:pt-40">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3"
        >
          <span className="h-px w-10 bg-saffron/70" />
          <p className="font-sans text-[11px] sm:text-xs uppercase tracking-[0.34em] text-saffron">
            a tapri · gomti nagar · lucknow
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: reduce ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 text-cream"
          style={{ fontFamily: "'Kalam', 'Tiro Devanagari Hindi', cursive", fontWeight: 700 }}
        >
          <span className="block text-[15vw] leading-[0.95] sm:text-[11vw] md:text-[9vw] lg:text-[8.5vw] xl:text-[8vw] 2xl:text-[7.2rem] 3xl:text-[9rem]">
            दोस्तों की
          </span>
          <span className="relative mt-2 inline-block text-[15vw] leading-[0.95] sm:text-[11vw] md:text-[9vw] lg:text-[8.5vw] xl:text-[8vw] 2xl:text-[7.2rem] 3xl:text-[9rem] italic text-peach">
            चाय
            <svg
              aria-hidden
              viewBox="0 0 220 18"
              preserveAspectRatio="none"
              className="absolute -bottom-3 left-0 h-3 w-full text-saffron"
            >
              <motion.path
                d="M2 12 C 40 4, 90 16, 140 8 S 210 12, 218 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: reduce ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 font-serif text-base italic text-cream/85 sm:text-lg lg:text-xl"
        >
          chai <span className="text-saffron"> • </span> talks{" "}
          <span className="text-saffron"> • </span> vibes
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: reduce ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 text-peach/90"
          style={{ fontFamily: "'Caveat', cursive", fontWeight: 500, fontSize: "1.5rem" }}
        >
          straight from the gullies of Lucknow.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col gap-3 sm:mt-12 sm:flex-row sm:gap-5"
        >
          <a
            href="#menu"
            className="inline-flex items-center justify-center rounded-full bg-saffron px-7 py-3.5 font-sans text-[12px] uppercase tracking-[0.22em] text-night shadow-[0_8px_24px_-12px_rgba(232,159,76,0.7)] transition-all duration-500 hover:bg-cream hover:text-chai"
          >
            Explore Menu
          </a>
          <a
            href="#visit"
            className="inline-flex items-center justify-center rounded-full border border-cream/60 px-7 py-3.5 font-sans text-[12px] uppercase tracking-[0.22em] text-cream transition-all duration-500 hover:border-saffron hover:bg-saffron hover:text-night"
          >
            Visit Us
          </a>
        </motion.div>
      </div>

      {/* spice ticker — bottom marquee */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 z-10 overflow-hidden border-y border-cream/10 bg-night/70 py-3 backdrop-blur-sm"
      >
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap pl-12">
          {ticker.map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-12 font-sans text-[13px] uppercase tracking-[0.32em] text-cream/70"
              style={{ fontFamily: "'Kalam', 'Tiro Devanagari Hindi', cursive", fontWeight: 500, fontSize: "1rem", letterSpacing: "0.18em" }}
            >
              {item}
              <span className="text-saffron">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
