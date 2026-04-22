import ProductPage from "@/features/product/pages/ProductPage";
import { parseProductCatalogQuery } from "@/lib/catalog/parse-product-query";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function Page({ searchParams }: PageProps) {
  const resolvedSearchParams = await searchParams;
  const query = parseProductCatalogQuery(resolvedSearchParams);

  // console.log("RAW searchParams:", resolvedSearchParams);
  // console.log("PARSED query:", query);

  return <ProductPage query={query} />;
}
