import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@/types";
import { formatNaira, orderMessage, whatsappLink } from "@/lib/site";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-md border border-line/80 bg-[#FFFCF8] shadow-[0_8px_30px_rgba(74,46,31,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_45px_rgba(74,46,31,0.1)]">
      <div className="image-hover relative aspect-[4/5] bg-beige">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2a1810]/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-2xl leading-tight text-chocolate">{product.name}</h3>
          <p className="mt-1 shrink-0 text-sm font-semibold tracking-wide text-caramel-dark">
            {formatNaira(product.price)}
          </p>
        </div>
        <p className="mt-3 flex-1 text-[0.95rem] leading-7 text-chocolate-light">
          {product.description}
        </p>
        <a
          href={whatsappLink(orderMessage(product.name))}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 self-start text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-chocolate transition-colors duration-300 hover:text-caramel-dark"
          aria-label={`Order ${product.name} on WhatsApp`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d8c7b4] transition-all duration-300 group-hover:border-caramel group-hover:bg-caramel group-hover:text-white">
            <ShoppingBag size={15} />
          </span>
          Order Now
        </a>
      </div>
    </article>
  );
}
