import { ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import { InnerFrame } from "@/components/inner/inner-frame";
import { Photo, factoryPhoto } from "@/components/inner/primitives";

export default function NotFound() {
  return (
    <InnerFrame>
      <section className="error-page plain-hero"><div className="wrap split">
        <div className="hero-text">
          <span className="error-code" aria-hidden="true">404</span><h1>Page not found</h1>
          <p className="lead">This address may have changed. Browse the product catalog or search for the component you need.</p>
          <div className="actions">
            <Link className="btn primary" href="/products">Browse Products<ArrowRight className="ico" aria-hidden="true" /></Link>
            <Link className="btn secondary" href="/search"><Search className="ico" aria-hidden="true" />Search XIJIU</Link>
          </div>
        </div>
        <Photo src={factoryPhoto("machined-rod-ends-front")} caption="Machined rod ends · XIJIU workshop" eager />
      </div></section>
    </InnerFrame>
  );
}
