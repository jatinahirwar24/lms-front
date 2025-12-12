"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Circle, Menu, X } from "lucide-react";
import Image from "next/image";
import { Button } from "@mui/material";
import ThemeSwitcher from "../ThemeSwitcher";
// import { useThemeMode } from "@/muitheme/context/ThemeProvider";
const Header = () => {
  const [open, setOpen] = useState(false);
  // const { setTheme } = useThemeMode();

  return (
    <header className="sticky top-0 z-50 w-full flex justify-center border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 max-w-screen-2xl items-center justify-between px-4">

        {/* LEFT — LOGO */}
        <Link href="/" className="flex items-center gap-2">
         {/* <Image
            src="/raj-logo.webp"
            alt="Raj Express Logo"
            width={32}
            height={32}
            className="h-8 w-8 object-contain"
        /> */}
          <Circle className="h-6 w-6" />
          <p className="font-bold text-lg">Raj Express</p>
        </Link>

        {/* CENTER — DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium justify-center">
          <Link href="/" className="hover:text-primary transition">Home</Link>
          <Link href="/configuration/roles" className="hover:text-primary transition">Configuration</Link>
          <Link href="/docs" className="hover:text-primary transition">Docs</Link>
          <Link href="/pricing" className="hover:text-primary transition">Pricing</Link>
        </nav>

        {/* RIGHT — TOGGLE + BUTTONS + MENU */}
        <div className="flex items-center gap-2">
          <ThemeSwitcher />

          <div className="hidden md:block h-6 w-px bg-border mx-2" />

          <div className="hidden md:flex items-center gap-2">
            <Button variant="ghost">
              <Link href="/auth/signin">Sign In</Link>
            </Button>

            <Button variant="default">
              <Link href="/auth/signup">Sign Up</Link>
            </Button>
          </div>

          {/* MOBILE HAMBURGER */}
          <button
            className="md:hidden ml-1 p-2 rounded-md hover:bg-accent/10"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden border-t border-border/40 bg-background px-4 py-3 space-y-3 max-h-screen overflow-y-auto">
          <Link href="/" className="block hover:text-primary">Home</Link>
          <Link href="/components" className="block hover:text-primary">Components</Link>
          <Link href="/docs" className="block hover:text-primary">Docs</Link>
          <Link href="/pricing" className="block hover:text-primary">Pricing</Link>

          <div className="pt-2 border-t border-border/40">
            <Button variant="ghost" className="w-full mb-2">
              <Link href="/auth/signin">Sign In</Link>
            </Button>

            <Button variant="default" className="w-full">
              <Link href="/auth/signup">Sign Up</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;