import { ChevronRight, ClipboardCheck } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { productCategories, products, site } from "@/lib/site";
import { InnerFrame } from "./inner/inner-frame";
import { Checklist, CtaBand, Eyebrow, FAQ, QuoteLink, SectionHeading, SectionNav, SpecTable, SplitHero, photoTitle } from "./inner/primitives";

export const legacyCylinderSlugs = ["hydraulic-cylinder", "welded-hydraulic-cylinder", "custom-hydraulic-cylinder"];

export function ProductCategoryTemplate({ slug }: { slug: string }) {
  const category = productCategories.find((item) => item.slug === slug);
  if (!category) notFound();

  const specs = products.find((item) => item.slug === slug)?.specs ?? {};
  const rows = [
    ["Bore size", specs["Bore Size"] || "Per drawing"],
    ["Rod diameter", specs["Rod Diameter"] || "Per drawing"],
    ["Stroke length", specs["Stroke Length"] || "Per drawing"],
    ["Working pressure", specs["Working Pressure"] || "Confirm application requirements"],
    ["Mounting / ports", specs["Mounting Type"] || "Confirm interface and installation space"],
    ["Seal system", specs["Seal Type"] || "Confirm pressure, temperature and application"],
    ["Testing", specs.Testing || "Agree pressure, leakage and inspection requirements"],
  ] as const;

  const parent = productCategories.find((item) => item.slug === category.parent);
  const breadcrumbItems = [
    ["/", "Home"], ["/products", "Products"],
    ...(parent ? [[`/products/${parent.slug}`, parent.name]] : []),
    [`/products/${slug}`, category.name],
  ];
  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: breadcrumbItems.map(([href, name], index) => ({
        "@type": "ListItem", position: index + 1, name, item: `${site.domain}${href}`,
      })),
    },
    {
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: category.faqs.map(({ question, answer }) => ({
        "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ];
  const related = productCategories.filter((item) => item.slug !== slug && legacyCylinderSlugs.includes(item.slug));

  return (
    <InnerFrame>
      {jsonLd.map((data) => <script key={data["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />)}
      <SplitHero title={category.name} kicker="Hydraulic cylinder engineering" description={category.intro}
        src={category.image} caption={`${photoTitle(category.image) ?? category.name} · manufacturing context`} ancestors={[["/products", "Products"]]}>
        <div className="actions"><QuoteLink product={slug} label="Discuss Your Application" /><a className="btn secondary" href="#specifications">View engineering inputs</a></div>
      </SplitHero>
      <SectionNav links={[["specifications", "Engineering inputs"], ["review", "Drawing review"], ["faq", "FAQ"]]} />
      <section className="section tight" id="specifications"><div className="wrap tech-grid">
        <div><SectionHeading kicker="Specify your project" title="Engineering inputs" />
          <SpecTable rows={rows} caption="The drawing and operating conditions define the order-specific requirements." />
        </div>
        <aside className="sheet-aside"><Eyebrow>Quotation checklist</Eyebrow><h3>Prepare the cylinder details</h3>
          <Checklist items={["Bore and rod size", "Stroke and working pressure", "Mounting, port position and environment", "Quantity and inspection requirements"]} />
          <QuoteLink product={slug} />
        </aside>
      </div></section>
      <section className="section tight mist" id="review"><div className="wrap">
        <SectionHeading kicker="Technical review" title="What to confirm" />
        <div className="feature-rows">{category.sections.map(({ heading, body }) => <article className="feature-row" key={heading}>
          <ClipboardCheck className="ico" aria-hidden="true" /><h3>{heading}</h3><p>{body}</p>
        </article>)}</div>
      </div></section>
      <section className="section tight" id="faq"><div className="wrap">
        <SectionHeading title="Questions buyers ask" /><FAQ items={category.faqs} />
        <div className="actions mt-[18px]">{related.map((item) => <Link className="btn secondary" href={`/products/${item.slug}`} key={item.slug}>
          {item.name}<ChevronRight className="ico" aria-hidden="true" />
        </Link>)}</div>
      </div></section>
      <CtaBand title="Discuss your cylinder application" description="Send the drawing, operating conditions and installation details." product={slug} />
    </InnerFrame>
  );
}
