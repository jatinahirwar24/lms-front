"use client";

import React, { useState } from "react";
import { Button } from "@mui/material";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

const ResetPassword = () => {
  const searchParams = useSearchParams();
  const token = searchParams.get("token"); // ⬅ VERY IMPORTANT

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!password || !confirmPassword) {
      setError("All fields are required.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!token) {
      setError("Invalid or expired reset link.");
      return;
    }

    setError("");

    // 🔥 Call your backend API
    // Replace with your API endpoint
    /*
    const res = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password }),
    });
    */

    setMessage("Your password has been reset successfully.");
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-card p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-foreground mb-8">
          Reset Password
        </h2>

        {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
        {message && <p className="text-green-500 text-sm text-center mb-4">{message}</p>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-foreground">
              New Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-2 p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-colors"
              placeholder="Enter new password"
              required
            />
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-foreground">
              Confirm New Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full mt-2 p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-colors"
              placeholder="Re-enter new password"
              required
            />
          </div>

          <Button
            type="submit"
            className="w-full py-3 mt-2 text-white bg-accent rounded-lg hover:bg-accent-dark transition-colors"
          >
            Change Password
          </Button>
        </form>

        <div className="text-center mt-6">
          <Link href="/auth/signin" className="text-sm text-primary hover:underline">
            ← Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
