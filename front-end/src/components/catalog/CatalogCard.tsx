import Image from "next/image";
import { Catalog } from "@/lib/catalog";

type CatalogProps = {
  product: Catalog;
  centerOnMD?: boolean;
};

export const CatalogCard = ({ product, centerOnMD }: CatalogProps) => {
  return (
    <div
      className={[
        "relative group aspect-[4/5] rounded-3xl cursor-pointer",
        "transition-all duration-300 hover:scale-105",
        centerOnMD ? "md:justify-self-center" : "",
      ].join(" ")}
    >
      <Image
        src={product.image}
        alt={product.name}
        fill
        className="object-cover rounded-3xl"
      />
      {/* overlay */}
      <div className="absolute inset-0 bg-black/60 group-hover:bg-black/10 transition-colors duration-300 rounded-3xl " />
      {/* text */}
      <h2 className="absolute inset-0 flex items-center justify-center text-white text-xl font-extrabold">
        {product.name}
      </h2>
    </div>
  );
};
