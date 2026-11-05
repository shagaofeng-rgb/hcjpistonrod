"use client";

import { ArrowRight, ArrowUpRight, ChevronDown, Mail, Menu, MessageCircle, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { navItems, site } from "@/lib/site";
import { families, ProductGlyph, type ProductFamily } from "./product-families";

export type MenuProduct = { name: string; slug: string; family: ProductFamily };

const pages = navItems.filter(({ href }) => href !== "/products");

export function InnerHeader({ products }: { products: MenuProduct[] }) {
  const path = usePathname();
  const [menu, setMenu] = useState<"products" | "mobile" | null>(null);
  const header = useRef<HTMLElement>(null);
  const productToggle = useRef<HTMLButtonElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const productId = useId();
  const mobileId = useId();

  useEffect(() => {
    if (!menu) return;
    const onPointer = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setMenu(null);
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenu(null);
      (menu === "products" ? productToggle : mobileToggle).current?.focus();
    };
    const desktop = matchMedia("(min-width: 891px)");
    const onResize = () => setMenu(null);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onEscape);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onEscape);
      desktop.removeEventListener("change", onResize);
    };
  }, [menu]);

  const active = (href: string) => path === href || (href !== "/" && path.startsWith(href + "/"));
  const pageLink = ({ href, label }: (typeof navItems)[number]) => (
    <Link key={href} href={href} aria-current={active(href) ? "page" : undefined} onClick={() => setMenu(null)}>{label}</Link>
  );

  return (
    <>
      <div className="site-utility"><div className="wrap">
        <span>XIJIU INTELLIGENT EQUIPMENT</span>
        <div className="utility-contact">
          <a className="email-top" href={`mailto:${site.email}`}><Mail className="ico" aria-hidden="true" />{site.email}</a>
          <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle className="ico" aria-hidden="true" />WhatsApp</a>
        </div>
      </div></div>
      <header ref={header} className="site-header">
        <div className="wrap site-nav-row">
          <BrandLockup />
          <nav className="site-nav" aria-label="Main navigation">
            {pageLink(pages[0])}
            <div
              className="nav-products"
              onPointerEnter={(event) => { if (event.pointerType === "mouse") setMenu("products"); }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse" && !event.currentTarget.querySelector(":focus-visible")) setMenu(null);
              }}
              onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setMenu(null); }}
            >
              <button ref={productToggle} type="button" className="nav-toggle" data-current={active("/products") || undefined} aria-expanded={menu === "products"} aria-controls={productId}
                onClick={() => setMenu(menu === "products" ? null : "products")}>
                Products<ChevronDown className="ico" aria-hidden="true" />
              </button>
              <div className="nav-drop" id={productId} hidden={menu !== "products"}>
                {(Object.keys(families) as ProductFamily[]).map((family) => {
                  const entries = products.filter((product) => product.family === family);
                  if (!entries.length) return null;
                  return (
                    <section key={family}>
                      <strong><ProductGlyph family={family} /> {families[family].label}</strong>
                      {entries.map(({ name, slug }) => pageLink({ label: name, href: `/products/${slug}` }))}
                    </section>
                  );
                })}
                <Link className="text-link" href="/products" onClick={() => setMenu(null)}>View product catalog<ArrowRight className="ico" aria-hidden="true" /></Link>
              </div>
            </div>
            {pages.slice(1).map(pageLink)}
          </nav>
          <div className="site-nav-actions">
            <Link className="btn primary" href="/contact" aria-label="Request a Quote" onClick={() => setMenu(null)}>
              <span className="quote-long">Request a Quote</span><span className="quote-short">Quote</span><ArrowUpRight className="ico" aria-hidden="true" />
            </Link>
            <div className="compact-nav">
              <button ref={mobileToggle} type="button" className="icon-btn" aria-label={menu === "mobile" ? "Close navigation" : "Open navigation"} aria-expanded={menu === "mobile"} aria-controls={mobileId} onClick={() => setMenu(menu === "mobile" ? null : "mobile")}>
                {menu === "mobile" ? <X className="ico" aria-hidden="true" /> : <Menu className="ico" aria-hidden="true" />}
              </button>
              <nav className="nav-drop" id={mobileId} aria-label="Mobile navigation" hidden={menu !== "mobile"}>{navItems.map(pageLink)}</nav>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export function BrandLockup() {
  return (
    <Link className="brand-lockup" href="/" aria-label="XIJIU home">
      <Image src="/xijiu-logo.png" alt="" width={43} height={43} />
      <span><b>NANTONG HCJ</b><small>XIJIU Intelligent Equipment</small></span>
    </Link>
  );
}
