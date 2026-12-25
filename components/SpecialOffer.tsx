import Image from "next/image";
import Reveal from "./Reveal";
import { formatNaira, orderMessage, whatsappLink } from "@/lib/site";

export default function SpecialOffer() {
  const boxName = "Assorted Pastry Box";
  return (
    <section className="bg-[#EFE3D5] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center overflow-hidden rounded-md border border-[#dccab4] bg-[#FBF7F2] shadow-[0_16px_50px_rgba(74,46,31,0.07)] lg:grid-cols-2">
          <div className="relative min-h-[20rem] sm:min-h-[26rem] lg:min-h-full">
            <Image
              src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?q=80&w=1400&auto=format&fit=crop"
              alt="Assorted gourmet pastries arranged beautifully in a box"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <Reveal className="px-8 py-12 sm:px-12 sm:py-14 lg:px-16 lg:py-16">
            <p className="section-kicker">A Special Treat</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-chocolate sm:text-5xl">
              The Assorted Pastry Box
            </h2>
            <p className="mt-6 max-w-lg text-base leading-8 text-chocolate-light">
              Can&apos;t choose just one? Enjoy a handpicked selection of our finest
              pastries, beautifully arranged and perfect for gifting, sharing, or
              treating yourself to something special.
            </p>
            <div className="mt-8 flex items-end gap-3">
              <span className="font-serif text-3xl text-chocolate">{formatNaira(15000)}</span>
              <span className="mb-1 text-sm text-chocolate-light">per box</span>
            </div>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href={whatsappLink(orderMessage(`the ${boxName}`))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Order a Box
              </a>
              <p className="text-sm italic text-chocolate-light">Perfect for gifts &amp; celebrations</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
