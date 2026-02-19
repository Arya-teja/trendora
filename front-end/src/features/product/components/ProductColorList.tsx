"use client";
import { useState } from "react";
import { ProductColor } from "@/types/product";

type ProductColorListProps = {
  colors: ProductColor[];
};

export function ProductColorList({ colors }: ProductColorListProps) {
  const [selectColor, setSelectColor] = useState<string | null>(null);
  const handleColorClick = (colorName: string) => {
    setSelectColor((prev) => (prev === colorName ? null : colorName));
  };

  return (
    <div>
      <span>Warna: {selectColor ?? "-"}</span>
      <div className="flex flex-row  my-4">
        {colors.map((color) => {
          const isActive = selectColor === color.name;
          return (
            <button
              key={color.name}
              type="button"
              onClick={() => handleColorClick(color.name)}
              title={color.name}
              className={`w-8 h-8 border 
                ${isActive ? "transition duration-200 ease-in-out transform scale-125" : "border-gray-300"}`}
              style={{ backgroundColor: color.hex }}
            />
          );
        })}
      </div>
    </div>
  );
}
