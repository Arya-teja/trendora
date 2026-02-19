import Image from "next/image";
import heroImage from "@/assets/toko-ecommerce.webp";

export const HeroSection = () => {
  return (
    <section className="h-[70vh] w-full relative ">
      <Image src={heroImage} alt="Hero Image" fill className="object-cover" />
      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-0 bg-opacity-50 flex flex-col items-center justify-center text-center text-white px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Welcome to Tejo Jembut
        </h1>
        <p className="text-lg md:text-2xl mb-8">
          Discover the latest trends in fashion, electronics, and more!
        </p>
        <button className="bg-primary hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded">
          Shop Now
        </button>
      </div>
    </section>
  );
};
