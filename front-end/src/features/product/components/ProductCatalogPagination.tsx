import Link from "next/link";
import { ProductCatalogQuery } from "@/types/product-query";
import { generateProductCatalogUrl } from "@/lib/catalog/catalog-product-url";
import {
  getPaginationRange,
  type PaginationRange,
} from "@/lib/catalog/get-pagination-range";


type ProductCatalogPaginationProps = {
  query: ProductCatalogQuery;
  totalPages: number;
};

export default function ProductCatalogPagination({
  query,
  totalPages,
}: ProductCatalogPaginationProps) {
  //Halaman Aktif atau current page diambil dari query.page yang merupakan bagian dari ProductCatalogQuery
  const currentPage = query.page;

  const prevPage = Math.max(1, currentPage - 1); // Pastikan halaman tidak kurang dari 1
  const nextPage = Math.min(totalPages, currentPage + 1); // Pastikan halaman tidak lebih dari totalPages

  if (totalPages <= 1) {
    return null; // Tidak perlu menampilkan pagination jika hanya ada 1 halaman atau kurang
  }

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1,
  ); // Membuat array nomor halaman
  
  const paginationRange = getPaginationRange(currentPage, totalPages);

  return (
    <nav className="flex flex-row items-center justify-center gap-10">
      {/* Tombol Previous */}
      {currentPage > 1 ? (
        <Link href={generateProductCatalogUrl(query, prevPage)}>Previous</Link>
      ) : (
        <span>Previous</span>
      )}

      {/* Nomor Halaman */}
      <div className="flex space-x-2">
        {paginationRange.map((page, index) => {
          if (page === "...") {
            return (
              <span
                key={`ellipsis-${index}`}
                className="px-2 py-2 text-sm text-gray-500"
              >
                ...
              </span>
            );
          }
          const isActive = page === currentPage; // Cek apakah nomor halaman saat ini adalah halaman aktif
          return (
            <Link
              key={page}
              href={generateProductCatalogUrl(query, page)}
              aria-current={isActive ? "page" : undefined} // Menambahkan atribut aria-current untuk aksesibilitas
              className="rounded-xs bg-primary px-3 py-1 text-sm font-medium text-white"
            >
              {page}
            </Link>
          );
        })}
      </div>

      {/* Tombol Next */}
      {currentPage < totalPages ? (
        <Link href={generateProductCatalogUrl(query, nextPage)}>Next</Link>
      ) : (
        <span>Next</span>
      )}
    </nav>
  );
}


