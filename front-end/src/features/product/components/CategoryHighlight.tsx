type CategoryHighlightProps = {
  categorySlug: string;
};

const CATEGORY_BANNER: Record<
  string,
  { title: string; description: string; imageURL: string } // data type nya
> = {
  jeans: {
    title: "Shirt Collection",
    description:
      "Explore our exclusive collection of shirts, crafted with precision and style for every occasion.",
    imageURL: "/catalog/ripped-jeans.jpg",
  },
  shirt: {
    title: "Shirt Collection",
    description:
      "Explore our exclusive collection of shirts, crafted with precision and style for every occasion.",
    imageURL: "/catalog/shirt.jpg",
  },
  shoes: {
    title: "Shirt Collection",
    description:
      "Explore our exclusive collection of shirts, crafted with precision and style for every occasion.",
    imageURL: "/catalog/shoes.jpg",
  },
  jacket: {
    title: "Shirt Collection",
    description:
      "Explore our exclusive collection of shirts, crafted with precision and style for every occasion.",
    imageURL: "/catalog/jacket.jpg",
  },
  bag: {
    title: "Shirt Collection",
    description:
      "Explore our exclusive collection of shirts, crafted with precision and style for every occasion.",
    imageURL: "/catalog/bag.jpg",
  },
  accessories: {
    title: "Shirt Collection",
    description:
      "Explore our exclusive collection of shirts, crafted with precision and style for every occasion.",
    imageURL: "/catalog/accessories.jpg",
  },
};

export function CategoryHighlight({ categorySlug }: CategoryHighlightProps) {
    const category = CATEGORY_BANNER[categorySlug];
    if (!category) return null;
    return (
         <section className=" w-auto rounded-3xl overflow-hidden mx-14">
      <div className="relative h-[280px] w-full">
        <img
          src={category.imageURL}
          alt={category.title}
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center px-12">
          <h3 className="text-3xl font-bold text-white">
            {category.title}
          </h3>
          <p className="mt-2 max-w-xl text-white/90">
            {category.description}
          </p>
        </div>
      </div>
    </section>
    );
}