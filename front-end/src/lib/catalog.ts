import jacket from "jacket.jpg";
import shoes from "shoes.jpg";
import shirt from "shirt.jpg";
import jeans from "ripped-jeans.jpg";
import accessories from "accessories.jpg";
import bag from "bag.jpg";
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
