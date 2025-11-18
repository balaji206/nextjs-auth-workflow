import "../styles/globals.css";
import { Providers } from "@/utils/provider";

// 🔥 Database connection
import connectToDatabase from "@/utils/mongodb";

// 🔥 Import your User model to test it
import User from "../app/models/user"

export default async function RootLayout({ children }) {

  // --- DATABASE + MODEL TESTING ---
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
          {children}
        </Providers>
      </body>
    </html>
  );
}
