"use client";

import React from "react";
import Navbar from "@/components/layout/navbar";
import Card from "@/components/global/Card";
import Button from "@/components/global/button";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-5xl mx-auto mt-12 p-6">
        <h1 className="text-4xl font-bold text-center text-black mb-10">
          Welcome to the LMS Portal
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <h2 className="text-xl font-semibold text-black mb-2">Admin</h2>
            <p className="text-black mb-3">
              Manage users, courses, lessons and dashboards.
            </p>
            <Button onClick={() => router.push("/signin")}>Sign In</Button>
          </Card>

          <Card>
            <h2 className="text-xl font-semibold text-black mb-2">Tutor</h2>
            <p className="text-black mb-3">
              Manage students and create engaging content.
            </p>
            <Button onClick={() => router.push("/signin")}>Sign In</Button>
          </Card>

          <Card>
            <h2 className="text-xl font-semibold text-black mb-2">Student</h2>
            <p className="text-black mb-3">
              Access your dashboard, courses, and progress.
            </p>
            <Button onClick={() => router.push("/signin")}>Sign In</Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
