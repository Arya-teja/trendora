"use client";

import { useState } from "react";
import Image from "next/image";


type ProductImage = {
  src: string; 
  alt: string; 
};

type ProductImageGalleryProps = {
  images: ProductImage[]; 
};


export function ProductImageGallery({ images }: ProductImageGalleryProps) {
  // Gambar yang sedang aktif 
  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <div className="flex gap-4">
      {/* Thumbnail list */}
      <div className="flex flex-col gap-2">
        {images.map((image) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setActiveImage(image)} // ganti gambar utama 
            className={`relative w-20 h-20 border rounded-md overflow-hidden
              ${
                activeImage.src === image.src
                  ? "border-primary"
                  : "border-gray-300"
              }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
            />
          </button>
        ))}
      </div>

      {/* Main Image */}
      <div className="relative flex-1 aspect-[9/8] bg-gray-100 overflow-hidden rounded-lg shadow-2xl">
        <Image
          src={activeImage.src}
          alt={activeImage.alt}
          fill
          className="object-cover"
          priority
        />
      </div>
    </div>
  );
}
