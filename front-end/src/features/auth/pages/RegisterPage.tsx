  "use client";

  import {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
    CardDescription,
    CardFooter,
  } from "@/components/ui/card";
  import Link from "next/link";
  import {
    Field,
    FieldDescription,
    FieldError,
    FieldLabel,
  } from "@/components/ui/field";
  import { Button } from "@/components/ui/button";
  import { Input } from "@/components/ui/input";

function RegisterPage() {
  return (
    <div className="flex flex-col items-center justify-center gap-2 w-full">
        <Card className="w-full max-w-md p-6 py-8">
              <CardHeader>
            <CardTitle className="text-center text-2xl font-extrabold">
              Register
            </CardTitle>
            <CardDescription className="text-center">
              Enter your Email and Password to Register.
            </CardDescription>
          </CardHeader>
            <CardContent>
                <form action="/register">
                </form>
            </CardContent>
        </Card>
    </div>
  )
}

export default RegisterPage