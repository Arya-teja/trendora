import { ProductListItem, ProductDetail } from "@/types/product";
import { formatPrice } from "../utils";

type RawProductList = {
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

type RawProductDetail = {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  size: {
    ukuran: string;
  }[];

  images: {
    url: string;
  }[];

  category: {
    slug: string;
    name: string;
  };

  colors: {
    name: string;
    hex: string;
  }[];
};

const PRODUCT_SEED_LIST: RawProductList[] = [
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

const RAW_PRODUCT_DETAIL: RawProductDetail[] = [
  {
    id: 1,
    name: "Basic White Shirt",
    slug: "basic-white-shirt",
    description: "Kaos putih basic",
    price: 199000,
    size: [
      { ukuran: "S" },
      { ukuran: "M" },
      { ukuran: "L" },
      { ukuran: "XL" },
    ],
    category: {
      slug: "shirt",
      name: "Shirt",
    },
    images: [
      { url: "/catalog/shirt.jpg" },
      { url: "/catalog/shoes.jpg" },
      { url: "/catalog/jacket.jpg" },
    ],
    colors: [
      { name: "White", hex: "#fff" },
      { name: "Black", hex: "#000" },
      { name: "Blue", hex: "#0000ff" },
    ],
  },
];

function mapToProductListItem(raw: RawProductList): ProductListItem {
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

function mapToProductDetail(raw: RawProductDetail): ProductDetail {
  return {
    id: raw.id,
    name: raw.name,
    slug: raw.slug,
    description: raw.description,
    category: raw.category,
    size: raw.size,
    price: {
      amount: raw.price,
      formatted: formatPrice(raw.price),
    },
    colors: raw.colors,
    images: raw.images.map((img) => ({ src: img.url, alt: raw.name })),
  };
}

export async function getProducts(
  categorySlug?: string,
): Promise<ProductListItem[]> {
  //kalau tidak ada categorySlug, kembalikan semua produk dari seed data
  const rawProduct = categorySlug
    ? PRODUCT_SEED_LIST.filter(
        (product) => product.categorySlug === categorySlug,
      )
    : PRODUCT_SEED_LIST;
  return rawProduct.map(mapToProductListItem);
}

export async function getProductBySlug(
  // Ambil satu produk berdasarkan slug (DETAIL) // untuk penjelasan lebih lanjut lihat di file product.detail.ts
  slug: string,
): Promise<ProductDetail | null> {
  const rawProduct = RAW_PRODUCT_DETAIL.find(
    (product) => product.slug === slug,
  );
    // Kalau tidak ketemu, kembalikan null 
  if (!rawProduct) {
    return null;
  }
  // Map data mentah ke kontrak UI 
  return mapToProductDetail(rawProduct);
}
