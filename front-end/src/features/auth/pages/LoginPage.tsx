"use client";

import { LoginForm } from "../components/LoginForm";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const LoginPage = () => {
  const router = useRouter();
  const {data: session,  isPending} = authClient.useSession();

  useEffect(() => {
  if (session) {
      router.replace("/")
    }
  }, [session, router]);
   if (isPending) {
    return <div>Loading...</div>
  }
 
  return (
    <div className="flex flex-col items-center justify-center gap-2 w-full">
      {/* <img src="/logo.png" alt="Trendora Logo" className="w-40 h-40" /> */}
      <LoginForm/>
    </div>
  );
};

export default LoginPage;
