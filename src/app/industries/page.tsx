import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { InnerFrame } from "@/components/inner/inner-frame";
import { CtaBand, Photo, SectionHeading, SplitHero, TextLink } from "@/components/inner/primitives";
import { getPublishedProducts } from "@/lib/product-content";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Hydraulic piston rod and hard chrome rod applications for construction, agriculture, marine, mining, material handling, and industrial automation.",
  alternates: { canonical: "/industries" },
};

const industryProfiles = [
  ["Construction machinery", "construction-machinery", "Review rod diameter, finished surface and connection details for cylinders on mobile equipment.", "induction-hardened-chrome-rod"],
  ["Agricultural equipment", "agricultural-equipment", "Specify rod length, mounting interfaces and exposure conditions for agricultural hydraulics.", "chrome-plated-rod"],
  ["Mining machinery", "mining-machinery", "Discuss wear conditions, the hardened surface requirement and end geometry for heavy-duty cylinders.", "induction-hardened-chrome-rod"],
  ["Material handling", "material-handling", "Review dimensions, finished rod geometry and repeat order requirements for lifting and positioning equipment.", "piston-rod"],
  ["Industrial automation", "industrial-automation", "Review tube bore and machining requirements for industrial actuators and hydraulic systems.", "honed-tube"],
  ["Marine and offshore equipment", "marine-offshore", "Confirm the service environment, corrosion protection and inspection requirements for the intended assembly.", "chrome-plated-rod"],
];

export default async function IndustriesPage() {
  const products = await getPublishedProducts();
  const published = new Set(products.map((product) => product.slug));
  return (
    <InnerFrame products={products}>
      <SplitHero title="Hydraulics for equipment under load" crumbLabel="Industries" kicker="Industries & applications"
        description="Explore how component selection changes with the equipment, duty and operating environment."
        src="/images/site/construction-machinery.jpg" caption="Construction machinery · application illustration">
        <div className="actions">
          <a href="#industry-grid" className="btn primary">Explore Applications<ArrowRight className="ico" aria-hidden="true" /></a>
          <Link className="btn secondary" href="/products">Product catalog</Link>
        </div>
      </SplitHero>
      <section className="section" id="industry-grid"><div className="wrap">
        <SectionHeading kicker="Application guide" title="Find a starting point by industry" />
        <div className="grid-3">{industryProfiles.map(([title, img, copy, slug]) => (
          <article className="industry-card" key={title}>
            <Photo src={`/images/site/${img}.jpg`} alt={`${title} application example`} sizes="(max-width: 640px) 95vw, (max-width: 890px) 48vw, 400px" />
            <div className="card-content">
              <h3>{title}</h3><p>{copy}</p>
              {published.has(slug) ? <TextLink href={`/products/${slug}`}>Relevant component</TextLink> : <TextLink href="/products">Product catalog</TextLink>}
            </div>
          </article>
        ))}</div>
      </div></section>
      <CtaBand title="Specify the operating conditions" description="Tell us what the equipment does and which dimensions, surface and inspections are required." />
    </InnerFrame>
  );
}
