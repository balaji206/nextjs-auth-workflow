import "../styles/globals.css";
import { Providers } from "@/utils/provider";
import connectToDatabase from "@/utils/mongodb";

export default function RootLayout({ children }) {

  // 🔥 Test MongoDB connection (runs once on server)
  connectToDatabase()
    .then(() => console.log("🔥 MongoDB connection established"))
    .catch((err) => console.error("❌ MongoDB connection failed:", err));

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
