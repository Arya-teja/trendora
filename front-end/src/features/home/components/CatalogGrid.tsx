import { getCategories } from "@/lib/api/categories";
import { CatalogCard } from "@/components/catalog/CatalogCard";

export const CatalogGrid = async () => {
  const categories = await getCategories();
  return (
    <div className="my-12">
      {/* title */}
      <div>
        <h2 className="text-3xl font-extrabold text-center mt-8">
          Featured Products
        </h2>
      </div>
      {/* catalog grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-20 my-8 ">
        {categories.map((category) => (
          <CatalogCard key={category.id} category={category} />
        ))}
      </div>
    </div>
  );
};
