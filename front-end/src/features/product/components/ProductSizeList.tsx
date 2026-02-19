"use client";
import { useState } from "react";
import { ProductSize } from "@/types/product";
import { Ruler } from "lucide-react";

type ProductSizeListProps = {
  sizes: ProductSize[];
};

export function ProductSizeList({ sizes }: ProductSizeListProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const handleSizeClick = (size: string) => {
    setSelectedSize((prev) => (prev === size ? null : size));
  };

  return (
    <div>
      <div className="flex justify-between">
        <span className="">Ukuran: {selectedSize ?? "-"}</span>
        <button className="flex gap-2 text-xs text-primary items-center ">
          <Ruler size={14}/>
          Size Guide
        </button>
      </div>
      <div className="flex flex-row gap-4 my-4">
        {sizes.map((size) => {
          const isActive = selectedSize === size.ukuran;
          return (
            <button
              key={size.ukuran}
              type="button"
              onClick={() => handleSizeClick(size.ukuran)}
              title={size.ukuran}
              className={`w-10 h-10 text-xl font-mono  border  rounded-md flex items-center justify-center cursor-pointer  
                ${isActive ? "border-primary transition duration-200 ease-in-out transform scale-125" : "border-black"}`}
            >
              {size.ukuran}
            </button>
          );
        })}
      </div>
    </div>
  );
}
