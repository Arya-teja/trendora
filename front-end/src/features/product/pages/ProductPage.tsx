import { CategorySection } from "../components/CategorySection";
import { CategoryHighlight } from "../components/CategoryHighlight";
import { ProductGrid } from "../components/ProductGrid";

type ProductPageProps = {
  selectedCategory?: string; //diambil dari app router untuk menandai kategori yang aktif
};

const ProductPage = async ({ selectedCategory }: ProductPageProps) => {
  return (
    <div className="px-32">
      <CategorySection activeCategory={selectedCategory} />
      {selectedCategory && (
        <CategoryHighlight categorySlug={selectedCategory} />
      )}

      <ProductGrid selectedCategory={selectedCategory} />
    </div>
  );
};

export default ProductPage;
