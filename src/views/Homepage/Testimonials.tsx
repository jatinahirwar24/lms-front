"use client";


import { Avatar, Card, CardContent } from "@mui/material";

export default function Testimonials() {
    
  return (
    <section className="bg-background text-center py-16">
        <h2 className="text-3xl font-semibold mb-8">What Our Learners Say</h2>
        <div className="flex justify-center space-x-8">
          <div className="max-w-sm">
            <Card>
              <CardContent>
                <p className="italic">"This LMS helped me land my first web development job!"</p>
                <div className="mt-4 flex items-center">
                  <Avatar>
                    <AvatarImage src="https://randomuser.me/api/portraits/men/1.jpg" alt="Student" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <div className="ml-4">
                    <p className="font-semibold">John Doe</p>
                    <p className="text-muted-foreground text-sm">Web Developer</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="max-w-sm">
            <Card>
              <CardContent>
                <p className="italic">"The Data Science course exceeded my expectations!"</p>
                <div className="mt-4 flex items-center">
                  <Avatar>
                    <AvatarImage src="https://randomuser.me/api/portraits/women/1.jpg" alt="Student" />
                    <AvatarFallback>JS</AvatarFallback>
                  </Avatar>
                  <div className="ml-4">
                    <p className="font-semibold">Jane Smith</p>
                    <p className="text-muted-foreground text-sm">Data Scientist</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
  );
}
