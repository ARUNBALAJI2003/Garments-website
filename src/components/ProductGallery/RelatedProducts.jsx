import React from "react";
import { products } from "../../data/products";
import ProductCard from "../ProductCard/ProductCard";
import SectionIntro from "../UI/SectionIntro";

export default function RelatedProducts() {
  const related = products.slice(4, 8);

  return (
    <section className="bg-royal-ivory px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="You May Also Love"
          title="Curated companions."
          copy="Hand-picked styles that complement your wedding wardrobe."
          center
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
