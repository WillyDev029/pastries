import { Quote, Star } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { testimonials } from "@/lib/site";

export default function Testimonials() {
  return (
    <section className="bg-cream-dark py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Kind Words"
          title="Loved by our customers"
          description="A few sweet notes from the people who make what we do so meaningful."
        />
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {testimonials.map((t, index) => (
            <Reveal key={t.name} delay={index * 100}>
              <article className="relative flex h-full flex-col rounded-md border border-line/80 bg-[#FFFCF8] p-8 shadow-[0_8px_30px_rgba(74,46,31,0.04)]">
                <Quote
                  size={34}
                  className="absolute right-7 top-7 text-caramel/20"
                  aria-hidden="true"
                />
                <div className="flex gap-1 text-caramel" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={15}
                      className={i < t.rating ? "fill-current" : "text-[#dccab4]"}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-6 flex-1 text-[0.98rem] leading-8 text-chocolate-light">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-8 border-t border-line/70 pt-5">
                  <p className="font-serif text-xl text-chocolate">{t.name}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-caramel-dark">
                    {t.location}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
