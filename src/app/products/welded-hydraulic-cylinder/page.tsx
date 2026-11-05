import type { Metadata } from "next";
import { ProductCategoryTemplate } from "@/components/product-category-template";

export const metadata: Metadata = {
  title: "Welded Hydraulic Cylinder Manufacturer",
  description: "Compact, durable, and customizable welded hydraulic cylinders for mobile and industrial hydraulic systems.",
  alternates: { canonical: "/products/welded-hydraulic-cylinder" },
  robots: { index: false, follow: true },
};

export default function Page() {
  return <ProductCategoryTemplate slug="welded-hydraulic-cylinder" />;
}
