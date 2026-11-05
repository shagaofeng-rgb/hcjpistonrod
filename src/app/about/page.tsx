import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Factory, MapPin, PackageCheck } from "lucide-react";
import { InnerFrame } from "@/components/inner/inner-frame";
import { CtaBand, Eyebrow, Photo, SectionHeading, SplitHero, factoryPhoto, photoTitle } from "@/components/inner/primitives";
import { site } from "@/lib/site";
import { company } from "../../../data/company";

export const metadata: Metadata = {
  title: "About XIJIU",
  description:
    "About XIJIU Intelligent Equipment, piston rod and hard chrome plated rod manufacturer, and Nantong Huichenjin trading support structure.",
  alternates: { canonical: "/about" },
};

const workshopPhotos = [
  "workshop-overview", "cnc-workshop-active", "heat-treatment-line",
  "polishing-workshop", "machined-rod-ends-angle", "packing-area",
].map(factoryPhoto);

export default function AboutPage() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.brandName,
    legalName: company.exportCompanyName,
    email: company.email,
    telephone: company.phoneLabel,
    url: company.domain,
    address: company.address,
  };

  return (
    <InnerFrame>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      <SplitHero title="The factory behind XIJIU" crumbLabel="About XIJIU" kicker="About XIJIU"
        description="Hydraulic component manufacturing in Nantong, Jiangsu, with export support through Nantong HCJ."
        src={factoryPhoto("factory-exterior")} caption="XIJIU factory exterior · Nantong, Jiangsu">
        <div className="actions">
          <a className="btn primary" href="#factory-gallery">Explore the Factory<ArrowRight className="ico" aria-hidden="true" /></a>
          <Link className="btn link" href="/why-xijiu">Manufacturing &amp; quality<ArrowRight className="ico" aria-hidden="true" /></Link>
        </div>
      </SplitHero>
      <section className="section tight"><div className="wrap">
        <SectionHeading kicker="Company structure" title="Manufacturing and export support" />
        <div className="grid-2">
          <article className="identity-block"><Factory className="ico" aria-hidden="true" /><span className="tiny-label">Manufacturing</span><h3>{company.factoryName}</h3><p>Production and technical review for piston rods, chrome plated rods, honed tubes and related hydraulic components.</p></article>
          <article className="identity-block"><PackageCheck className="ico" aria-hidden="true" /><span className="tiny-label">Export support</span><h3>{company.exportCompanyName}</h3><p>Overseas quotation, contract communication, export documentation and shipment coordination.</p></article>
        </div>
      </div></section>
      <section className="section mist" id="factory-gallery"><div className="wrap">
        <SectionHeading kicker="Factory photographs" title="Inside the workshop" description="Production equipment, machining details and protected packing at the XIJIU manufacturing site." />
        <div className="grid-3 photo-wall">{workshopPhotos.map((src, index) => (
          <Photo key={src} src={src} caption={photoTitle(src)} stamp={String(index + 1).padStart(2, "0")} sizes="(max-width: 640px) 95vw, (max-width: 890px) 48vw, 400px" />
        ))}</div>
      </div></section>
      <section className="section tight"><div className="wrap location-box"><div className="split">
        <Photo src={factoryPhoto("factory-exterior")} />
        <div className="location-copy"><Eyebrow>Factory location</Eyebrow><h2>Nantong, Jiangsu</h2><p>{site.address}</p>
          <a href={site.googleMapsUrl} className="text-link" target="_blank" rel="noopener noreferrer"><MapPin className="ico" aria-hidden="true" />Open in Google Maps</a>
        </div>
      </div></div></section>
      <CtaBand title="Talk to our technical team" description="Share the component drawing and the requirements you need reviewed." />
    </InnerFrame>
  );
}
