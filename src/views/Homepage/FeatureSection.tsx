"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Star } from "lucide-react";

export default function FeatureSection() {
  return (
    <section className="container mx-auto p-4 md:p-10">
      <h2 className="text-3xl font-semibold text-center mb-10">
        Featured Courses
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        
        <CourseCard
          title="Web Development Mastery"
          instructor="Jatin Ahirwar"
          rating={4.8}
          price="₹899"
          thumbnail="https://plus.unsplash.com/premium_photo-1677517547245-aa3239cd15ec?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        />

        <CourseCard
          title="Data Science & Machine Learning"
          instructor="Priya Sharma"
          rating={4.6}
          price="₹1299"
          thumbnail="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        />

        <CourseCard
          title="Digital Marketing 2025"
          instructor="Amit Verma"
          rating={4.5}
          price="₹799"
          thumbnail="https://plus.unsplash.com/premium_photo-1693035341370-d4f949bc428c?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        />

      </div>
    </section>
  );
}

function CourseCard({
  title,
  instructor,
  rating,
  price,
  thumbnail,
}: {
  title: string;
  instructor: string;
  rating: number;
  price: string;
  thumbnail: string;
}) {
  return (
    <Card className="overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 pt-0">
      {/* Thumbnail */}
      <div className="relative w-full h-48">
        <Image
          src={thumbnail}
          alt={title}
          fill
          className="object-cover"
        />
      </div>

      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>By {instructor}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">

        {/* Rating */}
        <div className="flex items-center gap-1">
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <span className="font-medium">{rating}</span>
        </div>

        {/* Price */}
        <p className="text-xl font-semibold">{price}</p>

        {/* Button */}
        <Button className="w-full">Start Learning</Button>

      </CardContent>
    </Card>
  );
}
