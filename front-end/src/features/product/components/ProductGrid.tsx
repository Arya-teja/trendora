import { getProducts } from "@/lib/api/products-api";
import { ProductCard } from "@/features/product/components/ProductCard";


type ProductGridProps = {
  selectedCategory?: string;
};

export async function ProductGrid({ selectedCategory }: ProductGridProps) {
  const products = await getProducts(selectedCategory);
  return (
    <div className="my-12 ">   
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            href={`/product/${product.slug}`}
          />
        ))}
      </div>
    </div>
  );
}
