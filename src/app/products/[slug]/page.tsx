import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InnerFrame } from "@/components/inner/inner-frame";
import { ProductDetailView } from "@/components/inner/product-pages";
import { site } from "@/lib/site";
import { getProductEditorial } from "@/lib/product-editorial";
import { getPublishedProduct, getPublishedProducts } from "@/lib/product-content";

type Props = { params: Promise<{ slug: string }> };

const coreProductSlugs = new Set([
  "honed-tube", "st52-honed-tube", "ck45-honed-tube", "skived-and-roller-burnished-tube",
  "chrome-plated-rod", "ck45-chrome-plated-rod", "20mnv6-chrome-plated-rod",
  "induction-hardened-chrome-rod", "hollow-chrome-plated-rod", "piston-rod",
]);

export const revalidate = 300;

export async function generateStaticParams() {
  return (await getPublishedProducts()).map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getPublishedProduct(slug);
  if (!product) return {};
  const editorial = getProductEditorial(product);
  return {
    title: editorial.title,
    description: editorial.description,
    alternates: { canonical: `/products/${product.slug}` },
    robots: coreProductSlugs.has(slug) ? undefined : { index: false, follow: true },
    openGraph: { title: editorial.title, description: editorial.description, url: `/products/${product.slug}`, images: [{ url: product.image, alt: product.name }] },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const products = await getPublishedProducts();
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  const editorial = getProductEditorial(product);
  const url = `${site.domain}/products/${product.slug}`;
  const breadcrumbJsonLd = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.domain },
      { "@type": "ListItem", position: 2, name: "Products", item: `${site.domain}/products` },
      { "@type": "ListItem", position: 3, name: product.name, item: url },
    ],
  };
  const pageJsonLd = { "@context": "https://schema.org", "@type": "ItemPage", name: product.name, url, description: editorial.description, isPartOf: { "@type": "WebSite", name: site.brandName, url: site.domain } };
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: editorial.description,
    url,
    image: new URL(product.image, site.domain).href,
    category: product.category,
    brand: { "@type": "Brand", name: site.brandName },
    manufacturer: { "@type": "Organization", name: site.factoryName, url: site.domain },
    additionalProperty: Object.entries(product.specs)
      .filter(([, value]) => Boolean(value))
      .slice(0, 12)
      .map(([name, value]) => ({ "@type": "PropertyValue", name, value })),
  };
  const faqJsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: editorial.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) };

  return (
    <InnerFrame products={products}>
      {[breadcrumbJsonLd, pageJsonLd, productJsonLd, faqJsonLd].map((data) => (
        <script key={data["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
      ))}
      <ProductDetailView product={product} products={products} />
    </InnerFrame>
  );
}
