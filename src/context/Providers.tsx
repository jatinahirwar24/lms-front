"use client";

import Header from "@/components/Header/Header";
import Footer from "@/views/Footer/Footer";
import React from "react";
import { CustomThemeProvider } from "./ThemeContext";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
        <CustomThemeProvider>
            <Header />
            <main className="flex-1 flex flex-col">
              {children}
            </main>
            {/* <Footer /> */}
        </CustomThemeProvider>
    
  );
}
