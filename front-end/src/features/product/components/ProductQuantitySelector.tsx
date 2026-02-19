"use client";

import { useState } from "react";

type ProductQuantitySelectorProps = {   
  nilaiAwal?: number;
  onChange?: (nilai: number) => void;
};

export function ProductQuantitySelector({
  nilaiAwal = 1,
  onChange,
}: ProductQuantitySelectorProps) {
  const [quantity, setQuantity] = useState(nilaiAwal);

  const handleIncrease = () => {
    setQuantity((nilai) => {
      const newValue = nilai + 1;
      onChange?.(newValue);
      return newValue;
    });
  };

  const handleDecrease = () => {
    setQuantity((nilai) => {
      const newValue = Math.max(1, nilai - 1);
      onChange?.(newValue);
      return newValue;
    });
  };

  return (
    <div className="flex flex-row bg-secondary gap-4 items-center py-2 px-4 rounded-2xl">
      <button
        onClick={handleDecrease}
        className=" text-sm px-2  "
      >
        -
      </button>
      <span>{quantity}</span>
      <button
        onClick={handleIncrease}
        className=" text-sm px-2  "
      >
        +
      </button>
    </div>
  );
}
