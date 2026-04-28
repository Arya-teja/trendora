export type PaginationRange = number | "...";

export function getPaginationRange(
  currentPage: number,
  totalPages: number,
): PaginationRange[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, number) => number + 1);
  }
  // Jika Current Page berada di awal (1, 2, 3), tampilkan halaman 1, 2, 3, ..., totalPages
  if (currentPage <= 3) {
    return [1, 2, 3, 4, "...", totalPages];
  }
  // Jika Current Page berada di akhir tampilkan halaman  1 ... 8 9 10
  if (currentPage >= totalPages - 2) {
    return [
      1,
      "...",
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }
  //Jika current Page berada di tengah
  return [
    1,
    "...",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "...",
    totalPages,
  ];
}
