import Image from "next/image";
import FadeIn from "./FadeIn";

type Item = {
  name: string;
  hindi: string;
  note: string;
  price: string;
  img: string;
};

const items: Item[] = [
  {
    name: "Chai",
    hindi: "चाय",
    note: "ginger, cardamom, slow boil",
    price: "₹40",
    img: "https://images.unsplash.com/photo-1567922045116-2a00fae2ed03?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Bun Maska",
    hindi: "बन मस्का",
    note: "soft bun, salted butter, hot griddle",
    price: "₹60",
    img: "https://images.unsplash.com/photo-1620921568790-c1cf8984624c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Cheese Maggie",
    hindi: "चीज़ मैगी",
    note: "molten cheese, masala broth",
    price: "₹90",
    img: "https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Veg Maggie",
    hindi: "वेज मैगी",
    note: "garden veg, slow-simmered",
    price: "₹70",
    img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Egg Maggie",
    hindi: "एग मैगी",
    note: "soft egg, black pepper",
    price: "₹85",
    img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Momos",
    hindi: "मोमोज़",
    note: "steamed, smoky red chutney",
    price: "₹80",
    img: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function Menu() {
  return (
    <section id="menu" className="bg-beige/60 py-24 sm:py-32 lg:py-40">
      <div className="container-editorial">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">— the menu</p>
          <h2 className="heading-display mt-5 text-3xl sm:text-4xl md:text-5xl">
            small things,
            <span className="italic text-bark"> brewed slowly.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-md font-sans text-[15px] leading-[1.85] text-ink/65">
            A short list, on purpose. Each one made the way we&apos;d serve a
            friend who just walked in.
          </p>
        </FadeIn>

        <div className="mt-16 sm:mt-20 lg:mt-24">
          <ul className="grid grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-16 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-20">
            {items.map((it, i) => (
              <FadeIn as="li" key={it.name} delay={i * 0.05}>
                <article className="group flex flex-col">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-cream">
                    <Image
                      src={it.img}
                      alt={`${it.name} — ${it.note}`}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="mt-6 flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-xl sm:text-2xl text-chai">
                      {it.name}
                      <span
                        className="ml-3 text-base text-bark/70"
                        style={{ fontFamily: "'Tiro Devanagari Hindi', serif" }}
                      >
                        {it.hindi}
                      </span>
                    </h3>
                    <span className="font-sans text-sm text-chai/80 tabular-nums">
                      {it.price}
                    </span>
                  </div>
                  <p className="mt-2 font-sans text-[13px] leading-relaxed text-ink/60">
                    {it.note}
                  </p>
                </article>
              </FadeIn>
            ))}
          </ul>
        </div>

        <FadeIn className="mt-20 text-center">
          <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-bark/70">
            seasonal additions on the chalkboard, ask the counter.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
