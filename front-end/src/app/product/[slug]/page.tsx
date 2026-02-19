import { getProductBySlug } from "@/lib/api/products-api";
import { getRelatedProducts } from "@/lib/api/products-api";
import { notFound } from "next/navigation";
import { ProductDetailView } from "@/features/product/components/ProductDetail";
import { RelatedProduct } from "@/features/product/components/RelatedProduct";

type ProductDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  // Await params karena di Next.js 15, params adalah Promise
  const { slug } = await params;
  // Ambil data produk berdasarkan slug
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = await getRelatedProducts(product.id)

  return (
    <div className="px-32">
      <ProductDetailView product={product} />
      <RelatedProduct related={relatedProducts} />
    </div>
  );
}
