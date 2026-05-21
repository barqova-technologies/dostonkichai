import Image from "next/image";
import FadeIn from "./FadeIn";

export default function About() {
  return (
    <section id="about" className="bg-cream py-24 sm:py-32 lg:py-40">
      <div className="container-editorial grid gap-14 lg:grid-cols-12 lg:gap-20 items-center">
        <FadeIn className="lg:col-span-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-beige">
            <Image
              src="https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=1400&q=80"
              alt="A still life of warm chai on a linen cloth"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </FadeIn>

        <FadeIn className="lg:col-span-6 lg:pl-6" delay={0.1}>
          <p className="eyebrow">— the house · lucknow</p>

          <h2 className="heading-display mt-5 text-3xl sm:text-4xl md:text-5xl lg:text-[2.75rem] xl:text-5xl">
            built for{" "}
            <span className="italic text-nawabi">conversations</span>,
            <br className="hidden sm:block" /> comfort food &amp; nawabi
            evenings.
          </h2>

          <p className="mt-8 max-w-xl font-sans text-[15px] sm:text-base leading-[1.85] text-ink/70">
            A tapri at the edge of Janeshwar Mishra Park — kulhads
            clinking, monsoon air off the Gomti, and chai brewed slow on
            a coal flame. Ginger, cardamom and quiet company, the way
            Lucknow has always liked it.
          </p>

          <p
            className="mt-4 text-bark/80"
            style={{ fontFamily: "'Caveat', cursive", fontWeight: 500, fontSize: "1.4rem" }}
          >
            “पहले आप — फिर चाय.”
          </p>

          <div className="mt-10 grid grid-cols-2 gap-y-6 gap-x-10 sm:max-w-md">
            <Stat k="06" v="signature brews" />
            <Stat k="17h" v="open daily" />
            <Stat k="∞" v="refills, almost" />
            <Stat k="LKO" v="brewed in lucknow" />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <p className="font-serif text-3xl text-chai">{k}</p>
      <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.22em] text-bark/70">
        {v}
      </p>
    </div>
  );
}
