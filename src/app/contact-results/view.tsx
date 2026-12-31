import type { Metadata } from "next";
import { Clock, Mail, MessageCircle } from "lucide-react";
import { FactoryLocation } from "@/components/inner/factory-location";
import { InnerFrame } from "@/components/inner/inner-frame";
import { Checklist, Eyebrow, PlainHero } from "@/components/inner/primitives";
import { productChecklist } from "@/components/inner/product-pages";
import { legacyCylinderSlugs } from "@/components/product-category-template";
import { RfqForm } from "@/components/rfq-form";
import { getPublishedProducts } from "@/lib/product-content";
import { productCategories, site } from "@/lib/site";
import { company } from "../../../data/company";

export const metadata: Metadata = {
  title: "Contact XIJIU",
  description:
    "Send material, hardness, chrome plating, length, diameter, and drawing requirements to XIJIU for piston rod and chrome plated rod quotation support.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ product?: string | string[] }> }) {
  const [{ product }, products] = await Promise.all([searchParams, getPublishedProducts({ strict: true })]);
  const options = [...products, ...productCategories.filter(({ slug }) => legacyCylinderSlugs.includes(slug) && !products.some((item) => item.slug === slug))];
  const requested = typeof product === "string" ? product.trim().toLowerCase() : "";
  const selected = options.find(({ slug, name }) => slug === requested || name.toLowerCase() === requested || (slug === "piston-rod" && requested === "hydraulic piston rod"));

  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: company.brandName,
    email: company.email,
    telephone: company.phoneLabel,
    address: company.address,
    url: company.domain,
  };

  return (
    <InnerFrame products={products}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }} />
      <PlainHero title="Send a drawing. Start a quote." kicker="Contact XIJIU" crumbLabel="Contact"
        description="Share a drawing or component specification with the team. We review the technical requirements before preparing a quotation." />
      <section className="section tight"><div className="wrap contact-layout">
        <RfqForm key={selected?.slug ?? ""} products={options.map(({ slug, name }) => ({ slug, name }))} initialProduct={selected?.name} />
        <aside className="contact-info">
          <section className="sheet-aside"><Eyebrow>Drawing review</Eyebrow><h3>What to send</h3><Checklist items={productChecklist(selected?.slug)} /></section>
          <section><h3>Contact the team</h3><dl className="contact-details">
            <div><Mail className="ico" aria-hidden="true" /><div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div></div>
            <div><MessageCircle className="ico" aria-hidden="true" /><div><dt>WhatsApp</dt><dd><a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer">{site.whatsappLabel}</a></dd></div></div>
            <div><Clock className="ico" aria-hidden="true" /><div><dt>Working hours</dt><dd>{company.workingHours}</dd></div></div>
          </dl></section>
        </aside>
      </div></section>
      <FactoryLocation />
    </InnerFrame>
  );
}
