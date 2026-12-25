import Image from "next/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { site } from "@/lib/site";

export default function About() {
  return (
    <section id="about" className="bg-cream py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[14rem] rounded-b-md">
            <Image
              src="https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?q=80&w=1200&auto=format&fit=crop"
              alt="Baker preparing fresh pastries with care"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-2 border border-line bg-[#FBF7F2] px-6 py-5 shadow-[0_12px_40px_rgba(74,46,31,0.08)] sm:-right-6 sm:px-8">
            <p className="font-serif text-3xl text-chocolate">Baked Fresh</p>
            <p className="mt-1 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-caramel-dark">
              Every single morning
            </p>
          </div>
          <div className="absolute -left-4 top-10 hidden h-28 w-28 rounded-full border border-caramel/35 lg:block" />
        </Reveal>

        <div>
          <SectionHeading
            eyebrow="Our Story"
            title="Made by hand, from the heart."
            align="left"
            description={`At ${site.brand}, we believe the simplest pleasures are often the most beautiful. What began as a love for the art of baking has grown into a pastry house devoted to craft, quality, and warmth.`}
          />
          <Reveal delay={120} className="mt-8 space-y-5 text-base leading-8 text-chocolate-light">
            <p>
              Every morning, our bakers fold, whisk, and glaze each creation by hand
              using the finest butter, rich chocolate, and seasonal ingredients. We
              take our time, because the details are what make a pastry truly
              unforgettable.
            </p>
            <p>
              Whether it&apos;s a flaky croissant with your coffee or a box of delicate
              treats for someone special, we&apos;re here to make life&apos;s little moments
              taste a little more beautiful.
            </p>
          </Reveal>
          <Reveal delay={200} className="mt-10 flex items-center gap-8">
            <a href="#menu" className="btn-ghost-dark">
              Discover Our Pastries
            </a>
            <div className="hidden h-px flex-1 bg-line sm:block" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
