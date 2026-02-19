import { ProductColor } from "./product.color";
import { ProductSize } from "./product.size";

export type ProductDetail = {
  id: number;
  name: string;
  slug: string;
  description: string;
  size: ProductSize[];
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
