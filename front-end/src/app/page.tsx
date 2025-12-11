
import { Button } from "@/components/ui/button";


export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
     <h1>Website</h1>
      <Button variant={"destructive"}>Click Me</Button>
       <Button variant={"outline"}>Click Me</Button>
        <Button variant={"default"}>Click Me</Button>
    </div>
  );
}
