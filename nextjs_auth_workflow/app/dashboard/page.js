"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { signOut, useSession } from "next-auth/react";

const Dashboard = () => {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "loading") return;

    if (!session?.user) {
      router.push("/signin");
    } else {
      // ⭐ IMPORTANT: This shows the session in the browser console
      console.log("Dashboard session.user:", session.user);
    }
  }, [session, status, router]);

  const handleSignOut = async () => {
    await signOut({ redirect: false });
    router.push("/signin");
  };

  return (
    <div className="p-10 text-xl">
      <button onClick={handleSignOut}>Logout</button>

      <div>User name: {session?.user?.name}</div>
      <div>User email: {session?.user?.email}</div>

      {/* If you added role in JWT, it will show here */}
      <div>User role: {session?.user?.role}</div>
    </div>
  );
};

export default Dashboard;
