"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { type ReactNode, useState } from "react";
import { families, ProductGlyph, type ProductFamily } from "./product-families";

export function CatalogFilter({ cards }: { cards: { slug: string; family: ProductFamily; card: ReactNode }[] }) {
  const [selected, setSelected] = useState<ProductFamily | "all">("all");
  const count = selected === "all" ? cards.length : cards.filter((card) => card.family === selected).length;

  return (
    <>
      <div className="family-strip" role="group" aria-label="Product families">
        {(Object.keys(families) as ProductFamily[]).map((family) => {
          const total = cards.filter((card) => card.family === family).length;
          return (
            <button type="button" aria-pressed={selected === family} aria-controls="catalog-grid" key={family} onClick={() => setSelected(family)}>
              <ProductGlyph family={family} /><strong>{families[family].label}</strong><small>{total} {total === 1 ? "product" : "products"}</small>
            </button>
          );
        })}
      </div>
      <div className="section-head row">
        <div className="filters">
          <button className="filter" type="button" aria-controls="catalog-grid" aria-pressed={selected === "all"} onClick={() => setSelected("all")}>All products</button>
          <span className="filter-count" role="status">{count} {count === 1 ? "product" : "products"}</span>
        </div>
        <Link href="/search" className="text-link"><Search className="ico" aria-hidden="true" />Search products</Link>
      </div>
      <div id="catalog-grid" className="grid-3">
        {cards.map(({ slug, family, card }) => <div key={slug} className="catalog-cell" hidden={selected !== "all" && selected !== family}>{card}</div>)}
      </div>
      {!count && <div className="empty"><p>No products are available in this selection.</p><Link className="text-link" href="/contact">Contact XIJIU</Link></div>}
    </>
  );
}
