import ProductPage from "@/features/product/pages/ProductPage";

type PageProps = {
  searchParams: Promise<{
    category?: string;
  }>;
};

export default async function Page(props: PageProps) {
  const searchParams = await props.searchParams;
  const categoryFromUrl = searchParams.category;

  return <ProductPage selectedCategory={categoryFromUrl} />;
}
