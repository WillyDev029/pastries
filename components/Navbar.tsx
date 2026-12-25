"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, orderMessage, site, whatsappLink } from "@/lib/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "bg-[#FBF7F2]/96 shadow-[0_8px_30px_rgba(74,46,31,0.06)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav("#home");
          }}
          className="group flex flex-col leading-none"
          aria-label={`${site.brand} home`}
        >
          <span
            className={`font-serif text-2xl tracking-wide transition-colors duration-300 sm:text-[1.7rem] ${
              solid ? "text-chocolate" : "text-[#FBF7F2]"
            }`}
          >
            Maison
          </span>
          <span
            className={`mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.34em] transition-colors duration-300 ${
              solid ? "text-caramel-dark" : "text-[#E8D3BB]"
            }`}
          >
            Pâtisserie
          </span>
        </a>

        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNav(link.href);
              }}
              className={`group relative text-[0.78rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 ${
                solid ? "text-chocolate hover:text-caramel-dark" : "text-[#FBF7F2]/90 hover:text-white"
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-2 left-0 h-px w-0 transition-all duration-300 group-hover:w-full ${
                  solid ? "bg-caramel" : "bg-[#E8D3BB]"
                }`}
              />
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a
            href={whatsappLink(orderMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-all duration-300 ${
              solid
                ? "bg-chocolate text-[#FBF7F2] hover:bg-[#352015]"
                : "border border-[#FBF7F2]/55 text-[#FBF7F2] hover:bg-[#FBF7F2] hover:text-chocolate"
            }`}
          >
            Order Now
          </a>
        </div>

        <button
          type="button"
          className={`inline-flex items-center justify-center rounded-md p-2 transition-colors md:hidden ${
            solid ? "text-chocolate hover:bg-beige" : "text-[#FBF7F2] hover:bg-white/10"
          }`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <div
        id="mobile-nav"
        className={`overflow-hidden border-t border-line/70 bg-[#FBF7F2]/98 backdrop-blur-md transition-all duration-300 md:hidden ${
          open ? "max-h-96" : "max-h-0 border-transparent"
        }`}
      >
        <div className="space-y-1 px-5 pb-6 pt-4 sm:px-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNav(link.href);
              }}
              className="block rounded-md px-2 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-chocolate transition-colors hover:bg-beige hover:text-caramel-dark"
            >
              {link.label}
            </a>
          ))}
          <a
            href={whatsappLink(orderMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-4 w-full"
            onClick={() => setOpen(false)}
          >
            Order Now
          </a>
        </div>
      </div>
    </header>
  );
}
