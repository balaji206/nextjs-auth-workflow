import "../styles/globals.css";
import { Providers } from "@/utils/provider";
import { Toaster } from "react-hot-toast";

// 🔥 Database connection
import connectToDatabase from "@/utils/mongodb";
import User from "@/models/user";

export default async function RootLayout({ children }) {

  // --- DATABASE + MODEL TESTING (OK for assignment) ---
  try {
    await connectToDatabase();
    console.log("🔥 MongoDB connection established");
    console.log("📌 User model loaded successfully:", !!User);
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err);
  }
  // --- END TESTING ---

  return (
    <html lang="en">
      <body>
        <Providers>
          {/* 🔥 REQUIRED FOR LOGIN/SIGNUP TOASTS */}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: "#363636",
                color: "#fff",
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: "#4ade80",
                  secondary: "#fff",
                },
              },
              error: {
                duration: 4000,
                iconTheme: {
                  primary: "#ef4444",
                  secondary: "#fff",
                },
              },
            }}
          />

          {children}
        </Providers>
      </body>
    </html>
  );
}
