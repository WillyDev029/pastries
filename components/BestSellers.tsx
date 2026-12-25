import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import ProductCard from "./ProductCard";
import { products } from "@/lib/site";

export default function BestSellers() {
  return (
    <section id="menu" className="bg-cream-dark py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Our Menu"
          title="Our Best Sellers"
          description="A curated selection of our most loved pastries, baked fresh each day and crafted to delight."
        />
        <div className="mt-14 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((product, index) => (
            <Reveal key={product.id} delay={index * 80}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
