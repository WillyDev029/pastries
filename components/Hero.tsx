import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { orderMessage, site, whatsappLink } from "@/lib/site";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-end overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1920&auto=format&fit=crop"
        alt="Fresh artisan pastries beautifully arranged in a bakery"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_45%]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#2a1810]/78 via-[#3a2216]/58 to-[#2a1810]/28" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a1810]/70 via-transparent to-[#2a1810]/20" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col px-5 pb-16 pt-32 sm:px-8 sm:pb-20 lg:px-10 lg:pb-24">
        <p className="section-kicker text-[#E8D3BB]">Artisan Bakery &bull; New York</p>
        <h1 className="mt-6 max-w-4xl font-serif text-5xl leading-[0.95] tracking-tight text-[#FBF7F2] sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
          A Little Taste of{" "}
          <span className="italic text-[#EBCFAF]">Something Beautiful.</span>
        </h1>
        <p className="mt-8 max-w-xl text-base leading-8 text-[#F3EAE0]/88 sm:text-lg">
          Welcome to {site.brand}, where every pastry is handcrafted with passion,
          the finest ingredients, and a touch of everyday elegance.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a href="#menu" className="btn-caramel">
            Explore Our Menu
          </a>
          <a
            href={whatsappLink(orderMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Order Now
          </a>
        </div>
        <div className="mt-16 flex items-center gap-6 text-[#E8D3BB]/80">
          <span className="h-px w-14 bg-[#E8D3BB]/40" />
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.28em]">
            Freshly baked, beautifully made
          </p>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-[#F3EAE0]/70 transition-colors hover:text-[#F3EAE0] md:flex"
      >
        <span className="text-[0.62rem] font-semibold uppercase tracking-[0.32em]">Scroll</span>
        <ArrowDown size={18} className="animate-bounce" />
      </a>
    </section>
  );
}
