"use client";

import { useState } from "react";
import { Button } from "@mui/material";
import Link from "next/link";

const SignUp = () => {
  const [fullName, setFullName] = useState("");
  const [contact, setContact] = useState(""); // email or mobile
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName || !contact || !password) {
      setError("All fields are required.");
      return;
    }

    // Validation for Email OR Mobile
    const isEmail = /\S+@\S+\.\S+/.test(contact);
    const isMobile = /^[0-9]{10}$/.test(contact);

    if (!isEmail && !isMobile) {
      setError("Enter a valid email or 10-digit mobile number.");
      return;
    }

    setError("");

    console.log("User:", {
      fullName,
      contact, // can be email or mobile
      password,
    });
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-background">
      <div className="max-w-md w-full bg-card p-10 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-foreground mb-6">Sign Up</h2>

        {error && (
          <p className="text-red-500 text-sm text-center mb-4">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Full Name */}
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-foreground">
              Full Name
            </label>
            <input
              type="text"
              id="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full mt-2 p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-colors"
              placeholder="Enter your full name"
              required
            />
          </div>

          {/* Email OR Mobile Input */}
          <div>
            <label htmlFor="contact" className="block text-sm font-medium text-foreground">
              Email or Mobile Number
            </label>
            <input
              type="text"
              id="contact"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="w-full mt-2 p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-colors"
              placeholder="Enter email or 10-digit mobile number"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-foreground">
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-2 p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-colors"
              placeholder="Enter your password"
              required
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full py-3 mt-4 text-white bg-accent rounded-lg hover:bg-accent-dark transition-colors"
          >
            Sign Up
          </Button>
        </form>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-sm text-foreground">
            Already have an account?{" "}
            <Link href="/auth/signin" className="text-primary hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
