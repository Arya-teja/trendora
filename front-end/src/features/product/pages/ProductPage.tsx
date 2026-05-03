import { CategorySection } from "../components/CategorySection";
import { CategoryHighlight } from "../components/CategoryHighlight";
import { ProductGrid } from "../components/ProductGrid";
import { ProductCatalogQuery } from "@/types/product-query";
import ProductCatalogPagination from "../components/ProductCatalogPagination";
import { getProducts } from "@/lib/api/products-api";

type ProductPageProps = {
  query: ProductCatalogQuery; //diambil dari app router untuk menandai kategori yang aktif
};

export async function ProductPage({ query }: ProductPageProps) {
  const products = await getProducts(query);
  return (
    <div className="px-32">
      {/* Debug sederhana agar kamu lihat parser + flow URL sudah benar */}
      <pre className="mb-6 rounded-lg bg-gray-100 p-4 text-sm">
        {JSON.stringify(query, null, 2)}
      </pre>
      <CategorySection activeCategory={query.category} />
      {query.category && <CategoryHighlight categorySlug={query.category} />}

      <ProductGrid products={products.items} />

      {/* Pagination */}
      <ProductCatalogPagination
        query={query}
        totalPages={products.meta.totalPages}
      />

      {/* footer */}
      <div className="mt-10 flex flex-col items-center justify-center gap-4 rounded-lg bg-gray-100 p-6 text-center">
        <p className="text-sm text-gray-600">
          &copy; 2024 Trendora. All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default ProductPage;
