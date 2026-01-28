export type ProductListItem = {
  id: number;
  name: string;
  slug: string;
  price: {
    amount: number;
    formatted: string;
  };
  image: string;
  categorySlug: string;
  colors: ProductColor[];
};

export type ProductColor = {
  name: string;
  hex: string;
};
