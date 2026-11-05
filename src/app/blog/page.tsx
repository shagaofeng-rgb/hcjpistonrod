import type { Metadata } from "next";
import { BlogFeed } from "@/components/inner/editorial-pages";
import { InnerFrame } from "@/components/inner/inner-frame";
import { PlainHero } from "@/components/inner/primitives";
import { getPublishedBlogArticles } from "@/lib/news-content";
import { getPublishedProducts } from "@/lib/product-content";

export const metadata: Metadata = {
  title: "Technical Blog",
  description:
    "Hydraulic component sourcing guides and manufacturing knowledge for piston rods, chrome plated rods, and honed tubes.",
  alternates: { canonical: "/blog" },
};

export const revalidate = 300;

export default async function BlogPage() {
  const [articles, products] = await Promise.all([getPublishedBlogArticles(), getPublishedProducts()]);
  return (
    <InnerFrame products={products}>
      <PlainHero title="Technical Blog" kicker="Buyer’s reference" description="Practical guides for specifying hydraulic rods, cylinder barrel tubes and drawing-based components." />
      <BlogFeed articles={articles} products={products} />
    </InnerFrame>
  );
}
