import type { Feature, Product, Testimonial } from "@/types";

export const site = {
  brand: process.env.NEXT_PUBLIC_BRAND_NAME || "Maison Pâtisserie",
  tagline: "A Little Taste of Something Beautiful.",
  description:
    "An artisan pastry house devoted to fresh bakes, fine ingredients, and the quiet joy of something beautifully made.",
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2348000000000").replace(/[^\d]/g, ""),
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com/maisonpatisserie",
  phone: process.env.NEXT_PUBLIC_PHONE || "+234 800 000 0000",
  phoneHref: `tel:${(process.env.NEXT_PUBLIC_PHONE || "+2348000000000").replace(/[^\d+]/g, "")}`,
  location: process.env.NEXT_PUBLIC_LOCATION || "Lagos, Nigeria",
  email: process.env.NEXT_PUBLIC_EMAIL || "hello@maisonpatisserie.com",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Menu", href: "#menu" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function orderMessage(item?: string): string {
  if (item) {
    return `Hello ${site.brand}, I would like to place an order for ${item}. Please let me know availability and delivery options. Thank you.`;
  }
  return `Hello ${site.brand}, I would like to place an order. Please share your menu and delivery options. Thank you.`;
}

export const products: Product[] = [
  {
    id: "croissant",
    name: "Butter Croissant",
    description: "Flaky, golden layers folded by hand with rich cultured butter.",
    price: 2500,
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Freshly baked butter croissants on a tray",
  },
  {
    id: "cinnamon-roll",
    name: "Cinnamon Roll",
    description: "Soft, swirled brioche with warm cinnamon and silky cream glaze.",
    price: 3500,
    image:
      "https://images.unsplash.com/photo-1509365465985-25d11c17e812?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Glazed cinnamon roll on a plate",
  },
  {
    id: "cupcake",
    name: "Vanilla Cupcake",
    description: "A tender vanilla sponge crowned with velvety whipped frosting.",
    price: 3000,
    image:
      "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Elegant cupcake with creamy frosting",
  },
  {
    id: "macaron",
    name: "French Macarons",
    description: "Delicate almond shells with luscious, melt-in-the-mouth fillings.",
    price: 6000,
    image:
      "https://images.unsplash.com/photo-1569864358642-9d1684040f43?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Assorted French macarons in pastel colors",
  },
  {
    id: "eclair",
    name: "Chocolate Éclair",
    description: "Choux pastry filled with vanilla cream and finished in dark chocolate.",
    price: 4000,
    image:
      "https://images.unsplash.com/photo-1612203985729-70726954388c?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Chocolate eclair topped with glossy chocolate glaze",
  },
  {
    id: "fruit-tart",
    name: "Fresh Fruit Tart",
    description: "Buttery tart shell, vanilla custard, and a crown of seasonal fruit.",
    price: 5500,
    image:
      "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Fresh fruit tart topped with berries and sliced fruit",
  },
];

export const features: Feature[] = [
  {
    title: "Freshly Baked Daily",
    description:
      "Every pastry is baked fresh each morning, so you always enjoy it at its very best.",
    icon: "timer",
  },
  {
    title: "Premium Ingredients",
    description:
      "We use only the finest butter, chocolate, and seasonal ingredients in every recipe.",
    icon: "award",
  },
  {
    title: "Beautifully Crafted",
    description:
      "Each creation is made by hand with care, artistry, and an eye for every detail.",
    icon: "sparkles",
  },
  {
    title: "Made With Love",
    description:
      "From our kitchen to your table, every bite carries the warmth of genuine passion.",
    icon: "heart",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Amara O.",
    location: "Lagos",
    quote:
      "The croissants are absolutely divine — flaky, buttery, and perfect every single time. Maison Pâtisserie has become my weekend ritual.",
    rating: 5,
  },
  {
    name: "David K.",
    location: "Abuja",
    quote:
      "I ordered an assorted pastry box for a birthday and it was stunning. Everything tasted as beautiful as it looked. Truly premium.",
    rating: 5,
  },
  {
    name: "Sade M.",
    location: "Lekki",
    quote:
      "The macarons and fruit tarts are out of this world. You can taste the quality in every bite. Highly recommended!",
    rating: 5,
  },
];
