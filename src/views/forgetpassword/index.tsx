"use client";

import React, { useState } from "react";
import { Button } from "@mui/material";
import Link from "next/link";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      setError("Email is required.");
      return;
    }

    setError("");
    setMessage("If this email exists, a password reset link has been sent.");
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-card p-8 rounded-xl shadow-lg">
        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-foreground mb-8">
          Forgot Password
        </h2>
       

        {/* Error & success messages */}
        {error && (
          <p className="text-red-500 text-sm text-center mb-4">{error}</p>
        )}
        {message && (
          <p className="text-green-500 text-sm text-center mb-4">{message}</p>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Input */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-foreground">
              Enter Your Registered Email.
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-2 p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-colors"
              placeholder="you@example.com"
              required
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full py-3 mt-2 text-white bg-accent rounded-lg hover:bg-accent-dark transition-colors"
          >
            Send Reset Link
          </Button>
        </form>

        {/* Footer */}
        <div className="text-center mt-6">
          <Link
            href="/auth/signin"
            className="text-sm text-primary hover:underline"
          >
            ← Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
