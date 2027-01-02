// Switch on the longer lifetime only when the post-commit hook is configured.
export const catalogTag = "hcj-published-products";
export const hasCatalogHook = (process.env.CATALOG_REVALIDATE_SECRET?.length ?? 0) >= 32;
export const catalogVersion = process.env.VERCEL_DEPLOYMENT_ID || "local";
