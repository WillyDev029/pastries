import { Award, Heart, Sparkles, Timer } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { features } from "@/lib/site";

const icons = {
  timer: Timer,
  award: Award,
  sparkles: Sparkles,
  heart: Heart,
};

export default function WhyChooseUs() {
  return (
    <section className="bg-cream py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="The Maison difference"
          description="Thoughtful details, honest ingredients, and a genuine love for the craft — in every single bite."
        />
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = icons[feature.icon];
            return (
              <Reveal key={feature.title} delay={index * 90} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#dccab4] bg-[#FBF7F2] text-caramel-dark shadow-[0_8px_24px_rgba(74,46,31,0.05)]">
                  <Icon size={26} strokeWidth={1.5} />
                </div>
                <h3 className="mt-6 font-serif text-2xl text-chocolate">{feature.title}</h3>
                <p className="mx-auto mt-3 max-w-xs text-[0.95rem] leading-7 text-chocolate-light">
                  {feature.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
