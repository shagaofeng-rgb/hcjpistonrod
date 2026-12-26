import { timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { catalogTag, hasCatalogHook } from "@/lib/catalog-policy";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const expected = Buffer.from("Bearer " + process.env.CATALOG_REVALIDATE_SECRET);
  const supplied = Buffer.from(request.headers.get("authorization") ?? "");
  if (!hasCatalogHook || expected.length !== supplied.length || !timingSafeEqual(expected, supplied)) {
    return new Response(null, { status: 401 });
  }
  revalidateTag(catalogTag, { expire: 0 });
  revalidatePath("/products");
  revalidatePath("/products/[slug]", "page");
  revalidatePath("/sitemap.xml");
  revalidatePath("/sitemap-products.xml");
  revalidatePath("/sitemap-categories.xml");
  return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
