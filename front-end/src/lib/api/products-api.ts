import { ProductListItem } from "@/types/product";
import { formatPrice } from "../utils";

type RawProduct = {
  id: number;
  name: string;
  slug: string;
  price: number;
  image: string;
  categorySlug: string;

  colors: {
    name: string;
    hex: string;
  }[];
};

function mapToProductListItem(raw: RawProduct): ProductListItem {
  return {
    id: raw.id,
    name: raw.name,
    slug: raw.slug,
    categorySlug: raw.categorySlug,
    image: raw.image,
    price: {
      amount: raw.price,
      formatted: formatPrice(raw.price),
    },
    colors: raw.colors,
  };
}

const PRODUCT_SEED: RawProduct[] = [
  {
    id: 1,
    name: "Basic White Shirt",
    slug: "basic-white-shirt",
    price: 199000,
    image: "/catalog/shoes.jpg",
    categorySlug: "shirt",
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Brown", hex: "#6E5034" },
      { name: "Navy", hex: "#1F2937" },
    ],
  },
  {
    id: 2,
    name: "Oversized Black Shirt",
    slug: "oversized-black-shirt",
    price: 249000,
    image: "/catalog/shoes.jpg",
    categorySlug: "shirt",
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Gray", hex: "#6B7280" },
      { name: "Navy", hex: "#1F2937" },
    ],
  },
  {
    id: 3,
    name: "Running Shoes Pro",
    slug: "running-shoes-pro",
    price: 799000,
    image: "/catalog/shoes.jpg",
    categorySlug: "shoes",
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Gray", hex: "#6B7280" },
      { name: "Navy", hex: "#1F2937" },
    ],
  },
  {
    id: 4,
    name: "Oversized Black Shirt",
    slug: "oversized-black-shirt",
    price: 249000,
    image: "/catalog/shoes.jpg",
    categorySlug: "shirt",
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Gray", hex: "#6B7280" },
      { name: "Navy", hex: "#1F2937" },
    ],
  },
  {
    id: 5,
    name: "Oversized Black Shirt",
    slug: "oversized-black-shirt",
    price: 249000,
    image: "/catalog/shoes.jpg",
    categorySlug: "shirt",
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Gray", hex: "#6B7280" },
      { name: "Navy", hex: "#1F2937" },
    ],
  },
  {
    id: 6,
    name: "Oversized Black Shirt",
    slug: "oversized-black-shirt",
    price: 249000,

    image: "/catalog/shoes.jpg",
    categorySlug: "shirt",
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Gray", hex: "#6B7280" },
      { name: "Navy", hex: "#1F2937" },
    ],
  },
];

export async function getProducts(
  categorySlug?: string,
): Promise<ProductListItem[]> {
  
  //kalau tidak ada categorySlug, kembalikan semua produk dari seed data
  const rawProduct = categorySlug
    ? PRODUCT_SEED.filter((product) => product.categorySlug === categorySlug)
    : PRODUCT_SEED;
  return rawProduct.map(mapToProductListItem);
}
