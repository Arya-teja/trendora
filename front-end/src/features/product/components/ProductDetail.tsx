import { ProductDetail } from "@/types/product";
import { ProductQuantitySelector } from "./ProductQuantitySelector";
import { ProductImageGallery } from "./GallerySlider";
import { ProductColorList } from "./ProductColorList";
import { ProductSizeList } from "./ProductSizeList";
import { ProductTrustSection } from "./ProductTrustSection";
import { InformationDetail } from "./InformationDetail";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Star } from "lucide-react";
import { Heart } from "lucide-react";

export type ProductDetailViewProps = {
  product: ProductDetail;
};

export function ProductDetailView({ product }: ProductDetailViewProps) {
  return (
    <div className=" py-10">
      <Link
        href={"/product"}
        className="flex mb-5 gap-2 items-center group cursor-pointer hover:-translate-x-4 duration-400 "
      >
        <ArrowLeft size={16} />
        <span className="text-sm">Kembali ke Katalog</span>
      </Link>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* left side */}
        <ProductImageGallery images={product.images} />

        {/* right side */}
        <div className="mt-2">
          {/* Upper Side */}
          <div className="relative">
            <div className="">
              {/* Banner */}
              <span className="font-mono font-bold bg-secondary  rounded-2xl px-2 py-0.5 text-yellow-500  text-sm shadow-2xl">
                New Arrival
              </span>
              {/* Title */}
              <h1 className="font-mono text-3xl font-bold mt-2">
                {product.name}
              </h1>
              {/* Description */}
              <p className="text-sm opacity-40">{product.description}</p>
              {/* price and description */}
              <p className="font-mono text-3xl font-bold mt-4">
                {product.price.formatted}
              </p>
            </div>

            <div>
              <button
                className="absolute top-0 right-0 flex  h-8 w-8 justify-center items-center rounded-full border  group"
                aria-label="Add to favorite"
              >
                <Heart
                  size={18}
                  className="group-hover:fill-primary text-primary"
                />
              </button>
            </div>
          </div>
          {/* Rating */}
          <div className="flex flex-row mt-6 gap-x-0.5">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index} // // aman karena list statis
                size={14}
                className="fill-yellow-400 text-yellow-400"
              />
            ))}
          </div>
          {/* line  */}
          <hr className="bg-gray-300 h-[1px] my-6 border-0" />

          {/* Lower Side */}
          <div className="mt-8">
            {/* colors */}
            <ProductColorList colors={product.colors} />

            {/* size */}
            <ProductSizeList sizes={product.size} />

            {/* Stock */}
            <div className=" flex flex-row gap-x-2 items-center  mt-6 text-sm ">
              <span className="h-2 w-2 rounded-full bg-green-500" />

              {/* Stock Text */}
              <span className="text-green-500">Stock tersedia</span>

              {/* Remaining Stock */}
              <span className="text-xs">— 24 tersisa</span>
            </div>

            {/* Line */}
            <hr className="bg-gray-300 h-[1px] my-6 border-0" />
            {/* order */}
            <div className="flex flex-row gap-5 mt-6">
              <div>
                <ProductQuantitySelector />
              </div>

              <button className="bg-primary text-sm text-white px-6 py-3 rounded-lg hover:bg-primary-dark transition-colors duration-300">
                Tambahkan Ke Keranjang
              </button>
            </div>
            <button className="bg-primary mt-4 text-sm w-full text-white px-6 py-3 rounded-lg hover:bg-primary-dark transition-colors duration-300">
              Beli Sekarang
            </button>

            <div>
              <ProductTrustSection />
            </div>
          </div>
        </div>
      </div>
      {/* Detail Informasi */}
      <div className="my-10">
        <h2 className="text-xl font-bold mt-10 mb-4">
          Detail Informasi Produk
        </h2>
        <InformationDetail />
      </div>
    </div>
  );
}
