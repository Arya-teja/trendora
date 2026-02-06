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
    <div className="flex flex-row bg-secondary gap-4 items-center py-3 px-6 rounded-md">
      <button
        onClick={handleDecrease}
        className=" text-sm px-3  "
      >
        -
      </button>
      <span>{quantity}</span>
      <button
        onClick={handleIncrease}
        className=" text-sm px-3 "
      >
        +
      </button>
    </div>
  );
}
