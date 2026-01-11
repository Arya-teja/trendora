import jacket from "@/assets/catalog/jacket.jpg";
import shoes from "@/assets/catalog/shoes.jpg";
import shirt from "@/assets/catalog/shirt.jpg";
import jeans from "@/assets/catalog/ripped-jeans.jpg";
import accessories from "@/assets/catalog/accessories.jpg";
import bag from "@/assets/catalog/bag.jpg";
import { StaticImageData } from "next/image";

export type Catalog = {
  id: number;
  name: string;
  image: StaticImageData;
};

export const catalogItems: Catalog[] = [
  { id: 1, name: "Shirt", image: shirt },
  { id: 2, name: "Shoes", image: shoes },
  { id: 3, name: "Jacket", image: jacket },
  { id: 4, name: "Jeans", image: jeans },
  { id: 5, name: "Accessories", image: accessories },
  { id: 6, name: "Bag", image: bag },
];
