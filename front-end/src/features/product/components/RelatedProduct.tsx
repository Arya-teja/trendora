import { ProductListItem } from "@/types/product";
import { ProductCard } from "./ProductCard";
import Link from "next/link";
import { ArrowRight} from "lucide-react";

type RelatedProductProps = {
  related: ProductListItem[];
};

export function RelatedProduct({ related }: RelatedProductProps) {
  if (related.length === 0) {
    return null; // Tidak menampilkan apa pun jika tidak ada produk terkait
  }
  return (
    <div>
      {/* Title and Link */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold ">Produk Serupa</h2>
        <Link
          href="/products"
          className=" flex items-center gap-1 font-mono  hover:underline text-sm text-primary"
        >
          Semua Produk
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Product List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 mt-4">
        {related.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
