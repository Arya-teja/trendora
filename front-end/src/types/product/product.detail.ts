import { ProductColor } from "./product.color";

export type ProductDetail = {
  id: number;
  name: string;
  slug: string;
  description: string;
  size: {
    ukuran: string;
  }[];
  images: {
    src: string;
    alt: string;
  }[];
  category: {
    slug: string;
    name: string;
  };
  price: {
    amount: number;
    formatted: string;
  };
  colors: ProductColor[];
};
