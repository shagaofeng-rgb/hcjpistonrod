import { ArrowRight, ChevronRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import type { NewsArticle } from "../../../data/news";
import type { Product } from "../../../data/products";
import { Breadcrumb, Checklist, Contents, CtaBand, Eyebrow, FAQ, Photo, SectionHeading, TextLink, photoTitle } from "./primitives";

type Channel = "news" | "blog";

const dateFormatter = new Intl.DateTimeFormat("en-GB", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : dateFormatter.format(date);
}

const readableExcerpt = (text: string) => text.replaceAll("&#8230;", "…");

const storyHref = (article: NewsArticle, channel: Channel) => `/${channel}/${article.slug}`;

function StoryMeta({ article }: { article: NewsArticle }) {
  return <div className="story-meta"><span>{article.category}</span><span aria-hidden="true">·</span><time dateTime={article.date}>{formatDate(article.date)}</time></div>;
}

function StoryLead({ article, channel }: { article: NewsArticle; channel: Channel }) {
  const href = storyHref(article, channel);
  const blog = channel === "blog";
  return (
    <article className="story-lead">
      <Link href={href} aria-label={`Read ${article.title}`}>
        <Photo src={article.image} alt={article.imageAlt} eager sizes="(max-width: 640px) 95vw, (max-width: 1250px) 55vw, 710px" />
      </Link>
      <div className="card-content">
        <span className="tiny-label">{blog ? "Featured technical guide" : "Latest industry brief"}</span>
        <StoryMeta article={article} /><h2><Link href={href}>{article.title}</Link></h2><p>{readableExcerpt(article.excerpt)}</p>
        <TextLink href={href}>{blog ? "Read the guide" : "Read the brief"}</TextLink>
      </div>
    </article>
  );
}

function StoryCard({ article, channel, compact }: { article: NewsArticle; channel: Channel; compact?: boolean }) {
  const href = storyHref(article, channel);
  return (
    <article className={compact ? "story-row" : "story-card"}>
      <Link href={href} aria-label={`Read ${article.title}`}>
        <Photo src={article.image} alt={article.imageAlt} sizes={compact ? "(max-width: 640px) 95vw, 260px" : undefined} />
      </Link>
      <div className="card-content">
        <StoryMeta article={article} /><h3><Link href={href}>{article.title}</Link></h3><p>{readableExcerpt(article.excerpt)}</p>
        <TextLink href={href}>{channel === "blog" ? "Read guide" : "Read article"}</TextLink>
      </div>
    </article>
  );
}

export function NewsFeed({ articles, category }: { articles: NewsArticle[]; category?: string }) {
  const categories = [...new Set(articles.map((article) => article.category))];
  const selection = category && category !== "All" ? category : undefined;
  const visible = selection ? articles.filter((article) => article.category === selection) : articles;
  const [lead, ...other] = visible;

  return (
    <section className="section tight"><div className="wrap">
      <div className="section-head row">
        <nav className="filters news-categories" aria-label="News category">
          <Link href="/news" className="filter" aria-current={!selection ? "page" : undefined} scroll={false}>All news</Link>
          {categories.map((name) => (
            <Link key={name} href={{ pathname: "/news", query: { category: name } }} className="filter" aria-current={name === selection ? "page" : undefined} scroll={false}>{name}</Link>
          ))}
        </nav>
        <span className="filter-count" role="status">{visible.length} {visible.length === 1 ? "article" : "articles"}</span>
      </div>
      {lead ? <StoryLead article={lead} channel="news" /> : <div className="empty"><p>No articles are available in this selection.</p>{selection && <TextLink href="/news">See all news</TextLink>}</div>}
      {other.length > 0 && <div className="bulletin news-bulletin">{other.map((article) => {
        const href = storyHref(article, "news");
        return (
          <article className="bulletin-row" key={article.slug}>
            <div className="bulletin-meta"><time dateTime={article.date}>{formatDate(article.date)}</time><span className="tiny-label">{article.category}</span></div>
            <div><h3><Link href={href}>{article.title}</Link></h3><p>{readableExcerpt(article.excerpt)}</p></div>
            <Link href={href} className="icon-btn" aria-label={`Read ${article.title}`}><ArrowRight className="ico" aria-hidden="true" /></Link>
          </article>
        );
      })}</div>}
    </div></section>
  );
}

function RelatedProducts({ products }: { products: Product[] }) {
  return (
    <div className="related-reads">
      {products.map((product) => (
        <Link key={product.slug} className="text-link" href={`/products/${product.slug}`}>{product.name}<ChevronRight className="ico" aria-hidden="true" /></Link>
      ))}
    </div>
  );
}

export function BlogFeed({ articles, products }: { articles: NewsArticle[]; products: Product[] }) {
  const [lead, ...other] = articles;
  const topics = ["honed-tube", "chrome-plated-rod", "piston-rod"].flatMap((slug) => products.filter((product) => product.slug === slug));

  return (
    <>
      <section className="section tight"><div className="wrap">
        {lead ? <StoryLead article={lead} channel="blog" /> : <div className="empty"><p>No technical guides are currently available.</p><TextLink href="/products">Browse products</TextLink></div>}
      </div></section>
      {other.length > 0 && <section className="section tight ruled"><div className="wrap">
        <SectionHeading kicker="Technical library" title="Guides for engineering and purchasing" />
        <div className="article-layout">
          <div className="story-list">{other.map((article) => <StoryCard article={article} channel="blog" compact key={article.slug} />)}</div>
          {topics.length > 0 && <aside className="sheet-aside"><Eyebrow>Product topics</Eyebrow><h3>Start with a component</h3><RelatedProducts products={topics} /></aside>}
        </div>
      </div></section>}
    </>
  );
}

const entities: Record<string, string> = { "&amp;": "&", "&quot;": "\"", "&#39;": "'", "&lt;": "<", "&gt;": ">", "&nbsp;": " " };

function articleBody(article: NewsArticle) {
  const headings: [string, string][] = [];
  // The content reader removes attributes and unsafe tags before returning the HTML.
  const html = (article.bodyHtml ?? "").replace(/<(h2|h3)>([\s\S]*?)<\/\1>/g, (_, tag: string, contents: string) => {
    const id = `article-section-${headings.length + 1}`;
    const label = contents.replace(/<[^>]*>/g, "").replace(/&(?:amp|quot|#39|lt|gt|nbsp);/g, (entity) => entities[entity]).trim();
    headings.push([id, label]);
    return `<${tag} id="${id}">${contents}</${tag}>`;
  });
  return { html, headings: headings.filter(([, label]) => Boolean(label)) };
}

function externalUrl(value: string | null | undefined) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") return url.href;
  } catch {
    return undefined;
  }
}

export function ArticleView({ article, channel, relatedProducts, relatedArticles }: {
  article: NewsArticle;
  channel: Channel;
  relatedProducts: Product[];
  relatedArticles: NewsArticle[];
}) {
  const news = channel === "news";
  const summary = article.geoSummary && article.geoSummary !== article.excerpt ? article.geoSummary : "";
  const takeaways = article.keyTakeaways.filter(Boolean);
  const hasSource = news && article.source.type === "external";
  const sourceUrl = externalUrl(article.source.url);
  const imageSource = externalUrl(article.imageAttribution);
  const { html, headings } = articleBody(article);
  const contents: [string, string][] = [];
  if (summary) contents.push(["article-summary", "Summary"]);
  if (takeaways.length) contents.push(["article-takeaways", "Key points"]);
  contents.push(...(html ? headings : article.sections.map(({ heading }, index): [string, string] => [`article-section-${index + 1}`, heading])).slice(0, 11));
  if (article.faqs.length) contents.push(["article-faq", "FAQ"]);
  if (hasSource) contents.push(["article-source", "Source Information"]);

  return (
    <>
      <section className="article-head"><div className="wrap">
        <Breadcrumb title={article.title} ancestors={[[`/${channel}`, news ? "News & Insights" : "Technical Blog"]]} />
        <div className="hero-text">
          <Eyebrow>{news ? article.category : "Technical guide"}</Eyebrow><h1>{article.title}</h1>
          <div className="story-meta">
            <span>{article.author}</span><span aria-hidden="true">·</span><time dateTime={article.date}>{formatDate(article.date)}</time>
            {article.updatedAt !== article.date && <span>Updated <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time></span>}
          </div>
          <p className="lead">{readableExcerpt(article.excerpt)}</p>
        </div>
      </div></section>
      <section className="section tight"><div className="wrap">
        <Photo src={article.image} alt={article.imageAlt} caption={photoTitle(article.image) ?? article.imageAlt} stamp={hasSource ? "CONTEXT IMAGE" : undefined}
          eager className="article-hero-image" sizes="(max-width: 1250px) 95vw, 1220px" />
      </div></section>
      <section className="section tight article-body-section"><div className="wrap article-layout">
        <article className="article-content">
          {summary && <section className="summary-box" id="article-summary"><h2>Summary</h2><p>{readableExcerpt(summary)}</p></section>}
          {takeaways.length > 0 && <section className="summary-box" id="article-takeaways"><h2>Key points</h2><Checklist items={takeaways} /></section>}
          {html ? <div className="prose" dangerouslySetInnerHTML={{ __html: html }} /> : (
            <div className="prose">{article.sections.map(({ heading, body }, index) => <section key={heading} id={`article-section-${index + 1}`}><h2>{heading}</h2><p>{body}</p></section>)}</div>
          )}
          {article.faqs.length > 0 && <section className="source-card" id="article-faq"><h2>Questions buyers ask</h2><FAQ items={article.faqs} /></section>}
          {hasSource && <section className="source-card" id="article-source">
            <h2>Source Information</h2>
            <p>{article.source.publisher}{article.source.publishedAt && <> · <time dateTime={article.source.publishedAt}>{formatDate(article.source.publishedAt)}</time></>}</p>
            {sourceUrl && <a className="text-link" href={sourceUrl} target="_blank" rel="noopener noreferrer"><ExternalLink className="ico" aria-hidden="true" />{article.source.title || "Read the original publication"}</a>}
            {imageSource ? <p><a className="text-link" href={imageSource} target="_blank" rel="noopener noreferrer">Image credit<ExternalLink className="ico" aria-hidden="true" /></a></p>
              : article.imageAttribution && <p>{article.imageAttribution}</p>}
            {article.editorialDisclaimer && <p>{article.editorialDisclaimer}</p>}
          </section>}
        </article>
        <aside>
          {contents.length > 0 && <Contents links={contents} />}
          {relatedProducts.length > 0 && <div className="sheet-aside article-products"><Eyebrow>Related products</Eyebrow><RelatedProducts products={relatedProducts} /></div>}
        </aside>
      </div></section>
      {relatedArticles.length > 0 && <section className="section tight mist"><div className="wrap">
        <SectionHeading title={news ? "More industry news" : "More technical guides"} />
        <div className="grid-2">{relatedArticles.map((other) => <StoryCard article={other} channel={channel} key={other.slug} />)}</div>
      </div></section>}
      <CtaBand title="Discuss a component specification" description="Share your drawing or technical requirement with XIJIU." />
    </>
  );
}
