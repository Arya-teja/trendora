import type {
  ProductSortOption,
  ProductCatalogQuery,
} from "@/types/product-query";
import { get } from "http";

// Nilai Sort yang valid
const ALLOWED_SORT_OPTIONS: ProductSortOption[] = [
  "newest",
  "price-asc",
  "price-desc",
  "name-asc",
  "name-desc",
];

//Nilai Default kalau url kosong atau invalid
const DEFAULT_QUERY: ProductCatalogQuery = {
  sort: "newest",
  page: 1,
  limit: 12,
};

// Tipe raw search params mentah yang diterima dari URL
export type RawSearchParams = Record<string, string | string[] | undefined>;

function getSingleValue(
  value?: string | string[] | undefined,
): string | undefined {
  if (Array.isArray(value)) {
    return value[0]; // Ambil nilai pertama jika array
  }
  return value; // Kembalikan nilai langsung jika string atau undefined
}

//Funsi utama untuk parse query dari URL menjadi ProductCatalogQuery yang sudah tervalidasi
function parseOptionalString(value?: string): string | undefined {
  if (!value) {
    return undefined; // Kembalikan undefined jika nilai kosong
  }

  const trimmedValue = value.trim(); // Hapus spasi di awal dan akhir
  if (!trimmedValue) {
    return undefined; // Kembalikan undefined jika setelah trim kosong
  }
  return trimmedValue; // Kembalikan nilai yang sudah di-trim
}

//Fungsi untuk parse page dan limit, jika invalid atau tidak ada, kembalikan nilai default
function parseOptionalNumber(
  value: string | undefined,
  fallback: number,
): number {
  if (!value) {
    return fallback;
  }
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1) {
    return fallback;
  }
  return parsed;
}

// ==== Fungsi untuk parse sort option, jika invalid atau tidak ada, kembalikan nilai default ===//
function parseSort(value?: string): ProductSortOption {
  if (!value) {
    return DEFAULT_QUERY.sort;
  }

  if (ALLOWED_SORT_OPTIONS.includes(value as ProductSortOption)) {
    return value as ProductSortOption;
  }
  return DEFAULT_QUERY.sort;
}

//Fungsi utama untuk parse query dari URL menjadi ProductCatalogQuery yang sudah tervalidasi
export function parseProductCatalogQuery(
  searchParams: RawSearchParams,
): ProductCatalogQuery {
  //Ambil value/nilai mentah dari URL, bisa berupa string, array, atau undefined
  const rawSearch = getSingleValue(searchParams.search);
  const rawCategory = getSingleValue(searchParams.category);
  const rawSort = getSingleValue(searchParams.sort);
  const rawPage = getSingleValue(searchParams.page);
  const rawLimit = getSingleValue(searchParams.limit);

  const search = parseOptionalString(rawSearch);
  const category = parseOptionalString(rawCategory);
  const sort = parseSort(rawSort);
  const page = parseOptionalNumber(rawPage, DEFAULT_QUERY.page);
  const limit = parseOptionalNumber(rawLimit, DEFAULT_QUERY.limit);

  return {
    search,
    category,
    sort,
    page,
    limit,
  };
}
