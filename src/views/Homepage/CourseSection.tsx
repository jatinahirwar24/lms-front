"use client";

"use client";
import React , { useState, useEffect } from 'react'
import axios from 'axios'

import { ModeToggle } from "@/components/theme/mode-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import Hero from './Hero';
import FeatureSection from './FeatureSection';
import HowItWorks from './HowItWorks';
import Testimonials from './Testimonials';

const courses = [
  {
    title: "Web Development Mastery",
    img: "/images/course1.jpg",
    desc: "HTML, CSS, JS, React, Node.js",
  },
  {
    title: "Data Science & Machine Learning",
    img: "/images/course2.jpg",
    desc: "Python, ML, Statistics, AI",
  },
  {
    title: "Digital Marketing Bootcamp",
    img: "/images/course3.jpg",
    desc: "SEO, Ads, Branding",
  },
];

function ComponentCard({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="bg-background">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export default function CourseSection() {
  return (
     <section className="container mx-auto p-4 md:p-8">
        <h2 className="text-3xl font-semibold text-center mb-8">Featured Courses</h2>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Course 1 */}
          <ComponentCard title="Web Development" description="Learn HTML, CSS, JavaScript, and more.">
            <Button className="w-full">Start Learning</Button>
          </ComponentCard>

          {/* Course 2 */}
          <ComponentCard title="Data Science" description="Master data analysis, machine learning, and Python.">
            <Button className="w-full">Start Learning</Button>
          </ComponentCard>

          {/* Course 3 */}
          <ComponentCard title="Digital Marketing" description="Get hands-on experience with marketing tools and strategies.">
            <Button className="w-full">Start Learning</Button>
          </ComponentCard>
        </div>
      </section>
  );
}
 