import type { Product } from "../../../data/products";

export const families = {
  tube: { label: "Honed & SRB tubes", name: "Cylinder barrel tube" },
  rod: { label: "Chrome plated rods", name: "Chrome plated rod" },
  piston: { label: "Finished piston rods", name: "Finished piston rod" },
} as const;

export type ProductFamily = keyof typeof families;

export function productFamily(product: Product): ProductFamily | undefined {
  if (product.slug === "piston-rod") return "piston";
  if (product.category === "honed-tube") return "tube";
  if (product.category === "chrome-plated-rod") return "rod";
}

const glyphs = {
  rod: <>
    <path d="m5 16 10-10a3 3 0 0 1 4 4L9 20" />
    <path d="M5 16c-1.6 1.7-1.8 3.4-.8 4.4 1 1 2.8.7 4.8-.4 1.6-1.7 1.6-3.5.6-4.5-1-1-2.8-.8-4.6.5Z" />
  </>,
  tube: <>
    <ellipse cx="8" cy="16" rx="4.8" ry="4.8" />
    <ellipse cx="8" cy="16" rx="2.2" ry="2.2" />
    <path d="m4.6 12.6 8.5-8.5a4.8 4.8 0 0 1 6.8 6.8l-8.5 8.5" />
  </>,
  piston: <>
    <path d="m3.5 16 9.7-9.7 4.5 4.5L8 20.5H3.5V16Z" />
    <path d="m13.2 6.3 2-2 4.5 4.5-2 2m-2.5-6.5 1.7-1.7a1 1 0 0 1 1.4 0l3.1 3.1a1 1 0 0 1 0 1.4l-1.7 1.7M6 16l2 2m.1-4.1 2 2m.1-4.1 2 2" />
  </>,
};

export function ProductGlyph({ family }: { family: ProductFamily }) {
  return (
    <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {glyphs[family]}
    </svg>
  );
}
