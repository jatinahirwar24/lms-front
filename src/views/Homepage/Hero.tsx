"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    // <section className="pt-16 sm:pt-20 bg-background">
    <section className="pt-16 pb-4 sm:pb-4 sm:pt-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT TEXT SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center md:text-left"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
            Welcome to the Learning Management System
          </h1>

          <p className="text-base sm:text-lg mb-6 text-muted-foreground">
            Your pathway to education, with top-notch courses, tutorials, and
            resources. Explore and start learning now!
          </p>

          <Button className="mt-4 px-5 py-4 sm:px-6 sm:py-6 text-base sm:text-lg">
            Get Started
          </Button>
        </motion.div>

        {/* RIGHT IMAGE SECTION */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <div className="relative w-64 sm:w-80 md:w-full max-w-md">
            <Image
              src="/images/hero.png"
              alt="Hero Illustration"
              width={600}
              height={600}
              className="w-full h-auto"
              priority
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
