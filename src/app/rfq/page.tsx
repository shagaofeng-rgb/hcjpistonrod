import { redirect } from "next/navigation";

export default async function RfqPage({ searchParams }: { searchParams: Promise<{ product?: string | string[] }> }) {
  const { product } = await searchParams;
  redirect(typeof product === "string" ? `/contact?${new URLSearchParams({ product })}` : "/contact");
}
