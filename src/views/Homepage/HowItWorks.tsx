"use client";
// import { Typography, Card, CardContent, Grid } from "@mui/material";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const steps = [
  { title: "1. Sign Up", desc: "Create your free account." },
  { title: "2. Choose Courses", desc: "Pick from 100+ learning paths." },
  { title: "3. Start Learning", desc: "Access videos, quizzes, materials." },
];

export default function HowItWorks() {
  return (
    <section className="bg-muted text-center py-16">
        <h2 className="text-3xl font-semibold mb-8">How It Works</h2>
        <div className="flex justify-center space-x-8">
          <div className="max-w-xs">
            <Card>
              <CardHeader>
                <CardTitle>Sign Up</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Create an account and access all the resources you need to start learning.</p>
              </CardContent>
            </Card>
          </div>

          <div className="max-w-xs">
            <Card>
              <CardHeader>
                <CardTitle>Choose a Course</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Browse through our wide range of courses and pick what interests you.</p>
              </CardContent>
            </Card>
          </div>

          <div className="max-w-xs">
            <Card>
              <CardHeader>
                <CardTitle>Start Learning</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Start your journey with interactive lessons and hands-on practice.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
  );
}
