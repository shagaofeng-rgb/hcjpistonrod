import { Mail, MapPin, MessageCircle } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { getPublishedProducts } from "@/lib/product-content";
import { site } from "@/lib/site";
import type { Product } from "../../../data/products";
import { BrandLockup, InnerHeader } from "./inner-header";
import { productFamily } from "./product-families";
import "./inner.css";

const footerProducts = [
  ["/products/honed-tube", "Honed tubes"],
  ["/products/chrome-plated-rod", "Chrome plated rods"],
  ["/products/piston-rod", "Finished piston rods"],
] as const;

const footerResources = [
  ["/about", "About XIJIU"],
  ["/industries", "Industries"],
  ["/why-xijiu", "Why Xijiu"],
  ["/blog", "Technical blog"],
  ["/news", "News"],
] as const;

export async function InnerFrame({ children, products }: { children: ReactNode; products?: Product[] }) {
  const catalog = products ?? await getPublishedProducts();
  const menu = catalog.flatMap((item) => {
    const family = productFamily(item);
    return family ? [{ slug: item.slug, name: item.name, family }] : [];
  });
  const footerLinks = footerProducts.filter(([href]) => catalog.some((item) => `/products/${item.slug}` === href));

  return (
    <div className="xi-inner">
      <div className="inner-site">
        <a href="#site-content" className="skip-inner sr-only focus:not-sr-only focus:absolute">Skip to content</a>
        <InnerHeader products={menu} />
        <main id="site-content" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            <div className="footer-cols">
              <div><BrandLockup /><p>Piston rods, hard chrome plated rods, honed tubes and drawing-based hydraulic components for OEM machinery.</p></div>
              <div><h2>Products</h2><ul>{(footerLinks.length ? footerLinks : [["/products", "Product catalog"]]).map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></div>
              <div><h2>Resources</h2><ul>{footerResources.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></div>
              <div>
                <h2>Contact</h2>
                <ul>
                  <li><a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle className="ico" aria-hidden="true" /> {site.telLabel}</a></li>
                  <li><a href={`mailto:${site.email}`}><Mail className="ico" aria-hidden="true" /> {site.email}</a></li>
                  <li><a href={site.googleMapsUrl} target="_blank" rel="noopener noreferrer"><MapPin className="ico" aria-hidden="true" /> {site.address}</a></li>
                </ul>
              </div>
            </div>
            <div className="footer-bottom">
              <span>© {new Date().getUTCFullYear()} Nantong HCJ · XIJIU Intelligent Equipment</span>
              <span><Link href="/privacy-policy">Privacy Policy</Link> &nbsp;·&nbsp; <Link href="/image-credits">Image Credits</Link></span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
