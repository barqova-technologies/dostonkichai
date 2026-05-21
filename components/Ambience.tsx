import Image from "next/image";
import FadeIn from "./FadeIn";

const shots = [
  {
    src: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=1400&q=80",
    alt: "Chai being poured into a small glass tumbler",
    span: "lg:col-span-7 lg:row-span-2 aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80",
    alt: "Soft bun makkhan with melted butter",
    span: "lg:col-span-5 aspect-[5/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1200&q=80",
    alt: "Quiet corner seating with warm light",
    span: "lg:col-span-5 aspect-[5/4]",
  },
];

export default function Ambience() {
  return (
    <section id="ambience" className="bg-cream py-24 sm:py-32 lg:py-40">
      <div className="container-editorial">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <FadeIn className="lg:col-span-5">
            <p className="eyebrow">— ambience</p>
            <h2 className="heading-display mt-5 text-3xl sm:text-4xl md:text-5xl lg:text-[2.75rem]">
              not just chai.
              <br />
              <span className="italic text-bark">a pause in the day.</span>
            </h2>
          </FadeIn>

          <FadeIn className="lg:col-span-6 lg:col-start-7" delay={0.1}>
            <p className="max-w-md font-sans text-[15px] leading-[1.85] text-ink/65">
              Low lights, slow music, steam catching the last bit of sun
              through a window. A small place that feels like a longer
              breath.
            </p>
          </FadeIn>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:gap-7 lg:mt-20 lg:grid-cols-12 lg:auto-rows-[minmax(0,1fr)]">
          {shots.map((s, i) => (
            <FadeIn
              key={s.src}
              delay={i * 0.08}
              className={`relative w-full overflow-hidden rounded-sm bg-beige ${s.span}`}
            >
              <div className="relative h-full w-full">
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[1400ms] ease-out hover:scale-[1.03]"
                />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
