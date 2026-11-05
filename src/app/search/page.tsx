import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { InnerFrame } from "@/components/inner/inner-frame";
import { PlainHero, SectionHeading } from "@/components/inner/primitives";
import { getPublishedBlogArticles, getPublishedNewsArticles } from "@/lib/news-content";
import { getPublishedProducts } from "@/lib/product-content";

export const metadata: Metadata = {
  title: "Search",
  description: "Search XIJIU products, technical articles, and hydraulic component resources.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/search" },
};


const suggestions = ["CK45", "Honed Tube", "Piston Rod", "Chrome plated"];

function SuggestedSearches() {
  return <nav className="filters" aria-label="Popular searches">{suggestions.map((term) => (
    <Link key={term} href={{ pathname: "/search", query: { q: term } }} className="filter">{term}</Link>
  ))}</nav>;
}

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q.trim().slice(0, 160) : "";
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const [products, news, blog] = await Promise.all([
    getPublishedProducts(),
    words.length ? getPublishedNewsArticles() : [],
    words.length ? getPublishedBlogArticles() : [],
  ]);
  const index = [
    ...products.map((item) => ({ title: item.name, description: item.shortDescription, kind: "Product", href: `/products/${item.slug}`, keywords: `${item.category} ${item.model} ${item.specs.Material ?? ""}` })),
    ...news.map((item) => ({ title: item.title, description: item.excerpt, kind: "News", href: `/news/${item.slug}`, keywords: item.category })),
    ...blog.map((item) => ({ title: item.title, description: item.excerpt, kind: "Technical guide", href: `/blog/${item.slug}`, keywords: item.category })),
  ];
  const results = words.length ? index
    .filter((item) => {
      const content = `${item.title} ${item.description} ${item.keywords}`.toLowerCase();
      return words.every((word) => content.includes(word));
    })
    .sort((a, b) => Number(b.title.toLowerCase().includes(query.toLowerCase())) - Number(a.title.toLowerCase().includes(query.toLowerCase()))) : [];

  return (
    <InnerFrame products={products}>
      <PlainHero title="Search XIJIU" kicker="Product & resource search" description="Find a product, material, process or technical article.">
        <Form action="/search" className="search-form" key={query}>
          <label className="sr-only" htmlFor="search-query">Search products and articles</label>
          <input type="search" id="search-query" name="q" defaultValue={query} placeholder="Product, material or process" maxLength={160} />
          <button type="submit" className="btn primary"><Search className="ico" aria-hidden="true" />Search</button>
        </Form>
      </PlainHero>
      <section className="section tight"><div className="wrap">
        {query ? (
          <>
            <SectionHeading title={`${results.length} ${results.length === 1 ? "result" : "results"} for “${query}”`} />
            {results.length ? <div className="search-list">{results.map((item) => (
              <Link key={item.href} href={item.href} className="search-result">
                <div><span className="tiny-label">{item.kind}</span><h3>{item.title}</h3><p>{item.description}</p></div><ArrowRight className="ico" aria-hidden="true" />
              </Link>
            ))}</div> : <div className="empty">
              <h3>Try a broader search</h3><p>Search by grade or component type, or browse the catalog.</p><SuggestedSearches />
              <Link href="/products" className="btn secondary">Browse Products<ArrowRight className="ico" aria-hidden="true" /></Link>
            </div>}
          </>
        ) : <div className="empty"><Search className="ico" aria-hidden="true" /><h2>Start with a keyword</h2><p>Try a product family, material grade or surface process.</p><SuggestedSearches /></div>}
      </div></section>
    </InnerFrame>
  );
}
