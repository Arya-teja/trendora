import { getProductBySlug } from "@/lib/api/products-api";
import { notFound } from "next/navigation";
import { ProductDetailView } from "@/features/product/components/ProductDetail";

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
  // Jika produk tidak ditemukan, tampilkan halaman 404
  if (!product) {
    notFound();
  }
  return <ProductDetailView product={product} />;
}
