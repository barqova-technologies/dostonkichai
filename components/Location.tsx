import FadeIn from "./FadeIn";

export default function Location() {
  return (
    <section
      id="visit"
      className="relative overflow-hidden bg-beige/60 py-24 sm:py-32 lg:py-40"
    >
      {/* faint chikankari-style backdrop */}
      <ChikankariBackdrop />

      <div className="container-editorial relative">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">— visit · lucknow</p>
          <h2 className="heading-display mt-5 text-3xl sm:text-4xl md:text-5xl">
            come by for{" "}
            <span
              className="italic text-nawabi"
              style={{ fontFamily: "'Kalam', cursive", fontWeight: 700 }}
            >
              चाय
            </span>
            .
          </h2>
          <p className="mx-auto mt-6 max-w-md font-sans text-[15px] leading-[1.85] text-ink/65">
            Gate 1, beside Janeshwar Mishra Park — the kettle whistles
            from sunrise to a slow Gomti Nagar midnight.
          </p>
        </FadeIn>

        <FadeIn className="mt-16 sm:mt-20" delay={0.1}>
          <PostcardMap />
        </FadeIn>

        <FadeIn
          className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3"
          delay={0.15}
        >
          <Info label="address">
            Gate 1, Janeshwar Mishra Park,
            <br /> Sector 1, Gomti Nagar,
            <br /> Lucknow — 226010
          </Info>
          <Info label="hours">
            every day
            <br /> 6 am — 11 pm
          </Info>
          <Info label="reach">
            +91 96515 08747
            <br /> hello@dostonkichai.com
          </Info>
        </FadeIn>
      </div>
    </section>
  );
}

function PostcardMap() {
  return (
    <div className="relative mx-auto max-w-5xl">
      {/* washi tape — top left */}
      <span
        aria-hidden
        className="absolute -top-4 left-6 z-20 h-7 w-28 rotate-[-6deg] bg-saffron/60 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.2)]"
      />
      {/* washi tape — top right */}
      <span
        aria-hidden
        className="absolute -top-3 right-10 z-20 h-7 w-24 rotate-[5deg] bg-rose/60 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.2)]"
      />

      {/* postcard frame */}
      <div className="relative rounded-sm bg-cream p-3 shadow-[0_40px_80px_-50px_rgba(62,42,24,0.55)] sm:p-5 paper-grain">
        {/* nawabi inner border */}
        <div className="relative rounded-sm border-2 border-double border-nawabi/40 p-2 sm:p-3">
          {/* corner ornaments */}
          <CornerMark className="absolute -top-1 -left-1" />
          <CornerMark className="absolute -top-1 -right-1 rotate-90" />
          <CornerMark className="absolute -bottom-1 -left-1 -rotate-90" />
          <CornerMark className="absolute -bottom-1 -right-1 rotate-180" />

          {/* postage stamp — Bara Imambara mark */}
          <div className="absolute right-4 top-4 z-10 hidden sm:block">
            <StampMark />
          </div>

          {/* map */}
          <div className="relative overflow-hidden rounded-sm">
            <div className="relative aspect-[16/10] w-full sm:aspect-[16/9] lg:aspect-[21/9]">
              <iframe
                title="Doston Ki Chai — Janeshwar Mishra Park, Lucknow"
                src="https://www.google.com/maps?q=Doston+Ki+Chai+Janeshwar+Mishra+Park+Lucknow&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full"
                style={{
                  filter:
                    "sepia(0.35) saturate(0.85) hue-rotate(-8deg) contrast(0.95) brightness(0.98)",
                }}
                allowFullScreen
              />

              {/* warm vignette */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-chai/15 via-transparent to-saffron/10"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-chai/10"
              />

              {/* drop pin label */}
              <div className="pointer-events-none absolute left-6 bottom-6 z-10 max-w-[78%] sm:left-8 sm:bottom-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-cream/95 px-3.5 py-1.5 shadow-[0_8px_24px_-12px_rgba(62,42,24,0.6)] backdrop-blur-sm">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-nawabi/70 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-nawabi" />
                  </span>
                  <span
                    className="text-chai text-base sm:text-lg"
                    style={{
                      fontFamily: "'Kalam', cursive",
                      fontWeight: 700,
                    }}
                  >
                    दोस्तों की चाय
                  </span>
                  <span className="hidden sm:inline font-sans text-[10px] uppercase tracking-[0.24em] text-bark/70">
                    · Gate 1
                  </span>
                </div>
              </div>

              {/* compass rose */}
              <div className="pointer-events-none absolute right-5 bottom-5 z-10 hidden sm:block">
                <Compass />
              </div>
            </div>
          </div>

          {/* postcard caption */}
          <div className="mt-4 flex items-center justify-between gap-4 px-2 pb-1 text-[11px] uppercase tracking-[0.28em] text-bark/70 sm:px-3">
            <span className="font-sans">Greetings from Lucknow</span>
            <span
              className="text-base normal-case tracking-normal text-nawabi"
              style={{ fontFamily: "'Caveat', cursive", fontWeight: 600 }}
            >
              wish you were here, dost.
            </span>
            <span className="hidden font-sans sm:inline">
              26.8467° N · 81.0036° E
            </span>
          </div>
        </div>
      </div>

      {/* nearby landmark trail */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[11px] uppercase tracking-[0.28em] text-bark/70">
        <LandmarkPill label="Bara Imambara · 9km" />
        <Dot />
        <LandmarkPill label="Hazratganj · 6km" />
        <Dot />
        <LandmarkPill label="Gomti Riverfront · 2km" />
        <Dot />
        <LandmarkPill label="Lucknow Jn · 11km" />
      </div>
    </div>
  );
}

function Info({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="text-center sm:text-left">
      <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-bark/70">
        {label}
      </p>
      <p className="mt-3 font-serif text-lg leading-relaxed text-chai">
        {children}
      </p>
    </div>
  );
}

function CornerMark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={`h-5 w-5 text-nawabi/70 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <path d="M2 12 Q2 2 12 2" />
      <path d="M6 12 Q6 6 12 6" />
      <circle cx="3" cy="3" r="1" fill="currentColor" />
    </svg>
  );
}

function StampMark() {
  return (
    <div className="relative">
      <div className="rotate-[6deg] rounded-sm border-2 border-dashed border-nawabi/50 bg-cream/80 px-2.5 py-1.5 shadow-sm">
        <p className="font-sans text-[8px] uppercase tracking-[0.28em] text-nawabi/80">
          posted from
        </p>
        <p
          className="text-center text-base leading-tight text-nawabi"
          style={{ fontFamily: "'Kalam', cursive", fontWeight: 700 }}
        >
          लखनऊ
        </p>
        <p className="text-center font-serif text-[9px] italic text-bark/70">
          Lucknow · est. नवाबी
        </p>
      </div>
    </div>
  );
}

function Compass() {
  return (
    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cream/90 shadow-[0_6px_14px_-6px_rgba(62,42,24,0.45)] ring-1 ring-chai/15 backdrop-blur-sm">
      <svg viewBox="0 0 40 40" className="h-10 w-10 text-chai">
        <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="0.6" />
        <circle cx="20" cy="20" r="14" fill="none" stroke="currentColor" strokeWidth="0.4" strokeDasharray="1 2" />
        <polygon points="20,5 23,20 20,17 17,20" fill="#A8533B" />
        <polygon points="20,35 17,20 20,23 23,20" fill="currentColor" opacity="0.6" />
        <text x="20" y="11" textAnchor="middle" fontSize="5" fill="currentColor" fontFamily="serif">N</text>
      </svg>
    </div>
  );
}

function LandmarkPill({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 font-sans">
      <span className="h-1.5 w-1.5 rounded-full bg-nawabi/70" />
      {label}
    </span>
  );
}

function Dot() {
  return <span aria-hidden className="text-bark/40">·</span>;
}

function ChikankariBackdrop() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="chikan" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#6B4A2B" strokeWidth="0.7">
            <circle cx="60" cy="60" r="22" />
            <circle cx="60" cy="60" r="10" />
            <path d="M60 24 Q70 44 60 60 Q50 44 60 24 Z" />
            <path d="M60 96 Q70 76 60 60 Q50 76 60 96 Z" />
            <path d="M24 60 Q44 70 60 60 Q44 50 24 60 Z" />
            <path d="M96 60 Q76 70 60 60 Q76 50 96 60 Z" />
            <circle cx="0" cy="0" r="3" />
            <circle cx="120" cy="0" r="3" />
            <circle cx="0" cy="120" r="3" />
            <circle cx="120" cy="120" r="3" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#chikan)" />
    </svg>
  );
}
