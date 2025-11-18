"use client";
import React from "react";
import { signOut } from "next-auth/react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

const Sidebar = ({ role }) => {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const loading = toast.loading("Logging out...", { duration: Infinity });
      await signOut({ callbackUrl: "/signin" });
      toast.dismiss(loading);
      // signOut will redirect to /signin because of callbackUrl
    } catch (err) {
      toast.error("Logout failed. Please try again.");
      console.error("Logout error:", err);
    }
  };

  return (
    <aside className="w-64 bg-gray-100 h-full p-4 hidden md:block border-r">
      <nav className="flex flex-col gap-4">
        {role === "admin" ? (
          <>
            <a href="/admin_dashboard" className="text-blue-600">Admin Dashboard</a>
            <a href="/edit_lesson" className="text-blue-600">Edit Lessons</a>
            <a href="/manage_students" className="text-blue-600">Manage Users</a>
            <button onClick={handleLogout} className="text-blue-600 text-left">Logout</button>
          </>
        ) : role === "student" ? (
          <>
            <a href="/student_dashboard" className="text-green-600">Student Dashboard</a>
            <a href="/courses" className="text-green-600">My Courses</a>
            <a href="/grades" className="text-green-600">Grades</a>
            <a href="/profile" className="text-green-600">Profile</a>
            <button onClick={handleLogout} className="text-green-600 text-left">Logout</button>
          </>
        ) : null}
      </nav>
    </aside>
  );
};

export default Sidebar;
