"use client";

import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-muted text-center py-6">
      <p className="text-muted-foreground">© 2025 LMS Platform. All rights reserved.</p>
      <div className="mt-4 space-x-4">
        <Button variant="link">Privacy Policy</Button>
        <Button variant="link">Terms of Service</Button>
        <Button variant="link">Contact Us</Button>
      </div>
    </footer>
  );
}
