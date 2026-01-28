import { Category, CategoryListItem } from "@/types/category";

export async function getCategories(): Promise<CategoryListItem[]> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL; //get base url from env

  if (!baseUrl) {
    throw new Error("API base URL is not defined"); //throw error if base URL is not defined
  }

  //reques to backend
  const response = await fetch(`${baseUrl}/category`, {
    method: "GET",
    headers: {
      Accept: "application/json", //menerima data dalam format JSON
    },
    cache: "no-store", //get fresh data when requested
  });

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  const data: Category[] = await response.json();

  //mapping agar yang ke render di ui hanya id, name, image
  return data.map((item) => ({
    id: item.id,
    name: item.name,
    image: item.image,
    slug: item.slug,
  }));
}
