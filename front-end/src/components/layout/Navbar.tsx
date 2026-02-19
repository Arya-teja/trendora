"use client";

import Link from "next/link";
import { CreditCard, LogIn, ShoppingCart, UserRoundPlus } from "lucide-react";
import { Search } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../ui/input-group";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { Button } from "../ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";

const navigationItems = [
  { name: "Home", href: "/" },
  { name: "Product", href: "/product" },
  { name: "Orders", href: "/orders" },
  { name: "About Us", href: "/about" },
];

const MobileMenu = () => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          size="icon"
          variant="ghost"
          className="cursor-pointer lg:hidden"
        >
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <div className="flex flex-col gap-4 px-4">
          {navigationItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.name}
            </Link>
          ))}
        </div>
        <div className="flex flex-row gap-6 justify-center">
          <Link href="/login">
            <Button variant="outline" className="cursor-pointer text-primary">
              <LogIn className="w-3" />
              Sign In
            </Button>
          </Link>

          <Link href="/register">
            <Button className="cursor-pointer">
              <UserRoundPlus className="w-3" />
              Sign Up
            </Button>
          </Link>
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="outline">Close</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};

// Search Command Component
type SearchCommandProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const SearchCommand = ({ open, onOpenChange }: SearchCommandProps) => {
  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem>Calendar</CommandItem>
          <CommandItem>Search Emoji</CommandItem>
          <CommandItem>Calculator</CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};

export const Navbar = () => {
  const [searchCommandIsOpen, setSearchCommandIsOpen] = useState(false);
  return (
    <nav className="flex justify-between mx-auto h-16 py-4 px-28 bg-secondary text-black sticky top-0 z-50">
      {/* left row */}
      <div className="gap-4 items-center flex flex-row">
        <Link href="/">
          <img src="/Logo-T1.png" alt="TRENDORA Logo" className="w-6" />
        </Link>
        <Link href="/">
          <img
            src="/Logo-name1.png"
            alt="TRENDORA Logo Name"
            className="w-18 lg:hidden"
          />
        </Link>
        <div className="gap-6 hidden md:flex flex-row">
          {navigationItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.name}
            </Link>
          ))}
        </div>
      </div>

      {/* right row */}
      <div className="flex flex-row gap-6 items-center">
        <InputGroup className="bg-white hidden lg:inline-flex">
          <InputGroupInput placeholder="Search Products..." />
          <InputGroupAddon>
            <Search className="text-primary" />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">12 results</InputGroupAddon>
        </InputGroup>
        <Button
          size="icon"
          variant="ghost"
          className="cursor-pointer lg:hidden"
          onClick={() => setSearchCommandIsOpen(true)}
        >
          <Search className="w-10 text-primary lg:hidden" />
        </Button>
        {/* Button Shopping */}
        <Button size="icon" variant="ghost" className="cursor-pointer">
          <ShoppingCart className="w-10 text-primary" />
        </Button>
        {/* Mobile Menu */}
        <MobileMenu />

        {/* Auth buttons */}
        <div className="gap-2 hidden md:flex ">
          <Link href="/login">
            <Button variant="outline" className="cursor-pointer text-primary">
              <LogIn className="w-3" />
              Sign In
            </Button>
          </Link>

          <Link href="/register">
            <Button className="cursor-pointer">
              <UserRoundPlus className="w-3" />
              Sign Up
            </Button>
          </Link>
        </div>
      </div>
      {searchCommandIsOpen && (
        <SearchCommand
          open={searchCommandIsOpen}
          onOpenChange={setSearchCommandIsOpen}
        />
      )}
    </nav>
  );
};
