export function paginateItems<T>(items: T[], page: number, limit: number): T[] {
  // index awal yang ingin diamnbil di awal pagination
  const startIndex = (page - 1) * limit;
  // index akhir yang ingin diambil di akhir pagination
  const endIndex = startIndex + limit;
  // ambil data dari index awal sampai index akhir
  return items.slice(startIndex, endIndex);
}
