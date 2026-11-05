import type { Metadata } from "next";
import { NewsFeed } from "@/components/inner/editorial-pages";
import { InnerFrame } from "@/components/inner/inner-frame";
import { PlainHero } from "@/components/inner/primitives";
import { getPublishedNewsArticles } from "@/lib/news-content";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}): Promise<Metadata> {
  const { category } = await searchParams;
  return {
    title: "News and Insights",
    description:
      "Practical piston rod, hard chrome plated rod, honed tube, and export packing knowledge for industrial buyers.",
    alternates: { canonical: "/news" },
    robots: category ? { index: false, follow: true } : undefined,
  };
}

export const revalidate = 300;

export default async function NewsPage({ searchParams }: { searchParams: Promise<{ category?: string | string[] }> }) {
  const [{ category }, articles] = await Promise.all([searchParams, getPublishedNewsArticles({ includeNoindex: true })]);
  return (
    <InnerFrame>
      <PlainHero title="News &amp; Insights" kicker="Industry updates" description="Industry briefs and hydraulic manufacturing news with source information." />
      <NewsFeed articles={articles} category={typeof category === "string" ? category : undefined} />
    </InnerFrame>
  );
}
