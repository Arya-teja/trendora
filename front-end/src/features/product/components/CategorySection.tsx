import { getCategories } from "@/lib/api/categories";
import { CatalogCard } from "@/components/catalog/CatalogCard";
import { categoryUrl } from "@/lib/routes";

type CategorySectionProps = {
  activeCategory?: string;
};

export const CategorySection = async ({
  activeCategory,
}: CategorySectionProps) => {
  const categories = await getCategories();
  return (
    <section>
      <div className="my-8">
        {/* catalog grid */}
        <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-6 gap-6  ">
          {categories.map((category) => (
            <CatalogCard
              key={category.id}
              category={category}
              isActive={category.slug === activeCategory}
              href={categoryUrl(category.slug)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
