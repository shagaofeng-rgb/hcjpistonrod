import { ArrowRight, CircleDot, Layers, Ruler, Settings2, ShieldCheck } from "lucide-react";
import Link from "next/link";
import type { Product } from "../../../data/products";
import { getProductEditorial } from "@/lib/product-editorial";
import { CatalogFilter } from "./catalog-filter";
import { families, ProductGlyph, productFamily } from "./product-families";
import { ProductGallery } from "./product-gallery";
import {
  Breadcrumb, Checklist, CtaBand, Eyebrow, FAQ, Photo, QuoteLink, SectionHeading, SectionNav, SpecTable, SplitHero, TextLink, factoryPhoto, photoTitle,
} from "./primitives";

type ProductTuning = { kicker: string; intro: string; review: string[]; processImage: string };

const productTuning: Record<string, ProductTuning> = {
  "honed-tube": { kicker: "Cylinder barrel tube", intro: "Precision-finished steel tube for hydraulic cylinder barrels. Review the bore finish, material and cut length together.", review: ["Material grade", "ID, OD and wall thickness", "Bore tolerance and finish", "Cut length, quantity and destination"], processImage: "raw-material-stock" },
  "st52-honed-tube": { kicker: "ST52 · Honed inner bore", intro: "ST52 cylinder barrel tube reviewed to the required bore condition, geometry and cut length.", review: ["ST52 grade callout", "ID, OD and wall thickness", "Bore tolerance and roughness", "Cut length and inspection record"], processImage: "raw-material-stock" },
  "ck45-honed-tube": { kicker: "CK45 · Honed inner bore", intro: "CK45 tube for cylinder barrels that call for a specific material grade and finished inner bore.", review: ["CK45 grade callout", "ID, OD and machining allowance", "Wall, length and bore tolerance", "Inner-surface requirement and quantity"], processImage: "raw-material-stock" },
  "skived-and-roller-burnished-tube": { kicker: "SRB · Cylinder barrel tube", intro: "Cylinder barrel tube with a skived and roller burnished bore for drawing-specific hydraulic assemblies.", review: ["Tube grade and bore finish", "ID, OD and wall thickness", "Cut length and straightness", "Inspection and packing requirements"], processImage: "raw-material-stock" },
  "chrome-plated-rod": { kicker: "Precision rod · Hard chrome", intro: "Hard chrome plated steel rod for hydraulic cylinders. Specify the finished diameter, surface and end features together.", review: ["Material grade", "Finished diameter and length", "Chrome layer and straightness requirements", "End machining, quantity and application"], processImage: "polishing-line" },
  "ck45-chrome-plated-rod": { kicker: "CK45 · Hard chrome plated", intro: "CK45 hard chrome plated rod for hydraulic cylinder assemblies requiring a drawing-specific finish and end machining.", review: ["CK45 material callout", "Finished diameter and length", "Chrome and surface requirement", "Straightness, tolerances and end details"], processImage: "polishing-line" },
  "20mnv6-chrome-plated-rod": { kicker: "20MnV6 · Hard chrome plated", intro: "20MnV6 hard chrome plated rod for hydraulic cylinder projects that specify this material grade.", review: ["20MnV6 material callout", "Finished diameter, length and tolerance", "Chrome and surface requirement", "End features and documentation"], processImage: "polishing-workshop" },
  "induction-hardened-chrome-rod": { kicker: "Induction hardened · Hard chrome", intro: "A surface-hardened rod with a hard chrome finish, reviewed around the required hardened condition and final geometry.", review: ["Material and hardening requirement", "Hardness evidence or case depth if specified", "Diameter, length and straightness", "Chrome finish and end features"], processImage: "heat-treatment-line" },
  "hollow-chrome-plated-rod": { kicker: "Hollow geometry · Chrome plated OD", intro: "Chrome plated rod with an internal bore for special cylinder designs. Review OD, ID and wall geometry from the same drawing.", review: ["Section drawing with OD and ID", "Wall thickness and finished length", "Chrome on OD and bore protection", "End machining and tolerances"], processImage: "cnc-machining-line" },
  "piston-rod": { kicker: "Drawing-based component", intro: "Finished rods reviewed to your drawing for hydraulic cylinder assembly.", review: ["Material grade and finished dimensions", "Surface finish and straightness", "Threads, shoulders, grooves or holes", "Quantity, application and packing"], processImage: "cnc-machining-line" },
};

function tuningFor(product: Product): ProductTuning {
  return productTuning[product.slug] ?? {
    kicker: "Hydraulic component",
    intro: product.shortDescription || product.definition,
    review: ["Material and finished dimensions", "Surface and tolerance requirements", "Quantity and application"],
    processImage: "cnc-machining-line",
  };
}

export function productChecklist(slug?: string) {
  return (slug ? productTuning[slug]?.review : undefined) ?? ["Product, material and drawing", "Key dimensions and tolerances", "Surface, bore or machining requirements", "Quantity, application and destination"];
}

export function productCover(product: Product) {
  // The approved material photos for these items show raw stock, with that context in the caption.
  return ["ck45-honed-tube", "skived-and-roller-burnished-tube"].includes(product.slug)
    ? factoryPhoto("raw-material-stock") : product.image;
}

export function InnerProductCard({ product }: { product: Product }) {
  const href = `/products/${product.slug}`;
  const family = productFamily(product);
  const src = productCover(product);
  return (
    <article className="product-card">
      <Link href={href} aria-label={`View ${product.name}`}><Photo src={src} alt={photoTitle(src) ?? product.name} sizes="(max-width: 640px) 95vw, (max-width: 890px) 48vw, 400px" /></Link>
      <div className="card-content">
        <span className="tiny-label">{family ? <><ProductGlyph family={family} /> {families[family].name}</> : "Hydraulic component"}</span>
        <h3><Link href={href}>{product.name}</Link></h3>
        <p>{tuningFor(product).intro}</p>
        <TextLink href={href}>View specifications</TextLink>
      </div>
    </article>
  );
}

export function CatalogView({ products }: { products: Product[] }) {
  return (
    <>
      <SplitHero title="Hydraulic components, built to drawing" crumbLabel="Products" kicker="Product catalog"
        description="Honed tubes, hard chrome plated rods and finished piston rods for hydraulic cylinder production."
        src={factoryPhoto("chrome-rod-stock")} dark className="catalog-hero">
        <div className="actions"><a href="#catalog" className="btn light">Browse Products<ArrowRight className="ico" aria-hidden="true" /></a><QuoteLink label="Discuss Your Drawing" /></div>
      </SplitHero>
      <section className="section" id="catalog"><div className="wrap">
        <SectionHeading kicker="Find your component" title="Browse by product family" description="Choose a component, then review its material, finish and drawing requirements." />
        <CatalogFilter cards={products.flatMap((product) => {
          const family = productFamily(product);
          return family ? [{ slug: product.slug, family, card: <InnerProductCard product={product} /> }] : [];
        })} />
      </div></section>
      <CtaBand title="Have a component drawing?" description="Send the material, dimensions and surface requirements for technical review." />
    </>
  );
}

function engineeringSheet(product: Product) {
  const spec = product.specs;
  const family = productFamily(product);
  const material = spec.Material || "Per approved drawing";
  const length = spec.Length || spec["Stroke Length"] || "Per approved drawing";
  const inspection = spec.Inspection || spec.Testing || "Dimensional and surface checks per order";
  const packing = spec.Packing || spec.Packaging || "Protected export packing";
  const tubeFinish = spec["Bore finish"] || (product.slug === "skived-and-roller-burnished-tube" ? "Skived and roller burnished" : "Honed inner bore");
  const rodFinish = spec["Surface Treatment"] || spec["Surface condition"] || (family === "rod" ? "Hard chrome plated outer surface" : "Per specification");
  const hollow = product.slug === "hollow-chrome-plated-rod";
  const piston = family === "piston";
  const finish = family === "tube" ? tubeFinish : rodFinish;
  let rows: [string, string][];

  if (family === "tube") {
    rows = [
      ["Material grade", material],
      ["Inner diameter (ID)", spec["Inner diameter (ID)"] || "Per drawing or order specification"],
      ["Outer diameter (OD) / wall", spec["Outer diameter (OD) / wall"] || "Per cylinder barrel drawing"],
      ["Finished length", length],
      ["Bore finish", tubeFinish],
      ["Bore tolerance / roughness", spec["Bore tolerance / roughness"] || "Confirm the required values with the drawing"],
    ];
  } else {
    rows = [
      ["Material grade", material],
      hollow
        ? ["Outer and inner diameter", spec["Outer and inner diameter"] || "OD, ID and wall thickness per sectional drawing"]
        : ["Finished diameter", spec["Finished diameter"] || "Per approved drawing or order specification"],
      ["Finished length", length],
      ["Surface condition", rodFinish],
    ];
    if (product.slug === "induction-hardened-chrome-rod") {
      rows.push(["Hardening requirement", spec["Hardening requirement"] || "Confirm hardness, case depth and inspection evidence if specified"]);
    }
    rows.push(
      ["Tolerance / straightness", spec["Tolerance / straightness"] || "Per approved drawing"],
      ["End machining", piston ? "Threads, shoulders, grooves or holes per drawing" : spec["End machining"] || "Per drawing where required"],
    );
  }
  rows.push(["Inspection", inspection], ["Packing", packing]);

  return {
    rows: productTuning[product.slug] ? rows : Object.entries(spec).filter(([, value]) => value.trim()),
    material: piston ? "Per drawing" : material,
    finish: piston ? "Per specification" : finish,
    geometry: family === "tube" ? "ID, OD and wall per drawing" : piston ? "Threads, shoulders and grooves" : "Per drawing",
  };
}

function galleryFor(product: Product) {
  const family = productFamily(product);
  let workshop = family ? ["chrome-rod-stock", "cnc-machining-line"] : [];
  if (product.slug === "piston-rod") workshop = ["machined-rod-ends-front", "cnc-machining-line"];
  if (family === "tube") workshop = ["workshop-overview", "cnc-machining-line"];
  if (product.slug === "induction-hardened-chrome-rod") workshop = ["chrome-rod-stock", "polishing-line"];
  return [...new Set([productCover(product), ...workshop.map(factoryPhoto)])].map((src) => {
    const caption = photoTitle(src);
    return { src, caption: caption ?? product.name, stamp: caption ? "XIJIU WORKSHOP" : "COMPONENT DETAIL" };
  });
}

export function ProductDetailView({ product, products }: { product: Product; products: Product[] }) {
  const editorial = getProductEditorial(product);
  const tuning = tuningFor(product);
  const family = productFamily(product);
  const tube = family === "tube";
  const sheet = engineeringSheet(product);
  const quick = [
    { label: "Material", value: sheet.material, Icon: Layers },
    { label: tube ? "Bore finish" : "Surface", value: sheet.finish, Icon: Settings2 },
    { label: tube ? "Geometry" : "End machining", value: sheet.geometry, Icon: Ruler },
  ];
  const variants = ["honed-tube", "chrome-plated-rod"].includes(product.slug)
    ? products.filter((item) => item.slug !== product.slug && productFamily(item) === family)
    : [];
  const related = (variants.length ? variants : editorial.related.flatMap((slug) => products.filter((item) => item.slug === slug))).slice(0, 3);
  const workshop = factoryPhoto(tuning.processImage);
  const links = [
    ["specifications", "Specifications"], ["manufacturing", "Manufacturing"], ["inspection", "Inspection"], ["applications", "Applications"],
    ...(editorial.faqs.length ? [["faq", "FAQ"]] as const : []),
  ] as const;

  return (
    <>
      <section className="product-hero"><div className="wrap">
        <Breadcrumb title={product.name} ancestors={[["/products", "Products"]]} />
        <div className="product-overview">
          <div className="hero-text product-intro"><Eyebrow>{tuning.kicker}</Eyebrow><h1>{product.name}</h1><p className="lead">{tuning.intro}</p></div>
          <ProductGallery key={product.slug} photos={galleryFor(product)} />
          <div className="hero-text product-decisions">
            <dl className="spec-peek">
              {quick.map(({ label, value, Icon }) => <div key={label}><dt><Icon className="ico" aria-hidden="true" />{label}</dt><dd>{value}</dd></div>)}
            </dl>
            <div className="actions">
              <QuoteLink product={product.slug} />
              <a href="#specifications" className="btn link">View specifications<ArrowRight className="ico" aria-hidden="true" /></a>
            </div>
            <small className="hero-footnote">Manufactured by Jiangsu Xijiu · Export support by Nantong HCJ</small>
          </div>
        </div>
      </div></section>
      <SectionNav links={links} />
      <section className="section tight" id="specifications"><div className="wrap">
        <SectionHeading kicker="Specification sheet" title="Technical specifications" />
        <div className="tech-grid">
          {sheet.rows.length ? <SpecTable rows={sheet.rows} /> : <p>Send a drawing to confirm the technical specifications for your order.</p>}
          <aside className="sheet-aside"><Eyebrow>RFQ checklist</Eyebrow><h3>Prepare your inquiry</h3>
            <Checklist items={tuning.review} /><QuoteLink product={product.slug} label="Send Drawing / Specification" />
          </aside>
        </div>
      </div></section>
      {family && variants.length > 0 && <section className="section tight ruled"><div className="wrap">
        <SectionHeading kicker="Compare options" title={tube ? "Tube material and bore options" : "Rod material and finish options"} />
        <div className="feature-rows">{variants.map((variant) => <article className="feature-row" key={variant.slug}>
          <ProductGlyph family={family} /><h3><Link href={`/products/${variant.slug}`}>{variant.name}</Link></h3><p>{tuningFor(variant).intro}</p>
        </article>)}</div>
      </div></section>}
      <section className="section mist" id="manufacturing"><div className="wrap split top">
        <div><SectionHeading kicker="Production route" title="Manufacturing & finishing" description={editorial.manufacturing} />
          <ol className="process-list">{product.process.map((step, index) => <li key={step}><span className="number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><strong>{step}</strong></li>)}</ol>
        </div>
        <Photo src={workshop} caption={photoTitle(workshop)} stamp="FACTORY CONTEXT" />
      </div></section>
      <section className="section tight" id="inspection"><div className="wrap split top">
        <SectionHeading kicker="Quality review" title="Inspection & packing" description={editorial.inspection} />
        <div className="inspection-list">{product.quality.map((step) => <div key={step}><ShieldCheck className="ico" aria-hidden="true" />{step}</div>)}</div>
      </div></section>
      <section className="section tight ruled" id="applications"><div className="wrap">
        <SectionHeading kicker="Where it fits" title="Applications" description={editorial.whyItMatters} />
        <ul className="applications">{editorial.applications.map((item) => <li key={item}><CircleDot className="ico" aria-hidden="true" />{item}</li>)}</ul>
      </div></section>
      {editorial.faqs.length > 0 && <section className="section tight mist" id="faq"><div className="wrap"><SectionHeading title="Questions buyers ask" /><FAQ items={editorial.faqs} /></div></section>}
      <section className="section tight"><div className="wrap">
        <div className="section-head row"><div><Eyebrow>Product catalog</Eyebrow><h2>Related components</h2></div><TextLink href="/blog">Related News &amp; Technical Resources</TextLink></div>
        <div className="grid-3">{related.map((item) => <InnerProductCard key={item.slug} product={item} />)}</div>
      </div></section>
      <CtaBand title="Send your drawing for review" description="Include the material, dimensions, surface requirements, quantity and application." product={product.slug} />
    </>
  );
}
