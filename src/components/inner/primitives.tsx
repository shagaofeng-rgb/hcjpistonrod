import { ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { factoryPhotos } from "../../../data/factory-photos";

export type Crumb = readonly [href: string, label: string];

export const factoryPhoto = (key: string) => `/images/factory/${key}.jpg`;
export const photoTitle = (file: string) => factoryPhotos.find((photo) => photo.file === file)?.title;
export const photoDescription = (file: string) => factoryPhotos.find((photo) => photo.file === file)?.description;

export function Photo({ src, alt, caption, stamp, eager, className = "", sizes = "(max-width: 640px) 95vw, (max-width: 1250px) 50vw, 640px" }: {
  src: string;
  alt?: string;
  caption?: string;
  stamp?: string;
  eager?: boolean;
  className?: string;
  sizes?: string;
}) {
  return (
    <figure className={`photo ${className}`}>
      <Image src={src} alt={alt ?? photoDescription(src) ?? caption ?? ""} width={1200} height={750} sizes={sizes} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} />
      {caption && <figcaption><span>{caption}</span>{stamp && <span>{stamp}</span>}</figcaption>}
    </figure>
  );
}

export function Breadcrumb({ title, ancestors = [] }: { title: string; ancestors?: readonly Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="crumb">
      <Link href="/">Home</Link>
      {ancestors.map(([href, label]) => (
        <span className="contents" key={href}><ChevronRight className="ico" aria-hidden="true" /><Link href={href}>{label}</Link></span>
      ))}
      <ChevronRight className="ico" aria-hidden="true" /><span aria-current="page">{title}</span>
    </nav>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="eyebrow">{children}</span>;
}

export function QuoteLink({ product, label = "Request a Quote", variant = "primary" }: { product?: string; label?: string; variant?: "primary" | "light" }) {
  const href = product ? { pathname: "/contact", query: { product } } : "/contact";
  return <Link className={`btn ${variant}`} href={href}>{label}<ArrowUpRight className="ico" aria-hidden="true" /></Link>;
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="text-link">{children}<ArrowRight className="ico" aria-hidden="true" /></Link>;
}

export function PlainHero({ title, kicker, description, crumbLabel = title, children }: {
  title: string;
  kicker: string;
  description: string;
  crumbLabel?: string;
  children?: ReactNode;
}) {
  return (
    <section className="plain-hero">
      <div className="wrap">
        <Breadcrumb title={crumbLabel} />
        <div className="hero-text"><Eyebrow>{kicker}</Eyebrow><h1>{title}</h1><p className="lead">{description}</p>{children}</div>
      </div>
    </section>
  );
}

export function SplitHero({ title, kicker, description, crumbLabel = title, src, caption, ancestors, dark, className = "", children }: {
  title: string;
  kicker: string;
  description: string;
  crumbLabel?: string;
  src: string;
  caption?: string;
  ancestors?: readonly Crumb[];
  dark?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <section className={`split-hero ${dark ? "dark" : "plain-hero"} ${className}`}>
      <div className="wrap">
        <Breadcrumb title={crumbLabel} ancestors={ancestors} />
        <div className="split">
          <div className="hero-text"><Eyebrow>{kicker}</Eyebrow><h1>{title}</h1><p className="lead">{description}</p>{children}</div>
          <Photo src={src} caption={caption} eager />
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({ kicker, title, description }: { kicker?: string; title: string; description?: string }) {
  return <div className="section-head">{kicker && <Eyebrow>{kicker}</Eyebrow>}<h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

export function CtaBand({ title, description, product }: { title: string; description: string; product?: string }) {
  return (
    <section className="cta-band">
      <div className="wrap"><div><h2>{title}</h2><p>{description}</p></div><QuoteLink product={product} label="Send a Drawing" variant="light" /></div>
    </section>
  );
}

export function SectionNav({ links }: { links: readonly (readonly [id: string, label: string])[] }) {
  return (
    <nav className="section-nav" aria-label="On this page">
      <div className="wrap">{links.map(([id, label]) => <a href={`#${id}`} key={id}>{label}<ChevronDown className="ico" aria-hidden="true" /></a>)}</div>
    </nav>
  );
}

export function Contents({ links }: { links: readonly (readonly [id: string, label: string])[] }) {
  return (
    <details className="toc" open>
      <summary>On this page</summary>
      <ul>{links.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
    </details>
  );
}

export function Checklist({ items }: { items: readonly string[] }) {
  return <ul className="checklist">{items.map((item) => <li key={item}><Check className="ico" aria-hidden="true" /><span>{item}</span></li>)}</ul>;
}

export function FAQ({ items }: { items: readonly { question: string; answer: string }[] }) {
  return (
    <div className="faq">
      {items.map(({ question, answer }) => (
        <details key={question}><summary>{question}<ChevronDown className="ico" aria-hidden="true" /></summary><p>{answer}</p></details>
      ))}
    </div>
  );
}

export function SpecTable({ rows, caption = "Order-specific values are confirmed during drawing review." }: {
  rows: readonly (readonly [string, string])[];
  caption?: string;
}) {
  return (
    <table className="spec-table">
      <caption>{caption}</caption>
      <thead><tr><th scope="col">Parameter</th><th scope="col">Specification / review basis</th></tr></thead>
      <tbody>{rows.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody>
    </table>
  );
}
