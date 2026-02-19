import { ProductListItem } from "@/types/product";
import Image from "next/image";
import Link from "next/link";

type ProductCardProps = {
  product: ProductListItem;
  href?: string;
};

export const ProductCard = ({ product, href }: ProductCardProps) => {
  return (
    <div className="flex flex-col bg-white shadow-lg rounded-2xl hover:shadow-xl transition-shadow duration-300">
      {/* Image Section */}
      <Link
        href={href || "#"}
        className="relative aspect-5/4 rounded-t-2xl   overflow-hidden"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
        />
      </Link>
      {/* text section */}
      <div className="flex flex-col ">
        {/* color section */}
        <div className="flex gap-x-1 mt-4 px-4">
          {product.colors.map((color) => (
            <Link
              href={"#"}
              key={color.name}
              className="w-6 h-6 rounded-full"
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>
        <div className="lex flex-col mt-4 gap-2 px-4 pb-4">
          <h2 className="text-black font-semibold text-sm line-clamp-2">
            {product.name}
          </h2>
          <p className="text-primary font-bold">{product.price.formatted}</p>
        </div>
      </div>
    </div>
  );
};
