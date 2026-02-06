import { ProductDetail } from "@/types/product";
import Image from "next/image";
import Link from "next/link";
import { ProductQuantitySelector } from "./ProductQuantitySelector";

type ProductDetailViewProps = {
  product: ProductDetail;
};

export function ProductDetailView({ product }: ProductDetailViewProps) {
  return (
    <div className="px-14 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* left side */}
        <div className="relative w-full aspect-[9/8] bg-gray-100  overflow-hidden">
          <Image
            src={product.images[0].src}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>
        {/* right side */}
        <div className="">
          {/* title */}
          <h1 className="text-2xl font-bold">{product.name}</h1>
          {/* colors */}
          <span>Colors:</span>
          <div className="flex flex-col md:flex-row mt-2 mb-4">
            {product.colors.map((color) => (
              <button
                type="button"
                key={color.name}
                title={color.name}
                className="w-8 h-8 rounded-full mr-2 border border-black hover:border-4"
                style={{ backgroundColor: color.hex }}
              ></button>
            ))}
          </div>

          {/* size */}
          <span>Size:</span>
          <div className="flex flex-col ">
            <select className="mt-2 mb-4 px-2 py-2 border border-gray-300 w-24">
              {product.size.map((sizeOption) => (
                <option key={sizeOption.ukuran} value={sizeOption.ukuran}>
                  {sizeOption.ukuran}
                </option>
              ))}
            </select>
          </div>
          {/* price and description */}
          <p className="text-lg font-bold">{product.description}</p>
          <p className="text-xl font-extrabold mt-2">
            {product.price.formatted}
          </p>

          {/* order */}
          <div className="flex flex-row gap-5 mt-6">
            <div>
              <ProductQuantitySelector />
            </div>

            <button className="bg-primary text-sm text-white px-6 py-3 rounded-md hover:bg-primary-dark transition-colors duration-300">
              Tambahkan Ke Keranjang
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
