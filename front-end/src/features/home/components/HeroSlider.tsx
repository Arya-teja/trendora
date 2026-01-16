"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import heroImage from "@/assets/5.jpeg";
import heroImage1 from "@/assets/6.jpeg";
import heroImage2 from "@/assets/2.png";

export const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 3;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="overflow-hidden m-6 rounded-3xl">
      <div
        className="flex w-full transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        <div className="relative w-full flex-shrink-0 h-96 ">
          <Image src={heroImage} alt="Slide 1" fill className="object-cover" />
        </div>
        <div className="relative w-full flex-shrink-0 h-96 ">
          <Image src={heroImage1} alt="Slide 2" fill className="object-cover" />
        </div>
        <div className="relative w-full flex-shrink-0 h-96 ">
          <Image src={heroImage2} alt="Slide 3" fill className="object-cover" />
        </div>
      </div>
    </div>
  );
};
