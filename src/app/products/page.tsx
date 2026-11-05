import type { Metadata } from "next";
import { InnerFrame } from "@/components/inner/inner-frame";
import { CatalogView } from "@/components/inner/product-pages";
import { site } from "@/lib/site";
import { getPublishedProducts } from "@/lib/product-content";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Piston rods, hard chrome plated rods, honed tubes, and precision hydraulic components for industrial and mobile equipment.",
  keywords: [
    "piston rod manufacturer",
    "hard chrome plated rod supplier",
    "honed tube manufacturer",
    "chrome plated rod supplier",
    "hydraulic piston rod supplier",
  ],
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Products | XIJIU Intelligent Equipment",
    description:
      "Piston rods, hard chrome plated rods, honed tubes, hollow chrome plated rods, and drawing-based rod components.",
    url: "/products",
  },
};

export default async function ProductsPage() {
  const products = await getPublishedProducts();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.domain },
      { "@type": "ListItem", position: 2, name: "Products", item: `${site.domain}/products` },
    ],
  };

  return (
    <InnerFrame products={products}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CatalogView products={products} />
    </InnerFrame>
  );
}
