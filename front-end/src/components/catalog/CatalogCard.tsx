import Image from "next/image";
import { CategoryListItem } from "@/types/category";
import Link from "next/link";

type CatalogCardProps = {
  category: CategoryListItem;
  isActive?: boolean;
  href?: string;
};

export const CatalogCard = ({ category, isActive, href }: CatalogCardProps) => {
  return (
    <Link
      href={href || "#"}
      className={[
        "relative group aspect-4/5 rounded-3xl cursor-pointer",
        "transition-all duration-300 hover:scale-105",
        isActive ? "ring-4 ring-primary" : "",
      ].join(" ")}
    >
      <Image
        src={category.image}
        alt={category.name}
        fill
        className="object-cover rounded-3xl"
      />
      {/* overlay */}
      <div className="absolute inset-0o bg-black/60 group-hover:bg-black/10 transition-colors duration-300 rounded-3xl " />
      {/* text */}
      <h2 className="absolute inset-0 flex items-center justify-center text-white text-[8px] sm:text-[12px] lg:text-xl font-extrabold">
        {category.name}
      </h2>
    </Link>
  );
};
