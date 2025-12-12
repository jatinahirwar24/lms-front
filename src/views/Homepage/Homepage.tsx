"use client";
import React , { useState, useEffect } from 'react'
import axios from 'axios'
import { CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// TooltipContent ,TooltipTrigger 

import Hero from './Hero';
import FeatureSection from './FeatureSection';
import CourseSection from './CourseSection';
import HowItWorks from './HowItWorks';
import Testimonials from './Testimonials';
import { Card, Tooltip } from '@mui/material';

export default function Homepage() {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<any>(null);


  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get("https://jsonplaceholder.typicode.com/users");
        setData(res.data);
      } catch (err) {
        setError(err); // 🔥 move the throw to render, not here
      }
    };

    load();
  }, []);
  
  if (error) throw error;

  return (
    <div className="">
      <Hero />
      <FeatureSection />
      <HowItWorks />
      <Testimonials /> 
    </div>
  );
}

// Helper Component for consistent Card Layout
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
