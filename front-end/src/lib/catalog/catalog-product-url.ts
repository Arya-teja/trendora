import { ProductCatalogQuery } from "@/types/product-query";

export function generateProductCatalogUrl(
  query: ProductCatalogQuery,
  targetNumber: number,
) {
  const url = new URLSearchParams();
  if (query.category) {
    url.set("category", query.category);
  }

  if (query.search) {
    url.set("search", query.search);
  }

  url.set("sort", query.sort);
  url.set("page", String(targetNumber));
  url.set("limit", String(query.limit));
  return `/product?${url.toString()}`;
}
