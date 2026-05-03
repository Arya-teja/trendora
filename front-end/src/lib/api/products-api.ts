import { ProductListItem, ProductDetail } from "@/types/product";
import { formatPrice } from "../utils";
import { paginateItems } from "../catalog/paginate-items";
import { ProductCatalogQuery } from "@/types/product-query";

type RawProductSeed = {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;

  images: {
    url: string;
  }[];

  category: {
    slug: string;
    name: string;
  };

  size: {
    ukuran: string;
  }[];

  colors: {
    name: string;
    hex: string;
  }[];
};

const PRODUCT_SEED: RawProductSeed[] = [
  {
    id: 1,
    name: "Basic White Shirt",
    slug: "basic-white-shirt",
    description: "Kaos putih basic",
    price: 199000,
    size: [{ ukuran: "S" }, { ukuran: "M" }, { ukuran: "L" }, { ukuran: "XL" }],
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
  {
    id: 2,
    name: "Basic White Shirt",
    slug: "basic-white-shirt",
    description: "Kaos putih basic",
    price: 199000,
    size: [{ ukuran: "S" }, { ukuran: "M" }, { ukuran: "L" }, { ukuran: "XL" }],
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
  {
    id: 3,
    name: "Basic White Shirt",
    slug: "basic-white-shirt",
    description: "Kaos putih basic",
    price: 199000,
    size: [{ ukuran: "S" }, { ukuran: "M" }, { ukuran: "L" }, { ukuran: "XL" }],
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
  {
    id: 4,
    name: "Basic White Shirt",
    slug: "basic-white-shirt",
    description: "Kaos putih basic",
    price: 199000,
    size: [{ ukuran: "S" }, { ukuran: "M" }, { ukuran: "L" }, { ukuran: "XL" }],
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
  {
    id: 5,
    name: "Basic White Shirt",
    slug: "basic-white-shirt",
    description: "Kaos putih basic",
    price: 199000,
    size: [{ ukuran: "S" }, { ukuran: "M" }, { ukuran: "L" }, { ukuran: "XL" }],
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
  {
    id: 6,
    name: "Basic White Shirt",
    slug: "basic-white-shirt",
    description: "Kaos putih basic",
    price: 199000,
    size: [{ ukuran: "S" }, { ukuran: "M" }, { ukuran: "L" }, { ukuran: "XL" }],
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
  {
    id: 7,
    name: "Basic White Shirt",
    slug: "basic-white-shirt",
    description: "Kaos putih basic",
    price: 199000,
    size: [{ ukuran: "S" }, { ukuran: "M" }, { ukuran: "L" }, { ukuran: "XL" }],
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
  {
    id: 8,
    name: "Basic White Shirt",
    slug: "basic-white-shirt",
    description: "Kaos putih basic",
    price: 199000,
    size: [{ ukuran: "S" }, { ukuran: "M" }, { ukuran: "L" }, { ukuran: "XL" }],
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
  {
    id: 9,
    name: "Basic White Shirt",
    slug: "basic-white-shirt",
    description: "Kaos putih basic",
    price: 199000,
    size: [{ ukuran: "S" }, { ukuran: "M" }, { ukuran: "L" }, { ukuran: "XL" }],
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
  {
    id: 10,
    name: "Basic White Shirt",
    slug: "basic-white-shirt",
    description: "Kaos putih basic",
    price: 199000,
    size: [{ ukuran: "S" }, { ukuran: "M" }, { ukuran: "L" }, { ukuran: "XL" }],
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
  {
    id: 11,
    name: "Basic White Shirt",
    slug: "basic-white-shirt",
    description: "Kaos putih basic",
    price: 199000,
    size: [{ ukuran: "S" }, { ukuran: "M" }, { ukuran: "L" }, { ukuran: "XL" }],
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
  {
    id: 12,
    name: "Basic White Shirt",
    slug: "basic-white-shirt",
    description: "Kaos putih basic",
    price: 199000,
    size: [{ ukuran: "S" }, { ukuran: "M" }, { ukuran: "L" }, { ukuran: "XL" }],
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
  {
    id: 13,
    name: "Basic White Shirt",
    slug: "basic-white-shirt",
    description: "Kaos putih basic",
    price: 199000,
    size: [{ ukuran: "S" }, { ukuran: "M" }, { ukuran: "L" }, { ukuran: "XL" }],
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
  {
    id: 14,
    name: "Basic White Shirt",
    slug: "basic-white-shirt",
    description: "Kaos putih basic",
    price: 199000,
    size: [{ ukuran: "S" }, { ukuran: "M" }, { ukuran: "L" }, { ukuran: "XL" }],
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

function mapToProductListItem(raw: RawProductSeed): ProductListItem {
  return {
    id: raw.id,
    name: raw.name,
    slug: raw.slug,
    categorySlug: raw.category.slug,
    image: raw.images[0].url,
    price: {
      amount: raw.price,
      formatted: formatPrice(raw.price),
    },
    colors: raw.colors,
  };
}

function mapToProductDetail(raw: RawProductSeed): ProductDetail {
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

export async function getProducts(query: ProductCatalogQuery) {
  const products = PRODUCT_SEED;

  //kalau tidak ada categorySlug, kembalikan semua produk dari seed data
  const filteredProducts = query.category
    ? products.filter((product) => product.category.slug === query.category) //kalau ada categorySlug, filter produk berdasarkan category slug
    : products; // kalau tidak ada categorySlug, kembalikan semua produk dari seed data

  const totalItems = filteredProducts.length;
  const totalPages = Math.ceil(totalItems / query.limit);

  const paginatedProducts = paginateItems(
    filteredProducts,
    query.page,
    query.limit,
  );
  console.log("TOTAL RAW:", products.length);
  console.log("TOTAL FILTERED:", filteredProducts.length);
  console.log("PAGINATED:", paginatedProducts.length);
  return {
    // Map data mentah ke kontrak UI
    items: paginatedProducts.map(mapToProductListItem),
    // Sertakan metadata untuk kebutuhan pagination di UI
    meta: {
      page: query.page,
      limit: query.limit,
      totalItems,
      totalPages,
    },
  };
}

export async function getProductBySlug(
  // Ambil satu produk berdasarkan slug (DETAIL) // untuk penjelasan lebih lanjut lihat di file product.detail.ts
  slug: string,
): Promise<ProductDetail | null> {
  const rawProduct = PRODUCT_SEED.find((product) => product.slug === slug);
  // Kalau tidak ketemu, kembalikan null
  if (!rawProduct) {
    return null;
  }

  // Map data mentah ke kontrak UI
  return mapToProductDetail(rawProduct);
}

export async function getRelatedProducts(
  productId: number,
): Promise<ProductListItem[]> {
  // cari produk berdasarkan id untuk mendapatkan category slug-nya
  const currentProduct = PRODUCT_SEED.find((p) => p.id === productId);
  // Kalau produk tidak ditemukan, kembalikan array kosong
  if (!currentProduct) {
    return [];
  }
  // Ambil category slug dari produk saat ini
  const categorySlug = currentProduct.category.slug;

  const relatedProducts = PRODUCT_SEED.filter(
    (p) => p.category.slug === categorySlug && p.id !== productId,
  );

  const limitedRelatedProducts = relatedProducts.slice(0, 3);

  return limitedRelatedProducts.map(mapToProductListItem);
}
