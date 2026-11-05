import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { InnerFrame } from "@/components/inner/inner-frame";
import { PlainHero, SectionHeading } from "@/components/inner/primitives";
import { imageCredits } from "../../../data/image-credits";

export const metadata: Metadata = {
  title: "Image Credits",
  description: "Image source and license credits for XIJIU Intelligent Equipment website visuals.",
  alternates: { canonical: "/image-credits" },
  robots: { index: false, follow: true },
};

export default function ImageCreditsPage() {
  return (
    <InnerFrame>
      <PlainHero title="Image Credits" kicker="Website information" description="Photograph sources and credits for the application and reference images on this website." />
      <section className="section tight"><div className="wrap">
        <SectionHeading kicker="Source records" title="Photograph credits" />
        <div className="credits-list">{imageCredits.map((item) => <article className="credit-row" key={item.file}>
          <Image src={item.file} width={192} height={120} sizes="(max-width: 640px) 66px, 95px" alt="" loading="lazy" />
          <div><h3>{item.title}</h3><p>{item.artist}</p>
            <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-link"><ExternalLink className="ico" aria-hidden="true" />View original source</a>
          </div>
          <span className="license">{item.license}</span>
        </article>)}</div>
      </div></section>
    </InnerFrame>
  );
}
