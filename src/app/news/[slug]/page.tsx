import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { ArticleView } from "@/components/inner/editorial-pages";
import { InnerFrame } from "@/components/inner/inner-frame";
import { site } from "@/lib/site";
import { getPublishedNewsArticle, getPublishedNewsArticles } from "@/lib/news-content";
import { historicalNoindexNewsSlugs, newsToBlogRedirects } from "@/lib/news-rules";
import { getPublishedProducts } from "@/lib/product-content";

type Props = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 300;

export async function generateStaticParams() {
  const articles = await getPublishedNewsArticles({ includeNoindex: true });
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (newsToBlogRedirects[slug]) return { robots: { index: false, follow: true } };
  const article = await getPublishedNewsArticle(slug);

  if (!article) return {};

  const title = article.seoTitle || article.title;
  const description = article.seoDescription || article.excerpt;

  return {
    title,
    description,
    keywords: [article.category, ...article.relatedProducts, "hydraulic piston rod news", "chrome plated rod supplier"],
    alternates: { canonical: `/news/${article.slug}` },
    robots: historicalNoindexNewsSlugs.has(article.slug) || article.robots?.toLowerCase().includes("noindex") ? { index: false, follow: true } : undefined,
    openGraph: {
      title,
      description,
      url: `/news/${article.slug}`,
      images: [{ url: article.image, alt: article.imageAlt }],
      type: "article",
    },
  };
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  if (newsToBlogRedirects[slug]) permanentRedirect(newsToBlogRedirects[slug]);
  const article = await getPublishedNewsArticle(slug);

  if (!article) notFound();

  const [allArticles, products] = await Promise.all([getPublishedNewsArticles({ includeNoindex: true }), getPublishedProducts()]);
  const relatedArticles = allArticles.filter((item) => item.slug !== article.slug).slice(0, 2);
  const relatedProducts = products.filter((product) => article.relatedProducts.includes(product.slug));
  const articleUrl = `${site.domain}/news/${article.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    image: new URL(article.image, site.domain).href,
    datePublished: `${article.date}T00:00:00+08:00`,
    inLanguage: "en",
    dateModified: article.updatedAt.includes("T") ? article.updatedAt : `${article.updatedAt}T08:00:00+08:00`,
    author: { "@type": "Organization", name: article.author },
    publisher: {
      "@type": "Organization",
      name: site.brandName,
      logo: { "@type": "ImageObject", url: `${site.domain}/xijiu-logo.png` },
    },
    mainEntityOfPage: articleUrl,
    isBasedOn: article.source.type === "external" ? article.source.url : undefined,
    articleSection: article.category,
    keywords: [article.category, ...article.relatedProducts].join(", "),
    about: relatedProducts.map((product) => ({ "@type": "Thing", name: product.name, url: `${site.domain}/products/${product.slug}` })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.domain },
      { "@type": "ListItem", position: 2, name: "News", item: `${site.domain}/news` },
      { "@type": "ListItem", position: 3, name: article.title, item: articleUrl },
    ],
  };

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: article.title,
    url: articleUrl,
    description: article.geoSummary,
    isPartOf: { "@type": "WebSite", name: site.brandName, url: site.domain },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const structuredData = [
    ...(!historicalNoindexNewsSlugs.has(article.slug) && !article.robots?.toLowerCase().includes("noindex") ? [articleJsonLd] : []),
    breadcrumbJsonLd, webPageJsonLd,
    ...(article.faqs.length ? [faqJsonLd] : []),
  ];

  return (
    <InnerFrame products={products}>
      {structuredData.map((data) => (
        <script key={data["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
      ))}
      <ArticleView article={article} channel="news" relatedArticles={relatedArticles} relatedProducts={relatedProducts} />
    </InnerFrame>
  );
}
