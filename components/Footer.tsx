import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { navLinks, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-[#3A2318] text-[#F3EAE0]">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4 lg:px-10">
        <div className="lg:col-span-1">
          <div className="leading-none">
            <p className="font-serif text-3xl tracking-wide text-[#FBF7F2]">Maison</p>
            <p className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.34em] text-[#D8B07A]">
              Pâtisserie
            </p>
          </div>
          <p className="mt-6 max-w-xs text-[0.95rem] leading-7 text-[#E8D8C8]/78">
            Handcrafted pastries made with passion, premium ingredients, and a little
            everyday elegance.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F3EAE0]/20 text-[#F3EAE0]/80 transition-all duration-300 hover:border-caramel hover:bg-caramel hover:text-white"
            >
              <Instagram size={17} />
            </a>
            <a
              href={`mailto:${site.email}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F3EAE0]/20 text-[#F3EAE0]/80 transition-all duration-300 hover:border-caramel hover:bg-caramel hover:text-white"
            >
              <Mail size={17} />
            </a>
            <a
              href={site.phoneHref}
              aria-label="Phone"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F3EAE0]/20 text-[#F3EAE0]/80 transition-all duration-300 hover:border-caramel hover:bg-caramel hover:text-white"
            >
              <Phone size={17} />
            </a>
          </div>
        </div>

        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#D8B07A]">
            Navigation
          </p>
          <ul className="mt-6 space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[0.95rem] text-[#E8D8C8]/78 transition-colors duration-300 hover:text-[#FBF7F2]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#D8B07A]">
            Contact
          </p>
          <ul className="mt-6 space-y-4 text-[0.95rem] text-[#E8D8C8]/78">
            <li>
              <a href={site.phoneHref} className="transition-colors hover:text-[#FBF7F2]">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-[#FBF7F2]">
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-[#D8B07A]" />
              <span>{site.location}</span>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#D8B07A]">
            Opening Hours
          </p>
          <ul className="mt-6 space-y-3 text-[0.95rem] text-[#E8D8C8]/78">
            <li className="flex justify-between gap-4">
              <span>Monday – Friday</span>
              <span className="text-[#F3EAE0]">8:00 AM – 7:00 PM</span>
            </li>
            <li className="flex justify-between gap-4">
              <span>Saturday</span>
              <span className="text-[#F3EAE0]">9:00 AM – 6:00 PM</span>
            </li>
            <li className="flex justify-between gap-4">
              <span>Sunday</span>
              <span className="text-[#F3EAE0]">10:00 AM – 4:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#F3EAE0]/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-sm text-[#E8D8C8]/55 sm:flex-row sm:px-8 lg:px-10">
          <p>&copy; {new Date().getFullYear()} {site.brand}. All rights reserved.</p>
          <p className="text-[0.78rem] tracking-wide">Crafted with care, baked with love.</p>
        </div>
      </div>
    </footer>
  );
}
