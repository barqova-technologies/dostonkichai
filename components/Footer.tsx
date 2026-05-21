export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-night text-cream">
      <div className="container-editorial py-16 sm:py-20">
        <div className="flex flex-col items-center gap-10 text-center sm:flex-row sm:justify-between sm:gap-6 sm:text-left">
          <div>
            <p
              className="text-3xl sm:text-4xl text-peach"
              style={{ fontFamily: "'Kalam', cursive", fontWeight: 700 }}
            >
              दोस्तों की चाय
            </p>
            <p className="mt-1 font-serif italic text-cream/60 text-sm">
              from Lucknow, with chai.
            </p>
            <a
              href="https://dostonkichai.com"
              className="mt-2 inline-block font-sans text-[12px] uppercase tracking-[0.28em] text-cream/70 hover:text-peach transition-colors"
            >
              dostonkichai.com
            </a>
          </div>

          <nav aria-label="footer">
            <ul className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
              {[
                { href: "#about", label: "about" },
                { href: "#menu", label: "menu" },
                { href: "#ambience", label: "ambience" },
                { href: "#visit", label: "visit" },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="font-sans text-[11px] uppercase tracking-[0.28em] text-cream/70 transition-colors hover:text-peach"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <p className="font-sans text-[12px] uppercase tracking-[0.28em] text-cream/70">
            crafted by{" "}
            <a
              href="https://barqova.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-serif italic text-peach normal-case tracking-normal text-base hover:underline"
            >
              Barqova
            </a>
          </p>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream/15 pt-8 text-center sm:flex-row sm:text-left">
          <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-cream/50">
            © {year} दोस्तों की चाय. all sips reserved.
          </p>
          <p className="font-serif italic text-cream/60">
            chai • talks • vibes
          </p>
        </div>
      </div>
    </footer>
  );
}
