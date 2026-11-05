import type { Metadata } from "next";
import { ArrowRight, FileText, PackageCheck, Settings2, ShieldCheck } from "lucide-react";
import { InnerFrame } from "@/components/inner/inner-frame";
import { Checklist, CtaBand, Photo, QuoteLink, SectionHeading, SplitHero, factoryPhoto } from "@/components/inner/primitives";

export const metadata: Metadata = {
  title: "Why Xijiu",
  description:
    "Why global customers choose XIJIU for piston rods, hard chrome plated rods, honed tubes, heat treatment, quality control, and export support.",
  alternates: { canonical: "/why-xijiu" },
};

const capabilitySteps = [
  { Icon: FileText, title: "Drawing & specification review", body: "Confirm material, length, diameter, tolerance, surface condition and end machining against the project requirement." },
  { Icon: Settings2, title: "Machining & surface finishing", body: "Agree the applicable grinding, polishing, machining, heat treatment or chrome plating route before production." },
  { Icon: ShieldCheck, title: "Inspection & documentation", body: "Review dimensional checks, straightness, surface condition and the inspection documents specified for the order." },
  { Icon: PackageCheck, title: "Protected packing & export", body: "Confirm handling protection, shipment method and export documents with Nantong HCJ." },
];

export default function WhyXijiuPage() {
  return (
    <InnerFrame>
      <SplitHero title="Drawing to delivery" crumbLabel="Why Xijiu" kicker="Why XIJIU"
        description="A clear review process for hydraulic components, from the initial drawing through manufacturing, inspection and export packing."
        src={factoryPhoto("cnc-machining-line")} caption="CNC machining line · XIJIU workshop" dark>
        <div className="actions">
          <a href="#manufacturing-steps" className="btn light">See the Review Process<ArrowRight className="ico" aria-hidden="true" /></a>
          <QuoteLink label="Discuss Your Drawing" />
        </div>
      </SplitHero>
      <section className="section" id="manufacturing-steps"><div className="wrap">
        <SectionHeading kicker="What buyers can expect" title="Four checkpoints before shipment" />
        <div className="feature-rows">{capabilitySteps.map(({ Icon, title, body }, index) => (
          <article className="feature-row" key={title}>
            <Icon className="ico" aria-hidden="true" /><h3><span className="tiny-label">0{index + 1} /</span> {title}</h3><p>{body}</p>
          </article>
        ))}</div>
      </div></section>
      <section className="section tight mist"><div className="wrap split top">
        <div><SectionHeading kicker="Order-specific checks" title="Agree the acceptance criteria" description="Inspection requirements follow the approved drawing and the component's intended application." />
          <Checklist items={["Material identification and dimensions", "Finish and hardness where specified", "Inspection documents if required", "Packing protection and export coordination"]} />
        </div>
        <Photo src={factoryPhoto("heat-treatment-line")} caption="Heat treatment line" stamp="XIJIU WORKSHOP" />
      </div></section>
      <CtaBand title="Ready for a technical review?" description="Send your drawing or dimensional specification to start the conversation." />
    </InnerFrame>
  );
}
