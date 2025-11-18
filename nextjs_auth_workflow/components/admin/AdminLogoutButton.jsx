"use client";

import { signOut } from "next-auth/react";
import toast from "react-hot-toast";

export default function AdminLogoutButton() {
  const handleLogout = async () => {
    const loading = toast.loading("Logging out...", { duration: Infinity });
    await signOut({ callbackUrl: "/signin" });
    toast.dismiss(loading);
  };

  return (
    <button
      onClick={handleLogout}
      className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
    >
      Logout
    </button>
  );
}
