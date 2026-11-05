import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/inner/editorial-pages";
import { InnerFrame } from "@/components/inner/inner-frame";
import { site } from "@/lib/site";
import { getPublishedBlogArticle, getPublishedBlogArticles } from "@/lib/news-content";
import { getPublishedProducts } from "@/lib/product-content";

type Props = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 300;

export async function generateStaticParams() {
  const articles = await getPublishedBlogArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedBlogArticle(slug);

  if (!article) return {};

  const title = article.seoTitle || article.title;
  const description = article.seoDescription || article.excerpt;

  return {
    title,
    description,
    keywords: [article.category, ...article.relatedProducts, "hydraulic component technical blog"],
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      title,
      description,
      url: `/blog/${article.slug}`,
      images: [{ url: article.image, alt: article.imageAlt }],
      type: "article",
    },
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = await getPublishedBlogArticle(slug);

  if (!article) notFound();

  const [products, allArticles] = await Promise.all([getPublishedProducts(), getPublishedBlogArticles()]);
  const relatedProducts = products.filter((product) => article.relatedProducts.includes(product.slug));
  const relatedArticles = allArticles.filter((item) => item.slug !== article.slug).slice(0, 2);
  const articleUrl = `${site.domain}/blog/${article.slug}`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    image: new URL(article.image, site.domain).href,
    datePublished: article.source.publishedAt,
    dateModified: `${article.updatedAt}T08:00:00+08:00`,
    author: { "@type": "Organization", name: article.author },
    publisher: {
      "@type": "Organization",
      name: site.brandName,
      logo: { "@type": "ImageObject", url: `${site.domain}/xijiu-logo.png` },
    },
    mainEntityOfPage: articleUrl,
  };

  const structuredData = [articleJsonLd];

  return (
    <InnerFrame products={products}>
      {structuredData.map((data) => (
        <script key={data["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
      ))}
      <ArticleView article={article} channel="blog" relatedArticles={relatedArticles} relatedProducts={relatedProducts} />
    </InnerFrame>
  );
}
