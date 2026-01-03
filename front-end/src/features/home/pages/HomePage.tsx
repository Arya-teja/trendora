"use client";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { HeroSection } from "../components/HeroSection";
import { HeroSlider } from "../components/HeroSlider";
import { CatalogGrid } from "../components/CatalogGrid";

const HomePage = () => {
  return (
    <div className="">
      <HeroSection />
      <HeroSlider />
      <CatalogGrid />
    </div>
  );
  //   const router = useRouter();
  //   const handleLogout = async () => {
  //     await authClient.signOut();

  //     router.replace("/login");
  //   };
  //   return (
  //     <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
  //       <h1>Website</h1>
  //       <Button onClick={handleLogout}>Logout</Button>
  //     </div>
  //   );
};

export default HomePage;
